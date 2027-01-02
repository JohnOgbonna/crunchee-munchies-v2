export interface Location {
    address: string;
    googleMapsLink: string;
  }
  
  export interface Seller {
    title: string;
    link: string;
    images: string[];
    locations: Location[];
  }
  
  export interface WhereToFindUsContent {
    title: string;
    premiumSellers: {
      title: string;
      description: string;
      sellers: Seller[];
    };
    supplyTo: {
      title: string;
      description: string;
      sellers: Seller[];
    };
  }