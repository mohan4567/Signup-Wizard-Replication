# Extroverts Signup Wizard

A frontend-only, responsive replication of the Extroverts app's 4-step
signup flow (email → OTP verification → profile → additional details),
built for a frontend engineering assessment.

## Features

- Landing page → Terms & Conditions → 4-step Signup Wizard → Success
- Real email OTP delivery via [EmailJS](https://www.emailjs.com/) browser SDK (no custom backend)
- Six-box OTP input with paste, backspace, and keyboard navigation support
- OTP expiry (5 min), resend cooldown (30s), wrong/expired/empty/partial code handling
- Full client-side validation: email, name, age (18+ gate), pronouns, state/city dependency, college
- Loading states, toast + inline error handling, duplicate-submit prevention
- Back/forward navigation that preserves entered data; changing email resets OTP state
- Progress indicator, route guards (can't skip steps via the URL bar)
- LocalStorage persistence of non-sensitive progress (safe refresh recovery)
- Fully responsive: 320px mobile up through 1440px+ desktop
- Accessible: labeled fields, keyboard support, visible focus states, aria attributes

## Technology stack

React · Vite · JavaScript/JSX · React Router · CSS (custom design system) ·
Poppins · React Icons · EmailJS browser SDK · React Context for state ·
localStorage for persistence

## Installation

Requires [Node.js](https://nodejs.org/) 18+ and npm.

```bash
npm install
```

## Environment setup

1. Copy the example env file:

   ```bash
   cp .env.example .env
   ```

2. Fill in your EmailJS values in `.env`:

   ```
   VITE_EMAILJS_SERVICE_ID=your_service_id
   VITE_EMAILJS_TEMPLATE_ID=your_template_id
   VITE_EMAILJS_PUBLIC_KEY=your_public_key
   ```

`.env` is git-ignored — never commit real credentials.

## EmailJS setup

1. Create a free account at [emailjs.com](https://www.emailjs.com/).
2. Add an **Email Service** (e.g. Gmail) under *Email Services* and copy its **Service ID**.
3. Create an **Email Template** under *Email Templates* with a body like:

   ```
   To: {{to_email}}
   Subject: Your Signup Verification Code

   Hello,

   Your verification code is: {{otp_code}}

   This code is valid for 5 minutes.
   If you did not request this code, please ignore this email.
   ```

   Copy the **Template ID**.
4. Under *Account → General*, copy your **Public Key**.
5. Put all three values into `.env` as shown above.

If `.env` is left unconfigured, the app automatically falls back to a
**Development OTP** (`123456`) so you can still test the full flow locally.
This fallback is clearly labeled in the UI and is never used for real
authentication.

## How to run

```bash
npm run dev
```

Opens at `http://localhost:5173`.

## How to build

```bash
npm run build
npm run preview   # serve the production build locally
```

## How to deploy

The `dist/` folder produced by `npm run build` can be deployed as a static
site to Vercel, Netlify, or GitHub Pages. Remember to set the
`VITE_EMAILJS_*` environment variables in your host's dashboard (not in the
repo) for production OTP delivery.

## Testing checklist

- [ ] Empty email → inline error
- [ ] Invalid email format → inline error
- [ ] Whitespace-only email → inline error
- [ ] Valid email → loading spinner → OTP sent toast → advances to Step 2
- [ ] Empty OTP submit → error
- [ ] Partial OTP submit → error
- [ ] Wrong OTP → error
- [ ] Expired OTP (wait 5 min, or edit `OTP_VALIDITY_MS` in `src/utils/otp.js` for a quick test) → error
- [ ] Resend OTP → new code, cooldown timer, previous code invalidated
- [ ] Correct OTP → advances to Step 3
- [ ] Change Email from Step 2 → returns to Step 1, resets OTP state
- [ ] Empty/invalid first & last name → inline errors
- [ ] Age under 18 → blocked with explicit message
- [ ] Empty pronouns → inline error
- [ ] State without city, or city without state → inline errors
- [ ] Changing state clears the previously selected city
- [ ] Empty college → inline error
- [ ] Back navigation at every step preserves previously entered data
- [ ] Refreshing mid-wizard restores progress (except OTP/session-sensitive fields)
- [ ] Direct URL navigation to `/signup` without accepting terms redirects to `/terms`
- [ ] Double-clicking submit buttons does not duplicate requests
- [ ] Mobile (320px), tablet (768px), desktop (1024px+) layouts all work without horizontal scroll
- [ ] Full keyboard navigation, including OTP boxes

## Known frontend-only limitation

This is a **frontend-only** assessment build. OTP verification state lives
entirely in the browser (React state + localStorage for non-sensitive
fields). EmailJS genuinely delivers a real email from the browser, but there
is no backend, database, or server-side session — so this demonstrates
**real email delivery + frontend OTP interaction + validation + UX**, not a
production-grade secure authentication system. No account is created on any
server; the Success page's "signup completed" state is local to the
browser session.

## Project structure

```
src/
├── components/   Reusable UI: Button, Input, Select, Checkbox, Toast, OTPInput, ProgressBar, LoadingSpinner, PageContainer
├── pages/        LandingPage, TermsPage, SignupPage, SuccessPage
├── steps/        Step1Email, Step2OTP, Step3Profile, Step4Details
├── data/         locations.js (state → city dataset, pronoun options)
├── utils/        validation.js, otp.js, email.js, storage.js
├── context/      SignupContext.jsx (centralized reducer-based state)
├── hooks/        useSignup.js, useCountdown.js
├── styles/       globals.css, components.css, landing.css, terms.css, signup.css, responsive.css
├── App.jsx
└── main.jsx
```
