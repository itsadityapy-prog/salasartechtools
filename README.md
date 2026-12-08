# Salasar Tech Tools website

Enquiry-based catalogue for carbide cutting tools. Buyers pick a size and quantity and send a ready-made enquiry on WhatsApp. There is no checkout, payment or login.

- **Site:** [Astro](https://astro.build). It builds to plain static files.
- **Content editing:** [Keystatic](https://keystatic.com). Products, categories, business details and home-page text are edited in a web admin. Every save goes to this GitHub repo as a commit.

## First-time setup (on your computer)

1. Install **Node.js 22 (LTS)** from https://nodejs.org and **Git** from https://git-scm.com.
2. In a terminal, from this folder:
   ```
   npm install
   npm run dev
   ```
3. Open http://localhost:4321 to see the site, and http://localhost:4321/keystatic for the admin.
4. **Sign in with GitHub (one time only).** The first time you open `/keystatic`, it asks you to create a GitHub App for this repo. Click the button and approve it on GitHub. Keystatic then writes the keys into a `.env` file in this folder. Never share or commit `.env`; it is already in `.gitignore`. After this, Keystatic asks you to sign in with GitHub, and from then on every **Save** is committed straight to GitHub.

Editing offline: copy `.env.example` to `.env` and uncomment `PUBLIC_KEYSTATIC_STORAGE=local`. Saves then go to the files on your computer, and you commit and push them yourself.

Note: in GitHub mode, saves go to GitHub, not to the files on your computer. Run `git pull` before editing code locally.

## What you can edit in /keystatic

| Section | What it controls |
|---|---|
| **Products** | Each product: name, category, type, photo, "about" text, "also show under", and its sizes (size, option such as hardness or grade, price, WhatsApp title, New badge, old part codes for search) |
| **Categories & menu** | The categories, their order (drag), photo, one-line description, and the types inside each |
| **Home page** | Headline, text under it, popular-search chips |
| **Business details** | Name, address, phone, WhatsApp number, email, GSTIN, Instagram link, WhatsApp channel, dispatch cut-off, discount tiers |

A product's **Category** and **Type** must match names in "Categories & menu" exactly, or the product won't appear in the menu. It will still show in search.

## Publishing (Vercel)

In Vercel, choose Add New → Project, then import this GitHub repo:
- Framework preset: **Astro**
- Build command: `npm run build`
- Output directory: `dist`
- Node.js version: **22.x** (Project Settings → Build and Deployment)
- Environment variables: **none**. The live site is plain static files. Never add your local `.env` or Keystatic keys to Vercel.

Every commit to `main`, including every Keystatic save, redeploys the live site within a couple of minutes. The admin is not part of the live site; it only runs on your computer.

## Tracking (Meta Pixel)

The Meta Pixel sits just above `</head>` in `src/site/template.html`. The event code is in the same file: search for `pxOnce`. Every visitor is tracked, and the cookie banner is only a notice.

| Event | When it is sent |
|---|---|
| PageView | Once per visit. A new visit starts after 30 minutes without activity, or when someone arrives from an ad link (`fbclid`, `gclid` or `utm_*`). |
| AddToCart | Once per browser: the first time anything is added to the enquiry list |
| InitiateCheckout | Once per browser: the first tap on any Enquire button (product card, product page, "Send enquiry for all items") or "WhatsApp your list" |
| Lead (`content_name: WhatsApp chat`) | Once per browser: the first tap on any general WhatsApp button |
| Lead (`content_name: WhatsApp enquiry`) | Once per browser: the first "Confirm & send on WhatsApp", with list value (₹, without GST) and items |

Meta's script ignores headless or automated browsers. To check the events, use the Meta Pixel Helper extension in normal Chrome, or Events Manager → Test events.

## Project layout

```
keystatic.config.ts      what can be edited in the admin (fields and labels)
src/content/             all content, as JSON (edited by Keystatic)
  products/*.json        one file per product, with all its sizes
  navigation.json        categories and menu order
  home.json              home-page text
  settings.json          business details
src/site/template.html   the shop page: layout, styles and script
src/lib/data.ts          reads src/content and builds the data the page uses
src/pages/index.astro    fills the template with the content
src/pages/catalog.json.ts  builds /catalog.json (all products) from src/content/products
public/img/              product and category photos
```

## Links for ads

- Category: `/#cat-milling`, or category plus type: `/#cat-milling/endmills`
- Product: `/#p-carbide-endmill-4-flute`, or one exact size: `/#p-carbide-endmill-4-flute-v170`

## Photo credits

Product photos are representative stock photos from Pexels (free licence). The ER collet photo is by Toolsmach, CC BY-SA 4.0, via Wikimedia Commons (cropped). Keep that credit in the footer while the photo is used.
