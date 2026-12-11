// npm run images – scales the originals in bilder-original/ (not in Git) to public/bilder/
// and removes all metadata, GPS included (Story 3.1, AD-18).
import { processImages, ImagesError } from './lib/images';

async function main() {
  const count = await processImages('bilder-original', 'public/bilder', (line) =>
    console.log(line),
  );
  console.log(`Ferdig: ${count} bilder i public/bilder/, uten metadata.`);
}

main().catch((error: unknown) => {
  console.error(error instanceof ImagesError ? error.message : error);
  process.exit(1);
});
