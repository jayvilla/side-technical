import { fireEvent, render, screen } from "@testing-library/react";
import { PropertyCard } from "@/components/PropertyCard";
import type { Property } from "@/types/property";

const property: Property = {
  mlsId: 12345,
  listPrice: 233000,
  listDate: "2020-12-13T12:00:00.000Z",
  photos: ["https://photos.simplyrets.com/photo.jpg"],
  property: {
    bedrooms: 3,
    bathsFull: 2,
    bathsHalf: 1,
    area: 2991,
  },
  address: {
    streetNumber: "839",
    streetName: "WEST MAJESTY STREET PATH",
    unit: "1765",
    city: "OAK RIDGE",
    state: "Texas",
  },
};

describe("PropertyCard", () => {
  it("renders the key property information", () => {
    render(<PropertyCard property={property} />);

    expect(
      screen.getByRole("article", {
        name: /property listing 839 west majesty street path #1765, oak ridge, tx/i,
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("img", {
        name: /photo of 839 west majesty street path #1765, oak ridge, tx/i,
      }),
    ).toBeInTheDocument();
    expect(screen.getByText("3 BR | 2.5 Bath | 2991 Sq Ft")).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "$233,000" }),
    ).toBeInTheDocument();
    expect(
      screen.getByText("839 West Majesty Street Path #1765, Oak Ridge, TX"),
    ).toBeInTheDocument();
    expect(screen.getByText("12/13/20")).toBeInTheDocument();
  });

  it("exposes favorite state and toggles with the property mlsId", () => {
    const onFavoriteToggle = jest.fn();

    render(
      <PropertyCard
        property={property}
        isFavorite
        onFavoriteToggle={onFavoriteToggle}
      />,
    );

    const favoriteButton = screen.getByRole("button", {
      name: /remove 839 west majesty street path #1765, oak ridge, tx from favorites/i,
    });

    expect(favoriteButton).toHaveAttribute("aria-pressed", "true");

    fireEvent.click(favoriteButton);

    expect(onFavoriteToggle).toHaveBeenCalledWith(12345);
  });

  it("renders accessible fallback copy when the photo is missing", () => {
    render(<PropertyCard property={{ ...property, photos: [] }} />);

    expect(
      screen.getByRole("img", { name: "No property photo available" }),
    ).toBeInTheDocument();
  });
});
