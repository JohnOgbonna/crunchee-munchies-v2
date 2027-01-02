export interface Location {
    address: string;
    googleMapsLink: string;
  }
  
  export interface Seller {
    title: string;
    link: string;
    linkLabel: string;
    images: string[];
    locations: Location[];
  }
  
  export interface WhereToFindUsContent {
    eyebrow: string;
    title: string;
    description: string;
    directionsLabel: string;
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
    orderOnline: {
      title: string;
      description: string;
      label: string;
      href: string;
    };
  }