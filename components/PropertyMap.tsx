import { GoogleMap, useJsApiLoader } from "@react-google-maps/api";
import styles from "./PropertyMap.module.css";

const GOOGLE_MAPS_API_KEY = "AIzaSyCqxqAPlybcdfWGj5SX5kIDG7CmLtPiR58";
const DEFAULT_CENTER = {
  lat: 29.7604,
  lng: -95.3698,
};
const DEFAULT_ZOOM = 11;

export function PropertyMap() {
  const { isLoaded, loadError } = useJsApiLoader({
    id: "side-property-listings-map",
    googleMapsApiKey: GOOGLE_MAPS_API_KEY,
  });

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
          options={{
            fullscreenControl: false,
            mapTypeControl: false,
            streetViewControl: false,
          }}
        />
      ) : null}
    </section>
  );
}
