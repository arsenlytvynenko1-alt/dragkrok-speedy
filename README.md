# Speedy Dragkrok — MVP

Сайт продажи фаркопов с reg-номерным букингом для **Speedy Bilservice Eskilstuna**.
Цены автоматически на **300 kr ниже Dragkrokexperten**.

## Стек
- Next.js 16 (App Router) + TypeScript
- Tailwind CSS
- next-intl (sv / en)
- Mock vehicle lookup (легко переключается на car.info / biluppgifter через env)
- In-memory bookings store (заменить на Neon Postgres перед prod)

## Запуск

```bash
cd dragkrok-speedy
pnpm install          # или npm install / yarn
cp .env.example .env.local
pnpm dev              # http://localhost:3000
```

Откроется на `/sv` (шведский) автоматически. Переключение языка — кнопка SV/EN в шапке.

## Структура

```
app/
  [locale]/
    page.tsx                       Hero c reg-lookup
    resultat/[regnr]/page.tsx      Карточка авто + варианты фаркопов
    boka/[productId]/page.tsx      3-шаговый booking-флоу
    boka/klar/page.tsx             Confirmation
    dragkrokar/page.tsx            Каталог
    om-oss, garanti, faq, kontakt, villkor, integritetspolicy, cookies
  api/
    lookup/route.ts                POST regnr → vehicle + products
    bookings/route.ts              POST booking + mock payment
components/
  Header, Footer, CookieBanner
  ui/RegnrInput
  result/{VehicleCard, ProductCard}
  booking/BookingFlow              stepper + slot picker + form + payment
lib/
  i18n.ts, types.ts, validation.ts, format.ts, slots.ts, products.ts
  lookup/{index.ts, mock.ts}       абстракция провайдера, mock на старте
  bookings-store.ts                in-memory (TODO: Neon)
data/
  mock-vehicles.json               10 типовых SE-машин
  products.json                    26 фаркопов, цены = competitor − 300 kr
messages/sv.json, en.json
```

## Тестовые регистрационные номера

| Regnr   | Машина              |
|---------|---------------------|
| ABC 123 | Volvo XC60 2019     |
| DEF 456 | Volvo V60 2021      |
| GHI 789 | VW Tiguan 2020      |
| JKL 012 | VW Golf 2018        |
| MNO 345 | Toyota RAV4 2022    |
| PQR 678 | BMW X3 2020         |
| STU 901 | Audi Q5 2019        |
| VXY 234 | Skoda Octavia 2021  |
| ZAB 567 | Tesla Model Y 2023  |
| CDE 890 | Kia Sorento 2022    |

Любой другой валидный regnr (формат `ABC123` или `ABC12A`) вернёт одну из этих машин по хешу — demo «just works».

## TODO для запуска в продакшен (нужны данные от заказчика)

- [ ] Логотип SVG Speedy Bilservice
- [ ] 5-10 реальных продуктовых фото фаркопов (сейчас placeholders)
- [ ] Klarna merchant_id и api_key (test + prod) → `.env.local`
- [ ] Swish e-handel .p12 сертификат + пароль
- [ ] Stripe publishable + secret keys
- [ ] Resend API key + verified domain
- [ ] 46elks username + api_password
- [ ] Актуальные цены 10-15 топовых фаркопов (для каталога в Эскильстуне)
- [ ] Фото мастерской и команды для `/om-oss`
- [ ] org.nummer Speedy Bilservice для footer и юр.страниц
- [ ] Подключить реальный provider пробивки номера: car.info (рекомендуем) или biluppgifter
- [ ] Заменить in-memory `bookings-store.ts` на Neon Postgres (схема в промпт-документе)
- [ ] Подключить Resend для email-подтверждений
- [ ] Подключить 46elks для SMS-подтверждений
- [ ] Настроить Klarna / Swish / Stripe routes в `app/api/`
- [ ] Vercel link + env pull

## Деплой на Vercel

```bash
vercel link
vercel env pull .env.local
vercel deploy            # preview
vercel deploy --prod     # production
```

## Преимущество UVP

Конкурент `dragkrokexperten.se` не даёт ввести reg-номер и получить цену "под ключ".
Мы даём: regnr → бренд/модель → 3 варианта фаркопа → бронь установки за < 90 сек.
Плюс **−300 kr** на всех позициях.
