'use client';

import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import type { Locale } from '@/lib/i18n';

export default function Header({ locale }: { locale: Locale }) {
  const t = useTranslations('nav');
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const otherLocale: Locale = locale === 'sv' ? 'en' : 'sv';
  const swapLocale = pathname.replace(`/${locale}`, `/${otherLocale}`);

  const links = [
    { href: `/${locale}/dragkrokar`, label: t('dragkrokar') },
    { href: `/${locale}/garanti`, label: t('garanti') },
    { href: `/${locale}/om-oss`, label: t('omOss') },
    { href: `/${locale}/faq`, label: t('faq') },
    { href: `/${locale}/kontakt`, label: t('kontakt') },
  ];

  return (
    <header className="bg-ink text-white sticky top-0 z-50 border-b border-white/5">
      <div className="max-w-7xl mx-auto px-5 lg:px-8 h-16 flex items-center justify-between gap-4">
        <Link href={`/${locale}`} className="flex items-center gap-2 group">
          <span className="h-archivo text-2xl tracking-tight">SPEEDY</span>
          <span className="stripe-red w-8 h-3 rounded-sm" aria-hidden />
          <span className="text-[10px] uppercase tracking-widest text-mute font-semibold hidden sm:inline">
            dragkrok
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-9 text-sm font-semibold uppercase tracking-wider">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="hover:text-speedy transition-colors">
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="tel:+46165423828"
            className="hidden md:inline-flex items-center gap-2 text-sm font-bold border border-white/15 rounded-full px-4 py-2 hover:bg-white hover:text-ink transition-colors"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-speedy" aria-hidden />
            {t('phone')}
          </a>
          <Link
            href={swapLocale}
            className="text-xs font-mono uppercase border border-white/20 rounded px-2 py-1 hover:bg-white hover:text-ink transition-colors"
          >
            {otherLocale}
          </Link>
          <button
            aria-label="Menu"
            className="lg:hidden w-10 h-10 flex items-center justify-center rounded-btn border border-white/20"
            onClick={() => setOpen(!open)}
          >
            <span className="block w-5 h-0.5 bg-white relative before:content-[''] before:absolute before:w-5 before:h-0.5 before:bg-white before:-translate-y-1.5 after:content-[''] after:absolute after:w-5 after:h-0.5 after:bg-white after:translate-y-1.5" />
          </button>
        </div>
      </div>

      {open && (
        <div className="lg:hidden border-t border-white/10 bg-ink">
          <nav className="max-w-7xl mx-auto px-5 py-4 flex flex-col gap-3">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="text-base font-semibold uppercase tracking-wider text-white hover:text-speedy py-1"
                onClick={() => setOpen(false)}
              >
                {l.label}
              </Link>
            ))}
            <a href="tel:+46165423828" className="text-base font-bold text-speedy py-1">
              {t('phone')}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
