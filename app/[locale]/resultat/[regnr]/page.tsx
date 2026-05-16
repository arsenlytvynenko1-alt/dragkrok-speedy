import { getTranslations, setRequestLocale } from 'next-intl/server';
import Link from 'next/link';
import { lookupVehicle } from '@/lib/lookup';
import { getProductsByIds } from '@/lib/products';
import VehicleCard from '@/components/result/VehicleCard';
import ProductCard from '@/components/result/ProductCard';
import type { Locale } from '@/lib/i18n';

export default async function ResultPage({
  params,
}: {
  params: Promise<{ locale: Locale; regnr: string }>;
}) {
  const { locale, regnr } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('result');
  const tn = await getTranslations('nav');

  const result = await lookupVehicle(regnr);

  if (!result.ok) {
    return (
      <div className="bg-ink text-white min-h-[70vh] flex items-center">
        <div className="max-w-3xl mx-auto px-5 py-20 text-center">
          <p className="h-bebas text-speedy tracking-[0.4em] mb-3">FEL</p>
          <h1 className="h-archivo text-5xl lg:text-7xl mb-4">
            {result.error === 'INVALID_REGNR' ? 'OGILTIGT REGNUMMER' : 'BILEN HITTADES INTE'}
          </h1>
          <p className="text-white/70 mb-8 text-lg">{t('noProducts')}</p>
          <Link
            href={`/${locale}`}
            className="inline-block bg-speedy hover:bg-speedy-dark text-white font-bold uppercase tracking-wider rounded-full px-6 py-3"
          >
            {t('back')}
          </Link>
        </div>
      </div>
    );
  }

  const products = getProductsByIds(result.vehicle.compatibleProductIds);

  return (
    <>
      {/* HEADER STRIP */}
      <section className="bg-paper border-b border-ink/5">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 py-8">
          <Link
            href={`/${locale}`}
            className="inline-block text-sm font-bold uppercase tracking-wider text-mute hover:text-speedy mb-6"
          >
            {t('back')}
          </Link>
          <p className="h-bebas text-speedy text-base tracking-[0.4em] mb-2">{t('vehicleHeading')}</p>
          <VehicleCard regnr={result.regnr} vehicle={result.vehicle} />
        </div>
      </section>

      {/* PRODUCTS */}
      <section className="bg-paper py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <h2 className="h-archivo text-4xl lg:text-6xl text-ink mb-10">
            {t('compatibleHeading')}
          </h2>

          {products.length === 0 ? (
            <div className="bg-white rounded-card p-10 text-center">
              <p className="text-mute mb-4 text-lg">{t('noProducts')}</p>
              <a
                href="tel:+46165423828"
                className="inline-block bg-speedy text-white font-bold uppercase tracking-wider rounded-full px-6 py-3"
              >
                {tn('phone')}
              </a>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
              {products.map((p) => (
                <ProductCard key={p.id} product={p} regnr={result.regnr} locale={locale} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* HELP CTA */}
      <section className="bg-ink text-white py-20">
        <div className="max-w-4xl mx-auto px-5 lg:px-8 text-center">
          <p className="h-bebas text-speedy tracking-[0.4em] mb-3">{t('notSure')}</p>
          <h2 className="h-archivo text-4xl lg:text-6xl mb-8">RING OSS DIREKT</h2>
          <a
            href="tel:+46165423828"
            className="inline-flex items-center gap-2 bg-speedy hover:bg-speedy-dark text-white font-bold uppercase tracking-wider rounded-full px-8 py-4 shadow-cta"
          >
            {t('callUs')}
          </a>
        </div>
      </section>
    </>
  );
}
