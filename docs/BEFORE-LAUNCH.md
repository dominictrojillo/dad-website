# Before you share this link

The site is finished and deployed, but it is deliberately running on
**placeholder contact details** and is **hidden from Google** until Don decides
what he wants published.

Work down this list when he is ready. Nothing here needs a developer.

---

## 1. Put in the real contact details

Open `src/content/site.ts` and replace all three values in `contact`:

```ts
contact: {
  phoneDisplay: "(410) 555-0142",   // what people read
  phoneE164: "+14105550142",        // what Call and Text actually dial
  email: "hello@donscomedor.com",
},
```

- `phoneDisplay` and `phoneE164` are the **same number written two ways**.
  Change both. Keep the `+1` on `phoneE164`, with no spaces or dashes.
- The current number is from a range reserved for fiction, so nothing on the
  site can ring a real person until you change it.

Every phone link, mail link, tap-to-text, and the footer all read from this one
place. There is nowhere else to edit.

---

## 2. Turn on search engines

In the same file:

```ts
isLaunched: false,   →   isLaunched: true,
```

While this is `false` the site tells Google and every other crawler not to
index it, and it leaves contact details out of the structured data.

**Do not flip this before step 1.** A placeholder phone number that gets into
search results can sit there for months after the page itself is fixed.

---

## 3. Switch on the reservation form

Until this is done, `/reserve` tells visitors to text Don instead of pretending
the request went through.

1. Sign up at [resend.com](https://resend.com) **using the inbox that should
   receive the requests**. The free shared sender only delivers to the address
   the account was created with, so signing up as that inbox makes it work with
   no domain to buy.
2. Create an API key.
3. Vercel → the project → Settings → Environment Variables → add
   `RESEND_API_KEY` → redeploy.
4. Send yourself a test request from the live site.

---

## 4. Replace the placeholder dish photos

Twelve dishes currently show a designed typographic panel instead of a
photograph. They look intentional rather than broken, so there is no rush — but
each real photo is a visible upgrade.

See **[MAINTENANCE.md](MAINTENANCE.md)** for how to add one, and the shot tips
at the bottom of that file.

Dishes still waiting on a photo: Chicken Inasal, Adobo, Crispy Pata, Bulalo,
Batangas Kaldereta, Sisig, Papaitan, Lumpia, Empanada, Pancit, Garlic Rice,
Steamed Rice, Halo-Halo, Taho.

**The single highest-value thing you can do is photograph finished, plated
food.** Every current photo is process or people — there is not one shot of a
dish as a customer would receive it.

---

## 5. Optional — a real domain

`donscomedor.com` or similar, added in Vercel → Settings → Domains. Then:

- update `url` in `src/content/site.ts` so share previews and canonical links
  point at the new address,
- verify the domain in Resend and set `INQUIRY_FROM` to an address on it, so
  mail stops arriving from `onboarding@resend.dev`.

---

## A note on the git history

The real phone number and email were committed early on and have been removed
from every current file. They still exist in older commits in the GitHub
history. If the repository is public and that matters to you, the options are
to make the repo private or to rewrite history — say the word and it can be
sorted.
