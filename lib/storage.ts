import type { Property } from "@/types/property";

export const PROPERTY_LISTINGS_CACHE_KEY = "side.propertyListings";
export const FAVORITE_PROPERTIES_KEY = "side.favoriteProperties";

function canUseLocalStorage(): boolean {
  try {
    // The app is statically rendered by Next.js, so browser-only storage must
    // be guarded before hydration and in privacy-restricted browser contexts.
    return typeof window !== "undefined" && Boolean(window.localStorage);
  } catch {
    return false;
  }
}

export function readFromStorage<T>(key: string, fallback: T): T {
  if (!canUseLocalStorage()) {
    return fallback;
  }

  try {
    const value = window.localStorage.getItem(key);
    return value ? (JSON.parse(value) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function writeToStorage<T>(key: string, value: T): void {
  if (!canUseLocalStorage()) {
    return;
  }

  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage failures so listing rendering is not blocked.
  }
}

export function getCachedProperties(): Property[] {
  return readFromStorage<Property[]>(PROPERTY_LISTINGS_CACHE_KEY, []);
}

export function cacheProperties(properties: Property[]): void {
  writeToStorage(PROPERTY_LISTINGS_CACHE_KEY, properties);
}

export function getFavoritePropertyIds(): number[] {
  return readFromStorage<number[]>(FAVORITE_PROPERTIES_KEY, []);
}

export function saveFavoritePropertyIds(mlsIds: number[]): void {
  writeToStorage(FAVORITE_PROPERTIES_KEY, mlsIds);
}

export function toggleFavoritePropertyId(
  mlsIds: number[],
  mlsId: number,
): number[] {
  return mlsIds.includes(mlsId)
    ? mlsIds.filter((favoriteMlsId) => favoriteMlsId !== mlsId)
    : [...mlsIds, mlsId];
}
