import {
  formatAddress,
  formatArea,
  formatBaths,
  formatCompactPrice,
  formatCurrency,
  formatListingDate,
} from "@/lib/formatters";

describe("formatters", () => {
  it("formats listing details for display", () => {
    expect(formatCurrency(233000)).toBe("$233,000");
    expect(formatCompactPrice(233000)).toBe("233K");
    expect(formatBaths(2, 1)).toBe("2.5");
    expect(formatArea(2991)).toBe("2991 Sq Ft");
    expect(formatListingDate("2020-12-13T12:00:00.000Z")).toBe("12/13/20");
  });

  it("formats structured addresses in title case with unit and state abbreviation", () => {
    expect(
      formatAddress({
        streetNumber: "839",
        streetName: "WEST MAJESTY STREET PATH",
        unit: "1765",
        city: "OAK RIDGE",
        state: "Texas",
      }),
    ).toBe("839 West Majesty Street Path #1765, Oak Ridge, TX");
  });

  it("returns fallback copy for missing values", () => {
    expect(formatCurrency()).toBe("Price unavailable");
    expect(formatCompactPrice()).toBe("N/A");
    expect(formatArea()).toBe("Area unavailable");
    expect(formatListingDate("not-a-date")).toBe("Date unavailable");
    expect(formatAddress()).toBe("Address unavailable");
  });
});
