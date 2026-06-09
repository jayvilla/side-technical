import type { PropertyAddress } from "@/types/property";

const STATE_ABBREVIATIONS: Record<string, string> = {
  alabama: "AL",
  alaska: "AK",
  arizona: "AZ",
  arkansas: "AR",
  california: "CA",
  colorado: "CO",
  connecticut: "CT",
  delaware: "DE",
  florida: "FL",
  georgia: "GA",
  hawaii: "HI",
  idaho: "ID",
  illinois: "IL",
  indiana: "IN",
  iowa: "IA",
  kansas: "KS",
  kentucky: "KY",
  louisiana: "LA",
  maine: "ME",
  maryland: "MD",
  massachusetts: "MA",
  michigan: "MI",
  minnesota: "MN",
  mississippi: "MS",
  missouri: "MO",
  montana: "MT",
  nebraska: "NE",
  nevada: "NV",
  "new hampshire": "NH",
  "new jersey": "NJ",
  "new mexico": "NM",
  "new york": "NY",
  "north carolina": "NC",
  "north dakota": "ND",
  ohio: "OH",
  oklahoma: "OK",
  oregon: "OR",
  pennsylvania: "PA",
  "rhode island": "RI",
  "south carolina": "SC",
  "south dakota": "SD",
  tennessee: "TN",
  texas: "TX",
  utah: "UT",
  vermont: "VT",
  virginia: "VA",
  washington: "WA",
  "west virginia": "WV",
  wisconsin: "WI",
  wyoming: "WY",
};

function toTitleCase(value: string): string {
  return value
    .toLowerCase()
    .replace(/\b[a-z]/g, (letter) => letter.toUpperCase());
}

export function formatBaths(full = 0, half = 0): string {
  return (full + half * 0.5).toLocaleString("en-US", {
    maximumFractionDigits: 1,
  });
}

export function formatArea(area?: number): string {
  if (!area) {
    return "Area unavailable";
  }

  return `${area} Sq Ft`;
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
    ? STATE_ABBREVIATIONS[address.state.toLowerCase()] ??
      toTitleCase(address.state)
    : undefined;
  const unit = address.unit ? `#${address.unit.replace(/^#/, "")}` : undefined;
  const formattedStreet = [street ? toTitleCase(street) : undefined, unit]
    .filter(Boolean)
    .join(" ");
  const formattedCity = address.city ? toTitleCase(address.city) : undefined;

  return (
    [formattedStreet, formattedCity, state].filter(Boolean).join(", ") ||
    "Address unavailable"
  );
}
