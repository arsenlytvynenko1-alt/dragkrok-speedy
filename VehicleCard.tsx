import { getTranslations, setRequestLocale } from 'next-intl/server';
import Link from 'next/link';
import type { Locale } from '@/lib/i18n';
import { formatDate, formatTime } from '@/lib/format';

export default async function BookingDonePage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: Locale }>;
  searchParams: Promise<{ id?: string; slot?: string }>;
}) {
  const { locale } = await params;
  const { id, slot } = await searchParams;
  setRequestLocale(locale);
  const t = await getTranslations('booking');
  const tw = await getTranslations('workshop');

  return (
    <section className="bg-ink text-white min-h-[80vh] flex items-center">
      <div className="max-w-2xl mx-auto px-5 py-20 text-center">
        <div className="w-20 h-20 mx-auto rounded-full bg-speedy/20 border-2 border-speedy text-speedy flex items-center justify-center text-4xl mb-8">
          ✓
        </div>
        <p className="h-bebas text-speedy tracking-[0.4em] mb-3">
          {locale === 'sv' ? 'BOKAT' : 'BOOKED'}
        </p>
        <h1 className="h-archivo text-5xl lg:text-7xl mb-4">{t('donesTitle')}</h1>
        <p className="text-white/70 mb-10 text-lg">{t('donesIntro')}</p>

        <div className="bg-white/5 border border-white/10 rounded-card p-6 text-left space-y-4">
          {id && (
            <div className="flex justify-between text-sm">
              <span className="text-white/50 uppercase tracking-widest text-xs font-bold">
                {t('doneNumber')}
              </span>
              <span className="regnr-input font-bold text-white">{id.slice(0, 8).toUpperCase()}</span>
            </div>
          )}
          {slot && (
            <div className="flex justify-between text-sm">
              <span className="text-white/50 uppercase tracking-widest text-xs font-bold">
                {t('doneWhen')}
              </span>
              <span className="font-bold text-white">
                {formatDate(slot, locale)} · {formatTime(slot)}
              </span>
            </div>
          )}
          <div className="flex justify-between text-sm">
            <span className="text-white/50 uppercase tracking-widest text-xs font-bold">
              {t('doneWhere')}
            </span>
            <span className="font-bold text-white text-right">{tw('address')}</span>
          </div>
        </div>

        <Link
          href={`/${locale}`}
          className="inline-block mt-10 bg-speedy hover:bg-speedy-dark text-white font-bold uppercase tracking-wider rounded-full px-8 py-4 shadow-cta"
        >
          {t('doneCta')}
        </Link>
      </div>
    </section>
  );
}
