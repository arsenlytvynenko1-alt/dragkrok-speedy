import { getTranslations, setRequestLocale } from 'next-intl/server';
import type { Locale } from '@/lib/i18n';

export default async function AboutPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('about');
  const tw = await getTranslations('workshop');

  return (
    <>
      <section className="bg-ink text-white py-20 lg:py-28">
        <div className="max-w-5xl mx-auto px-5 lg:px-8">
          <p className="h-bebas text-speedy text-base tracking-[0.4em] mb-4">
            {locale === 'sv' ? 'OM OSS' : 'ABOUT US'}
          </p>
          <h1 className="h-archivo text-5xl lg:text-8xl mb-6">{t('title')}</h1>
          <p className="text-xl text-white/70 max-w-2xl">{t('intro')}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <span className="bg-white/10 text-white text-sm font-bold rounded-full px-4 py-2">
              {t('yearsBadge')}
            </span>
            <span className="bg-speedy text-white text-sm font-bold rounded-full px-4 py-2">
              ★ {t('reviewsBadge')}
            </span>
          </div>
        </div>
      </section>

      <section className="bg-paper py-20">
        <div className="max-w-5xl mx-auto px-5 lg:px-8">
          <p className="h-bebas text-speedy text-base tracking-[0.4em] mb-3">{t('valuesTitle')}</p>
          <h2 className="h-archivo text-4xl lg:text-6xl text-ink mb-12">
            {locale === 'sv' ? 'TRE LÖFTEN' : 'THREE PROMISES'}
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            <Value num="01" title={t('v1Title')} body={t('v1Body')} />
            <Value num="02" title={t('v2Title')} body={t('v2Body')} />
            <Value num="03" title={t('v3Title')} body={t('v3Body')} />
          </div>
        </div>
      </section>

      <section className="bg-white py-16 border-t border-ink/5">
        <div className="max-w-5xl mx-auto px-5 lg:px-8 grid sm:grid-cols-2 gap-6">
          <div className="bg-paper rounded-card p-6">
            <div className="text-xs uppercase tracking-widest text-mute mb-1">
              {locale === 'sv' ? 'Verkstad' : 'Workshop'}
            </div>
            <div className="h-archivo text-2xl text-ink">{tw('address')}</div>
            <div className="text-mute text-sm mt-2">{tw('hours')}</div>
          </div>
          <div className="bg-ink text-white rounded-card p-6">
            <div className="text-xs uppercase tracking-widest text-white/40 mb-1">
              {locale === 'sv' ? 'Kontakt' : 'Contact'}
            </div>
            <a href="tel:+46165423828" className="h-archivo text-2xl block hover:text-speedy">
              016-542 38 28
            </a>
            <a
              href="mailto:eskilstuna@speedybilservice.se"
              className="text-white/60 text-sm mt-2 block hover:text-speedy"
            >
              eskilstuna@speedybilservice.se
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

function Value({ num, title, body }: { num: string; title: string; body: string }) {
  return (
    <div className="bg-white rounded-card p-6 shadow-card border border-ink/5">
      <div className="h-archivo text-5xl text-speedy mb-2">{num}</div>
      <h3 className="h-bebas text-2xl text-ink mb-2">{title}</h3>
      <p className="text-mute text-sm leading-relaxed">{body}</p>
    </div>
  );
}
