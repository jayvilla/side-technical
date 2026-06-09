export interface PropertyAddress {
  full?: string;
  streetNumber?: string;
  streetName?: string;
  city?: string;
  state?: string;
  postalCode?: string;
}

export interface PropertyGeo {
  lat?: number;
  lng?: number;
}

export interface PropertyDetails {
  area?: number;
}

export interface Property {
  mlsId: number;
  bedrooms?: number;
  bathsFull?: number;
  bathsHalf?: number;
  property?: PropertyDetails;
  listPrice?: number;
  listDate?: string;
  photos?: string[];
  address?: PropertyAddress;
  geo?: PropertyGeo;
}
