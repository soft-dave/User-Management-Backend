import { LRUCache } from "lru-cache";

const options = {
  max: 1000,
  ttl: 1000 * 60, 
};

export const userCache = new LRUCache<string, any>(options);

export const cacheStats = {
  hits: 0,
  misses: 0,
  get size() {
    return userCache.size;
  },
};
