# Editing the website

This guide assumes no programming knowledge. Everything on the site that you
would realistically want to change lives in **two files**.

---

## Changing the phone number, email, or lead times

Open `src/content/site.ts`.

Everything is labelled. Change the text between the quote marks, save, and the
change appears everywhere on the site — you never have to hunt for a second
copy of the phone number.

Two things to be careful with:

- **`phoneDisplay`** is what people read: `"(410) 555-0142"`
- **`phoneE164`** is what the Call and Text buttons dial: `"+14105550142"`
  Keep the `+1`, no spaces, no dashes.

Change both if the number changes.

---

## Changing a price

Open `src/content/menu.ts` and find the dish. Edit the `price` line:

```ts
price: "from $200",
```

Prices are written as text, not numbers, so you can write whatever is true —
`"$200"`, `"from $200"`, `"Market price"`, or leave the line out entirely and
the card will simply not show a price.

`priceNote` is the smaller grey line underneath, for serving sizes and notice
periods:

```ts
priceNote: "Serves 40–60 · 2 days notice",
```

---

## Adding a dish

In `src/content/menu.ts`, copy an existing dish block and change the values.
A minimal dish needs only three lines:

```ts
{
  slug: "chicken-adobo",
  name: "Chicken Adobo",
  description: "Braised in soy, vinegar, garlic, and bay leaf.",
},
```

- `slug` must be lowercase with hyphens instead of spaces, and must not repeat
  another dish's slug.
- `description` sells the dish. Write it the way you'd describe it to a
  neighbour, not the way a menu would.
- Every block ends with a comma. If the site fails to build, a missing comma is
  the first thing to check.

---

## Adding a photo to a dish

1. Put the image file in `public/images/gallery/`.
2. Name it in lowercase with hyphens: `chicken-adobo.jpg`.
3. Add two lines to the dish:

```ts
image: "/images/gallery/chicken-adobo.jpg",
imageAlt: "A tray of chicken adobo, dark and glossy",
```

`imageAlt` describes the photo for people using screen readers, and it shows if
the image ever fails to load. It is required whenever you add an image.

**Dishes without photos are fine.** They render as a designed typographic card
rather than an empty grey box, so the menu looks finished whether it has two
photos or twenty.

### Photo tips

- Shoot in daylight, near a window, never with the flash.
- Get close. A tight shot of one plate beats a wide shot of the whole table.
- Two angles per dish: straight down from above, and low at about 45°.
- Send the original file, not a screenshot. Screenshots lose most of the
  quality — the five photos on the site right now were screenshots and had to be
  cropped and rebuilt.

---

## Publishing your changes

The site republishes itself. Once a change is saved and pushed to GitHub,
Vercel rebuilds and the live site updates in about a minute.

To check your work before pushing, run this in a terminal from the project
folder:

```bash
npm run dev
```

Then open <http://localhost:3000>. Press `Ctrl+C` to stop.

If something breaks, nothing is lost — every previous version is saved in Git
and Vercel keeps every past deployment one click away.
