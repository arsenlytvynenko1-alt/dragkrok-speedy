import { getTranslations, setRequestLocale } from 'next-intl/server';
import Link from 'next/link';
import RegnrInput from '@/components/ui/RegnrInput';
import type { Locale } from '@/lib/i18n';

export default async function HomePage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations('hero');
  const tt = await getTranslations('trust');
  const tw = await getTranslations('workshop');
  const tr = await getTranslations('result');

  const heroBg =
    "linear-gradient(180deg, rgba(10,10,10,0.55) 0%, rgba(10,10,10,0.88) 100%), url('https://images.unsplash.com/photo-1597007030739-6d2e7172ee2e?auto=format&fit=crop&q=80&w=2400') center/cover";

  return (
    <>
      {/* ═════════════════ HERO ═════════════════ */}
      <section className="relative noise overflow-hidden text-white" style={{ background: heroBg }}>
        <div className="relative z-10 max-w-7xl mx-auto px-5 lg:px-8 pt-20 lg:pt-28 pb-16">
          <p className="h-bebas text-xs sm:text-sm tracking-[0.3em] text-speedy mb-4">
            {t('kicker')} · {tw('volume').toUpperCase()}
          </p>
          <h1 className="h-archivo text-[15vw] sm:text-[12vw] lg:text-[160px] leading-[0.85] mb-6">
            <span className="block">{locale === 'sv' ? 'DRAGKROK' : 'TOW BAR'}</span>
            <span className="block gradient-text">{locale === 'sv' ? 'PÅ 60 SEKUNDER' : 'IN 60 SECONDS'}</span>
          </h1>
          <p className="text-lg sm:text-xl text-white/70 max-w-2xl">
            {locale === 'sv'
              ? 'Skriv ditt regnummer. Vi visar dragkrokar som passar din bil — och drar av '
              : 'Enter your registration number. We show tow bars that fit — and subtract '}
            <span className="text-speedy font-bold">300 kr</span>
            {locale === 'sv'
              ? ' jämfört med Dragkrokexperten. Boka tid i Eskilstuna direkt.'
              : ' vs Dragkrokexperten. Book a slot in Eskilstuna instantly.'}
          </p>

          <div className="mt-10">
            <RegnrInput locale={locale} variant="hero" />
            <p className="text-xs text-white/60 mt-4">
              <Link href={`/${locale}/dragkrokar`} className="underline underline-offset-2 hover:text-speedy">
                {t('manualLink')}
              </Link>
            </p>

            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3 text-sm">
              <span className="flex items-center gap-2 text-white/80">
                <span className="w-2 h-2 rounded-full bg-speedy" aria-hidden /> {tt('warranty')}
              </span>
              <span className="flex items-center gap-2 text-white/80">
                <span className="w-2 h-2 rounded-full bg-speedy" aria-hidden /> {tt('priceFrom')}
              </span>
              <span className="flex items-center gap-2 text-white/80">
                <span className="w-2 h-2 rounded-full bg-speedy" aria-hidden /> {tt('leadTime')}
              </span>
              <span className="flex items-center gap-2 text-white/80">
                <span className="w-2 h-2 rounded-full bg-speedy" aria-hidden /> Klarna · Swish · Kort
              </span>
            </div>
          </div>

          {/* 50 år badge */}
          <div className="absolute right-6 lg:right-12 top-12 lg:top-24 hidden md:block">
            <div className="w-32 h-32 lg:w-40 lg:h-40 rounded-full border-4 border-speedy bg-ink/80 backdrop-blur flex flex-col items-center justify-center text-center rotate-[8deg] shadow-2xl shadow-speedy/30">
              <span className="h-bebas text-[10px] text-white/70 tracking-widest">SPEEDY BILSERVICE</span>
              <span className="h-archivo text-4xl text-speedy leading-none mt-1">50</span>
              <span className="h-bebas text-base text-white">år</span>
              <span className="h-bebas text-[9px] text-white/60 tracking-widest mt-1">NÖJDA KUNDER</span>
            </div>
          </div>
        </div>

        {/* marquee */}
        <div className="relative z-10 border-y border-white/10 bg-black/60 backdrop-blur">
          <div className="marquee py-3">
            <div className="marquee-track h-bebas text-2xl text-white/40">
              <MarqueeChunk />
              <MarqueeChunk />
            </div>
          </div>
        </div>
      </section>

      {/* ═════════════════ 300 KR BILLIGARE — editorial ═════════════════ */}
      <section className="bg-ink text-white py-24 lg:py-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <p className="h-bebas text-speedy text-base tracking-[0.4em] mb-6">
            {locale === 'sv' ? 'VARFÖR SPEEDY' : 'WHY SPEEDY'}
          </p>
          <div className="grid lg:grid-cols-[1.2fr_1fr] gap-12 items-end">
            <h2 className="h-archivo text-[14vw] sm:text-[10vw] lg:text-[150px]">
              <span className="block">300 KR</span>
              <span className="block gradient-text">{locale === 'sv' ? 'BILLIGARE' : 'CHEAPER'}</span>
            </h2>
            <div className="space-y-5 text-white/70 max-w-md text-lg">
              <p>
                {locale === 'sv' ? 'Vi matchar priset hos ' : 'We match the price at '}
                <span className="font-bold text-white">Dragkrokexperten</span>
                {locale === 'sv' ? ' och drar av ' : ' and subtract '}
                <span className="text-speedy font-bold">300 kr</span>
                {locale === 'sv'
                  ? ' på totalpriset inkl. montering.'
                  : ' from the total incl. installation.'}
              </p>
              <p>
                {locale === 'sv'
                  ? 'Du får exakt samma typgodkända dragkrok från Westfalia, Brink, Thule eller Bosal — bara billigare och monterat hos oss i Eskilstuna.'
                  : 'You get the exact same type-approved tow bar from Westfalia, Brink, Thule or Bosal — just cheaper, installed at our shop in Eskilstuna.'}
              </p>
              <Link
                href={`/${locale}/dragkrokar`}
                className="inline-flex items-center gap-2 text-white font-bold border-b-2 border-speedy pb-1 hover:text-speedy transition-colors"
              >
                {locale === 'sv' ? 'Se prisexempel' : 'See pricing examples'} <span>→</span>
              </Link>
            </div>
          </div>

          <div className="mt-16 grid grid-cols-2 lg:grid-cols-4 gap-6">
            <Stat num="300" unit="kr" label={locale === 'sv' ? 'Billigare än konkurrenten' : 'Cheaper than competitor'} accent />
            <Stat num="5" unit="år" label={locale === 'sv' ? 'Garanti på allt' : 'Years warranty'} />
            <Stat num="2" unit="h" label={locale === 'sv' ? 'Snittid för montering' : 'Avg. install time'} />
            <Stat num="50+" unit="" label={locale === 'sv' ? 'Monteringar per månad' : 'Installs per month'} />
          </div>
        </div>
      </section>

      {/* ═════════════════ 3 TYPER DRAGKROKAR ═════════════════ */}
      <section className="bg-paper py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12">
            <div>
              <p className="h-bebas text-speedy text-base tracking-[0.4em] mb-3">
                {locale === 'sv' ? 'SORTIMENT' : 'CATALOGUE'}
              </p>
              <h2 className="h-archivo text-5xl lg:text-7xl text-ink">
                {locale === 'sv' ? (
                  <>
                    TRE TYPER<br />EN SAK GEMENSAMT
                  </>
                ) : (
                  <>
                    THREE TYPES<br />ONE THING IN COMMON
                  </>
                )}
              </h2>
            </div>
            <Link
              href={`/${locale}/dragkrokar`}
              className="self-start sm:self-end inline-flex items-center gap-2 bg-ink text-white font-bold uppercase tracking-wider rounded-full px-6 py-3 hover:bg-speedy transition-colors"
            >
              {locale === 'sv' ? 'Se hela sortimentet' : 'See full catalogue'} →
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-5">
            <TypeCard
              kind="fast"
              title={tr('fast')}
              desc={tr('fastDesc')}
              ourPrice="5 880 kr"
              competitorPrice="6 180 kr"
              badge={locale === 'sv' ? 'Mest sålda' : 'Best seller'}
              image="https://images.unsplash.com/photo-1581235720704-06d3acfcb36f?auto=format&fit=crop&q=80&w=900"
              locale={locale}
            />
            <TypeCard
              kind="avtagbar"
              title={tr('avtagbar')}
              desc={tr('avtagbarDesc')}
              ourPrice="10 180 kr"
              competitorPrice="10 480 kr"
              image="https://images.unsplash.com/photo-1486754735734-325b5831c3ad?auto=format&fit=crop&q=80&w=900"
              locale={locale}
            />
            <TypeCard
              kind="elektrisk"
              title={tr('elektrisk')}
              desc={tr('elektriskDesc')}
              ourPrice="19 480 kr"
              competitorPrice="19 780 kr"
              badge="Premium"
              image="https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?auto=format&fit=crop&q=80&w=900"
              locale={locale}
              dark
            />
          </div>
        </div>
      </section>

      {/* ═════════════════ 3 STEG ═════════════════ */}
      <section className="bg-cream py-24 lg:py-32 border-y border-ink/5">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <p className="h-bebas text-speedy text-base tracking-[0.4em] mb-3 text-center">
            {locale === 'sv' ? 'SÅ HÄR ENKELT' : 'HOW IT WORKS'}
          </p>
          <h2 className="h-archivo text-5xl lg:text-7xl text-ink text-center mb-16">
            {locale === 'sv' ? (
              <>
                FRÅN REGNUMMER<br />TILL MONTERAD DRAGKROK
              </>
            ) : (
              <>
                FROM REG NUMBER<br />TO FITTED TOW BAR
              </>
            )}
          </h2>

          <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
            <Step
              num="01"
              title={locale === 'sv' ? 'Skriv regnumret' : 'Enter the reg number'}
              body={
                locale === 'sv'
                  ? 'Vi hämtar din bilmodell automatiskt och visar dragkrokar som passar.'
                  : "We auto-fetch your car model and show tow bars that fit."
              }
            />
            <Step
              num="02"
              title={locale === 'sv' ? 'Välj och boka tid' : 'Pick and book a slot'}
              body={
                locale === 'sv'
                  ? 'Tre typer. Tydlig prislapp inkl. montering. Boka slot direkt i kalendern.'
                  : 'Three types. Clear price incl. install. Book in the calendar.'
              }
            />
            <Step
              num="03"
              title={locale === 'sv' ? 'Vi monterar' : 'We install'}
              body={
                locale === 'sv'
                  ? '2 timmar i Eskilstuna. Du kör hem med dragkroken på plats och 5 års garanti.'
                  : '2 hours in Eskilstuna. Drive home with it fitted and 5-year warranty.'
              }
            />
          </div>
        </div>
      </section>

      {/* ═════════════════ WORKSHOP ═════════════════ */}
      <section className="py-24 lg:py-32 bg-paper">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <div className="aspect-[4/5] rounded-card overflow-hidden bg-ink">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://images.unsplash.com/photo-1632823469850-2f77dd9c7f93?auto=format&fit=crop&q=80&w=1200"
                alt="Speedy Bilservice Eskilstuna"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 lg:-right-12 bg-speedy text-white p-6 rounded-2xl shadow-2xl rotate-[-4deg] max-w-[220px]">
              <div className="h-bebas text-xs tracking-widest text-white/80">SEDAN 1976</div>
              <div className="h-archivo text-4xl leading-none my-1">50 år</div>
              <div className="text-xs text-white/90">
                {locale === 'sv' ? 'av nöjda kunder i Eskilstuna' : 'of happy customers in Eskilstuna'}
              </div>
            </div>
          </div>

          <div>
            <p className="h-bebas text-speedy text-base tracking-[0.4em] mb-3">
              {locale === 'sv' ? 'VERKSTAD' : 'WORKSHOP'}
            </p>
            <h2 className="h-archivo text-5xl lg:text-6xl text-ink mb-6">
              SPEEDY BILSERVICE<br />
              <span className="gradient-text-dark">ESKILSTUNA</span>
            </h2>

            <p className="text-lg text-ink/80 mb-8 max-w-lg">
              {locale === 'sv'
                ? 'Lokal verkstad på Mått Johanssons Väg 14. 50+ monteringar per månad, certifierade mekaniker, 5 års garanti — inget krångel.'
                : 'Local workshop at Mått Johanssons Väg 14. 50+ installs per month, certified mechanics, 5-year warranty — no hassle.'}
            </p>

            <dl className="grid sm:grid-cols-2 gap-6 mb-8">
              <InfoCell label={locale === 'sv' ? 'Adress' : 'Address'}>
                Mått Johanssons Väg 14<br />633 46 Eskilstuna
              </InfoCell>
              <InfoCell label={locale === 'sv' ? 'Telefon' : 'Phone'}>016-542 38 28</InfoCell>
              <InfoCell label={locale === 'sv' ? 'Öppettider' : 'Opening hours'}>
                {locale === 'sv' ? 'Mån–Fre' : 'Mon–Fri'} 08:00–17:00
                <br />
                <span className="text-mute font-normal">
                  {locale === 'sv' ? 'Lör–Sön stängt' : 'Sat–Sun closed'}
                </span>
              </InfoCell>
              <InfoCell label={locale === 'sv' ? 'Betyg' : 'Rating'}>
                <span className="flex items-center gap-1">
                  <span className="text-speedy">★★★★★</span> 4.6/5
                  <span className="text-mute font-normal text-xs ml-1">
                    {locale === 'sv' ? 'på Reco' : 'on Reco'}
                  </span>
                </span>
              </InfoCell>
            </dl>

            <div className="flex flex-wrap gap-3">
              <a
                href="tel:+46165423828"
                className="inline-flex items-center gap-2 bg-ink text-white font-bold uppercase tracking-wider rounded-full px-6 py-3 hover:bg-speedy transition-colors"
              >
                {locale === 'sv' ? 'Ring nu' : 'Call now'}
              </a>
              <Link
                href={`/${locale}/kontakt`}
                className="inline-flex items-center gap-2 bg-white border border-ink/15 text-ink font-bold uppercase tracking-wider rounded-full px-6 py-3 hover:bg-ink hover:text-white transition-colors"
              >
                {locale === 'sv' ? 'Vägbeskrivning' : 'Directions'} →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ═════════════════ BRAND BAR ═════════════════ */}
      <section className="bg-white py-12 border-y border-ink/5">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <p className="text-center text-xs uppercase tracking-[0.3em] text-mute mb-6">
            {locale === 'sv' ? 'Endast typgodkända dragkrokar' : 'Only type-approved tow bars'}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-6">
            {['WESTFALIA', 'BRINK', 'THULE', 'BOSAL'].map((b) => (
              <span key={b} className="h-archivo text-3xl text-ink/70 hover:text-ink transition-colors">
                {b}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ═════════════════ REVIEWS ═════════════════ */}
      <section className="bg-ink text-white py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12">
            <div>
              <p className="h-bebas text-speedy text-base tracking-[0.4em] mb-3">
                {locale === 'sv' ? 'VAD KUNDERNA SÄGER' : 'WHAT CUSTOMERS SAY'}
              </p>
              <h2 className="h-archivo text-5xl lg:text-7xl">★ 4.6/5 PÅ RECO</h2>
            </div>
            <a
              href="https://www.reco.se/speedy-bilservice-eskilstuna"
              target="_blank"
              rel="noreferrer"
              className="text-white/60 hover:text-speedy font-bold uppercase tracking-wider text-sm"
            >
              {locale === 'sv' ? 'Läs alla omdömen' : 'Read all reviews'} →
            </a>
          </div>

          <div className="grid md:grid-cols-3 gap-5">
            <Review name="Jens F." when={locale === 'sv' ? '15 minuter sedan' : '15 minutes ago'}>
              {locale === 'sv'
                ? 'Snabb, smidig service och ett trevligt bemötande. Rekommenderas!'
                : 'Fast, smooth service and a friendly welcome. Recommended!'}
            </Review>
            <Review name="Sara Caterina F." when={locale === 'sv' ? '46 minuter sedan' : '46 minutes ago'}>
              {locale === 'sv'
                ? 'Seriös och noggrann. Tog sig tid att förklara och åtgärdade efter samråd.'
                : 'Serious and thorough. Took time to explain and fixed things after discussion.'}
            </Review>
            <Review name="Mariann G." when={locale === 'sv' ? '3 timmar sedan' : '3 hours ago'}>
              {locale === 'sv'
                ? 'Jag blev trevligt bemött och fick snabb service. Skulle ha en ny baklykta och dragkrok.'
                : 'I was greeted kindly and got fast service. Needed a new tail light and tow bar.'}
            </Review>
          </div>
        </div>
      </section>

      {/* ═════════════════ CTA FOOTER BAND ═════════════════ */}
      <section className="relative bg-speedy text-white py-24 lg:py-32 overflow-hidden">
        <div className="absolute -right-20 -top-20 w-[500px] h-[500px] rounded-full bg-speedy-dark opacity-50 blur-3xl" />
        <div className="relative z-10 max-w-5xl mx-auto px-5 lg:px-8 text-center">
          <h2 className="h-archivo text-5xl sm:text-7xl lg:text-[120px] leading-[0.85] mb-8">
            {locale === 'sv' ? (
              <>
                KÖR HEM<br />MED DRAGKROK<br />NÄSTA VECKA
              </>
            ) : (
              <>
                DRIVE HOME<br />WITH A TOW BAR<br />NEXT WEEK
              </>
            )}
          </h2>
          <p className="text-xl text-white/90 mb-10 max-w-xl mx-auto">
            {locale === 'sv'
              ? 'Skriv ditt regnummer. Vi visar pris, du bokar tid, vi monterar. Klart.'
              : 'Enter your reg number. We show the price, you book, we install. Done.'}
          </p>
          <div className="max-w-xl mx-auto">
            <RegnrInput locale={locale} variant="cta" />
          </div>
        </div>
      </section>
    </>
  );
}

