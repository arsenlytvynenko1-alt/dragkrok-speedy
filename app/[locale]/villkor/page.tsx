import { getTranslations, setRequestLocale } from 'next-intl/server';
import type { Locale } from '@/lib/i18n';

export default async function TermsPage({ params }: { params: Promise<{ locale: Locale }> }) {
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
          <h1 className="h-archivo text-5xl lg:text-7xl">{t('villkorTitle')}</h1>
        </div>
      </section>

      <article className="bg-paper py-16">
        <div className="max-w-3xl mx-auto px-5 lg:px-8 space-y-8">
          <Section title="1. Avtalsparter">
            Köpevillkor mellan Speedy Bilservice Eskilstuna (org.nr TBD), Mått Johanssons Väg 14,
            633 46 Eskilstuna, och konsument.
          </Section>
          <Section title="2. Beställning och bekräftelse">
            Bokningen är bindande när du betalat depositionen på 990 kr. Bekräftelse skickas via
            e-post och SMS.
          </Section>
          <Section title="3. Pris och betalning">
            Alla priser anges i SEK inkl. moms. Deposition betalas online (Klarna, Swish eller
            kort). Resterande belopp betalas vid monteringstillfället på plats.
          </Section>
          <Section title="4. Avbokning">
            Avbokning senast 48 timmar innan tid återbetalas i sin helhet. Vid senare avbokning
            behåller vi 490 kr för utlagd tid.
          </Section>
          <Section title="5. Ångerrätt">
            För tjänster (montering) börjar ångerrätt löpa när bokning bekräftas. Du har 14 dagars
            ångerrätt enligt distansavtalslagen, dock upphör den om tjänsten har påbörjats med
            ditt samtycke.
          </Section>
          <Section title="6. Garanti">
            Vi lämnar 5 års garanti på dragkrok och elsats samt på utförd montering. Se separat
            garantisida.
          </Section>
          <Section title="7. Reklamation">
            Reklamationer mailas till eskilstuna@speedybilservice.se. Vi följer Allmänna
            reklamationsnämndens rekommendationer.
          </Section>
          <Section title="8. Force majeure">
            Vi ansvarar inte för förseningar eller uteblivna leveranser orsakade av omständigheter
            utanför vår kontroll.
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
