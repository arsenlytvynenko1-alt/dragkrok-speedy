import { getTranslations, setRequestLocale } from 'next-intl/server';
import type { Locale } from '@/lib/i18n';

export default async function ContactPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('contact');
  const tw = await getTranslations('workshop');

  return (
    <>
      <section className="bg-ink text-white py-20 lg:py-24">
        <div className="max-w-5xl mx-auto px-5 lg:px-8">
          <p className="h-bebas text-speedy text-base tracking-[0.4em] mb-4">
            {locale === 'sv' ? 'KONTAKT' : 'CONTACT'}
          </p>
          <h1 className="h-archivo text-5xl lg:text-8xl mb-4">{t('title')}</h1>
          <p className="text-xl text-white/70 max-w-2xl">{t('intro')}</p>
        </div>
      </section>

      <section className="bg-paper py-16">
        <div className="max-w-5xl mx-auto px-5 lg:px-8 grid md:grid-cols-2 gap-4">
          <Info label={t('address')} value={tw('address')} />
          <Info label={t('phone')} value="016-542 38 28" href="tel:+46165423828" accent />
          <Info
            label={t('email')}
            value="eskilstuna@speedybilservice.se"
            href="mailto:eskilstuna@speedybilservice.se"
          />
          <Info
            label={t('hours')}
            value={`${t('weekdays')} 08:00–17:00 · ${t('weekend')} ${t('closed')}`}
          />
        </div>

        <div className="max-w-5xl mx-auto px-5 lg:px-8 mt-6">
          <div className="rounded-card overflow-hidden shadow-card aspect-[16/9] bg-cream">
            <iframe
              title="Google Maps"
              src="https://www.google.com/maps?q=Mått+Johanssons+Väg+14,+633+46+Eskilstuna&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              loading="lazy"
            />
          </div>
        </div>
      </section>
    </>
  );
}

function Info({
  label,
  value,
  href,
  accent,
}: {
  label: string;
  value: string;
  href?: string;
  accent?: boolean;
}) {
  const cls = `rounded-card p-6 h-full transition-colors block ${
    accent
      ? 'bg-speedy text-white hover:bg-speedy-dark'
      : 'bg-white text-ink hover:bg-ink hover:text-white border border-ink/5'
  }`;
  const inner = (
    <>
      <div className={`text-xs uppercase tracking-widest mb-2 ${accent ? 'text-white/60' : 'text-mute'}`}>
        {label}
      </div>
      <div className="h-archivo text-2xl">{value}</div>
    </>
  );
  return href ? (
    <a href={href} className={cls}>
      {inner}
    </a>
  ) : (
    <div className={cls}>{inner}</div>
  );
}