/* ───────── helpers ───────── */

function MarqueeChunk() {
  const items = [
    '★ 4.6/5 PÅ RECO',
    '50+ MONTERINGAR PER MÅNAD',
    'WESTFALIA · BRINK · THULE · BOSAL',
    'TYPGODKÄNDA DRAGKROKAR',
    '300 KR BILLIGARE ÄN DRAGKROKEXPERTEN',
  ];
  return (
    <>
      {items.map((t, i) => (
        <span key={i}>
          <span className="mx-6">{t}</span>
          <span className="text-speedy">·</span>
        </span>
      ))}
    </>
  );
}

function Stat({ num, unit, label, accent }: { num: string; unit: string; label: string; accent?: boolean }) {
  return (
    <div className={`border-t-2 ${accent ? 'border-speedy' : 'border-white/15'} pt-5`}>
      <div className="flex items-baseline gap-2 mb-2">
        <span className={`h-archivo text-6xl ${accent ? 'text-speedy' : 'text-white'}`}>{num}</span>
        {unit && <span className="h-bebas text-2xl text-white/60">{unit}</span>}
      </div>
      <div className="text-sm text-white/60 uppercase tracking-wider">{label}</div>
    </div>
  );
}

function Step({ num, title, body }: { num: string; title: string; body: string }) {
  return (
    <div className="text-center">
      <div className="h-archivo text-[120px] gradient-text-dark leading-none">{num}</div>
      <h3 className="h-bebas text-3xl text-ink mt-2 mb-3">{title}</h3>
      <p className="text-mute max-w-xs mx-auto">{body}</p>
    </div>
  );
}

