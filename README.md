# MANGO Neuroconsulting

Static marketing site for [MANGO Neuroconsulting LLC](https://mangoneuroconsulting.com). MANGO is Multisensory, Adaptive Neurodevelopment Growth Optimization.

Amy H. Thân, PhD, is the founder and principal consultant. The practice is educational consulting in Marina del Rey, California. It is not a clinic and not a medical or clinical service.

This repository does not buy a domain, change DNS, or publish the site. Deployment notes below are instructions for later.

## Local development

Requires Node.js 22 or newer.

```bash
npm install
npm run dev
```

The dev server prints a local URL. Edit copy in `src/content` and the page reloads.

## Content

Bots and people can edit the site without touching layout code:

| Path | What it feeds |
| --- | --- |
| `src/content/site.json` | Name, taglines, email, phone, Calendly, disclaimer |
| `src/content/pages/*.md` | Page introductions |
| `src/content/doors.json` | The three home doors |
| `src/content/offerings.json` | Session descriptions |
| `src/content/works.json` | Commissioned and forthcoming lists |
| `src/content/updates.json` | Hand-written social cards (no embeds) |
| `src/content/talks.json` | Upcoming talks |
| `src/content/testimonials.json` | Testimonial component data |
| `src/content/partners.json` | Affiliate and partner cards |
| `src/content/socials.json` | Footer networks |
| `src/content/cv.json` | CV sections and the PDF link |
| `src/content/vendor.json` | Regional Center vendor details |
| `src/content/dial.json` | Dial bands |
| `src/content/room.json` | Room-audit axes |

Unfinished facts are listed in [PLACEHOLDERS.md](PLACEHOLDERS.md). Each one shows a dashed Placeholder badge on the site.

The only link to amythan.com, Amy’s separate academic site, is on the About page.

## Copy check

```bash
npm run lint:copy
```

The script reads `src` and fails if practice copy uses wording the site does not allow, or if a dollar amount appears. The word list and a self-test live in `scripts/lint-copy.mjs`. Run the self-test with:

```bash
node scripts/lint-copy.mjs --self-test
```

Do not mention prices or packages. The copy check fails if either shows up in `src`.

Inquiry forms post nowhere. Their action is `mailto:dramythan@outlook.com` until a Formspree endpoint is pasted into `src/components/InquiryForm.astro`. The file marks that spot with a TODO.

Booking goes to the 30-minute initial consult:

https://calendly.com/prismmdr/30-minute-initial-consultation-discovery-call

## Build

```bash
npm run build
npm run preview
```

`npm run build` writes a static site to `dist/`. There is no server adapter and no backend.

## Deploy later

Do this only when someone intends to publish. This repo’s setup does not attach a domain.

### Vercel

1. Import the Git repository.
2. Framework preset: Astro.
3. Build command: `npm run build`.
4. Output directory: `dist`.
5. Leave the project as a static site. Do not add a server runtime.
6. When the preview looks right, add `mangoneuroconsulting.com` in the Vercel project’s domain settings, then point DNS at the records Vercel shows. Do that in the DNS host, not in this repo.

### Netlify

1. New site from Git.
2. Build command: `npm run build`.
3. Publish directory: `dist`.
4. Add the custom domain in Netlify after the build is good, then update DNS at the registrar.

### Either host

- Node 22.
- No environment variables are required for the static build.
- The Calendly link, the mailto forms, and the LinkedIn URL are public and already in `src/content`.
- Do not embed Instagram or other networks. Updates stay as JSON cards so the page does not load third-party trackers.

## Stack

Astro static output, plain CSS, and Markdown/JSON content collections. Photos in `src/assets/photos` are optimized with Astro’s image component at build time.
