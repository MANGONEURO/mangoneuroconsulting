import { defineCollection } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';

const textItem = z.object({
  text: z.string(),
  placeholder: z.boolean(),
});

const site = defineCollection({
  loader: file('src/content/site.json'),
  schema: z.object({
    name: z.string(),
    shortName: z.string(),
    expansion: z.string(),
    taglinePrimary: z.string(),
    taglineSecondary: z.string(),
    founder: z.string(),
    role: z.string(),
    location: z.string(),
    email: z.string(),
    phoneDisplay: z.string(),
    phoneTel: z.string(),
    linkedin: z.string(),
    academicSite: z.string(),
    academicLabel: z.string(),
    calendly: z.string(),
    disclaimer: z.string(),
    copyright: z.string(),
  }),
});

const pages = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/pages' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    kicker: z.string(),
  }),
});

const nav = defineCollection({
  loader: file('src/content/nav.json'),
  schema: z.object({
    order: z.number(),
    href: z.string(),
    label: z.string(),
    group: z.enum(['door', 'studio', 'practice']),
  }),
});

const doors = defineCollection({
  loader: file('src/content/doors.json'),
  schema: z.object({
    order: z.number(),
    href: z.string(),
    index: z.string(),
    title: z.string(),
    summary: z.string(),
    highlights: z.array(z.string()),
  }),
});

const offerings = defineCollection({
  loader: file('src/content/offerings.json'),
  schema: z.object({
    order: z.number(),
    doors: z.array(z.string()),
    title: z.string(),
    meta: z.string(),
    summary: z.string(),
    placeholder: z.boolean(),
  }),
});

const works = defineCollection({
  loader: file('src/content/works.json'),
  schema: z.object({
    order: z.number(),
    list: z.enum(['commissioned', 'forthcoming']),
    title: z.string(),
    meta: z.string(),
    summary: z.string(),
    placeholder: z.boolean(),
  }),
});

const updates = defineCollection({
  loader: file('src/content/updates.json'),
  schema: z.object({
    order: z.number(),
    dateLabel: z.string(),
    network: z.string(),
    title: z.string(),
    body: z.string(),
    href: z.string().nullable(),
    placeholder: z.boolean(),
  }),
});

const talks = defineCollection({
  loader: file('src/content/talks.json'),
  schema: z.object({
    order: z.number(),
    dateLabel: z.string(),
    title: z.string(),
    host: z.string(),
    location: z.string(),
    href: z.string().nullable(),
    placeholder: z.boolean(),
  }),
});

const testimonials = defineCollection({
  loader: file('src/content/testimonials.json'),
  schema: z.object({
    order: z.number(),
    quote: z.string(),
    attribution: z.string(),
    placeholder: z.boolean(),
  }),
});

const partners = defineCollection({
  loader: file('src/content/partners.json'),
  schema: z.object({
    order: z.number(),
    name: z.string(),
    relationship: z.string(),
    summary: z.string(),
    href: z.string().nullable(),
    placeholder: z.boolean(),
  }),
});

const socials = defineCollection({
  loader: file('src/content/socials.json'),
  schema: z.object({
    order: z.number(),
    name: z.string(),
    href: z.string().nullable(),
    placeholder: z.boolean(),
  }),
});

const dial = defineCollection({
  loader: file('src/content/dial.json'),
  schema: z.object({
    order: z.number(),
    range: z.string(),
    name: z.string(),
    text: z.string(),
  }),
});

const rounds = defineCollection({
  loader: file('src/content/rounds.json'),
  schema: z.object({
    order: z.number(),
    title: z.string(),
    text: z.string(),
  }),
});

const room = defineCollection({
  loader: file('src/content/room.json'),
  schema: z.object({
    order: z.number(),
    axis: z.string(),
    text: z.string(),
  }),
});

const vendor = defineCollection({
  loader: file('src/content/vendor.json'),
  schema: z.object({
    order: z.number(),
    label: z.string(),
    value: z.string(),
    placeholder: z.boolean(),
  }),
});

const cv = defineCollection({
  loader: file('src/content/cv.json'),
  schema: z.object({
    downloadLabel: z.string(),
    downloadHref: z.string().nullable(),
    sections: z.array(
      z.object({
        id: z.string(),
        heading: z.string(),
        placeholder: z.boolean(),
        items: z.array(textItem),
      }),
    ),
  }),
});

export const collections = {
  site,
  pages,
  nav,
  doors,
  offerings,
  works,
  updates,
  talks,
  testimonials,
  partners,
  socials,
  dial,
  rounds,
  room,
  vendor,
  cv,
};
