import { useCallback, useRef } from "react";
import { GoogleMap, OverlayView, useJsApiLoader } from "@react-google-maps/api";
import { formatCompactPrice, formatCurrency } from "@/lib/formatters";
import {
  propertyHasCoordinates,
  type PropertyBounds,
} from "@/lib/propertyFilters";
import type { Property } from "@/types/property";
import styles from "./PropertyMap.module.css";

// For the sake of this assignment, leaving test API key here rather than in .env
const GOOGLE_MAPS_API_KEY = "AIzaSyCqxqAPlybcdfWGj5SX5kIDG7CmLtPiR58";
const DEFAULT_CENTER = {
  lat: 29.7604,
  lng: -95.3698,
};
const DEFAULT_ZOOM = 11;

interface PropertyMapProps {
  properties: Property[];
  onBoundsChange?: (bounds: PropertyBounds) => void;
}

function getMapBounds(map: google.maps.Map): PropertyBounds | null {
  const bounds = map.getBounds();

  if (!bounds) {
    return null;
  }

  const northEast = bounds.getNorthEast();
  const southWest = bounds.getSouthWest();

  return {
    north: northEast.lat(),
    east: northEast.lng(),
    south: southWest.lat(),
    west: southWest.lng(),
  };
}

export function PropertyMap({ properties, onBoundsChange }: PropertyMapProps) {
  const mapRef = useRef<google.maps.Map | null>(null);
  const { isLoaded, loadError } = useJsApiLoader({
    id: "side-property-listings-map",
    googleMapsApiKey: GOOGLE_MAPS_API_KEY,
  });
  const propertiesWithCoordinates = properties.filter(propertyHasCoordinates);

  const reportBounds = useCallback(() => {
    if (!mapRef.current) {
      return;
    }

    const bounds = getMapBounds(mapRef.current);

    if (bounds) {
      onBoundsChange?.(bounds);
    }
  }, [onBoundsChange]);

  return (
    <section className={styles.panel} aria-label="Property map">
      {loadError ? (
        <div className={styles.state} role="alert">
          Map could not be loaded.
        </div>
      ) : null}
      {!isLoaded && !loadError ? (
        <div className={styles.state}>Loading map...</div>
      ) : null}
      {isLoaded ? (
        <GoogleMap
          mapContainerClassName={styles.map}
          center={DEFAULT_CENTER}
          zoom={DEFAULT_ZOOM}
          onLoad={(map) => {
            mapRef.current = map;
            // Google may not have calculated bounds until after the map loads;
            // report again on idle so the list catches the settled viewport.
            reportBounds();
          }}
          onIdle={reportBounds}
          options={{
            fullscreenControl: false,
            mapTypeControl: false,
            streetViewControl: false,
          }}
        >
          {propertiesWithCoordinates.map((property) => (
            <OverlayView
              key={property.mlsId}
              position={{
                lat: property.geo.lat,
                lng: property.geo.lng,
              }}
              mapPaneName={OverlayView.OVERLAY_MOUSE_TARGET}
            >
              <div
                className={styles.pricePin}
                aria-label={`Property listed for ${formatCurrency(
                  property.listPrice,
                )}`}
              >
                {formatCompactPrice(property.listPrice)}
              </div>
            </OverlayView>
          ))}
        </GoogleMap>
      ) : null}
    </section>
  );
}
