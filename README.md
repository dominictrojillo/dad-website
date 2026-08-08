# Don's Comedor

The website for **Don's Comedor** — Filipino home cooking by Dones Trojillo in
Ellicott City, Maryland. Whole roast lechon, lechon belly, and food for parties.

Built as a birthday gift.

> **This site is not public yet.** It runs on placeholder contact details and
> asks search engines not to index it, until Don decides what he wants
> published. See **[docs/BEFORE-LAUNCH.md](docs/BEFORE-LAUNCH.md)** for the
> handful of steps that make it live.

---

## Running it

```bash
npm install
npm run dev          # http://localhost:3000
```

Other commands:

```bash
npm run build        # production build
npm run typecheck    # TypeScript, no emit
```

Requires Node 20 or newer.

---

## Where things live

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
