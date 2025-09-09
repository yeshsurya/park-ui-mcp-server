import { logDebug } from './logger.js';
class Cache {
    cache = new Map();
    defaultTTL = 5 * 60 * 1000; // 5 minutes
    get(key) {
        const item = this.cache.get(key);
        if (!item) {
            return null;
        }
        const now = Date.now();
        if (now > item.timestamp + item.ttl) {
            this.cache.delete(key);
            logDebug(`Cache expired for key: ${key}`);
            return null;
        }
        logDebug(`Cache hit for key: ${key}`);
        return item.data;
    }
    set(key, data, ttl) {
        const item = {
            data,
            timestamp: Date.now(),
            ttl: ttl || this.defaultTTL
        };
        this.cache.set(key, item);
        logDebug(`Cache set for key: ${key}, TTL: ${item.ttl}ms`);
    }
    clear() {
        this.cache.clear();
        logDebug('Cache cleared');
    }
    delete(key) {
        const deleted = this.cache.delete(key);
        if (deleted) {
            logDebug(`Cache deleted for key: ${key}`);
        }
        return deleted;
    }
    size() {
        return this.cache.size;
    }
}
export const cache = new Cache();
