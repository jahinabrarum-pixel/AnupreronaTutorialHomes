import { deleteObject, getDownloadURL, ref, uploadBytesResumable } from 'firebase/storage';
import { isMediaRef } from '../utils/validation';
import { storage } from './config';
import { deleteMediaAssetByRef, saveImageToMediaStore } from './mediaStore';

export type StorageFolder =
  | 'logo'
  | 'teachers'
  | 'classes'
  | 'gallery'
  | 'study-materials'
  | 'notices'
  | 'routine'
  | 'results'
  | 'testimonials'
  | 'about';

const IMAGE_TYPES = new Set(['image/jpeg', 'image/png', 'image/webp', 'image/gif']);
const DOC_TYPES = new Set([
  'application/pdf',
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/gif',
]);

let storageUnavailable = false;

function isBucketUnavailableError(error: unknown): boolean {
  const code = (error as { code?: string })?.code || '';
  const message = error instanceof Error ? error.message : String(error);
  return (
    code === 'storage/unknown' ||
    code === 'storage/bucket-not-found' ||
    code === 'storage/project-not-found' ||
    code === 'storage/unauthorized' ||
    code === 'storage/retry-limit-exceeded' ||
    message.includes('storage/unknown') ||
    message.includes('bucket-not-found')
  );
}

export async function uploadManagedFile(
  file: File,
  folder: StorageFolder,
  accept: 'image' | 'docOrImage',
  onProgress?: (percent: number) => void
): Promise<string> {
  const maxBytes = accept === 'image' ? 5 * 1024 * 1024 : 15 * 1024 * 1024;
  const allowed = accept === 'image' ? IMAGE_TYPES : DOC_TYPES;

  if (!allowed.has(file.type)) {
    throw new Error(
      accept === 'image'
        ? 'Only JPG, PNG, WebP, or GIF images are allowed.'
        : 'Only PDF or image files (JPG, PNG, WebP, GIF) are allowed.'
    );
  }
  if (file.size > maxBytes) {
    throw new Error(
      accept === 'image' ? 'Image size must be 5 MB or less.' : 'File size must be 15 MB or less.'
    );
  }

  const isImageFile = IMAGE_TYPES.has(file.type);

  // If Storage was already detected unavailable this session, use Firestore media store immediately for images
  if (storageUnavailable && isImageFile) {
    return saveImageToMediaStore(file, folder, onProgress);
  }

  const cleanName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_').slice(-60);
  const path = `${folder}/${Date.now()}_${cleanName}`;
  const storageRef = ref(storage, path);

  try {
    return await new Promise<string>((resolve, reject) => {
      const task = uploadBytesResumable(storageRef, file, { contentType: file.type });
      task.on(
        'state_changed',
        (snapshot) => {
          if (onProgress && snapshot.totalBytes > 0) {
            onProgress(Math.round((snapshot.bytesTransferred / snapshot.totalBytes) * 100));
          }
        },
        (error) => {
          reject(error);
        },
        async () => {
          try {
            const url = await getDownloadURL(task.snapshot.ref);
            resolve(url);
          } catch (err) {
            reject(err);
          }
        }
      );
    });
  } catch (error) {
    if (isBucketUnavailableError(error)) {
      storageUnavailable = true;
      if (isImageFile) {
        return saveImageToMediaStore(file, folder, onProgress);
      }
      throw new Error(
        'Firebase Storage এখনো চালু নেই। পিডিএফ আপলোডের জন্য Firebase Console → Storage চালু করুন, অথবা Google Drive/সরাসরি HTTPS লিংক পেস্ট করুন।'
      );
    }
    throw new Error(
      error instanceof Error ? `Upload failed: ${error.message}` : 'Upload failed.'
    );
  }
}

export async function deleteManagedFileByUrl(url: string): Promise<void> {
  if (!url) return;
  if (isMediaRef(url)) {
    await deleteMediaAssetByRef(url);
    return;
  }
  if (!url.includes('firebasestorage.googleapis.com')) return;
  try {
    const fileRef = ref(storage, url);
    await deleteObject(fileRef);
  } catch {
    // Non-fatal cleanup
  }
}
