'use client';

import { useState, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { isValidRegnr, normalizeRegnr } from '@/lib/validation';
import type { Locale } from '@/lib/i18n';

type Variant = 'hero' | 'cta';

export default function RegnrInput({ locale, variant = 'hero' }: { locale: Locale; variant?: Variant }) {
  const t = useTranslations('hero');
  const router = useRouter();
  const [value, setValue] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    const regnr = normalizeRegnr(value);
    if (!isValidRegnr(regnr)) {
      setError(t('errorInvalid'));
      return;
    }
    setLoading(true);
    try {
      const res = await fetch('/api/lookup', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ regnr }),
      });
      const data = await res.json();
      if (!data.ok) {
        setError(
          data.error === 'NOT_FOUND'
            ? t('errorNotFound')
            : data.error === 'INVALID_REGNR'
            ? t('errorInvalid')
            : t('errorDown')
        );
        setLoading(false);
        return;
      }
      router.push(`/${locale}/resultat/${regnr}`);
    } catch {
      setError(t('errorDown'));
      setLoading(false);
    }
  }

  const isHero = variant === 'hero';

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-2xl">
      <label
        htmlFor={`regnr-${variant}`}
        className={`block text-xs uppercase tracking-widest mb-2 font-semibold ${
          isHero ? 'text-white/60' : 'text-white/60'
        }`}
      >
        {t('regnrLabel')}
      </label>
      <div
        className={`${
          isHero ? 'bg-white shadow-2xl shadow-black/40' : 'bg-white/10 backdrop-blur border border-white/20'
        } rounded-2xl p-2 flex flex-col sm:flex-row gap-2`}
      >
        <input
          id={`regnr-${variant}`}
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder={t('regnrPlaceholder')}
          maxLength={7}
          autoComplete="off"
          spellCheck={false}
          className={`regnr-input flex-1 bg-transparent text-3xl sm:text-4xl font-bold px-5 py-3 focus:outline-none ${
            isHero ? 'text-ink placeholder:text-ink/20' : 'text-white placeholder:text-white/40'
          }`}
          aria-invalid={!!error}
        />
        <button
          type="submit"
          disabled={loading}
          className={`font-bold uppercase tracking-wider rounded-xl px-7 py-4 transition-colors flex items-center justify-center gap-2 disabled:opacity-60 ${
            isHero
              ? 'bg-speedy hover:bg-speedy-dark text-white'
              : 'bg-white text-speedy hover:bg-ink hover:text-white'
          }`}
        >
          {loading ? t('submitting') : t('submit')}
          {!loading && <span aria-hidden>→</span>}
        </button>
      </div>
      {error && (
        <p role="alert" className="mt-3 text-sm text-white bg-speedy rounded-xl px-4 py-2 font-medium">
          {error}
        </p>
      )}
    </form>
  );
}
