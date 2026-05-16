import type { Product } from './types';
import productsData from '../data/products.json';

const products = productsData as Product[];

export function getAllProducts(): Product[] {
  return products;
}

export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}

export function getProductsByIds(ids: string[]): Product[] {
  return ids.map((id) => products.find((p) => p.id === id)).filter(Boolean) as Product[];
}

export function getProductsForVehicle(make: string, model: string, year: number): Product[] {
  return products.filter((p) =>
    p.compatibleVehicles.some(
      (v) =>
        v.make === make &&
        v.models.includes(model) &&
        year >= v.yearFrom &&
        year <= v.yearTo
    )
  );
}
