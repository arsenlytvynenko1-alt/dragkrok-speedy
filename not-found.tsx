import { getTranslations, setRequestLocale } from 'next-intl/server';
import type { Locale } from '@/lib/i18n';

export default async function CookiesPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('legal');

  return (
    <>
      <section className="bg-ink text-white py-16 lg:py-20">
        <div className="max-w-3xl mx-auto px-5 lg:px-8">
          <p className="h-bebas text-speedy text-base tracking-[0.4em] mb-3">
            {locale === 'sv' ? 'JURIDISKT' : 'LEGAL'}
          </p>
          <h1 className="h-archivo text-5xl lg:text-7xl">{t('cookiesTitle')}</h1>
        </div>
      </section>

      <article className="bg-paper py-16">
        <div className="max-w-3xl mx-auto px-5 lg:px-8 space-y-6">
          <p className="text-lg text-ink/85">
            Vi använder cookies för att webbplatsen ska fungera och för att förbättra din
            upplevelse. Du kan när som helst återkalla ditt samtycke via cookie-bannern.
          </p>
          <Block title="Nödvändiga">
            Cookies som krävs för bokningsflödet och kundvagnen. Kan inte stängas av.
          </Block>
          <Block title="Statistik">
            Vercel Analytics och Plausible — anonymiserad besöksstatistik utan personlig
            profilering.
          </Block>
          <Block title="Marknadsföring">
            Används inte i denna första version. Kommer eventuellt aktiveras senare.
          </Block>
        </div>
      </article>
    </>
  );
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="bg-white rounded-card p-6 border border-ink/5">
      <h2 className="h-archivo text-xl text-ink mb-2">{title}</h2>
      <p className="text-sm text-mute leading-relaxed">{children}</p>
    </div>
  );
}
