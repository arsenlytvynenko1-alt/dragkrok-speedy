import { NextResponse } from 'next/server';
import { lookupVehicle } from '@/lib/lookup';
import { getProductsByIds } from '@/lib/products';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const regnr = String(body?.regnr ?? '');
    const result = await lookupVehicle(regnr);

    if (!result.ok) {
      const code = result.error === 'INVALID_REGNR' ? 400 : result.error === 'NOT_FOUND' ? 404 : 502;
      return NextResponse.json(result, { status: code });
    }

    const products = getProductsByIds(result.vehicle.compatibleProductIds);
    return NextResponse.json({
      ok: true,
      regnr: result.regnr,
      vehicle: result.vehicle,
      products,
    });
  } catch {
    return NextResponse.json({ ok: false, error: 'API_DOWN' }, { status: 502 });
  }
}
