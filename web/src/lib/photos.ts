import type { ImageMetadata } from 'astro';

// src/assets/photos/ içindeki fotoğraflar. Adıyla (uzantısız) çağrılır, dosya yoksa undefined döner.
const files = import.meta.glob<{ default: ImageMetadata }>('/src/assets/photos/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG}', { eager: true });

export function getPhoto(name: string): ImageMetadata | undefined {
  const path = Object.keys(files).find((f) => f.split('/').pop()!.replace(/\.\w+$/, '') === name);
  return path ? files[path].default : undefined;
}
