import { getTranslations, setRequestLocale } from 'next-intl/server';
import type { Locale } from '@/lib/i18n';

export default async function FaqPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('faq');
  const items = t.raw('items') as { q: string; a: string }[];

  return (
    <section className="bg-cream min-h-screen py-20 lg:py-28">
      <div className="max-w-4xl mx-auto px-5 lg:px-8">
        <p className="h-bebas text-speedy text-base tracking-[0.4em] mb-3">FAQ</p>
        <h1 className="h-archivo text-5xl lg:text-7xl text-ink mb-12">
          {locale === 'sv' ? (
            <>
              VANLIGA<br />FRÅGOR
            </>
          ) : (
            <>
              FREQUENTLY<br />ASKED QUESTIONS
            </>
          )}
        </h1>

        <div className="space-y-3">
          {items.map((item, i) => (
            <details key={i} className="bg-white border border-ink/5 rounded-2xl group">
              <summary className="cursor-pointer list-none flex items-center justify-between p-5 lg:p-6 font-bold text-ink">
                <span className="text-base lg:text-lg pr-4">{item.q}</span>
                <span className="plus text-speedy text-3xl leading-none font-light shrink-0">+</span>
              </summary>
              <div className="px-5 pb-5 lg:px-6 lg:pb-6 text-mute leading-relaxed">{item.a}</div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
