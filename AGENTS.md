# Instructions for AI coding tools working on this site

Read `README.md` first. It covers the layout, how Keystatic works here, and how publishing works.

## How it fits together

- Content lives in `src/content/` as JSON and is edited through Keystatic (`keystatic.config.ts`). If you add or rename a field, change both the schema in `keystatic.config.ts` and its use in `src/lib/data.ts`.
- `src/lib/data.ts` turns the content into:
  - `/catalog.json`: an array of `[id, name, category, type, photoUrl, variants, alsoListedIn, description]`, where each variant is `[id, title, size, option, price, flags, oldTitles]`.
  - The `STT` object (`C` business details, `CATS` categories, `HOME` home text), injected into `src/site/template.html` at `/*STT_DATA*/{}`.
- `src/site/template.html` is the whole shop UI: one page with hash routes (`#home`, `#shop`, `#cat-<category>[/<type>]`, `#p-<product>[-v<sizeId>]`, `#wishlist`, info pages). Do not hard-code business details in it; read them from `C`.
- Product and size ids must stay stable. Enquiry lists, wishlists and ad links use them. Never renumber existing `productId` / `variantId` values.
- Keystatic stores photos at `public/img/products/<product-slug>/photo.jpg` and category photos in `public/img/categories/`.
- Keystatic in Astro only loads in `npm run dev` (see `astro.config.mjs`). The production build is fully static.

## Rules the owner has set — do not break these

1. **Enquiry only.** No payment page, checkout, returns policy or offers section.
2. **WhatsApp message format.**
   - One item: `Hi STT, I want quotation for {title} – Quantity: {n}`
   - Several items: `Hi STT, I want quotation for:` followed by numbered lines `1. {title} – Quantity: {n}`
3. **Size first.** Enquire or add-to-list without a size (or without the second option) must show the amber warning toast and highlight the picker.
4. **Hardness stays distinct.** 55, 60 and 65 HRC are separate options. Colour-only differences (black / blue coating) are merged.
5. **Flute counts stay separate.** A "4 Flute" product must never contain 2-flute sizes, and vice versa.
6. **Search** ignores case and treats `x`, `X`, `*` and `×` as the same (`d4x2f` = `D4*2F`). It also searches each size's old part codes.
7. **Counts shown to buyers are sizes**, not product groups.
8. **All products are in stock.**
9. **Photos** only from free or licensed sources, with credit where needed. Never copy competitor photos.
10. **No made-up reviews.**
11. **Mobile first.** Test at 390 px wide; the page must not scroll sideways.
12. **No em dashes (—)** in any text buyers see, including product content. Use a full stop, colon, comma, brackets or `|` instead. The en dash `–` in the WhatsApp message format stays. The `—` inside the search `norm()` function is code and stays.

## Before you finish a change

- `npm run build` must succeed.
- Run `npm run dev` and check the browser console has no errors. Then check:
  - a category page
  - a product page (choose a size, then Enquire)
  - the ☰ menu at phone width
  - a search for `d4x2f`
  - that `/keystatic` loads

## Tracker

`TRACKER.md` records what is done and what is left on the site. Read it at the start of a session. After every change, update it: tick or add items, and add a row to the Log.
