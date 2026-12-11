# KhataKatha — CDSL Reimagine Ideathon 2026 Prototype

A frontend-only, guided-demo React prototype that turns a demat holder's monthly
CAS into a 60-second voice and visual story, in six Indian languages, with four
behavioural nudge features sitting on top.

Built by **Team Ad Astra, XLRI Jamshedpur** for the **CDSL Reimagine Ideathon 2026**.

## Quick start

```bash
cd khatakatha
npm install
npm run dev
```

Open http://localhost:5173. On first visit the guided demo tour starts
automatically. A **"Restart Demo Tour"** button sits bottom-right at all times.

## Tech stack

- React 18 + TypeScript + Vite
- Tailwind CSS v3 (custom tokens — no UI kit)
- React Router v6
- Zustand for state (with `persist` for language, consent, goals, tour-seen)
- Framer Motion for tour overlay + modal transitions
- Recharts for Ruko Socho history, dashboard KPIs
- Lucide React icons (24px+, every icon paired with a label)
- Browser Web Speech API for voice playback (no backend, no key)

## Architecture

- `src/i18n/` — one JSON per language (`en`, `hi`, `bn`, `ta`, `te`, `mr`) and a
  small `useTranslation()` hook that falls back to English for any missing key.
- `src/store/` — Zustand stores: language, user/consent/goals, demo tour.
- `src/data/` — All mock JSON: Sunita's profile, holdings, goals, SEBI register,
  Saheli circles, jargon dictionary. **No live APIs anywhere.**
- `src/components/`
  - `layout/` — TopBar (with LanguageSwitcher, visible at all times), BottomNav.
  - `tour/` — TourOverlay (12-step guided walkthrough with dim + saffron
    highlight ring), RestartTourButton.
  - `common/` — Button, Card, Modal, Toast.
  - `demo/` — DemoModeBanner, SimulatedDataBadge.
- `src/pages/` — the twelve routes below.

## Routes

| Route            | Page                                             |
|------------------|--------------------------------------------------|
| `/onboarding`    | 3-step consent flow (mobile → OTP → DPDP)        |
| `/home`          | Personalised greeting + story hero + 4 tiles     |
| `/bolo-khata`    | Full-screen voice player, tap-to-define jargon   |
| `/mera-goal`     | Goal list + add goal + suitability self-check    |
| `/ruko-socho`    | Pause-before-panic with 2008/2020 history chart  |
| `/asli-check`    | SEBI-register check against mock register        |
| `/saheli`        | Mock Saheli Circles join flow                    |
| `/fraud-shield`  | 6 fraud cards + "I've been scammed" checklist    |
| `/rights`        | 8 investor rights accordion                      |
| `/whatsapp-sim`  | Mock WhatsApp chat with Play / bot replies       |
| `/ivr-sim`       | Feature-phone IVR mock with keypad               |
| `/dashboard`     | KPI tiles + opt-in growth + language pie         |

## Guided tour

12 stops in the exact order from the spec:
language → consent → greeting → voice player → jargon → goal card → add goal →
Ruko Socho → Asli Check → Saheli → Fraud Shield → Dashboard.

Each stop auto-navigates to its route, highlights the target element (saffron
ring + dim background), and lets the judge choose **Previous / Skip / Next**.

## Simulated vs production-ready

| Area                | Prototype                              | Production                                     |
|---------------------|----------------------------------------|------------------------------------------------|
| CAS fetch           | Hardcoded `mockHoldings.json`          | CDSL CAS consent flow                          |
| Translations        | Pre-translated JSON (6 langs)          | BHASHINI API, 22 languages                     |
| Voice               | Browser Web Speech API                 | Pre-generated BHASHINI audio per month         |
| SEBI check          | Hardcoded `mockSebiRegister.json`      | SEBI intermediary database                     |
| Suitability         | Hardcoded rule table                   | Rule table (no AI) kept, same approach         |
| Dashboard           | Mock KPIs (`Dashboard.tsx`)            | Aggregated anonymised production metrics       |
| WhatsApp / IVR      | In-app mock                            | WhatsApp Business API + Exotel/IVR gateway     |

Everything that is simulated is clearly labelled with a saffron **"Demo"** or
**"Simulated data for demo"** badge, and the top banner links to a modal that
spells out every limitation in one place.

## Accessibility

- All buttons have `aria-label`s, all images have `alt` text.
- Keyboard-navigable (Tab, Enter/Space, Esc).
- 3px saffron focus ring.
- 48px minimum tap targets, 17px body font (16px on mobile).
- WCAG AA contrast on all pairs — tokens chosen for 4.5:1+ on body text.

## Notes

- Light mode only, as per the brief (rural users expect bright, paper-like UI).
- No real product names anywhere — only generic types (Diversified Equity Fund,
  Government Bond, Index ETF).
- All personal data in the demo is clearly fake (PAN masked, mobile `+91 98765 43210`).
