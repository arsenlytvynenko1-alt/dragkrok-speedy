import { getTranslations, setRequestLocale } from 'next-intl/server';
import type { Locale } from '@/lib/i18n';

export default async function PrivacyPage({ params }: { params: Promise<{ locale: Locale }> }) {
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
          <h1 className="h-archivo text-5xl lg:text-7xl">{t('integritetTitle')}</h1>
        </div>
      </section>

      <article className="bg-paper py-16">
        <div className="max-w-3xl mx-auto px-5 lg:px-8 space-y-8">
          <Section title="Personuppgiftsansvarig">
            Speedy Bilservice Eskilstuna, Mått Johanssons Väg 14, 633 46 Eskilstuna.
            Kontakt: eskilstuna@speedybilservice.se.
          </Section>
          <Section title="Vilka uppgifter vi samlar in">
            Namn, telefonnummer, e-post, regnummer, bokningsuppgifter, betalningsstatus. Vi samlar
            endast in det som krävs för att fullgöra avtalet och kontakta dig.
          </Section>
          <Section title="Rättslig grund">
            Behandlingen sker för att fullgöra avtal (GDPR art. 6.1.b) samt för att uppfylla
            rättsliga förpliktelser (bokföring).
          </Section>
          <Section title="Lagringstid">
            Bokningsuppgifter sparas i 7 år enligt bokföringslagen. Marknadsföringsdata raderas
            senast 24 månader efter senaste aktivitet.
          </Section>
          <Section title="Mottagare">
            Betaltjänstleverantörer (Klarna, Stripe, Swish), SMS- och e-postleverantörer (46elks,
            Resend). Vi säljer aldrig dina uppgifter.
          </Section>
          <Section title="Dina rättigheter">
            Du har rätt till registerutdrag, rättelse, radering, begränsning, dataportabilitet samt
            att invända mot behandling. Klagomål kan göras till Integritetsskyddsmyndigheten (IMY).
          </Section>
        </div>
      </article>
    </>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="bg-white rounded-card p-6 border border-ink/5">
      <h2 className="h-archivo text-xl text-ink mb-2">{title}</h2>
      <p className="text-sm text-mute leading-relaxed">{children}</p>
    </div>
  );
}
