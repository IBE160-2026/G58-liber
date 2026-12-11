// Story 3.1, AD-18: originals are scaled and stripped of all metadata before they are
// published. Phone and drone photos carry GPS coordinates in their metadata.
import { existsSync } from 'node:fs';
import { mkdir, readdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import sharp, { type Metadata } from 'sharp';

/** Longest side of a published image, in pixels. */
export const MAX_SIDE = 2000;

const JPEG_QUALITY = 82;

/** Files the operating system puts in a folder by itself, e.g. Thumbs.db or .DS_Store. */
export function isSystemFile(name: string): boolean {
  return name.startsWith('.') || ['thumbs.db', 'desktop.ini'].includes(name.toLowerCase());
}

/** A problem the person running the script can fix. The message is meant to be read. */
export class ImagesError extends Error {}

/** «Hage på Nordsiden.JPEG» -> «hage-pa-nordsiden.jpg»: safe in a web address. */
export function publicName(fileName: string): string {
  const base = path
    .parse(fileName)
    .name.toLowerCase()
    .replaceAll('æ', 'ae')
    .replaceAll('ø', 'o')
    .replaceAll('å', 'a')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  if (!base) throw new ImagesError(`Gi fila et navn med bokstaver eller tall: ${fileName}`);
  return `${base}.jpg`;
}

/**
 * Turns the picture the right way up from its EXIF orientation, fits it inside
 * MAX_SIDE × MAX_SIDE without enlarging, and writes a JPEG. sharp keeps no metadata
 * unless asked to, so EXIF (with GPS), XMP and IPTC are all gone.
 */
async function toPublicImage(input: Buffer) {
  return sharp(input)
    .autoOrient()
    .resize({ width: MAX_SIDE, height: MAX_SIDE, fit: 'inside', withoutEnlargement: true })
    .jpeg({ quality: JPEG_QUALITY, mozjpeg: true })
    .toBuffer({ resolveWithObject: true });
}

/**
 * Processes every picture in `sourceDir` into `targetDir`. The same original always gives
 * the same file under the same name, so running it again changes nothing. Files already
 * in `targetDir` without an original here are left alone.
 */
export async function processImages(
  sourceDir: string,
  targetDir: string,
  log: (line: string) => void,
): Promise<number> {
  if (!existsSync(sourceDir)) {
    throw new ImagesError(
      `Fant ikke mappen ${sourceDir}. Lag den, legg originalbildene i den og prøv igjen.`,
    );
  }

  const files = (await readdir(sourceDir, { withFileTypes: true }))
    .filter((entry) => entry.isFile())
    .map((entry) => entry.name)
    .filter((name) => !isSystemFile(name))
    .sort();
  if (files.length === 0) {
    throw new ImagesError(`Mappen ${sourceDir} har ingen bilder.`);
  }

  // Two originals must never write to the same file (hus.png and hus.jpg).
  const sources = new Map<string, string>();
  for (const file of files) {
    const name = publicName(file);
    const other = sources.get(name);
    if (other) {
      throw new ImagesError(
        `${other} og ${file} får samme navn (${name}). Gi en av dem nytt navn.`,
      );
    }
    sources.set(name, file);
  }

  await mkdir(targetDir, { recursive: true });
  for (const [name, file] of sources) {
    let result: Awaited<ReturnType<typeof toPublicImage>>;
    try {
      result = await toPublicImage(await readFile(path.join(sourceDir, file)));
    } catch (error) {
      const reason = error instanceof Error ? error.message : String(error);
      throw new ImagesError(`Kunne ikke lese bildet ${file}: ${reason}`);
    }
    await writeFile(path.join(targetDir, name), result.data);
    const { width, height, size } = result.info;
    log(`${file} -> ${name} (${width} × ${height}, ${Math.round(size / 1024)} kB)`);
  }
  return sources.size;
}

/** What is wrong with a published image. An empty list means it is safe to publish. */
export async function publicImageProblems(file: string): Promise<string[]> {
  let metadata: Metadata;
  try {
    metadata = await sharp(await readFile(file)).metadata();
  } catch {
    return ['kan ikke leses som bilde, så metadataene kan ikke kontrolleres'];
  }
  const problems: string[] = [];
  // GPS lives in EXIF or XMP. A published image should have no metadata at all.
  if (metadata.exif) problems.push('har EXIF-data (der GPS-posisjonen lagres)');
  if (metadata.xmp) problems.push('har XMP-data (kan inneholde GPS-posisjonen)');
  if (metadata.iptc) problems.push('har IPTC-data (kan inneholde stedsnavn)');
  const longest = Math.max(metadata.width ?? 0, metadata.height ?? 0);
  if (longest > MAX_SIDE) problems.push(`er ${longest} px på lengste side (høyst ${MAX_SIDE})`);
  return problems;
}
