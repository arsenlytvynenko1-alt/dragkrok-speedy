export type Locale = 'sv' | 'en';

export type Fuel = 'Bensin' | 'Diesel' | 'El' | 'Hybrid' | 'Etanol';

export type Vehicle = {
  make: string;
  model: string;
  year: number;
  fuel: Fuel;
  towingCapacityKg: number;
  silhouetteUrl: string | null;
  compatibleProductIds: string[];
};

export type ProductType = 'fast' | 'avtagbar' | 'elektrisk';
export type Brand = 'Westfalia' | 'Brink' | 'Thule' | 'Bosal';

export type Product = {
  id: string;
  brand: Brand;
  type: ProductType;
  modelCode: string;
  compatibleVehicles: {
    make: string;
    models: string[];
    yearFrom: number;
    yearTo: number;
  }[];
  priceComponents: {
    hardware: number;
    elsats: number;
    montering: number;
  };
  competitorTotal: number;
  ourTotal: number;
  warrantyYears: number;
  inStock: boolean;
  leadTimeDays: number;
  imageUrl: string;
};

export type LookupSuccess = {
  ok: true;
  regnr: string;
  vehicle: Vehicle;
};

export type LookupError = {
  ok: false;
  error: 'INVALID_REGNR' | 'NOT_FOUND' | 'API_DOWN';
};

export type LookupResponse = LookupSuccess | LookupError;

export type PaymentMethod = 'klarna' | 'swish' | 'card';

export type Booking = {
  id: string;
  regnr: string;
  productId: string;
  slotStart: string;
  slotEnd: string;
  customer: {
    firstName: string;
    lastName: string;
    phone: string;
    email: string;
    message?: string;
  };
  depositSek: number;
  payment: {
    provider: PaymentMethod;
    providerRef: string;
    status: 'pending' | 'paid' | 'failed';
  };
  status: 'pending' | 'paid' | 'cancelled' | 'completed';
  locale: Locale;
  createdAt: string;
};
