'use client';

import { useEffect, useState } from 'react';
import { useTranslations } from 'next-intl';

const STORAGE_KEY = 'cookie-consent-v1';

export default function CookieBanner() {
  const [show, setShow] = useState(false);
  const t = useTranslations('cookies');

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (!localStorage.getItem(STORAGE_KEY)) setShow(true);
  }, []);

  function accept(level: 'all' | 'necessary') {
    localStorage.setItem(STORAGE_KEY, level);
    setShow(false);
  }

  if (!show) return null;

  return (
    <div className="fixed bottom-4 left-4 right-4 md:left-auto md:right-6 md:max-w-md z-50 bg-ink text-white border border-white/10 rounded-card shadow-2xl p-5 animate-slide-up">
      <p className="text-sm text-white/85 leading-relaxed">{t('message')}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        <button
          onClick={() => accept('all')}
          className="flex-1 bg-speedy hover:bg-speedy-dark text-white text-sm font-bold uppercase tracking-wider rounded-xl py-2.5 px-3 transition-colors"
        >
          {t('accept')}
        </button>
        <button
          onClick={() => accept('necessary')}
          className="flex-1 bg-white/5 hover:bg-white/10 text-white text-sm font-bold uppercase tracking-wider rounded-xl py-2.5 px-3 border border-white/15 transition-colors"
        >
          {t('necessary')}
        </button>
      </div>
    </div>
  );
}
