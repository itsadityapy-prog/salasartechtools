import { createReader } from '@keystatic/core/reader';
import config from '../../keystatic.config';

const reader = createReader(process.cwd(), config);

/* Stable numeric id for products/sizes added in Keystatic without an id
   (ids are used in enquiry-list links, so they must not change between builds). */
function stableId(text: string) {
  let h = 2166136261;
  for (const ch of text) { h ^= ch.codePointAt(0)!; h = Math.imul(h, 16777619); }
  return 100000 + ((h >>> 0) % 900000);
}

export async function siteData() {
  const [settings, home, nav] = await Promise.all([
    reader.singletons.settings.readOrThrow(),
    reader.singletons.home.readOrThrow(),
    reader.singletons.navigation.readOrThrow(),
  ]);
  const C = {
    name: settings.businessName,
    short: settings.shortName,
    address: settings.address,
    city: settings.city,
    phone: settings.phone,
    wa: settings.whatsapp.replace(/\D/g, ''),
    email: settings.email,
    gstin: settings.gstin,
    channel: settings.whatsappChannel,
    instagram: settings.instagram,
    channelText: settings.channelText,
    cutoff: settings.dispatchCutoff,
    tiers: settings.discountTiers.map((t) => [t.label, t.percent ?? 0]),
    bigOrder: settings.bigOrderAmount ?? 100000,
  };
  const CATS = nav.categories.map((c) => ({ n: c.name, img: c.image ?? '', d: c.description, subs: [...c.types] }));
  const HOME = {
    headline: home.headline,
    sub: home.subheadline,
    popular: home.popularSearches.map((p) => [p.label, p.query]),
  };
  return { C, CATS, HOME };
}

/* catalog.json rows: [id, name, category, type, photo, variants, alsoListedIn, description]
   variant: [id, title, size, option, price, flags, oldTitles] */
export async function catalogRows() {
  const all = await reader.collections.products.all();
  const rows = all.map(({ slug, entry: p }) => {
    const gid = p.productId ?? stableId('p:' + slug);
    const variants = p.variants.map((v) => [
      v.variantId ?? stableId(`v:${slug}:${v.size}:${v.option}`),
      v.title,
      v.size,
      v.option,
      v.price ?? 0,
      v.isNew ? 'n' : '',
      v.oldTitles.split('\n').map((s) => s.trim()).filter(Boolean).join(' | '),
    ]);
    return [gid, p.name, p.category, p.type, p.photo ?? '', variants, p.alsoListedIn.map((x) => [x.category, x.type]), p.description];
  });
  return rows.sort((a, b) => (a[0] as number) - (b[0] as number));
}
