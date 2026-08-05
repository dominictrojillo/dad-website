# Don's Comedor

The website for **Don's Comedor** — Filipino home cooking by Dones Trojillo in
Ellicott City, Maryland. Whole roast lechon, lechon belly, and food for parties.

Built as a birthday gift.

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
│   └── page.tsx         home
├── components/
│   ├── layout/          Header, Footer, MobileActionBar
│   ├── sections/        page sections (Hero, StoryTeaser, …)
│   └── ui/              Button, Reveal, Wordmark
├── content/             ← all copy and business data
│   ├── site.ts          name, phone, email, service area, lead times
│   └── menu.ts          every dish, price, and photo
docs/                    project brief + MAINTENANCE.md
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
