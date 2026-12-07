import { config, collection, singleton, fields } from '@keystatic/core';

/*
  Where edits are saved:
  - default: straight to GitHub (itsadityapy-prog/salasartechtools). Each "Save" in the
    admin becomes a commit, and the live site rebuilds from it.
  - PUBLIC_KEYSTATIC_STORAGE=local in .env: saves to the files on this computer instead
    (useful when offline; commit and push yourself afterwards).
*/
const storage =
  import.meta.env?.PUBLIC_KEYSTATIC_STORAGE === 'local'
    ? ({ kind: 'local' } as const)
    : ({ kind: 'github', repo: { owner: 'itsadityapy-prog', name: 'salasartechtools' } } as const);

const photo = (label: string, dir: string, description?: string) =>
  fields.image({ label, description, directory: `public/img/${dir}`, publicPath: `/img/${dir}/` });

export default config({
  storage,
  ui: {
    brand: { name: 'Salasar Tech Tools' },
    navigation: {
      Catalogue: ['products'],
      Website: ['navigation', 'home', 'settings'],
    },
  },
  singletons: {
    settings: singleton({
      label: 'Business details',
      path: 'src/content/settings',
      format: { data: 'json' },
      schema: {
        businessName: fields.text({ label: 'Business name', validation: { isRequired: true } }),
        shortName: fields.text({ label: 'Short name', description: 'Used in WhatsApp messages: "Hi STT, …"' }),
        address: fields.text({ label: 'Address', multiline: true }),
        city: fields.text({ label: 'City (dispatch from)' }),
        phone: fields.text({ label: 'Phone (as shown)', description: 'e.g. +91 72178 31370' }),
        whatsapp: fields.text({ label: 'WhatsApp number (digits only, with 91)', description: 'e.g. 917217831370', validation: { isRequired: true, length: { min: 10 } } }),
        email: fields.text({ label: 'Email' }),
        gstin: fields.text({ label: 'GSTIN' }),
        whatsappChannel: fields.url({ label: 'WhatsApp channel link' }),
        instagram: fields.url({ label: 'Instagram link' }),
        channelText: fields.text({ label: 'WhatsApp channel text', multiline: true }),
        dispatchCutoff: fields.text({ label: 'Same-day dispatch cut-off', description: 'e.g. 5 PM' }),
        discountTiers: fields.array(
          fields.object({
            label: fields.text({ label: 'Who / when' }),
            percent: fields.number({ label: 'Discount %' }),
          }),
          { label: 'Discount tiers (top to bottom)', itemLabel: (p) => `${p.fields.label.value}: ${p.fields.percent.value ?? ''}%` }
        ),
        bigOrderAmount: fields.integer({ label: 'Big-order amount (₹)', description: 'Orders above this get the 4th tier discount' }),
      },
    }),
    home: singleton({
      label: 'Home page',
      path: 'src/content/home',
      format: { data: 'json' },
      schema: {
        headline: fields.text({ label: 'Headline' }),
        subheadline: fields.text({ label: 'Text under headline', multiline: true, description: '{cutoff} is replaced by the dispatch cut-off time' }),
        popularSearches: fields.array(
          fields.object({
            label: fields.text({ label: 'Chip text' }),
            query: fields.text({ label: 'What it searches for' }),
          }),
          { label: 'Popular searches', itemLabel: (p) => p.fields.label.value }
        ),
      },
    }),
    navigation: singleton({
      label: 'Categories & menu',
      path: 'src/content/navigation',
      format: { data: 'json' },
      schema: {
        categories: fields.array(
          fields.object({
            name: fields.text({ label: 'Category name', validation: { isRequired: true } }),
            description: fields.text({ label: 'One-line description' }),
            image: photo('Menu / tile photo', 'categories'),
            types: fields.array(fields.text({ label: 'Type name' }), {
              label: 'Types inside this category (in menu order)',
              itemLabel: (p) => p.value,
            }),
          }),
          {
            label: 'Categories (drag to change the menu order)',
            itemLabel: (p) => p.fields.name.value,
          }
        ),
      },
    }),
  },
  collections: {
    products: collection({
      label: 'Products',
      path: 'src/content/products/*',
      slugField: 'name',
      format: { data: 'json' },
      columns: ['category', 'type'],
      schema: {
        name: fields.slug({ name: { label: 'Product name', validation: { isRequired: true } } }),
        category: fields.text({ label: 'Category', description: 'Must match a category name in "Categories & menu", e.g. Milling', validation: { isRequired: true } }),
        type: fields.text({ label: 'Type', description: 'Must match a type under that category, e.g. Endmills', validation: { isRequired: true } }),
        photo: photo('Photo', 'products', 'Representative photo shown on the card and product page'),
        description: fields.text({ label: 'About this product', multiline: true }),
        alsoListedIn: fields.array(
          fields.object({
            category: fields.text({ label: 'Category' }),
            type: fields.text({ label: 'Type' }),
          }),
          { label: 'Also show this product under', itemLabel: (p) => `${p.fields.category.value} › ${p.fields.type.value}` }
        ),
        productId: fields.integer({ label: 'Product ID', description: 'Leave as it is. For a new product leave empty; one is made automatically.' }),
        variants: fields.array(
          fields.object({
            size: fields.text({ label: 'Size', description: 'e.g. D10×75L×d10', validation: { isRequired: true } }),
            option: fields.text({ label: 'Option (hardness / grade / range)', description: 'e.g. 55 HRC · Red cap. Leave empty if there is only one option for this size.' }),
            price: fields.number({ label: 'Price ₹ (without GST)', description: 'Leave empty or 0 for "Price on request"' }),
            title: fields.text({ label: 'Full title (sent in the WhatsApp enquiry)', validation: { isRequired: true } }),
            isNew: fields.checkbox({ label: 'Show "New" badge' }),
            oldTitles: fields.text({ label: 'Other names / old part codes (for search)', multiline: true }),
            variantId: fields.integer({ label: 'Size ID', description: 'Leave as it is. For a new size leave empty.' }),
          }),
          {
            label: 'Sizes',
            itemLabel: (p) =>
              `${p.fields.size.value}${p.fields.option.value ? ' · ' + p.fields.option.value : ''} · ${p.fields.price.value ? '₹' + p.fields.price.value : 'on request'}`,
          }
        ),
      },
    }),
  },
});
