# Website tracker

The running record of what has been done on the Salasar Tech Tools website and what is still left.
**Update this file after every change** (add to "Done", move items out of "Left", add a "Log" entry).
For how the site works, see `README.md` and `AGENTS.md`.

_Last updated: 2026-12-08_

## Current state

- Astro static site, with the Keystatic admin at `/keystatic`. The admin works only with `npm run dev`.
- Catalogue: 156 products and 2,981 sizes in 6 categories: Milling, Drilling, Tool Holding, Turning, Threading, Spares & Accessories.
- Every product has a photo. Every product's category and type match `navigation.json`.
- 641 of the 2,981 sizes have no price and show "Price on request".
- `npm run build` succeeds, building one page in about 2 seconds.

## Done

- [x] 2026-12-08: Moved the "Buy more, save more" discount card out of the hero into its own section, just below "Buying 20 or more items? Send us the list." On desktop the heading and a short line sit on the left and the card on the right; on phones they stack, with the two buttons side by side. The hero is now one column (text up to 760px wide), so the art on the right shows fully.
- [x] 2026-12-08: Meta Pixel **InitiateCheckout**, once per browser (flag `stt_ic`), on the first tap of any Enquire button (product card, product page and its sticky bar, "Send enquiry for all items") or either home-page "WhatsApp your list" button (marked `data-ic`). The "all items" version carries value and items. Tested: two "WhatsApp your list" taps and an Enquire tap sent 1 InitiateCheckout.
- [x] Built the site and its Keystatic admin (initial commit `adf93c8`).
- [x] 2026-12-08: Cloned the repo to `~/Desktop/salasartechtools`, ran `npm install` and checked that `npm run dev` and `npm run build` both work.
- [x] 2026-12-08: Created this tracker.
- [x] 2026-12-08: Removed "Sign in" (header and the `#account` page), "My Orders" and "Delete My Account". Old links to those pages now open the home page.
- [x] 2026-12-08: Wrote a simple Privacy Policy (`#privacy`) and Terms & Conditions (`#terms`). Business details in them come from `settings.json`.
- [x] 2026-12-08: Socials: added an Instagram field (`instagram`) to Business details in Keystatic, set to https://www.instagram.com/salasartechtools/. Removed the placeholder Facebook, LinkedIn and YouTube icons, which only linked to `#contact`. The footer now shows WhatsApp and Instagram.
- [x] 2026-12-08: Git on this Mac now pushes as `itsadityapy-prog`, using the GitHub CLI (`gh auth login` + `gh auth setup-git`). It was signed in as `QuickReachAI`, which has no write access.
- [x] 2026-12-08: Meta Pixel counting rules (these replace the earlier "every page" and "Lead on every enquiry" behaviour):
  - **PageView: one per visit**, on whatever page the visitor lands. A new visit starts after 30 minutes without activity (`stt_seen` timestamp in localStorage), or when the address has `fbclid`, `gclid` or `utm_*` (an ad click). `fbq.disablePushState = true` stops Meta's automatic in-site page views. Meta's snippet is otherwise unchanged; only its `fbq('track','PageView')` line is now wrapped in this check.
  - **Lead: at most two per browser.** One `content_name: 'WhatsApp chat'` for the first tap on any general WhatsApp link (any `wa.me` link, such as the floating chat button, footer, "WhatsApp your list" or form results), flag `stt_lead_chat`. One `content_name: 'WhatsApp enquiry'` with value and items for the first "Confirm & send on WhatsApp", flag `stt_lead_enq`. The WhatsApp Channel link is not a Lead.
  - **AddToCart:** once per browser, as before (`stt_atc`).
  - Tested: visit 1 (4 pages, 2 adds, 3 chat taps, 2 enquiries) → 1 PageView, 1 AddToCart, 1 chat Lead, 1 enquiry Lead. Immediate reload → 0 events. Arrival with `?fbclid=` → 1 PageView. The 30-minute expiry was not waited out in testing.
