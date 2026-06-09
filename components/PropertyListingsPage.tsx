import { useEffect, useState } from "react";
import { Header } from "@/components/Header";
import { PropertyCard } from "@/components/PropertyCard";
import { PropertyMap } from "@/components/PropertyMap";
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
  const [favoritePropertyIds, setFavoritePropertyIds] = useState<number[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;
    const cachedProperties = getCachedProperties();
    const cachedFavoriteIds = getFavoritePropertyIds();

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

      saveFavoritePropertyIds(nextFavoriteIds);
      return nextFavoriteIds;
    });
  }

  return (
    <>
      <Header />
      <main className={styles.layout}>
        <div className={styles.mapPanel}>
          <PropertyMap />
        </div>
        <section
          className={styles.listingsPanel}
          aria-labelledby="property-listings-heading"
        >
          <h2 id="property-listings-heading">Available Properties</h2>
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
          {properties.length > 0 ? (
            <div className={styles.listingsGrid}>
              {properties.map((property) => (
                <PropertyCard
                  key={property.mlsId}
                  property={property}
                  isFavorite={favoritePropertyIds.includes(property.mlsId)}
                  onFavoriteToggle={handleFavoriteToggle}
                />
              ))}
            </div>
          ) : !isLoading ? (
            <p className={styles.statusMessage}>
              Property listings will appear here.
            </p>
          ) : null}
        </section>
      </main>
    </>
  );
}
