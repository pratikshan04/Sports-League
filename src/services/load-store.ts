import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class LoadStore {
  readonly ttlMs = 30 * 60 * 1000;

  constructor() {}

  storeInLocalStorage(key: string, data: any): void {
    const payload = {
      data,
      cachedAt: Date.now(),
    };

    localStorage.setItem(key, JSON.stringify(payload));
  }

  loadFromLocalStorage(key: string): any[] | null {
    const cachedData = localStorage.getItem(key);
    if (!cachedData) {
      return null;
    }

    try {
      const parsedData = JSON.parse(cachedData);
      const cachedAt = parsedData?.cachedAt ?? 0;
      const isFresh = Date.now() - cachedAt < this.ttlMs;

      if (!isFresh) {
        localStorage.removeItem(key);
        return null;
      }

      const data = parsedData?.data;
      return Array.isArray(data) ? data : data ? [data] : null;
    } catch {
      localStorage.removeItem(key);
      return null;
    }
  }

  clearFromLocalStorage(key: string): void {
    localStorage.removeItem(key);
  }
}