- [x] 2026-12-08: Meta Pixel conversion events (`px()`, `pxData()` and `addToList()` in `src/site/template.html`):
  - **Lead:** sent each time someone taps "Confirm & send on WhatsApp" (`#enqGo`), the last step for single, product-page and full-list enquiries. It carries `value` (price × qty, without GST; "price on request" sizes count as 0), `currency: INR`, `content_ids` (size IDs), `contents` and `num_items`. Generic WhatsApp links (floating chat button, "WhatsApp your list", footer) send no Lead.
  - **AddToCart:** sent only once per browser, the first time anything goes into the enquiry list (flag `stt_atc` in localStorage). All three add paths (card +, pop-up "Add to enquiry list", product page) now go through `addToList()`.
  - **Size changes no longer count as page views:** a product page writes the chosen size into the address; that now uses `History.prototype.replaceState` so Meta's automatic page tracking does not see it. Category and sub-category changes in Shop still count.
  - Tested: 4 pages → 4 PageViews; 4 adds → 1 AddToCart; send → 1 Lead with the correct value and items.
  - `SubscribedButtonClick` events also appear. They come from Meta's own "automatic events" button-click tracking (Events Manager setting), not our code.
- [x] 2026-12-08: Meta Pixel now tracks every visitor and every page:
  - Removed the "Only essentials" opt-out. The cookie banner is now a notice with one "OK" button, and it links to the Privacy Policy instead of the placeholder Cookie Policy.
  - The Privacy Policy now says visitors can limit ad tracking in their browser or Facebook/Instagram ad settings.
  - PageView per page: Meta's own script already counts browser-history changes, including `#` page changes, so no extra code was needed. A manual `fbq('track','PageView')` on hashchange is silently dropped by Meta as a duplicate, so don't add one.
  - Tested: home → shop → category → product sends 4 PageViews, with no doubles, including for a visitor who had picked "Only essentials" before.
- [x] 2026-12-08: Moved the Meta Pixel snippet, including its `<noscript>`, to just above `</head>`, as Meta's install guide says (it was at the top of `<head>`, with the noscript after `<body>`). Re-tested: normal visitor 1 PageView, "Only essentials" 0.
- [x] 2026-12-08: Added the Meta Pixel (ID `4794589780866253`) to the `<head>` of `src/site/template.html`, with its `<noscript>` image after `<body>`. It fires one PageView per page load. The cookie banner's "Only essentials" now really turns the pixel off: it stores `stt_ck="ess"` and calls `fbq('consent','revoke')`, and "I agree" stores `"all"`. The banner text now mentions ads, and the Privacy Policy now has an "Ads measurement" item and names Meta as a recipient. Tested: a normal visitor sends 1 PageView to facebook.com/tr; an "Only essentials" visitor sends 0. Meta ignores headless Chrome, so tests need a normal user agent.
- [x] 2026-12-08: Fixed the trust strip on phones (1,000+ / Wholesale prices / Same-day dispatch…). It scrolls sideways and was snapping items flush to the screen edge. Added `scroll-padding-inline` so items snap to the normal 16px page margin.
- [x] 2026-12-08: New home-page hero text (`home.json`). Headline: "Precision carbide tooling for India's CNC shop". Text under it: "Browse 2,900+ carbide tool sizes online…". The old text's same-day dispatch line was dropped; the trust strip below still shows it.
- [x] 2026-12-08: Removed every visible em dash (—) and rewrote those lines with full stops, colons, commas, brackets or `|`. This covers the template (SEO title and description, footer, stock labels, FAQ, membership page, product page, WhatsApp form message), the home headline, the TDC PCD insert's size (was "—", now "TDC3") and the admin list labels. Added as rule 12 in `AGENTS.md`.
- [x] 2026-12-08: Fixed the missing side gutter on phones on every info page: `.page` used a `padding` shorthand that zeroed the side padding.

## Left / to do


- [ ] Set up the Keystatic GitHub App the first time `/keystatic` is opened. Until then, use `PUBLIC_KEYSTATIC_STORAGE=local` in `.env`.
- [ ] **Go live on Vercel (owner setting it up 2026-12-08):** framework Astro, build `npm run build`, output `dist`, Node 22.x, **no environment variables**. Record the live URL here. Every push to `main` redeploys.
- [ ] Fill in the 641 sizes that have no price, if the owner wants prices shown.
- [ ] Decide whether to commit the `package-lock.json` change from `npm install` on Node 24. The repo targets Node 22 (`.nvmrc`).
- [ ] Ask the owner to review the Privacy and Terms wording (it is plain-language, not legal advice). Optionally confirm the dispute jurisdiction: Delhi courts.
- [ ] Add Facebook, LinkedIn or YouTube links if the business has those accounts. Add a field in `keystatic.config.ts`, `data.ts` and `settings.json`, as was done for Instagram.
- [ ] Still placeholder pages ("This page is being prepared"): Our Team, Sell on STT, Blog, Cancellation Policy, Payment Terms, Cookie Policy, Warranty & Liability.
- [ ] The "2,900+" in the home text is typed by hand. Update it if the catalogue grows or shrinks a lot (now 2,981 sizes).
- [ ] At go-live: turn on Vercel Web Analytics for exact visit counts (it needs its script added to `template.html`), then check the pixel on the live domain with Meta Pixel Helper or Events Manager → Test events.
- [ ] Optional: `ViewContent` event on product pages.
- [ ] Decide whether to track **real** WhatsApp messages, not just taps on "send". The browser cannot see whether the message was actually sent. Options: (a) Click-to-WhatsApp ads, where Meta counts conversations started, with no code; (b) WhatsApp Cloud API webhook plus a Cloudflare Worker sending `Lead` via the Conversions API. Option (b) needs a reference code in the message, which would change the owner's fixed WhatsApp message format (rule 2).
- [ ] Cookie Policy page (`#cookies`) is still a placeholder. It should mention the cart (localStorage) and the Meta Pixel.
- [ ] Run the full browser check from `AGENTS.md` at 390px: category page, product page and Enquire, the ☰ menu, a search for `d4x2f`, and `/keystatic`.

