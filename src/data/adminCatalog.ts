/**
 * adminCatalog.ts
 * Persistent offline-first content catalog for ExitBoss AI admin uploads.
 *
 * How it works:
 * - Admin uploads a PDF/file via expo-document-picker.
 * - The file is copied to the app's document directory (expo-file-system).
 * - Metadata is saved in AsyncStorage under key CATALOG_KEY.
 * - Every user reading the catalog will see the same list (on the same device).
 * - Files persist across app restarts — fully offline.
 */

import AsyncStorage from '@react-native-async-storage/async-storage';
import * as FileSystem from 'expo-file-system';

export const CATALOG_KEY = 'exitboss_admin_catalog_v1';
export const UPLOADS_DIR = (FileSystem.documentDirectory ?? '') + 'exitboss_uploads/';

export type UploadedFile = {
  id: string;             // uuid-like key
  name: string;           // original file name
  department: string;     // e.g. "Information Technology"
  folder: string;         // sub-folder / category
  localUri: string;       // path inside app document dir
  mimeType: string;
  sizeBytes: number;
  uploadedAt: string;     // ISO timestamp
  uploadedBy: string;     // always "exitboss" (admin)
};

/** Ensure the uploads directory exists */
export async function ensureUploadsDir(): Promise<void> {
  const info = await FileSystem.getInfoAsync(UPLOADS_DIR);
  if (!info.exists) {
    await FileSystem.makeDirectoryAsync(UPLOADS_DIR, { intermediates: true });
  }
}

/** Load full catalog from AsyncStorage */
export async function loadCatalog(): Promise<UploadedFile[]> {
  try {
    const raw = await AsyncStorage.getItem(CATALOG_KEY);
    if (!raw) return [];
    return JSON.parse(raw) as UploadedFile[];
  } catch {
    return [];
  }
}

/** Save catalog to AsyncStorage */
export async function saveCatalog(catalog: UploadedFile[]): Promise<void> {
  await AsyncStorage.setItem(CATALOG_KEY, JSON.stringify(catalog));
}

/** Add a new file to the catalog */
export async function addFileToCatalog(file: UploadedFile): Promise<UploadedFile[]> {
  const catalog = await loadCatalog();
  const updated = [file, ...catalog];
  await saveCatalog(updated);
  return updated;
}

/** Add multiple files (folder batch) to the catalog at once */
export async function addMultipleFilesToCatalog(files: UploadedFile[]): Promise<UploadedFile[]> {
  const catalog = await loadCatalog();
  const updated = [...files, ...catalog];
  await saveCatalog(updated);
  return updated;
}

/** Remove an entire folder and all its files from catalog and disk */
export async function deleteFolderFromCatalog(folderName: string, department?: string): Promise<UploadedFile[]> {
  const catalog = await loadCatalog();
  const toDelete = catalog.filter((f) => {
    const matchesFolder = f.folder.toLowerCase() === folderName.toLowerCase();
    const matchesDept = !department || department === 'All' || f.department === department;
    return matchesFolder && matchesDept;
  });

  for (const item of toDelete) {
    try {
      await FileSystem.deleteAsync(item.localUri, { idempotent: true });
    } catch {}
  }

  const updated = catalog.filter((f) => !toDelete.some((d) => d.id === f.id));
  await saveCatalog(updated);
  return updated;
}

/** Remove a file from catalog and disk */
export async function removeFileFromCatalog(id: string): Promise<UploadedFile[]> {
  const catalog = await loadCatalog();
  const target = catalog.find((f) => f.id === id);
  if (target) {
    try {
      await FileSystem.deleteAsync(target.localUri, { idempotent: true });
    } catch {}
  }
  const updated = catalog.filter((f) => f.id !== id);
  await saveCatalog(updated);
  return updated;
}

/** Generate a simple unique ID */
export function genId(): string {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
}

/** All department options for the admin upload form */
export const DEPARTMENT_OPTIONS = [
  'Information Technology',
  'Computer Science',
  'Electrical Engineering',
  'Civil Engineering',
  'Mechanical Engineering',
  'Software Engineering',
  'Chemical Engineering',
  'Architecture',
  'Accounting & Finance',
  'Management',
  'Economics',
  'Law',
  'Medicine',
  'Nursing',
  'Public Health',
  'Agriculture',
  'Natural Science',
  'Social Science',
  'Other',
];
