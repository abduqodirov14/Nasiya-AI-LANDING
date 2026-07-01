# NasiyaAI

> AI-powered Telegram assistant for Uzbek shopkeepers.  
> Voice-based credit tracking, customer management, and payment reminders.

---

## Overview

NasiyaAI helps small shopkeepers manage credit sales (nasiya) through a Telegram bot. Instead of writing in notebooks, shopkeepers simply send voice messages — AI handles the rest.

### Features

- **Voice → Data** — Speak in Uzbek or Russian, AI structures the information
- **Customer Profiles** — Full credit history per customer
- **Risk Analysis** — AI predicts repayment probability
- **Auto Reminders** — Automatic Telegram reminders on due dates

---

## Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | React 18, TypeScript, Tailwind CSS v4 |
| Animations | Motion (Framer Motion) |
| Build | Vite 6 |
| Bot | Telegram Bot API |

---

## Getting Started

```bash
# Install dependencies
pnpm install

# Start development server
pnpm dev

# Build for production
pnpm build
```

---

## Project Structure

```
src/
├── main.tsx                      # Entry point
├── app/App.tsx                   # Root component
├── components/
│   ├── layout/                   # Navbar, Footer, LoadingScreen, BackgroundMusic
│   ├── sections/                 # Hero, Problem, HowItWorks, Features, Risk, Stats, CTA
│   └── ui/                       # GlassCard, WaveformBars, AnimatedCounter, PhoneMockup
├── i18n/translations.ts          # UZ / RU / EN translations
├── hooks/useScrollPosition.ts    # Custom hooks
├── lib/constants.ts              # Shared constants
└── styles/                       # Tailwind config, fonts, theme
```

---

## Bot Setup

The Telegram bot welcomes new users with:

```
Salom! NasiyaAI botiga xush kelibsiz 🎙️

Ovozli xabar yuboring — nasiya avtomatik yoziladi, 
muddat kuzatiladi, eslatma o'zi ketadi.

⚙️ Hozir test rejimida ishlayapmiz, 
asosiy funksiyalar tez orada qo'shiladi.
```

---

## Environment

- Node.js 18+
- pnpm 8+

---

## License

Private — All rights reserved.
