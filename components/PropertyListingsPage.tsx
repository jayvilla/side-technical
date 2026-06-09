import { useEffect, useState } from "react";
import { Header } from "@/components/Header";
import { PropertyCard } from "@/components/PropertyCard";
import { PropertyMap } from "@/components/PropertyMap";
import {
  filterPropertiesByBounds,
  type PropertyBounds,
} from "@/lib/propertyFilters";
import { fetchProperties } from "@/lib/simplyrets";
import {
  cacheProperties,
  getCachedProperties,
  getFavoritePropertyIds,
  saveFavoritePropertyIds,
  toggleFavoritePropertyId,
} from "@/lib/storage";
import type { Property } from "@/types/property";
import styles from "./PropertyListingsPage.module.css";

export function PropertyListingsPage() {
  const [properties, setProperties] = useState<Property[]>([]);
  const [mapBounds, setMapBounds] = useState<PropertyBounds | null>(null);
  const [favoritePropertyIds, setFavoritePropertyIds] = useState<number[]>([]);
  const [mobileView, setMobileView] = useState<"list" | "map">("list");
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  // Map bounds filtering happens client-side because the assignment only needs
  // the currently loaded SimplyRETS dataset to react to pan and zoom changes.
  const visibleProperties = mapBounds
    ? filterPropertiesByBounds(properties, mapBounds)
    : properties;

  useEffect(() => {
    let isMounted = true;
    const cachedProperties = getCachedProperties();
    const cachedFavoriteIds = getFavoritePropertyIds();

    // Render cached listings immediately so users see content while the fresh
    // API request updates state and refreshes the localStorage cache.
    if (cachedProperties.length > 0) {
      setProperties(cachedProperties);
    }

    if (cachedFavoriteIds.length > 0) {
      setFavoritePropertyIds(cachedFavoriteIds);
    }

    async function loadProperties() {
      setIsLoading(true);
      setErrorMessage(null);

      try {
        const freshProperties = await fetchProperties();

        if (!isMounted) {
          return;
        }

        setProperties(freshProperties);
        cacheProperties(freshProperties);
      } catch {
        if (isMounted) {
          setErrorMessage("We could not load the latest property listings.");
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

    void loadProperties();

    return () => {
      isMounted = false;
    };
  }, []);

  function handleFavoriteToggle(mlsId: number) {
    setFavoritePropertyIds((currentFavoriteIds) => {
      const nextFavoriteIds = toggleFavoritePropertyId(
        currentFavoriteIds,
        mlsId,
      );

      // Favorites are stored by mlsId to keep localStorage small and avoid
      // persisting duplicate listing payloads.
      saveFavoritePropertyIds(nextFavoriteIds);
      return nextFavoriteIds;
    });
  }

  function handleMapBoundsChange(bounds: PropertyBounds) {
    setMapBounds(bounds);
  }

  function handleMobileViewToggle() {
    setMobileView((currentView) => (currentView === "list" ? "map" : "list"));
  }

  return (
    <>
      <Header title="Property Listings" />
      <main className={styles.layout}>
        <div
          className={`${styles.mapPanel} ${
            mobileView === "list" ? styles.mobileHidden : ""
          }`}
        >
          <PropertyMap
            properties={properties}
            onBoundsChange={handleMapBoundsChange}
          />
        </div>
        <section
          className={`${styles.listingsPanel} ${
            mobileView === "map" ? styles.mobileHidden : ""
          }`}
          aria-labelledby="property-listings-heading"
        >
          <h2 className={styles.visuallyHidden} id="property-listings-heading">
            Available Properties
          </h2>
          {isLoading ? (
            <p className={styles.statusMessage}>
              {properties.length > 0
                ? "Refreshing listings..."
                : "Loading listings..."}
            </p>
          ) : null}
          {errorMessage ? (
            <p className={styles.statusMessage} role="alert">
              {errorMessage}
            </p>
          ) : null}
          {visibleProperties.length > 0 ? (
            <div className={styles.listingsGrid}>
              {visibleProperties.map((property) => (
                <PropertyCard
                  key={property.mlsId}
                  property={property}
                  isFavorite={favoritePropertyIds.includes(property.mlsId)}
                  onFavoriteToggle={handleFavoriteToggle}
                />
              ))}
            </div>
          ) : !isLoading && properties.length > 0 ? (
            <p className={styles.statusMessage}>
              No properties are visible in the current map area.
            </p>
          ) : !isLoading ? (
            <p className={styles.statusMessage}>
              Property listings will appear here.
            </p>
          ) : null}
        </section>
      </main>
      <button
        type="button"
        className={styles.mobileViewButton}
        aria-label={
          mobileView === "list" ? "Switch to map view" : "Switch to list view"
        }
        onClick={handleMobileViewToggle}
      >
        {mobileView === "list" ? "MAP VIEW" : "LIST VIEW"}
      </button>
    </>
  );
}
