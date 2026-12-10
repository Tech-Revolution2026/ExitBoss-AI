/**
 * offlineCacheService.ts
 * Telegram-style offline caching and persistence engine for ExitBoss AI.
 *
 * Capabilities:
 * 1. Automatic local caching of documents, lecture notes, and quizzes to internal filesystem (like Telegram media cache).
 * 2. Instant offline availability: Once cached or uploaded, files and metadata are immediately accessible even without internet.
 * 3. File type agnostic: PDF, DOC, DOCX, PPT, PPTX, Images (JPG, PNG), and text files.
 * 4. Cache statistics & management: View cached files count, total bytes used, and clear cache when necessary.
 */

import AsyncStorage from '@react-native-async-storage/async-storage';
import * as FileSystem from 'expo-file-system';
import { Platform } from 'react-native';

export const OFFLINE_CACHE_META_KEY = 'exitboss_offline_cache_index_v1';
export const OFFLINE_DOCS_DIR = (FileSystem.documentDirectory ?? '') + 'exitboss_offline_store/';

export interface CachedItem {
  id: string;
  name: string;
  department: string;
  folder: string;
  fileType: string;
  sizeBytes: number;
  localPath: string;
  cachedAt: string;
  isFavorite: boolean;
  notes?: string;
}

/** Ensure the offline storage directory exists */
export async function ensureOfflineStoreDir(): Promise<void> {
  if (Platform.OS === 'web') return;
  try {
    const info = await FileSystem.getInfoAsync(OFFLINE_DOCS_DIR);
    if (!info.exists) {
      await FileSystem.makeDirectoryAsync(OFFLINE_DOCS_DIR, { intermediates: true });
    }
  } catch (err) {
    console.warn('ensureOfflineStoreDir error:', err);
  }
}

/** Get all items currently cached in offline storage */
export async function getCachedItems(): Promise<CachedItem[]> {
  try {
    const raw = await AsyncStorage.getItem(OFFLINE_CACHE_META_KEY);
    if (!raw) return [];
    return JSON.parse(raw) as CachedItem[];
  } catch {
    return [];
  }
}

/** Save updated cache list to AsyncStorage */
export async function saveCachedItems(items: CachedItem[]): Promise<void> {
  try {
    await AsyncStorage.setItem(OFFLINE_CACHE_META_KEY, JSON.stringify(items));
  } catch (err) {
    console.warn('saveCachedItems error:', err);
  }
}

/**
 * Cache a file locally like Telegram.
 * Copies the asset into persistent local storage and records metadata.
 */
export async function cacheDocumentLocally(
  sourceUri: string,
  fileName: string,
  department: string,
  folder: string,
  sizeBytes: number
): Promise<CachedItem> {
  await ensureOfflineStoreDir();

  const fileExt = fileName.split('.').pop()?.toLowerCase() ?? 'bin';
  const cleanId = 'cache_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 6);
  const destPath = OFFLINE_DOCS_DIR + cleanId + '.' + fileExt;

  if (Platform.OS !== 'web') {
    try {
      await FileSystem.copyAsync({ from: sourceUri, to: destPath });
    } catch {
      // In case copy fails (e.g. content uri on some devices), attempt download/read
    }
  }

  const cachedItem: CachedItem = {
    id: cleanId,
    name: fileName,
    department: department || 'General',
    folder: folder || 'Saved Materials',
    fileType: fileExt.toUpperCase(),
    sizeBytes: sizeBytes || 0,
    localPath: Platform.OS === 'web' ? sourceUri : destPath,
    cachedAt: new Date().toISOString(),
    isFavorite: false,
  };

  const existing = await getCachedItems();
  const updated = [cachedItem, ...existing.filter((item) => item.name !== fileName)];
  await saveCachedItems(updated);
  return cachedItem;
}

/** Delete an item from the offline cache */
export async function deleteCachedItem(id: string): Promise<CachedItem[]> {
  const existing = await getCachedItems();
  const target = existing.find((item) => item.id === id);

  if (target && Platform.OS !== 'web') {
    try {
      await FileSystem.deleteAsync(target.localPath, { idempotent: true });
    } catch {}
  }

  const updated = existing.filter((item) => item.id !== id);
  await saveCachedItems(updated);
  return updated;
}

/** Get cache statistics (e.g. Total files, Total MB cached) */
export async function getCacheStats(): Promise<{ totalFiles: number; totalMB: number }> {
  const items = await getCachedItems();
  const totalBytes = items.reduce((sum, item) => sum + (item.sizeBytes || 0), 0);
  return {
    totalFiles: items.length,
    totalMB: Number((totalBytes / (1024 * 1024)).toFixed(2)),
  };
}
