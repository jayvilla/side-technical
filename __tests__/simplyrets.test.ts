import { fetchProperties } from "@/lib/simplyrets";

const originalFetch = global.fetch;

describe("fetchProperties", () => {
  afterEach(() => {
    if (originalFetch) {
      Object.defineProperty(global, "fetch", {
        configurable: true,
        writable: true,
        value: originalFetch,
      });
    } else {
      delete (global as typeof globalThis & { fetch?: typeof fetch }).fetch;
    }
  });

  it("requests SimplyRETS properties and snapshots the API shape used by the app", async () => {
    const apiResponse = [
      {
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
        geo: {
          lat: 29.7604,
          lng: -95.3698,
        },
      },
    ];
    const fetchMock = jest.fn().mockResolvedValue({
      ok: true,
      json: async () => apiResponse,
    });

    Object.defineProperty(global, "fetch", {
      configurable: true,
      writable: true,
      value: fetchMock,
    });

    const properties = await fetchProperties();

    expect(fetchMock).toHaveBeenCalledWith("https://api.simplyrets.com/properties", {
      headers: {
        Authorization: "Basic c2ltcGx5cmV0czpzaW1wbHlyZXRz",
      },
    });
    expect(properties).toMatchInlineSnapshot(`
[
  {
    "address": {
      "city": "OAK RIDGE",
      "state": "Texas",
      "streetName": "WEST MAJESTY STREET PATH",
      "streetNumber": "839",
      "unit": "1765",
    },
    "geo": {
      "lat": 29.7604,
      "lng": -95.3698,
    },
    "listDate": "2020-12-13T12:00:00.000Z",
    "listPrice": 233000,
    "mlsId": 12345,
    "photos": [
      "https://photos.simplyrets.com/photo.jpg",
    ],
    "property": {
      "area": 2991,
      "bathsFull": 2,
      "bathsHalf": 1,
      "bedrooms": 3,
    },
  },
]
`);
  });
});
