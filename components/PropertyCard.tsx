import {
  formatArea,
  formatBaths,
  formatCurrency,
  formatListingDate,
} from "@/lib/formatters";
import type { Property } from "@/types/property";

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
  const address = property.address?.full ?? "Address unavailable";
  const photo = property.photos?.[0];

  return (
    <article>
      {photo ? <img src={photo} alt={address} /> : null}
      <div>
        <p>{formatCurrency(property.listPrice)}</p>
        <p>
          {property.bedrooms ?? 0} beds ·{" "}
          {formatBaths(property.bathsFull, property.bathsHalf)} baths ·{" "}
          {formatArea(property.property?.area)}
        </p>
        <p>{address}</p>
        <p>{formatListingDate(property.listDate)}</p>
      </div>
      <button
        type="button"
        aria-label={
          isFavorite ? "Remove property from favorites" : "Save property"
        }
        aria-pressed={isFavorite}
        onClick={() => onFavoriteToggle?.(property.mlsId)}
      >
        {isFavorite ? "Favorited" : "Favorite"}
      </button>
    </article>
  );
}
