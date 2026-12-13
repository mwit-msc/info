import type { ImageMetadata } from 'astro';

// Photos live in src/assets/photos/. Content files name them by file name
// (e.g. `photo: dorm.jpg`); a missing name fails the build.
const files = import.meta.glob<{ default: ImageMetadata }>('../assets/photos/*.{jpg,jpeg,png,webp}', { eager: true });

export function photo(name: string): ImageMetadata {
  const hit = Object.entries(files).find(([path]) => path.endsWith(`/${name}`));
  if (!hit) throw new Error(`photo "${name}" not found in src/assets/photos/`);
  return hit[1].default;
}