function InfoCell({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <dt className="text-xs uppercase tracking-widest text-mute mb-1">{label}</dt>
      <dd className="font-bold text-ink">{children}</dd>
    </div>
  );
}

function Review({ name, when, children }: { name: string; when: string; children: React.ReactNode }) {
  return (
    <article className="bg-white/5 border border-white/10 rounded-2xl p-6">
      <div className="text-speedy mb-3 text-lg">★★★★★</div>
      <p className="text-white/90 mb-5 text-lg leading-relaxed">{children}</p>
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center font-bold text-sm">
          {name.charAt(0)}
        </div>
        <div>
          <div className="font-bold text-sm">{name}</div>
          <div className="text-xs text-white/40">{when}</div>
        </div>
      </div>
    </article>
  );
}

function TypeCard({
  kind,
  title,
  desc,
  ourPrice,
  competitorPrice,
  badge,
  image,
  locale,
  dark,
}: {
  kind: string;
  title: string;
  desc: string;
  ourPrice: string;
  competitorPrice: string;
  badge?: string;
  image: string;
  locale: Locale;
  dark?: boolean;
}) {
  return (
    <article
      className={`card-tilt group rounded-card overflow-hidden shadow-card relative ${
        dark ? 'bg-ink text-white' : 'bg-white text-ink border border-ink/5'
      }`}
    >
      <div className="aspect-[4/3] bg-ink relative overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-700"
        />
        {badge && (
          <div
            className={`absolute top-4 left-4 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full ${
              dark ? 'bg-speedy text-white' : 'bg-white text-ink'
            }`}
          >
            {badge}
          </div>
        )}
        <div className="absolute bottom-4 left-4 h-archivo text-white text-5xl">
          {kind === 'fast' ? 'FAST' : kind === 'avtagbar' ? 'AVTAGBAR' : 'ELEKTRISK'}
        </div>
      </div>
      <div className="p-6">
        <p className={`text-sm mb-4 ${dark ? 'text-white/70' : 'text-mute'}`}>{desc}</p>
        <div className="flex items-baseline gap-3 mb-2">
          <span className="h-archivo text-4xl">{ourPrice}</span>
          <span className={`text-sm line-through ${dark ? 'text-white/40' : 'text-mute'}`}>
            {competitorPrice}
          </span>
        </div>
        <div className="text-xs text-speedy font-bold uppercase tracking-wider mb-5">
          ↓ 300 kr {locale === 'sv' ? 'vs Dragkrokexperten' : 'vs Dragkrokexperten'}
        </div>
        <Link
          href={`/${locale}/dragkrokar`}
          className={`block text-center font-bold uppercase tracking-wider rounded-xl py-3 transition-colors ${
            dark ? 'bg-speedy text-white hover:bg-speedy-dark' : 'bg-ink text-white hover:bg-speedy'
          }`}
        >
          {locale === 'sv' ? 'Hitta för min bil' : 'Find for my car'} →
        </Link>
      </div>
    </article>
  );
}
