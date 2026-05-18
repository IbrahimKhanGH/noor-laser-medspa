# Noor Laser Medspa — Redesign Concept

A premium, editorial landing page concept for **Noor Laser Medspa** in
Richardson, Texas. Built as a design-led proof of concept for the business
owner — not a full production site.

## Stack

- Next.js 14 (App Router)
- Tailwind CSS 3
- TypeScript
- `next/font` for Cormorant Garamond (serif) + Inter (sans)
- `next/image` with Unsplash placeholder imagery

No backend, no CMS, no auth — by design.

## Run locally

```bash
npm install
npm run dev
```

Open <http://localhost:3000>.

## Deploy

Push to a Git repo and import into Vercel. Build command `next build`,
output `Next.js` — no config required.

## Design notes

- **Palette** — warm ivory `#F8F4ED`, champagne `#C9A876`, sand `#E8DFD3`,
  charcoal `#221E18`. Defined in `tailwind.config.ts`.
- **Type** — Cormorant Garamond for editorial display, Inter for UI/body.
- **Layout** — generous whitespace, asymmetric image grids, hairline
  dividers, eyebrow + number markers, no loud gradients.
- **Mobile** — full-bleed hero, single-column rhythm, sliding off-canvas
  menu, large tap targets, identical typographic restraint as desktop.
- **Imagery** — replace Unsplash URLs in `components/Hero.tsx`,
  `Philosophy.tsx`, `Services.tsx`, `Booking.tsx` with on-brand photography
  before showing the owner.

## Structure

```
app/
  layout.tsx        # fonts + metadata
  page.tsx          # composes the homepage
  globals.css       # tokens + component primitives
components/
  Navbar.tsx
  Hero.tsx
  Philosophy.tsx
  Services.tsx
  Trust.tsx
  Booking.tsx
  Footer.tsx
  Logo.tsx
```
