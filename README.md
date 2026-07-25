# Ledger — Invoicing Landing Page

**Internship Project — NeuroFive Solutions**

A responsive SaaS landing page for **Ledger**, an invoicing product for freelancers. Component-based UI, consistent design system, no backend.

**Live demo:**https://ledger-landing-tau.vercel.app/

## Tech stack

- React 19 + Vite
- Tailwind CSS v4 (custom design tokens, not default theme)
- lucide-react (icons)
- Fonts: Fraunces, IBM Plex Sans, IBM Plex Mono

## Why React

Component reuse maps directly onto the task requirement — the page is built from small, single-purpose components instead of one large file. JSX keeps markup and logic (e.g. modal state, form validation) together per component, which is easier to review than splitting HTML and behavior into separate files.

## Features

- Fully responsive: mobile, tablet, desktop breakpoints
- Custom design system: colors, type, and spacing defined once in `src/index.css`, used everywhere as Tailwind utilities
- Working sign-in / start-free modal with controlled form and email validation (no backend — states that clearly on submit)
- FAQ accordion with per-item state
- Accessible: visible focus states, `aria` attributes on interactive elements, `prefers-reduced-motion` support

## Run locally

```bash
npm install
npm run dev       # http://localhost:5173

```

