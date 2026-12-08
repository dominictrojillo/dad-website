# Don's Comedor

A fast, mobile-first website for **Don's Comedor**, a Filipino home-cooking and catering business run by my dad, Dones Trojillo, in Ellicott City, Maryland. Customers can browse the menu, see photos of past events, read his story, and send a catering request.

**Live site:** https://dad-website-tawny.vercel.app

![Home page](docs/screenshots/home.jpg)

## Why I built it

I built this site for my dad as a birthday gift. It gives his catering business one link where customers can see the menu, prices and photos, and send a request with everything he needs to quote a price.

> **Pre-launch status.** The deployed site uses a reserved fictional phone number and asks search engines not to index it, until my dad decides which contact details he wants public. [docs/BEFORE-LAUNCH.md](docs/BEFORE-LAUNCH.md) lists the steps to go live.

## Key features

- **Menu** grouped into Lechon, Mains, Starters & Noodles, Rice and Sweets, with photos, prices, serving sizes and lead times
- **Reservation form** that emails catering requests through a Next.js Server Action and Resend, with spam protection (a honeypot field plus rate limiting)
- **Photo gallery** with a lightbox, and an **About** page that tells Don's story as a timeline
- **Mobile-first layout** with a sticky "Call / Text" bar on phones
- **SEO-ready**: structured data, a sitemap, and a `robots.txt` that blocks crawlers until launch
- **Owner-editable content**: every price, dish and phone number lives in one folder, with a plain-English guide for making changes

## Technologies

| Area | Tools |
|---|---|
| Framework | Next.js 15 (App Router, Server Actions, static generation) |
| Language | TypeScript, React 19 |
| Styling | Tailwind CSS 4 with a custom design-token theme |
| Email | Resend API |
| Fonts | Fraunces and Inter through `next/font` |
| Hosting | Vercel |

## Setup and running

Requires Node.js 20 or newer.

```bash
git clone https://github.com/dominictrojillo/dad-website.git
cd dad-website
npm install
npm run dev          # http://localhost:3000
```

Other commands:

```bash
npm run build        # production build
npm run start        # serve the production build
npm run typecheck    # TypeScript check, no output files
```

