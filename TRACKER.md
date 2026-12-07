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

- [x] Built the site and its Keystatic admin (initial commit `adf93c8`).
- [x] 2026-12-08: Cloned the repo to `~/Desktop/salasartechtools`, ran `npm install` and checked that `npm run dev` and `npm run build` both work.
- [x] 2026-12-08: Created this tracker.
- [x] 2026-12-08: Removed "Sign in" (header and the `#account` page), "My Orders" and "Delete My Account". Old links to those pages now open the home page.
- [x] 2026-12-08: Wrote a simple Privacy Policy (`#privacy`) and Terms & Conditions (`#terms`). Business details in them come from `settings.json`.
- [x] 2026-12-08: Socials: added an Instagram field (`instagram`) to Business details in Keystatic, set to https://www.instagram.com/salasartechtools/. Removed the placeholder Facebook, LinkedIn and YouTube icons, which only linked to `#contact`. The footer now shows WhatsApp and Instagram.
- [x] 2026-12-08: Git on this Mac now pushes as `itsadityapy-prog`, using the GitHub CLI (`gh auth login` + `gh auth setup-git`). It was signed in as `QuickReachAI`, which has no write access.
- [x] 2026-12-08: Added the Meta Pixel (ID `4794589780866253`) to the `<head>` of `src/site/template.html`, with its `<noscript>` image after `<body>`. It fires one PageView per page load. The cookie banner's "Only essentials" now really turns the pixel off: it stores `stt_ck="ess"` and calls `fbq('consent','revoke')`, and "I agree" stores `"all"`. The banner text now mentions ads, and the Privacy Policy now has an "Ads measurement" item and names Meta as a recipient. Tested: a normal visitor sends 1 PageView to facebook.com/tr; an "Only essentials" visitor sends 0. Meta ignores headless Chrome, so tests need a normal user agent.
- [x] 2026-12-08: Fixed the trust strip on phones (1,000+ / Wholesale prices / Same-day dispatch…). It scrolls sideways and was snapping items flush to the screen edge. Added `scroll-padding-inline` so items snap to the normal 16px page margin.
- [x] 2026-12-08: New home-page hero text (`home.json`). Headline: "Precision carbide tooling for India's CNC shop". Text under it: "Browse 2,900+ carbide tool sizes online…". The old text's same-day dispatch line was dropped; the trust strip below still shows it.
- [x] 2026-12-08: Removed every visible em dash (—) and rewrote those lines with full stops, colons, commas, brackets or `|`. This covers the template (SEO title and description, footer, stock labels, FAQ, membership page, product page, WhatsApp form message), the home headline, the TDC PCD insert's size (was "—", now "TDC3") and the admin list labels. Added as rule 12 in `AGENTS.md`.
- [x] 2026-12-08: Fixed the missing side gutter on phones on every info page: `.page` used a `padding` shorthand that zeroed the side padding.

## Left / to do


- [ ] Set up the Keystatic GitHub App the first time `/keystatic` is opened. Until then, use `PUBLIC_KEYSTATIC_STORAGE=local` in `.env`.
- [ ] **Go live (planned 2026-12-09):** connect Cloudflare Pages to the repo (build `npm run build`, output `dist`, `NODE_VERSION`=`22`) and record the live URL here. As of 2026-12-08 the site is only on GitHub; no Cloudflare build exists yet.
- [ ] Fill in the 641 sizes that have no price, if the owner wants prices shown.
- [ ] Decide whether to commit the `package-lock.json` change from `npm install` on Node 24. The repo targets Node 22 (`.nvmrc`).
- [ ] Ask the owner to review the Privacy and Terms wording (it is plain-language, not legal advice). Optionally confirm the dispute jurisdiction: Delhi courts.
- [ ] Add Facebook, LinkedIn or YouTube links if the business has those accounts. Add a field in `keystatic.config.ts`, `data.ts` and `settings.json`, as was done for Instagram.
- [ ] Still placeholder pages ("This page is being prepared"): Our Team, Sell on STT, Blog, Cancellation Policy, Payment Terms, Cookie Policy, Warranty & Liability.
- [ ] The "2,900+" in the home text is typed by hand. Update it if the catalogue grows or shrinks a lot (now 2,981 sizes).
- [ ] Meta Pixel: the site changes pages without reloading (the part after `#` in the address), so only the first page load counts as a PageView. Consider adding a `Lead` or `Contact` event when someone taps "Send on WhatsApp", which is the real conversion for ads, and optionally `ViewContent` on product pages.
- [ ] Cookie Policy page (`#cookies`) is still a placeholder. It should mention the cart (localStorage) and the Meta Pixel.
- [ ] Run the full browser check from `AGENTS.md` at 390px: category page, product page and Enquire, the ☰ menu, a search for `d4x2f`, and `/keystatic`.

## Notes / decisions

- Workflow: every change is committed and pushed to GitHub `main` straight away, with this file updated in the same commit.
- Local machine runs Node v24.14.0. The repo's `.nvmrc` asks for Node 22, but the build works on 24.
- The cart and wishlist are kept in the browser's `localStorage` (`stt_cart3`, `stt_wish3`) with no expiry. They stay until the buyer clears their browser data. The only thing that removes items automatically is a product or size being deleted from the catalogue.
- No accounts, logins or orders on the site. Everything goes through WhatsApp.
- In Astro 7, `npm run dev` runs in the background. Stop it with `npx astro dev stop` and check it with `npx astro dev status`.

## Log

| Date | Change | Files |
|---|---|---|
| 2026-12-08 | Tracker: go-live is planned for 2026-12-09; noted the commit-and-push workflow | `TRACKER.md` |
| 2026-12-08 | Set up locally and created the tracker | `TRACKER.md`, `AGENTS.md` |
| 2026-12-08 | Added Meta Pixel with a working opt-out; updated Privacy Policy and cookie banner | `src/site/template.html` |
| 2026-12-08 | Trust strip keeps the side margin on phones | `src/site/template.html` |
| 2026-12-08 | New home headline and text under it | `src/content/home.json` |
| 2026-12-08 | Removed em dashes from all visible text | `src/site/template.html`, `src/content/home.json`, `src/content/products/tdc-pcd-inserts.json`, `keystatic.config.ts`, `AGENTS.md` |
| 2026-12-08 | Removed sign-in, My Orders and Delete My Account; added Privacy and Terms pages; added Instagram and removed placeholder socials; fixed the info-page gutter on phones | `src/site/template.html`, `keystatic.config.ts`, `src/lib/data.ts`, `src/content/settings.json` |
