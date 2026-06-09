import type { Property } from "@/types/property";

type PropertyWithCoordinates = Property & {
  geo: {
    lat: number;
    lng: number;
  };
};

export interface PropertyBounds {
  north: number;
  south: number;
  east: number;
  west: number;
}

export function propertyHasCoordinates(
  property: Property,
): property is PropertyWithCoordinates {
  return (
    typeof property.geo?.lat === "number" &&
    typeof property.geo.lng === "number"
  );
}

export function isPointInBounds(
  latitude: number,
  longitude: number,
  bounds: PropertyBounds,
): boolean {
  const isWithinLatitude = latitude >= bounds.south && latitude <= bounds.north;
  const isWithinLongitude =
    bounds.east >= bounds.west
      ? longitude >= bounds.west && longitude <= bounds.east
      : longitude >= bounds.west || longitude <= bounds.east;

  return isWithinLatitude && isWithinLongitude;
}

export function filterPropertiesByBounds(
  properties: Property[],
  bounds: PropertyBounds,
): Property[] {
  return properties.filter((property) => {
    if (!propertyHasCoordinates(property)) {
      return false;
    }

    return isPointInBounds(property.geo.lat, property.geo.lng, bounds);
  });
}