The reservation form works without any configuration. Until a Resend API key is set, it tells visitors to text Don instead of pretending to send. To turn on email delivery, copy `.env.example` to `.env.local` and add `RESEND_API_KEY` (see [The reservation form](#the-reservation-form) below).

## Testing

There is no automated test suite. Each change is checked with:

```bash
npm run typecheck    # strict TypeScript across the whole project
npm run build        # compiles and prerenders all 11 routes; fails on any type or build error
```

Then, by hand, in `npm run dev`: every page loads at desktop and phone widths, the menu links jump to their sections, and the reservation form rejects empty required fields and shows the text-Don fallback when no API key is set.

## Screenshots

| Menu | Reservation form |
|---|---|
| ![Menu page](docs/screenshots/menu.jpg) | ![Reservation page](docs/screenshots/reserve.jpg) |

**On a phone**

<img src="docs/screenshots/mobile.jpg" alt="Home page on a phone" width="300">

## What I learned

- **Separate content from code.** My dad will never open a component file, so every price, dish and phone number lives in `src/content/`, and `docs/MAINTENANCE.md` explains how to change them without any programming.
- **Accessibility checks catch design mistakes.** The gold accent I picked failed WCAG AA contrast on the cream background (2.36:1), so the design system has a darker gold just for light backgrounds.
- **Handle failure honestly.** The form never reports success for a message it couldn't deliver. Without email configured, it sends the customer to text instead.
- **Optimize images.** The gallery photos came in as 32 MB of phone screenshots. Cropping and re-encoding them brought that down to 2.2 MB without visible loss.

## Project structure

```
src/
├── app/                 routes, root layout, global stylesheet
│   ├── globals.css      ← all design tokens live here
│   ├── layout.tsx       fonts, metadata, page shell
│   ├── page.tsx         home
│   ├── menu/            the full menu
│   ├── gallery/         photographs, with a lightbox
│   ├── about/           Don's story as a timeline
│   ├── reserve/         reservation form + its server action
│   ├── robots.ts        blocks crawlers until site.isLaunched
│   └── sitemap.ts
├── components/
│   ├── layout/          Header, Footer, MobileActionBar
│   ├── sections/        page sections (Hero, StoryTeaser, …)
│   └── ui/              Button, Reveal, Wordmark
├── content/             ← all copy and business data
│   ├── site.ts          name, phone, email, service area, lead times
│   └── menu.ts          every dish, price, and photo
docs/                    project brief, MAINTENANCE.md, BEFORE-LAUNCH.md
public/images/           optimized, web-ready photography
_originals/              untouched source photos — never deleted, never served
```

**Two rules keep this maintainable:**

1. **Content never lives in a component.** Text, prices, and phone numbers come
   from `src/content/`. Components decide how things look, not what they say.
2. **Colour and type never get hardcoded.** Everything comes from the `@theme`
   block in `globals.css`. Change a token, the whole site follows.

To change a price or a phone number, see **[docs/MAINTENANCE.md](docs/MAINTENANCE.md)** —
written in plain English, no programming assumed.

---

## Design system

| Token | Value | Use |
|---|---|---|
| `char` | `#0F0D0B` | primary dark ground |
| `char-soft` | `#17130F` | raised dark surface |
| `cacao` | `#3B2A20` | brown, borders, body text on cream |
| `ember` | `#C8963E` | gold accent — **dark grounds only** |
| `ember-deep` | `#8A621C` | gold accent — **cream grounds only** |
| `cream` | `#F6F1E7` | light ground |
| `sili` | `#8C2F2A` | deep red, used sparingly |

Type is **Fraunces** (display) over **Inter** (body), both variable and
self-hosted through `next/font`.

The site alternates between two grounds: **dark for the cooking** — fire, smoke,
the story — and **cream for the table** — the menu, prices, forms. That rhythm
is the core visual idea, and it maps the layout onto the actual business.

> **Accessibility note.** `ember` on cream is only 2.36:1 and fails WCAG AA. That
> is exactly why `ember-deep` exists. Gold on dark, deep gold on light — do not
> swap them.

---

## Deploying

The site is a fully static Next.js build and deploys to Vercel with no
configuration.

1. Push to GitHub.
2. At [vercel.com/new](https://vercel.com/new), import `dad-website`.
3. Accept every default and deploy.

Every later push to `main` redeploys automatically. Previous deployments stay
one click away in the Vercel dashboard.

Once a real domain is connected, update `site.url` in `src/content/site.ts` so
canonical links and share previews point at the right place.

---

## The reservation form

`/reserve` posts through a Server Action to Resend. There is no payment step —
it starts a conversation and Don quotes back.

**Until `RESEND_API_KEY` is set, the form tells visitors to text Don instead.**
That is deliberate: it never reports success for a request it could not deliver.

To turn delivery on:

1. Create an account at [resend.com](https://resend.com) **using the inbox that
   should receive the requests**. Resend's shared test sender only delivers to
   the address the account was created with, so signing up as that inbox means
   it works straight away with no domain to configure.
2. Create an API key.
3. In Vercel → Settings → Environment Variables, add `RESEND_API_KEY`, then
   redeploy.

`INQUIRY_TO` and `INQUIRY_FROM` are optional overrides — see `.env.example`.
Once `donscomedor.com` is verified in Resend, set `INQUIRY_FROM` to an address
on that domain and mail will stop coming from `onboarding@resend.dev`.

Spam handling is a hidden honeypot field plus a small in-memory rate limit. The
limit resets on cold start and is not shared between serverless instances —
acceptable for a business this size, and the honeypot does most of the work.

---

## Photography

All web images are generated from `_originals/`, which is never served and never
deleted. Two things worth knowing:

- The five gallery photos arrived as **iPhone screenshots** (1320×2868, black
  letterbox bars, up to 11 MB of PNG). They were cropped to their real content
  and re-encoded — 32 MB down to 2.2 MB. Their true resolution is limited, so
  original files from the camera roll would be a genuine upgrade.
- The hero is a real 12 MP photo and is art-directed: `hero.jpg` for desktop,
  `hero-mobile.jpg` cropped tighter on Don for phones. See the comment block in
  `src/components/sections/Hero.tsx` for why.

---

## Author

**Dominic Trojillo**, Computer Science, UMBC
[GitHub](https://github.com/dominictrojillo) · [LinkedIn](https://www.linkedin.com/in/dominic-trojillo-654b14301/)
