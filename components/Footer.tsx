import Link from 'next/link';
import { useTranslations } from 'next-intl';
import type { Locale } from '@/lib/i18n';

export default function Footer({ locale }: { locale: Locale }) {
  const t = useTranslations('footer');
  const nav = useTranslations('nav');

  return (
    <footer className="bg-ink text-white pt-20 pb-10 mt-0">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        <div className="grid lg:grid-cols-[1.5fr_1fr_1fr_1fr] gap-10 mb-16">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="h-archivo text-3xl">SPEEDY</span>
              <span className="stripe-red w-10 h-3 rounded-sm" aria-hidden />
            </div>
            <p className="text-white/60 max-w-xs mb-6 leading-relaxed">
              {t('company')}. Dragkrok med montering i Eskilstuna. 5 års garanti, 300 kr billigare än Dragkrokexperten.
            </p>
            <div className="flex gap-3">
              <a
                href="https://www.facebook.com/speedyeskilstuna/"
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-speedy hover:border-speedy transition-colors font-bold"
              >
                f
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-speedy hover:border-speedy transition-colors font-bold text-xs"
              >
                in
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-speedy hover:border-speedy transition-colors font-bold text-xs"
              >
                ig
              </a>
            </div>
          </div>

          <div>
            <h4 className="h-bebas text-base tracking-widest text-white/40 mb-4">VERKSTAD</h4>
            <p className="text-sm text-white/80 leading-relaxed">
              {t('address')}
              <br />
              <a href="tel:+46165423828" className="text-white hover:text-speedy block mt-2">
                {t('phone')}
              </a>
              <a
                href="mailto:eskilstuna@speedybilservice.se"
                className="text-white/60 hover:text-speedy block"
              >
                {t('email')}
              </a>
              <span className="block mt-2 text-white/50 text-xs">{t('hours')}</span>
            </p>
          </div>

          <div>
            <h4 className="h-bebas text-base tracking-widest text-white/40 mb-4">{t('links')}</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href={`/${locale}/dragkrokar`} className="text-white/80 hover:text-speedy">{nav('dragkrokar')}</Link></li>
              <li><Link href={`/${locale}/garanti`} className="text-white/80 hover:text-speedy">{nav('garanti')}</Link></li>
              <li><Link href={`/${locale}/om-oss`} className="text-white/80 hover:text-speedy">{nav('omOss')}</Link></li>
              <li><Link href={`/${locale}/faq`} className="text-white/80 hover:text-speedy">{nav('faq')}</Link></li>
              <li><Link href={`/${locale}/kontakt`} className="text-white/80 hover:text-speedy">{nav('kontakt')}</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="h-bebas text-base tracking-widest text-white/40 mb-4">{t('legal')}</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href={`/${locale}/villkor`} className="text-white/80 hover:text-speedy">{t('villkor')}</Link></li>
              <li><Link href={`/${locale}/integritetspolicy`} className="text-white/80 hover:text-speedy">{t('integritetspolicy')}</Link></li>
              <li><Link href={`/${locale}/cookies`} className="text-white/80 hover:text-speedy">{t('cookies')}</Link></li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 items-center justify-between border-t border-white/10 pt-8">
          <p className="text-xs text-white/40">{t('copyright')}</p>
          <div className="flex items-center gap-2 text-xs text-white/60">
            <span className="bg-white/10 rounded px-3 py-1.5 font-bold">Klarna</span>
            <span className="bg-white/10 rounded px-3 py-1.5 font-bold">Swish</span>
            <span className="bg-white/10 rounded px-3 py-1.5 font-bold">VISA</span>
            <span className="bg-white/10 rounded px-3 py-1.5 font-bold">MC</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
