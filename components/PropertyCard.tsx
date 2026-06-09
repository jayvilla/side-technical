import Image from "next/image";
import {
  formatAddress,
  formatArea,
  formatBaths,
  formatCurrency,
  formatListingDate,
} from "@/lib/formatters";
import type { Property } from "@/types/property";
import styles from "./PropertyCard.module.css";

interface PropertyCardProps {
  property: Property;
  isFavorite?: boolean;
  onFavoriteToggle?: (mlsId: number) => void;
}

export function PropertyCard({
  property,
  isFavorite = false,
  onFavoriteToggle,
}: PropertyCardProps) {
  const address = formatAddress(property.address);
  const photo = property.photos?.[0];
  const listingDate = formatListingDate(property.listDate);

  return (
    <article className={styles.card} aria-label={`Property listing ${address}`}>
      <div className={styles.imageWrapper}>
        {photo ? (
          <Image
            src={photo}
            alt={`Photo of ${address}`}
            width={315}
            height={280}
            className={styles.image}
            loading='eager'
          />
        ) : (
          <div className={styles.imageFallback} role="img" aria-label="No property photo available">
            No photo available
          </div>
        )}
        <button
          type="button"
          className={styles.favoriteButton}
          aria-label={
            isFavorite
              ? `Remove ${address} from favorites`
              : `Save ${address} to favorites`
          }
          aria-pressed={isFavorite}
          onClick={() => onFavoriteToggle?.(property.mlsId)}
        >
          <Image
            src={isFavorite ? "/heart-fill.svg" : "/heart-stroke.svg"}
            alt=""
            aria-hidden="true"
            width={47}
            height={47}
          />
        </button>
      </div>

      <div className={styles.content}>
        <p className={styles.details}>
          {property.property?.bedrooms ?? 0} BR |{" "}
          {formatBaths(
            property.property?.bathsFull,
            property.property?.bathsHalf,
          )}{" "}
          Bath |{" "}
          {formatArea(property.property?.area)}
        </p>
        <h2 className={styles.price}>{formatCurrency(property.listPrice)}</h2>
        <address className={styles.address}>{address}</address>
        <p className={styles.listedDate}>
          Listed:{" "}
          {property.listDate ? (
            <time dateTime={property.listDate}>{listingDate}</time>
          ) : (
            listingDate
          )}
        </p>
      </div>
    </article>
  );
}
