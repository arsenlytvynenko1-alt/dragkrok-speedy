import Link from 'next/link';
import { useTranslations } from 'next-intl';
import type { Product } from '@/lib/types';
import type { Locale } from '@/lib/i18n';
import { formatSek } from '@/lib/format';

const TYPE_IMAGES: Record<Product['type'], string> = {
  fast: 'https://images.unsplash.com/photo-1581235720704-06d3acfcb36f?auto=format&fit=crop&q=80&w=900',
  avtagbar: 'https://images.unsplash.com/photo-1486754735734-325b5831c3ad?auto=format&fit=crop&q=80&w=900',
  elektrisk: 'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?auto=format&fit=crop&q=80&w=900',
};

const TYPE_LABEL_UPPER: Record<Product['type'], string> = {
  fast: 'FAST',
  avtagbar: 'AVTAGBAR',
  elektrisk: 'ELEKTRISK',
};

export default function ProductCard({
  product,
  regnr,
  locale,
}: {
  product: Product;
  regnr: string;
  locale: Locale;
}) {
  const t = useTranslations('result');
  const typeLabel = t(product.type);
  const typeDesc = t(`${product.type}Desc` as 'fastDesc' | 'avtagbarDesc' | 'elektriskDesc');
  const dark = product.type === 'elektrisk';

  return (
    <article
      className={`card-tilt group rounded-card overflow-hidden flex flex-col shadow-card ${
        dark ? 'bg-ink text-white' : 'bg-white border border-ink/5'
      }`}
    >
      <div className="aspect-[4/3] bg-ink relative overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={TYPE_IMAGES[product.type]}
          alt={`${product.brand} ${typeLabel}`}
          className="w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-700"
        />
        <div
          className={`absolute top-4 left-4 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full ${
            dark ? 'bg-speedy text-white' : 'bg-white text-ink'
          }`}
        >
          {product.brand}
        </div>
        <div className="absolute bottom-4 left-4 h-archivo text-white text-4xl">
          {TYPE_LABEL_UPPER[product.type]}
        </div>
      </div>

      <div className="p-6 flex flex-col flex-1">
        <p className={`text-sm mb-4 ${dark ? 'text-white/70' : 'text-mute'}`}>{typeDesc}</p>

        <dl className={`text-sm space-y-1 border-t ${dark ? 'border-white/10' : 'border-ink/10'} pt-3`}>
          <Row label={t('hardware')} value={formatSek(product.priceComponents.hardware)} dark={dark} />
          <Row label={t('elsats')} value={formatSek(product.priceComponents.elsats)} dark={dark} />
          <Row label={t('montering')} value={formatSek(product.priceComponents.montering)} dark={dark} />
        </dl>

        <div className={`mt-4 rounded-2xl p-4 ${dark ? 'bg-white/5' : 'bg-paper'}`}>
          <div className="flex items-center justify-between text-xs">
            <span className={dark ? 'text-white/50' : 'text-mute'}>{t('competitorPrice')}</span>
            <span className={`line-through ${dark ? 'text-white/50' : 'text-mute'}`}>
              {formatSek(product.competitorTotal)}
            </span>
          </div>
          <div className="flex items-baseline justify-between mt-2">
            <span className="text-xs uppercase tracking-wider font-bold opacity-70">{t('total')}</span>
            <span className="h-archivo text-4xl">{formatSek(product.ourTotal)}</span>
          </div>
          <div className="mt-2 inline-flex items-center gap-1 bg-speedy text-white text-xs font-bold rounded-full px-3 py-1">
            ↓ {t('savings')}
          </div>
        </div>

        <Link
          href={`/${locale}/boka/${product.id}?regnr=${encodeURIComponent(regnr)}`}
          className={`mt-5 block text-center font-bold uppercase tracking-wider rounded-xl py-3 transition-colors ${
            dark ? 'bg-speedy text-white hover:bg-speedy-dark' : 'bg-ink text-white hover:bg-speedy'
          }`}
        >
          {t('bookCta')} →
        </Link>

        <p className={`text-xs text-center mt-3 ${dark ? 'text-white/50' : 'text-mute'}`}>
          {t('leadTime')} {product.leadTimeDays} {t('days')} · {t('warranty')}
        </p>
      </div>
    </article>
  );
}

function Row({ label, value, dark }: { label: string; value: string; dark: boolean }) {
  return (
    <div className="flex justify-between">
      <dt className={dark ? 'text-white/60' : 'text-mute'}>{label}</dt>
      <dd className={dark ? 'text-white' : 'text-ink'}>{value}</dd>
    </div>
  );
}
