import { getTranslations, setRequestLocale } from 'next-intl/server';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getProductById } from '@/lib/products';
import { normalizeRegnr } from '@/lib/validation';
import BookingFlow from '@/components/booking/BookingFlow';
import type { Locale } from '@/lib/i18n';

export default async function BookingPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: Locale; productId: string }>;
  searchParams: Promise<{ regnr?: string }>;
}) {
  const { locale, productId } = await params;
  const { regnr: regnrRaw } = await searchParams;
  setRequestLocale(locale);

  const product = getProductById(productId);
  if (!product) notFound();

  const t = await getTranslations('booking');
  const regnr = normalizeRegnr(regnrRaw ?? '');

  return (
    <section className="bg-paper min-h-screen">
      <div className="max-w-7xl mx-auto px-5 lg:px-8 py-12">
        <Link
          href={regnr ? `/${locale}/resultat/${regnr}` : `/${locale}/dragkrokar`}
          className="inline-block text-xs font-bold uppercase tracking-wider text-mute hover:text-speedy mb-4"
        >
          {t('back')}
        </Link>
        <p className="h-bebas text-speedy text-base tracking-[0.4em] mb-2">
          {locale === 'sv' ? 'BOKNING' : 'BOOKING'}
        </p>
        <h1 className="h-archivo text-5xl lg:text-7xl text-ink mb-10">{t('title')}</h1>
        <BookingFlow product={product} regnr={regnr || 'XXX000'} locale={locale} />
      </div>
    </section>
  );
}
