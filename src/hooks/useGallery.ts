import { useCallback, useEffect, useState } from 'react';
import { galleryImages as bundledImages, type GalleryImage } from '../data/gallery';

const STORAGE_KEY = 'gdg-gallery-uploads';
const CHANGE_EVENT = 'gdg-gallery-change';
const MAX_EDGE = 1400;

/** localStorage is user-controlled — validate shape and source before rendering. */
function isUploadedImage(value: unknown): value is GalleryImage {
  if (!value || typeof value !== 'object') return false;
  const o = value as Record<string, unknown>;
  return (
    typeof o.id === 'string' &&
    typeof o.src === 'string' &&
    (o.src.startsWith('data:image/') || o.src.startsWith('https://') || o.src.startsWith('/')) &&
    typeof o.alt === 'string'
  );
}

function readUploads(): GalleryImage[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter(isUploadedImage) : [];
  } catch {
    return [];
  }
}

function writeUploads(items: GalleryImage[]): boolean {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    window.dispatchEvent(new Event(CHANGE_EVENT));
    return true;
  } catch {
    return false; // storage full or unavailable
  }
}

// Downscale + re-encode so uploads stay small (and EXIF/GPS data is dropped).
async function fileToDataUrl(file: File): Promise<string> {
  const bitmap = await createImageBitmap(file, { imageOrientation: 'from-image' });
  const scale = Math.min(1, MAX_EDGE / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  canvas.getContext('2d')!.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();
  return canvas.toDataURL('image/jpeg', 0.8);
}

export function useGallery() {
  const [uploads, setUploads] = useState<GalleryImage[]>(readUploads);

  useEffect(() => {
    const sync = () => setUploads(readUploads());
    window.addEventListener(CHANGE_EVENT, sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener(CHANGE_EVENT, sync);
      window.removeEventListener('storage', sync);
    };
  }, []);

  /** Returns how many files were added and how many failed. */
  const addFiles = useCallback(async (files: File[]) => {
    const added: GalleryImage[] = [];
    let failed = 0;
    for (const file of files) {
      if (!file.type.startsWith('image/')) {
        failed++;
        continue;
      }
      try {
        const name = file.name.replace(/\.[^.]+$/, '');
        added.push({
          id: `upload-${Date.now()}-${added.length}`,
          src: await fileToDataUrl(file),
          alt: name || 'Uploaded gallery photo',
          caption: name || undefined,
          uploadedAt: new Date().toISOString(),
        });
      } catch {
        failed++;
      }
    }
    if (added.length && !writeUploads([...added, ...readUploads()])) {
      return { added: 0, failed: files.length, storageFull: true };
    }
    return { added: added.length, failed, storageFull: false };
  }, []);

  const removeUpload = useCallback((id: string) => {
    writeUploads(readUploads().filter((img) => img.id !== id));
  }, []);

  return { images: [...uploads, ...bundledImages], uploads, addFiles, removeUpload };
}
