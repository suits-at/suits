import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { imageMetadata } from 'astro/assets/utils';

/** Reads the size of an image in `public` so the page can reserve its space. */
export async function getImageSize(src: string) {
  const { width, height } = await imageMetadata(
    await readFile(join(process.cwd(), 'public', src)),
    src,
  );
  return { width, height };
}
