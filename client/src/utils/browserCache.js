// Optional browser caches must not prevent the current screen from opening.
export function cacheItem(storage, key, value) {
  try {
    storage.setItem(key, value);
    return true;
  } catch (error) {
    if (error.name !== 'QuotaExceededError') throw error;
    return false;
  }
}