## Notes / decisions

- Workflow: changes stay on this computer, uncommitted, until the owner says to push. Then everything, including this file, is committed and pushed to GitHub `main` together.
- Local machine runs Node v24.14.0. The repo's `.nvmrc` asks for Node 22, but the build works on 24.
- The cart and wishlist are kept in the browser's `localStorage` (`stt_cart3`, `stt_wish3`) with no expiry. They stay until the buyer clears their browser data. The only thing that removes items automatically is a product or size being deleted from the catalogue.
- **Decision 2026-12-08:** the Meta Pixel tracks every visitor, with no opt-out. The cookie banner is a notice with one OK button. Counting: one PageView per visit, one AddToCart per browser, and at most one chat Lead plus one enquiry Lead per browser (see Done). Ad blockers and Safari/iOS hide some visits. For exact traffic counts, use Vercel Web Analytics at go-live.
- No accounts, logins or orders on the site. Everything goes through WhatsApp.
- In Astro 7, `npm run dev` runs in the background. Stop it with `npx astro dev stop` and check it with `npx astro dev status`.

## Log

| Date | Change | Files |
|---|---|---|
| 2026-12-08 | Home: discount card moved below the WhatsApp list band; hero now one column (not pushed) | `src/site/template.html`, `TRACKER.md` |
| 2026-12-08 | Pixel: InitiateCheckout once per browser on Enquire or "WhatsApp your list" (not pushed) | `src/site/template.html`, `README.md`, `TRACKER.md` |
| 2026-12-08 | Hosting moved from Cloudflare Pages to Vercel; no env vars needed. README now has Vercel publishing steps, the Instagram field and a Meta Pixel events section (not pushed) | `README.md`, `TRACKER.md` |
| 2026-12-08 | Pixel: PageView once per visit (30 min or ad click); Lead once for chat and once for enquiry per browser | `src/site/template.html` |
| 2026-12-08 | Pixel: Lead on WhatsApp send, AddToCart once per browser, size changes no longer counted as page views | `src/site/template.html` |
| 2026-12-08 | Pixel: removed the opt-out (cookie banner now has just OK); a PageView on every page change through Meta's own SPA tracking; Privacy Policy updated | `src/site/template.html` |
| 2026-12-08 | Meta Pixel moved to just above `</head>` | `src/site/template.html` |
| 2026-12-08 | Tracker: go-live is planned for 2026-12-09; noted the commit-and-push workflow | `TRACKER.md` |
| 2026-12-08 | Set up locally and created the tracker | `TRACKER.md`, `AGENTS.md` |
| 2026-12-08 | Added Meta Pixel with a working opt-out; updated Privacy Policy and cookie banner | `src/site/template.html` |
| 2026-12-08 | Trust strip keeps the side margin on phones | `src/site/template.html` |
| 2026-12-08 | New home headline and text under it | `src/content/home.json` |
| 2026-12-08 | Removed em dashes from all visible text | `src/site/template.html`, `src/content/home.json`, `src/content/products/tdc-pcd-inserts.json`, `keystatic.config.ts`, `AGENTS.md` |
| 2026-12-08 | Removed sign-in, My Orders and Delete My Account; added Privacy and Terms pages; added Instagram and removed placeholder socials; fixed the info-page gutter on phones | `src/site/template.html`, `keystatic.config.ts`, `src/lib/data.ts`, `src/content/settings.json` |
