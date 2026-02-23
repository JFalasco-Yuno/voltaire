export interface Currency {
  code: string;
  symbol: string;
  name: string;
  flag: string;
  midMarketRate: number;
  markupRate: number;
  customerRate: number;
}

export interface PaymentMethod {
  id: string;
  name: string;
  description: string;
  isPopular: boolean;
}

export interface Country {
  code: string;
  name: string;
  flag: string;
  currencyCode: string;
  paymentMethods: PaymentMethod[];
}

export interface TravelPackage {
  id: string;
  name: string;
  destination: string;
  duration: string;
  highlights: string[];
  basePriceEUR: number;
  imageUrl: string;
}
