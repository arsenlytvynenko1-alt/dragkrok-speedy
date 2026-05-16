import type { LookupResponse } from '../types';
import { lookupMock } from './mock';

const provider = process.env.LOOKUP_PROVIDER ?? 'mock';

export async function lookupVehicle(regnr: string): Promise<LookupResponse> {
  switch (provider) {
    case 'mock':
      return lookupMock(regnr);
    // TODO: case 'carinfo': return lookupCarInfo(regnr);
    // TODO: case 'biluppgifter': return lookupBiluppgifter(regnr);
    default:
      return lookupMock(regnr);
  }
}
