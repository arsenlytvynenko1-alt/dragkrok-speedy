import { NextResponse } from 'next/server';
import { saveBooking } from '@/lib/bookings-store';
import { getProductById } from '@/lib/products';
import { isValidEmail, isValidPhone, isValidRegnr, normalizeRegnr } from '@/lib/validation';
import type { Booking, PaymentMethod } from '@/lib/types';
import { randomUUID } from 'node:crypto';

const DEPOSIT_SEK = 990;

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const regnr = normalizeRegnr(String(body?.regnr ?? ''));
    const productId = String(body?.productId ?? '');
    const slotStart = String(body?.slotStart ?? '');
    const slotEnd = String(body?.slotEnd ?? '');
    const method = String(body?.method ?? '') as PaymentMethod;
    const customer = body?.customer ?? {};
    const locale = (body?.locale === 'en' ? 'en' : 'sv') as 'sv' | 'en';

    if (!isValidRegnr(regnr)) {
      return NextResponse.json({ ok: false, error: 'INVALID_REGNR' }, { status: 400 });
    }
    const product = getProductById(productId);
    if (!product) {
      return NextResponse.json({ ok: false, error: 'PRODUCT_NOT_FOUND' }, { status: 404 });
    }
    if (!slotStart || !slotEnd) {
      return NextResponse.json({ ok: false, error: 'SLOT_REQUIRED' }, { status: 400 });
    }
    if (!customer.firstName || !customer.lastName) {
      return NextResponse.json({ ok: false, error: 'NAME_REQUIRED' }, { status: 400 });
    }
    if (!isValidPhone(String(customer.phone ?? ''))) {
      return NextResponse.json({ ok: false, error: 'PHONE_INVALID' }, { status: 400 });
    }
    if (!isValidEmail(String(customer.email ?? ''))) {
      return NextResponse.json({ ok: false, error: 'EMAIL_INVALID' }, { status: 400 });
    }
    if (!['klarna', 'swish', 'card'].includes(method)) {
      return NextResponse.json({ ok: false, error: 'METHOD_INVALID' }, { status: 400 });
    }

    // MVP: payment is stubbed. In production replace with real Klarna / Swish / Stripe call.
    await new Promise((r) => setTimeout(r, 600));
    const providerRef = `mock_${method}_${Date.now()}`;

    const booking: Booking = {
      id: randomUUID(),
      regnr,
      productId,
      slotStart,
      slotEnd,
      customer: {
        firstName: String(customer.firstName),
        lastName: String(customer.lastName),
        phone: String(customer.phone),
        email: String(customer.email),
        message: customer.message ? String(customer.message) : undefined,
      },
      depositSek: DEPOSIT_SEK,
      payment: { provider: method, providerRef, status: 'paid' },
      status: 'paid',
      locale,
      createdAt: new Date().toISOString(),
    };

    saveBooking(booking);

    // TODO: send email via Resend, SMS via 46elks
    return NextResponse.json({ ok: true, id: booking.id });
  } catch {
    return NextResponse.json({ ok: false, error: 'SERVER_ERROR' }, { status: 500 });
  }
}
