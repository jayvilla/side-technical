import {
  FAVORITE_PROPERTIES_KEY,
  getFavoritePropertyIds,
  saveFavoritePropertyIds,
  toggleFavoritePropertyId,
} from "@/lib/storage";

describe("favorite property storage", () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it("persists favorite mlsId values in localStorage", () => {
    saveFavoritePropertyIds([1001, 1002]);

    expect(getFavoritePropertyIds()).toEqual([1001, 1002]);
    expect(window.localStorage.getItem(FAVORITE_PROPERTIES_KEY)).toBe(
      "[1001,1002]",
    );
  });

  it("toggles favorite mlsId values without mutating the current list", () => {
    const currentFavorites = [1001, 1002];

    expect(toggleFavoritePropertyId(currentFavorites, 1003)).toEqual([
      1001, 1002, 1003,
    ]);
    expect(toggleFavoritePropertyId(currentFavorites, 1002)).toEqual([1001]);
    expect(currentFavorites).toEqual([1001, 1002]);
  });

  it("falls back to an empty list when stored favorites are invalid", () => {
    window.localStorage.setItem(FAVORITE_PROPERTIES_KEY, "{bad json");

    expect(getFavoritePropertyIds()).toEqual([]);
  });
});
