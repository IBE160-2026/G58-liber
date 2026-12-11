import { mkdtemp, readdir, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import sharp from 'sharp';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { isSystemFile, MAX_SIDE, processImages, publicImageProblems, publicName } from './images';

// Story 3.1: published images are small enough and carry no GPS data.
const PUBLIC_IMAGES = path.join(process.cwd(), 'public', 'bilder');

/** A 2400 × 1200 photo as a camera would save it: GPS position and «turn me 90°». */
const photoWithGps = () =>
  sharp({ create: { width: 2400, height: 1200, channels: 3, background: 'gray' } })
    .withMetadata({ orientation: 6 })
    .withExifMerge({
      IFD3: { GPSLatitudeRef: 'N', GPSLatitude: '59/1 55/1 0/1' },
    })
    .jpeg()
    .toBuffer();

describe('npm run images', () => {
  let root: string;
  let source: string;
  let target: string;

  beforeEach(async () => {
    root = await mkdtemp(path.join(tmpdir(), 'images-'));
    source = await mkdtemp(path.join(root, 'original-'));
    target = path.join(root, 'public');
  });

  afterEach(async () => {
    await rm(root, { recursive: true, force: true });
  });

  it('scales to the limit, turns the picture upright and removes the GPS data', async () => {
    const original = path.join(source, 'Hage på Nordsiden.JPG');
    await writeFile(original, await photoWithGps());
    // The test is only worth something if the original really has what must go.
    const before = await sharp(await readFile(original)).metadata();
    expect(before.orientation).toBe(6);
    // 0x8825 is the EXIF tag that points to the GPS block (stored little-endian).
    expect(before.exif?.includes(Buffer.from([0x25, 0x88]))).toBe(true);
    expect(await publicImageProblems(original)).not.toEqual([]);

    const lines: string[] = [];
    await processImages(source, target, (line) => lines.push(line));

    const result = path.join(target, 'hage-pa-nordsiden.jpg');
    const after = await sharp(await readFile(result)).metadata();
    // Turned 90°, so the picture is now tall.
    expect([after.width, after.height]).toEqual([MAX_SIDE / 2, MAX_SIDE]);
    expect(after.exif).toBeUndefined();
    expect(after.orientation).toBeUndefined();
    expect(await publicImageProblems(result)).toEqual([]);
    expect(lines).toHaveLength(1);
    expect(lines[0]).toContain('hage-pa-nordsiden.jpg');
  });

  it('does not enlarge a small picture', async () => {
    await writeFile(
      path.join(source, 'liten.png'),
      await sharp({ create: { width: 300, height: 200, channels: 3, background: 'gray' } })
        .png()
        .toBuffer(),
    );
    await processImages(source, target, () => {});
    const after = await sharp(await readFile(path.join(target, 'liten.jpg'))).metadata();
    expect([after.width, after.height]).toEqual([300, 200]);
  });

  it('gives the same result when run twice, without duplicates', async () => {
    await writeFile(path.join(source, 'hus.jpg'), await photoWithGps());
    await processImages(source, target, () => {});
    const first = await readFile(path.join(target, 'hus.jpg'));
    await processImages(source, target, () => {});
    expect(await readdir(target)).toEqual(['hus.jpg']);
    expect((await readFile(path.join(target, 'hus.jpg'))).equals(first)).toBe(true);
  });

  it('stops with a clear message when the folder is missing or empty', async () => {
    await expect(processImages(path.join(root, 'finnes-ikke'), target, () => {})).rejects.toThrow(
      /Fant ikke mappen/,
    );
    await expect(processImages(source, target, () => {})).rejects.toThrow(/har ingen bilder/);
  });

  it('stops and names the file when a picture cannot be read', async () => {
    await writeFile(path.join(source, 'ødelagt.jpg'), 'dette er ikke et bilde');
    await expect(processImages(source, target, () => {})).rejects.toThrow(
      /Kunne ikke lese bildet ødelagt\.jpg/,
    );
  });

  it('stops when two originals would get the same name', async () => {
    await writeFile(path.join(source, 'hus.jpg'), await photoWithGps());
    await writeFile(path.join(source, 'Hus.png'), await photoWithGps());
    await expect(processImages(source, target, () => {})).rejects.toThrow(/får samme navn/);
  });

  it('makes names that are safe in a web address', () => {
    expect(publicName('Blåbær Øst (2).jpeg')).toBe('blabaer-ost-2.jpg');
    expect(() => publicName('___.jpg')).toThrow(/Gi fila et navn/);
  });
});

describe('public/bilder', () => {
  it('has no file with GPS or other metadata, and none above the size limit', async () => {
    const files = await readdir(PUBLIC_IMAGES, { recursive: true, withFileTypes: true });
    // Git ignores Thumbs.db and .DS_Store, so they are never published.
    const images = files.filter((entry) => entry.isFile() && !isSystemFile(entry.name));
    expect(images.length).toBeGreaterThan(0);

    const problems: string[] = [];
    for (const entry of images) {
      const file = path.join(entry.parentPath, entry.name);
      for (const problem of await publicImageProblems(file)) {
        problems.push(`${path.relative(process.cwd(), file)} ${problem}`);
      }
    }
    expect(problems).toEqual([]);
  });
});
