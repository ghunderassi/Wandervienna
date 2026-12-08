import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const guides = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/guides' }),
  schema: z.object({
    title: z.string(),
    seoTitle: z.string(),
    description: z.string(),
    ogImage: z.string().optional(),
    datePublished: z.coerce.date(),
    dateModified: z.coerce.date(),
    hero: z.string(),
    heroAlt: z.string(),
    author: z.string().default('Balázs Sipos'),
    tours: z
      .array(
        z.object({
          name: z.string(),
          operator: z.string(),
          url: z.string(),
          bookUrl: z.string(),
          logo: z.string(),
          images: z.array(z.string()).default([]),
          rating: z.coerce.string(),
          reviews: z.string(),
          features: z.array(z.object({ text: z.string(), tip: z.string().optional() })).default([]),
          price: z.string(),
          review: z.string().nullable().optional(),
        }),
      )
      .optional(),
    related: z.array(z.object({ title: z.string(), href: z.string(), image: z.string() })).default([]),
    /** id of a card set in src/content/cards (comparison articles). Rendered at {{hero-list}} and {{cards}}. */
    cards: z.string().optional(),
    /** Article-level FAQ (rendered at {{faq}} and in FAQPage JSON-LD). */
    faq: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
  }),
});

// One JSON file per comparison article. Cards are data, never hand-written HTML.
const cards = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/cards' }),
  schema: z.object({
    heading: z.string(),
    checked: z.coerce.date(),
    photoWaiver: z.string().optional(),
    /** Ranking criteria with weights (sum 100). Each card scores 1-10 per criterion; overall = weighted average. */
    criteria: z.array(z.object({ key: z.string(), label: z.string(), weight: z.number(), explain: z.string() })).default([]),
    cards: z
      .array(
        z.object({
          id: z.string(),
          title: z.string(),
          kicker: z.string(),
          operator: z.string(),
          summary: z.string(),
          scores: z.record(z.string(), z.number()).default({}),
          tested: z.boolean().default(false),
          photos: z.array(z.object({ src: z.string(), alt: z.string(), own: z.boolean().default(false) })).min(1),
          price: z.object({ from: z.number(), currency: z.string().default('EUR'), unit: z.string() }),
          book: z.object({ url: z.string().url(), label: z.string().default('Check Availability') }),
          ratings: z.array(z.object({ site: z.enum(['GetYourGuide', 'Viator', 'Tripadvisor']), score: z.number(), count: z.number(), url: z.string().url() })),
          pills: z.array(z.object({ icon: z.string(), label: z.string(), detail: z.string() })).min(1),
          pick: z.string(),
          skip: z.string(),
          why: z.string(),
          review: z.string().optional(),
          questions: z.array(z.object({ q: z.string(), a: z.string() })),
        }),
      )
      .min(1),
  }),
});

const pages = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/pages' }),
  schema: z.object({
    title: z.string(),
    seoTitle: z.string(),
    description: z.string(),
    ogImage: z.string().optional(),
    image: z.string().optional(),
    imageAlt: z.string().optional(),
  }),
});

export const collections = { guides, pages, cards };
