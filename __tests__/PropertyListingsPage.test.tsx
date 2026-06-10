import { act, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { PropertyListingsPage } from "@/components/PropertyListingsPage";
import { fetchProperties } from "@/lib/simplyrets";
import {
  PROPERTY_LISTINGS_CACHE_KEY,
  cacheProperties,
  saveFavoritePropertyIds,
} from "@/lib/storage";
import type { Property } from "@/types/property";

jest.mock("@/lib/simplyrets", () => ({
  fetchProperties: jest.fn(),
}));

jest.mock("@/components/PropertyMap", () => {
  function MockPropertyMap({
    properties,
    onBoundsChange,
  }: {
    properties: Array<{ mlsId: number }>;
    onBoundsChange?: (bounds: {
      north: number;
      south: number;
      east: number;
      west: number;
    }) => void;
  }) {
    return (
      <section aria-label="Property map">
        <p data-testid="map-property-count">{properties.length}</p>
        <button
          type="button"
          onClick={() =>
            onBoundsChange?.({
              north: 40,
              south: 30,
              east: -90,
              west: -100,
            })
          }
        >
          Apply test map bounds
        </button>
      </section>
    );
  }

  return {
    PropertyMap: MockPropertyMap,
  };
});

const fetchPropertiesMock = fetchProperties as jest.MockedFunction<
  typeof fetchProperties
>;

function createProperty({
  mlsId,
  streetName,
  listPrice,
  lat,
  lng,
}: {
  mlsId: number;
  streetName: string;
  listPrice: number;
  lat: number;
  lng: number;
}): Property {
  return {
    mlsId,
    listPrice,
    listDate: "2020-12-13T12:00:00.000Z",
    photos: [`https://photos.simplyrets.com/${mlsId}.jpg`],
    property: {
      bedrooms: 3,
      bathsFull: 2,
      bathsHalf: 1,
      area: 2991,
    },
    address: {
      streetNumber: `${mlsId}`,
      streetName,
      city: "OAK RIDGE",
      state: "Texas",
    },
    geo: {
      lat,
      lng,
    },
  };
}

describe("PropertyListingsPage", () => {
  beforeEach(() => {
    window.localStorage.clear();
    jest.clearAllMocks();
  });

  it("renders cached listings first, hydrates favorites, and refreshes the cache with fresh API data", async () => {
    const cachedProperty = createProperty({
      mlsId: 101,
      streetName: "CACHED STREET",
      listPrice: 111000,
      lat: 35,
      lng: -95,
    });
    const freshProperty = createProperty({
      mlsId: 101,
      streetName: "FRESH STREET",
      listPrice: 222000,
      lat: 35,
      lng: -95,
    });
    let resolveFetch: (properties: Property[]) => void = () => {};

    cacheProperties([cachedProperty]);
    saveFavoritePropertyIds([cachedProperty.mlsId]);
    fetchPropertiesMock.mockReturnValue(
      new Promise<Property[]>((resolve) => {
        resolveFetch = resolve;
      }),
    );

    render(<PropertyListingsPage />);

    expect(await screen.findByText("$111,000")).toBeInTheDocument();
    expect(screen.getByText("Refreshing listings")).toBeInTheDocument();
    expect(
      screen.getByRole("button", {
        name: /remove 101 cached street, oak ridge, tx from favorites/i,
      }),
    ).toHaveAttribute("aria-pressed", "true");

    await act(async () => {
      resolveFetch([freshProperty]);
    });

    expect(await screen.findByText("$222,000")).toBeInTheDocument();
    expect(screen.queryByText("$111,000")).not.toBeInTheDocument();
    expect(
      window.localStorage.getItem(PROPERTY_LISTINGS_CACHE_KEY),
    ).toContain("FRESH STREET");
  });

  it("renders loading and empty states for an empty successful response", async () => {
    fetchPropertiesMock.mockResolvedValue([]);

    render(<PropertyListingsPage />);

    expect(screen.getByText("Loading listings")).toBeInTheDocument();
    expect(
      await screen.findByText("No properties found"),
    ).toBeInTheDocument();
    expect(
      screen.getByText("Try again later or adjust the map area."),
    ).toBeInTheDocument();
  });

  it("filters visible listings when the mocked map reports new bounds", async () => {
    const insideBounds = createProperty({
      mlsId: 201,
      streetName: "INSIDE STREET",
      listPrice: 201000,
      lat: 35,
      lng: -95,
    });
    const outsideBounds = createProperty({
      mlsId: 202,
      streetName: "OUTSIDE STREET",
      listPrice: 202000,
      lat: 45,
      lng: -95,
    });

    fetchPropertiesMock.mockResolvedValue([insideBounds, outsideBounds]);

    render(<PropertyListingsPage />);

    expect(await screen.findByText("$201,000")).toBeInTheDocument();
    expect(screen.getByText("$202,000")).toBeInTheDocument();
    expect(screen.getByTestId("map-property-count")).toHaveTextContent("2");

    fireEvent.click(
      screen.getByRole("button", { name: "Apply test map bounds" }),
    );

    expect(screen.getByText("$201,000")).toBeInTheDocument();
    await waitFor(() => {
      expect(screen.queryByText("$202,000")).not.toBeInTheDocument();
    });
  });

  it("renders a retryable error state and disables retry while the request is in flight", async () => {
    let resolveRetry: (properties: Property[]) => void = () => {};
    const recoveredProperty = createProperty({
      mlsId: 301,
      streetName: "RECOVERED STREET",
      listPrice: 301000,
      lat: 35,
      lng: -95,
    });

    fetchPropertiesMock
      .mockRejectedValueOnce(new Error("Network unavailable"))
      .mockReturnValueOnce(
        new Promise<Property[]>((resolve) => {
          resolveRetry = resolve;
        }),
      );

    render(<PropertyListingsPage />);

    expect(await screen.findByRole("alert")).toHaveTextContent(
      "We could not load the latest property listings.",
    );
    expect(screen.queryByText("No properties found")).not.toBeInTheDocument();

    const retryButton = screen.getByRole("button", { name: "Try again" });
    fireEvent.click(retryButton);

    expect(fetchPropertiesMock).toHaveBeenCalledTimes(2);
    expect(
      screen.getByRole("button", { name: "Retrying..." }),
    ).toBeDisabled();

    await act(async () => {
      resolveRetry([recoveredProperty]);
    });

    expect(await screen.findByText("$301,000")).toBeInTheDocument();
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  });
});
