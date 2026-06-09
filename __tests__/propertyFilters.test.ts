import {
  filterPropertiesByBounds,
  isPointInBounds,
  propertyHasCoordinates,
  type PropertyBounds,
} from "@/lib/propertyFilters";
import type { Property } from "@/types/property";

const bounds: PropertyBounds = {
  north: 40,
  south: 30,
  east: -90,
  west: -100,
};

describe("property filtering", () => {
  it("detects when a point is inside map bounds", () => {
    expect(isPointInBounds(35, -95, bounds)).toBe(true);
    expect(isPointInBounds(41, -95, bounds)).toBe(false);
    expect(isPointInBounds(35, -89, bounds)).toBe(false);
  });

  it("supports bounds that cross the anti-meridian", () => {
    expect(
      isPointInBounds(10, 179, {
        north: 20,
        south: 0,
        east: -170,
        west: 170,
      }),
    ).toBe(true);
  });

  it("filters properties by latitude and longitude and skips missing coordinates", () => {
    const properties: Property[] = [
      { mlsId: 1, geo: { lat: 35, lng: -95 } },
      { mlsId: 2, geo: { lat: 45, lng: -95 } },
      { mlsId: 3 },
      { mlsId: 4, geo: { lat: 35 } },
    ];

    expect(filterPropertiesByBounds(properties, bounds)).toEqual([
      properties[0],
    ]);
    expect(propertyHasCoordinates(properties[0])).toBe(true);
    expect(propertyHasCoordinates(properties[3])).toBe(false);
  });
});
