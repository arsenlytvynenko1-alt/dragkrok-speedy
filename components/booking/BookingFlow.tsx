'use client';

import { useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { generateSlots, groupSlotsByDay, type Slot } from '@/lib/slots';
import { formatSek, formatDate, formatTime } from '@/lib/format';
import { isValidEmail, isValidPhone, formatRegnrDisplay } from '@/lib/validation';
import type { Product, PaymentMethod } from '@/lib/types';
import type { Locale } from '@/lib/i18n';

const DEPOSIT = 990;

export default function BookingFlow({
  product,
  regnr,
  locale,
}: {
  product: Product;
  regnr: string;
  locale: Locale;
}) {
  const t = useTranslations('booking');
  const tr = useTranslations('result');
  const router = useRouter();

  const slots = useMemo(() => generateSlots(), []);
  const grouped = useMemo(() => groupSlotsByDay(slots), [slots]);

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [slot, setSlot] = useState<Slot | null>(null);
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [consent, setConsent] = useState(false);
  const [method, setMethod] = useState<PaymentMethod>('klarna');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const canStep2 = !!slot;
  const canStep3 =
    firstName.trim() && lastName.trim() && isValidPhone(phone) && isValidEmail(email) && consent;

  async function submit() {
    if (!slot) return;
    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          regnr,
          productId: product.id,
          slotStart: slot.start,
          slotEnd: slot.end,
          customer: { firstName, lastName, phone, email, message: message || undefined },
          method,
          locale,
        }),
      });
      const data = await res.json();
      if (!data.ok) {
        setError(`Error: ${data.error ?? 'unknown'}`);
        setSubmitting(false);
        return;
      }
      router.push(`/${locale}/boka/klar?id=${data.id}&slot=${encodeURIComponent(slot.start)}`);
    } catch {
      setError('Network error');
      setSubmitting(false);
    }
  }

  return (
    <div className="grid lg:grid-cols-[1fr_380px] gap-6 lg:gap-8">
      {/* MAIN */}
      <div className="bg-white rounded-card shadow-card p-6 lg:p-10 border border-ink/5">
        <Stepper step={step} labels={[t('stepSlot'), t('stepContact'), t('stepPay')]} />

        {step === 1 && (
          <SlotPicker
            grouped={grouped}
            selected={slot}
            onSelect={setSlot}
            heading={t('slotHeading')}
            help={t('slotHelp')}
            noSlots={t('noSlots')}
            locale={locale}
          />
        )}

        {step === 2 && (
          <div className="space-y-5">
            <h2 className="h-archivo text-3xl text-ink">{t('contactHeading')}</h2>

            <Field label={t('regnrLabel')}>
              <input
                value={formatRegnrDisplay(regnr)}
                readOnly
                className="input-base bg-paper cursor-not-allowed regnr-input font-bold"
              />
            </Field>

            <div className="grid sm:grid-cols-2 gap-4">
              <Field label={t('firstName')} required>
                <input value={firstName} onChange={(e) => setFirstName(e.target.value)} className="input-base" />
              </Field>
              <Field label={t('lastName')} required>
                <input value={lastName} onChange={(e) => setLastName(e.target.value)} className="input-base" />
              </Field>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <Field label={t('phone')} required>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+46 70 123 45 67"
                  className="input-base"
                />
              </Field>
              <Field label={t('email')} required>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="namn@example.com"
                  className="input-base"
                />
              </Field>
            </div>

            <Field label={t('message')}>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                rows={3}
                className="input-base resize-y min-h-[80px]"
              />
            </Field>

            <label className="flex items-start gap-3 text-sm cursor-pointer">
              <input
                type="checkbox"
                checked={consent}
                onChange={(e) => setConsent(e.target.checked)}
                className="mt-1 w-4 h-4 accent-speedy"
              />
              <span>{t('consent')}</span>
            </label>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-5">
            <h2 className="h-archivo text-3xl text-ink">{t('payHeading')}</h2>
            <p className="text-mute">{t('payInfo')}</p>

            <div className="grid grid-cols-3 gap-2">
              {(['klarna', 'swish', 'card'] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setMethod(m)}
                  className={`rounded-xl border-2 px-3 py-4 font-bold text-sm uppercase tracking-wider transition-colors ${
                    method === m
                      ? 'border-speedy bg-speedy/5 text-speedy'
                      : 'border-ink/10 text-ink hover:border-ink/30'
                  }`}
                >
                  {m === 'klarna' ? t('methodKlarna') : m === 'swish' ? t('methodSwish') : t('methodCard')}
                </button>
              ))}
            </div>

            <div className="bg-paper rounded-xl p-4 text-sm text-ink/80">
              {method === 'klarna' && t('klarnaInfo')}
              {method === 'swish' && t('swishInfo')}
              {method === 'card' && t('cardInfo')}
            </div>

            {error && (
              <div className="bg-speedy/10 text-speedy text-sm rounded-xl p-3 font-medium">{error}</div>
            )}
          </div>
        )}

        {/* nav buttons */}
        <div className="mt-10 flex justify-between gap-3">
          {step > 1 ? (
            <button
              type="button"
              onClick={() => setStep((s) => (s === 3 ? 2 : 1))}
              className="text-sm font-bold uppercase tracking-wider text-mute hover:text-ink px-4 py-2"
            >
              {t('back')}
            </button>
          ) : (
            <span />
          )}

          {step < 3 ? (
            <button
              type="button"
              disabled={(step === 1 && !canStep2) || (step === 2 && !canStep3)}
              onClick={() => setStep((s) => (s === 1 ? 2 : 3))}
              className="bg-speedy hover:bg-speedy-dark disabled:opacity-40 text-white font-bold uppercase tracking-wider rounded-full px-7 py-3 shadow-cta transition-colors"
            >
              {t('next')}
            </button>
          ) : (
            <button
              type="button"
              disabled={submitting}
              onClick={submit}
              className="bg-speedy hover:bg-speedy-dark disabled:opacity-40 text-white font-bold uppercase tracking-wider rounded-full px-7 py-3 shadow-cta transition-colors"
            >
              {submitting ? t('processing') : t('payCta')}
            </button>
          )}
        </div>
      </div>

      {/* SUMMARY */}
      <aside className="bg-ink text-white rounded-card p-6 lg:p-7 h-fit lg:sticky lg:top-24">
        <div className="text-[10px] uppercase tracking-widest text-white/40 font-bold">
          Speedy Bilservice Eskilstuna
        </div>
        <h3 className="h-archivo text-2xl mt-2">
          {product.brand} · {tr(product.type)}
        </h3>
        <div className="text-sm text-white/60 mt-1">
          Regnr <span className="regnr-input text-white font-bold">{formatRegnrDisplay(regnr)}</span>
        </div>

        {slot && (
          <div className="mt-5 text-sm bg-white/5 border border-white/10 rounded-xl p-4">
            <div className="text-xs uppercase tracking-widest text-white/40 mb-1">När</div>
            <div className="font-bold text-white">{formatDate(slot.start, locale)}</div>
            <div className="text-white/70">
              {formatTime(slot.start)}–{formatTime(slot.end)}
            </div>
          </div>
        )}

        <dl className="mt-5 text-sm space-y-1.5 border-t border-white/10 pt-5">
          <Row label={tr('hardware')} value={formatSek(product.priceComponents.hardware)} />
          <Row label={tr('elsats')} value={formatSek(product.priceComponents.elsats)} />
          <Row label={tr('montering')} value={formatSek(product.priceComponents.montering)} />
        </dl>

        <div className="mt-4 border-t border-white/10 pt-4 flex justify-between items-baseline">
          <span className="h-bebas text-xl tracking-wider">{tr('total')}</span>
          <span className="h-archivo text-3xl">{formatSek(product.ourTotal)}</span>
        </div>
        <div className="text-xs text-white/40 flex justify-between mt-1">
          <span>{tr('competitorPrice')}</span>
          <span className="line-through">{formatSek(product.competitorTotal)}</span>
        </div>
        <div className="mt-2 inline-flex items-center gap-1 bg-speedy text-white text-xs font-bold rounded-full px-3 py-1">
          ↓ {tr('savings')}
        </div>

        <div className="mt-5 bg-speedy/20 border border-speedy/40 rounded-xl p-4 text-sm">
          <div className="flex justify-between font-bold text-white">
            <span>{t('depositLabel')}</span>
            <span>{formatSek(DEPOSIT)}</span>
          </div>
          <div className="flex justify-between text-white/60 text-xs mt-1">
            <span>{t('remainingLabel')}</span>
            <span>{formatSek(product.ourTotal - DEPOSIT)}</span>
          </div>
        </div>
      </aside>
    </div>
  );
}

