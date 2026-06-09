import { useEffect, useState } from "react";
import { Header } from "@/components/Header";
import { PropertyCard } from "@/components/PropertyCard";
import { PropertyMap } from "@/components/PropertyMap";
import { fetchProperties } from "@/lib/simplyrets";
import { cacheProperties, getCachedProperties } from "@/lib/storage";
import type { Property } from "@/types/property";

export function PropertyListingsPage() {
  const [properties, setProperties] = useState<Property[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;
    const cachedProperties = getCachedProperties();

    if (cachedProperties.length > 0) {
      setProperties(cachedProperties);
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

  return (
    <>
      <Header />
      <main>
        <PropertyMap />
        <section aria-labelledby="property-listings-heading">
          <h2 id="property-listings-heading">Available Properties</h2>
          {isLoading ? (
            <p>
              {properties.length > 0
                ? "Refreshing listings..."
                : "Loading listings..."}
            </p>
          ) : null}
          {errorMessage ? <p role="alert">{errorMessage}</p> : null}
          {properties.length > 0 ? (
            properties.map((property) => (
              <PropertyCard key={property.mlsId} property={property} />
            ))
          ) : !isLoading ? (
            <p>Property listings will appear here.</p>
          ) : null}
        </section>
      </main>
    </>
  );
}
