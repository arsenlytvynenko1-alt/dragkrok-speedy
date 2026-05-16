import type { Vehicle, LookupResponse } from '../types';
import { isValidRegnr, normalizeRegnr } from '../validation';
import vehiclesData from '../../data/mock-vehicles.json';

const vehicles = vehiclesData as Record<string, Vehicle>;

// Fallback list — for any regnr not in the seed map we return one of these,
// so the demo "just works" for whatever number the user types.
const FALLBACK_KEYS = ['ABC123', 'GHI789', 'PQR678', 'MNO345', 'ZAB567'];

function pickFallback(seed: string): Vehicle {
  let hash = 0;
  for (let i = 0; i < seed.length; i++) hash = (hash * 31 + seed.charCodeAt(i)) >>> 0;
  const key = FALLBACK_KEYS[hash % FALLBACK_KEYS.length];
  return vehicles[key];
}

export async function lookupMock(rawRegnr: string): Promise<LookupResponse> {
  await new Promise((r) => setTimeout(r, 350)); // simulate latency

  if (!isValidRegnr(rawRegnr)) {
    return { ok: false, error: 'INVALID_REGNR' };
  }

  const regnr = normalizeRegnr(rawRegnr);
  const vehicle = vehicles[regnr] ?? pickFallback(regnr);

  return { ok: true, regnr, vehicle };
}
