export const cacheService = {
    async clearAllCaches() {
            const response = await fetch(`/api/cache/clear-all`, {
                method: 'POST',
            });
            if (!response.ok) throw new Error('Failed');
            return response.json() as Promise<string>;
    },

    async clearCache(cacheName: string) {
            const response = await fetch(`/api/cache/clear/${cacheName}`, {
                method: 'POST',
            });
            if (!response.ok) throw new Error('Failed');
            return response.json() as Promise<string>;
    }
}