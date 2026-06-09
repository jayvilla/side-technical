import type { PropertyAddress } from "@/types/property";

const STATE_ABBREVIATIONS: Record<string, string> = {
  california: "CA",
  texas: "TX",
};

export function formatBaths(full = 0, half = 0): string {
  return (full + half * 0.5).toLocaleString("en-US", {
    maximumFractionDigits: 1,
  });
}

export function formatArea(area?: number): string {
  if (!area) {
    return "Area unavailable";
  }

  return `${area.toLocaleString("en-US")} Sq Ft`;
}

export function formatCurrency(value?: number): string {
  if (!value) {
    return "Price unavailable";
  }

  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
}

export function formatCompactPrice(value?: number): string {
  if (!value) {
    return "N/A";
  }

  if (value >= 1_000_000) {
    return `${(value / 1_000_000).toLocaleString("en-US", {
      maximumFractionDigits: 1,
    })}M`;
  }

  return `${Math.round(value / 1_000).toLocaleString("en-US")}K`;
}

export function formatListingDate(value?: string): string {
  if (!value) {
    return "Date unavailable";
  }

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "Date unavailable";
  }

  return new Intl.DateTimeFormat("en-US", {
    month: "2-digit",
    day: "2-digit",
    year: "2-digit",
  }).format(date);
}

export function formatAddress(address?: PropertyAddress): string {
  if (!address) {
    return "Address unavailable";
  }

  const street = [address.streetNumber, address.streetName]
    .filter(Boolean)
    .join(" ");
  const state = address.state
    ? STATE_ABBREVIATIONS[address.state.toLowerCase()] ?? address.state
    : undefined;

  return [street, address.city, state].filter(Boolean).join(", ") || "Address unavailable";
}
