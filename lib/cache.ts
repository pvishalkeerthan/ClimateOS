const cache = new Map<string, any>();

/**
 * Retrieves a cached result if it exists.
 * @param key - The cache key (usually a stringified JSON of the input).
 */
export function getCache(key: string) {
  return cache.get(key);
}

/**
 * Stores a result in the cache.
 * @param key - The cache key.
 * @param value - The result to cache.
 */
export function setCache(key: string, value: any) {
  cache.set(key, value);
}

/**
 * Clears the entire cache (useful for development).
 */
export function clearCache() {
  cache.clear();
}
