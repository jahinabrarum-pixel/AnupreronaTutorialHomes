import { addDoc, collection, deleteDoc, doc, getDoc, serverTimestamp } from 'firebase/firestore';
import { getMediaId } from '../utils/validation';
import { db, handleFirestoreError, OperationType } from './config';

const memoryCache = new Map<string, string>();
const inFlight = new Map<string, Promise<string | null>>();

const ALLOWED_OUTPUT_TYPES = new Set(['image/jpeg', 'image/png', 'image/webp']);
const MAX_DATA_URL_LEN = 420000;

export async function compressImageToDataUrl(
  file: File,
  folder: string
): Promise<{ dataUrl: string; contentType: string }> {
  const maxDim = folder === 'logo' ? 512 : folder === 'teachers' || folder === 'testimonials' ? 640 : 1024;

  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, maxDim / Math.max(bitmap.width, bitmap.height));
  const width = Math.max(1, Math.round(bitmap.width * scale));
  const height = Math.max(1, Math.round(bitmap.height * scale));

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Could not initialize image compressor.');
  }
  ctx.drawImage(bitmap, 0, 0, width, height);
  bitmap.close();

  const preferredType = folder === 'logo' && file.type === 'image/png' ? 'image/png' : 'image/webp';
  const candidateTypes =
    preferredType === 'image/png'
      ? ['image/png', 'image/webp', 'image/jpeg']
      : ['image/webp', 'image/jpeg'];

  for (const type of candidateTypes) {
    if (!ALLOWED_OUTPUT_TYPES.has(type)) continue;
    for (const quality of [0.82, 0.7, 0.56, 0.42]) {
      const dataUrl = canvas.toDataURL(type, quality);
      if (dataUrl.startsWith(`data:${type};base64,`) && dataUrl.length <= MAX_DATA_URL_LEN) {
        return { dataUrl, contentType: type };
      }
    }
  }

  // Final smaller fallback resize if still too large
  const smallCanvas = document.createElement('canvas');
  const smallScale = Math.min(1, 512 / Math.max(width, height));
  smallCanvas.width = Math.max(1, Math.round(width * smallScale));
  smallCanvas.height = Math.max(1, Math.round(height * smallScale));
  const smallCtx = smallCanvas.getContext('2d');
  if (smallCtx) {
    smallCtx.drawImage(canvas, 0, 0, smallCanvas.width, smallCanvas.height);
    const dataUrl = smallCanvas.toDataURL('image/jpeg', 0.65);
    if (dataUrl.length <= MAX_DATA_URL_LEN) {
      return { dataUrl, contentType: 'image/jpeg' };
    }
  }

  throw new Error('Image is still too large after compression. Please choose a smaller image.');
}

export async function saveImageToMediaStore(
  file: File,
  folder: string,
  onProgress?: (percent: number) => void
): Promise<string> {
  onProgress?.(25);
  const { dataUrl, contentType } = await compressImageToDataUrl(file, folder);
  onProgress?.(65);
  const cleanName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_').slice(0, 100) || 'image';

  try {
    const docRef = await addDoc(collection(db, 'mediaAssets'), {
      folder: folder.slice(0, 40),
      fileName: cleanName,
      contentType,
      dataUrl,
      createdAt: serverTimestamp(),
    });
    memoryCache.set(docRef.id, dataUrl);
    onProgress?.(100);
    return `media://${docRef.id}`;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, 'mediaAssets');
  }
}

export async function resolveMediaUrl(rawUrl: string | undefined | null): Promise<string | null> {
  const id = getMediaId(rawUrl);
  if (!id) return null;

  const cached = memoryCache.get(id);
  if (cached) return cached;

  const existing = inFlight.get(id);
  if (existing) return existing;

  const promise = (async () => {
    try {
      const snap = await getDoc(doc(db, 'mediaAssets', id));
      if (!snap.exists()) return null;
      const dataUrl = snap.data()?.dataUrl;
      if (typeof dataUrl === 'string' && /^data:image\/(jpeg|png|webp);base64,/.test(dataUrl)) {
        memoryCache.set(id, dataUrl);
        return dataUrl;
      }
      return null;
    } catch {
      return null;
    } finally {
      inFlight.delete(id);
    }
  })();

  inFlight.set(id, promise);
  return promise;
}

export async function deleteMediaAssetByRef(rawUrl: string): Promise<void> {
  const id = getMediaId(rawUrl);
  if (!id) return;
  memoryCache.delete(id);
  try {
    await deleteDoc(doc(db, 'mediaAssets', id));
  } catch {
    // Non-fatal cleanup
  }
}