function Stepper({ step, labels }: { step: 1 | 2 | 3; labels: string[] }) {
  return (
    <ol className="flex items-center gap-2 mb-8">
      {labels.map((label, i) => {
        const idx = (i + 1) as 1 | 2 | 3;
        const active = step === idx;
        const done = step > idx;
        return (
          <li key={label} className="flex items-center gap-2 flex-1">
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${
                done ? 'bg-speedy text-white' : active ? 'bg-ink text-white' : 'bg-paper text-mute'
              }`}
            >
              {done ? '✓' : idx}
            </div>
            <span
              className={`text-xs sm:text-sm font-bold uppercase tracking-wider hidden sm:inline ${
                active ? 'text-ink' : done ? 'text-speedy' : 'text-mute'
              }`}
            >
              {label}
            </span>
            {i < labels.length - 1 && (
              <div className={`flex-1 h-px ${done ? 'bg-speedy' : 'bg-ink/15'}`} />
            )}
          </li>
        );
      })}
    </ol>
  );
}

function SlotPicker({
  grouped,
  selected,
  onSelect,
  heading,
  help,
  noSlots,
  locale,
}: {
  grouped: { date: string; slots: Slot[] }[];
  selected: Slot | null;
  onSelect: (s: Slot) => void;
  heading: string;
  help: string;
  noSlots: string;
  locale: Locale;
}) {
  const haveAny = grouped.some((g) => g.slots.some((s) => s.available));
  return (
    <div>
      <h2 className="h-archivo text-3xl text-ink mb-1">{heading}</h2>
      <p className="text-mute mb-6">{help}</p>

      {!haveAny ? (
        <div className="bg-paper rounded-xl p-6 text-center text-mute">{noSlots}</div>
      ) : (
        <div className="space-y-5 max-h-[440px] overflow-y-auto pr-2">
          {grouped.map((g) => (
            <div key={g.date}>
              <div className="text-sm font-bold text-ink mb-2 uppercase tracking-wider">
                {formatDate(g.slots[0].start, locale)}
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {g.slots.map((s) => {
                  const active = selected?.id === s.id;
                  return (
                    <button
                      key={s.id}
                      type="button"
                      disabled={!s.available}
                      onClick={() => onSelect(s)}
                      className={`rounded-xl border-2 py-2 px-3 text-sm font-mono font-bold transition-colors ${
                        active
                          ? 'border-speedy bg-speedy text-white'
                          : s.available
                          ? 'border-ink/10 hover:border-speedy text-ink'
                          : 'border-ink/5 text-mute/40 line-through cursor-not-allowed'
                      }`}
                    >
                      {formatTime(s.start)}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function Field({
  label,
  required,
  children,
}: {
  label: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="text-xs uppercase tracking-widest font-bold text-mute mb-1.5 block">
        {label}
        {required && <span className="text-speedy ml-0.5">*</span>}
      </span>
      {children}
    </label>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between">
      <dt className="text-white/60">{label}</dt>
      <dd className="text-white">{value}</dd>
    </div>
  );
}
