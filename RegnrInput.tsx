import { getTranslations, setRequestLocale } from 'next-intl/server';
import type { Locale } from '@/lib/i18n';

export default async function WarrantyPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('warranty');

  const covers = t.raw('covers') as string[];
  const notCovers = t.raw('notCovers') as string[];

  return (
    <>
      <section className="bg-ink text-white py-20 lg:py-28">
        <div className="max-w-5xl mx-auto px-5 lg:px-8">
          <p className="h-bebas text-speedy text-base tracking-[0.4em] mb-4">
            {locale === 'sv' ? 'GARANTI' : 'WARRANTY'}
          </p>
          <h1 className="h-archivo text-6xl lg:text-9xl gradient-text mb-6">{t('title')}</h1>
          <p className="text-xl text-white/70 max-w-2xl">{t('intro')}</p>
        </div>
      </section>

      <section className="bg-paper py-20">
        <div className="max-w-5xl mx-auto px-5 lg:px-8 grid md:grid-cols-2 gap-6">
          <div className="bg-white rounded-card p-7 shadow-card border-l-4 border-success">
            <h2 className="h-archivo text-2xl text-success mb-4">✓ {t('coversTitle')}</h2>
            <ul className="space-y-3 text-sm text-ink">
              {covers.map((c, i) => (
                <li key={i} className="flex gap-3">
                  <span className="text-success font-bold mt-0.5">●</span>
                  <span>{c}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-white rounded-card p-7 shadow-card border-l-4 border-speedy">
            <h2 className="h-archivo text-2xl text-speedy mb-4">✗ {t('notCoversTitle')}</h2>
            <ul className="space-y-3 text-sm text-ink">
              {notCovers.map((c, i) => (
                <li key={i} className="flex gap-3">
                  <span className="text-speedy font-bold mt-0.5">●</span>
                  <span>{c}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-ink text-white py-16">
        <div className="max-w-3xl mx-auto px-5 lg:px-8 text-center">
          <h2 className="h-archivo text-3xl lg:text-5xl mb-4">{t('claimTitle')}</h2>
          <p className="text-white/70 mb-6">{t('claimBody')}</p>
          <a
            href="mailto:eskilstuna@speedybilservice.se"
            className="inline-block bg-speedy hover:bg-speedy-dark text-white font-bold uppercase tracking-wider rounded-full px-6 py-3"
          >
            eskilstuna@speedybilservice.se
          </a>
        </div>
      </section>
    </>
  );
}
