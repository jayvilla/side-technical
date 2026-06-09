import type { Property } from "@/types/property";

const SIMPLY_RETS_PROPERTIES_URL = "https://api.simplyrets.com/properties";

// For the sake of this assignment, leaving auth credentials here rather than in .env
const SIMPLY_RETS_TEST_AUTH_HEADER = "Basic c2ltcGx5cmV0czpzaW1wbHlyZXRz";

export async function fetchProperties(): Promise<Property[]> {
  const response = await fetch(SIMPLY_RETS_PROPERTIES_URL, {
    headers: {
      Authorization: SIMPLY_RETS_TEST_AUTH_HEADER,
    },
  });

  if (!response.ok) {
    throw new Error("Unable to fetch property listings.");
  }

  return (await response.json()) as Property[];
}
