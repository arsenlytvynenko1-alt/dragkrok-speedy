// In-memory booking store for MVP. Replace with Neon Postgres later.
import type { Booking } from './types';

const store = new Map<string, Booking>();

export function saveBooking(b: Booking): void {
  store.set(b.id, b);
}

export function getBooking(id: string): Booking | undefined {
  return store.get(id);
}

export function listBookings(): Booking[] {
  return Array.from(store.values());
}
