import { getTranslations, setRequestLocale } from 'next-intl/server';
import Link from 'next/link';
import { getAllProducts } from '@/lib/products';
import { formatSek } from '@/lib/format';
import type { Product } from '@/lib/types';
import type { Locale as L } from '@/lib/i18n';

const TYPE_IMAGES: Record<Product['type'], string> = {
  fast: 'https://images.unsplash.com/photo-1581235720704-06d3acfcb36f?auto=format&fit=crop&q=80&w=900',
  avtagbar: 'https://images.unsplash.com/photo-1486754735734-325b5831c3ad?auto=format&fit=crop&q=80&w=900',
  elektrisk: 'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?auto=format&fit=crop&q=80&w=900',
};

export default async function CatalogPage({ params }: { params: Promise<{ locale: L }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('catalog');
  const tr = await getTranslations('result');

  const products = getAllProducts();

  return (
    <section className="bg-paper min-h-screen">
      <div className="max-w-7xl mx-auto px-5 lg:px-8 py-16 lg:py-24">
        <p className="h-bebas text-speedy text-base tracking-[0.4em] mb-3">
          {locale === 'sv' ? 'SORTIMENT' : 'CATALOGUE'}
        </p>
        <h1 className="h-archivo text-5xl lg:text-7xl text-ink mb-3">{t('title')}</h1>
        <p className="text-mute text-lg mb-12 max-w-xl">{t('subtitle')}</p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {products.map((p) => (
            <Link
              key={p.id}
              href={`/${locale}/boka/${p.id}`}
              className="card-tilt group bg-white rounded-card overflow-hidden shadow-card border border-ink/5"
            >
              <div className="aspect-[4/3] bg-ink overflow-hidden relative">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={TYPE_IMAGES[p.type]}
                  alt={p.modelCode}
                  className="w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute top-3 left-3 bg-white text-ink text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-full">
                  {p.brand}
                </div>
                <div className="absolute bottom-3 left-3 h-archivo text-white text-3xl">
                  {p.type === 'fast' ? 'FAST' : p.type === 'avtagbar' ? 'AVTAGBAR' : 'ELEKTRISK'}
                </div>
              </div>
              <div className="p-5">
                <div className="text-xs text-mute mb-2">
                  {p.compatibleVehicles[0].make} {p.compatibleVehicles[0].models[0]} ·{' '}
                  {p.compatibleVehicles[0].yearFrom}–{p.compatibleVehicles[0].yearTo}
                </div>
                <div className="flex items-baseline justify-between">
                  <span className="h-archivo text-2xl text-ink">{formatSek(p.ourTotal)}</span>
                  <span className="text-xs line-through text-mute">{formatSek(p.competitorTotal)}</span>
                </div>
                <div className="mt-2 inline-flex items-center gap-1 bg-speedy/10 text-speedy text-[10px] font-bold rounded-full px-2 py-0.5">
                  ↓ 300 kr vs Dragkrokexperten
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
