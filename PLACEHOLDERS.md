# Placeholders

Everything below is visibly marked with a dashed **Placeholder** badge on the site. Replace the source file, then remove `"placeholder": true` (or the null link) only when the real fact is in hand. Do not invent names, dates, quotes, partners, or works to fill a slot.

## Works — `src/content/works.json`

- [ ] Commissioned work, first card
- [ ] Commissioned work, second card
- [ ] Forthcoming work, first card
- [ ] Forthcoming work, second card

## Social updates — `src/content/updates.json`

- [ ] Instagram card (date, title, summary, link)
- [ ] LinkedIn card (date, title, summary, link)
- [ ] Other-network card (date, title, summary, link)

## Social links — `src/content/socials.json`

- [ ] Instagram URL (LinkedIn is already set)
- [ ] Any other network URL

## Forms — `src/components/InquiryForm.astro`

- [ ] Consulting inquiry: replace the `mailto:dramythan@outlook.com` action with a Formspree endpoint
- [ ] Regional Center referral: same component, same TODO, once an endpoint exists

## Regional Center vendor details — `src/content/vendor.json`

- [ ] Vendor number
- [ ] Listing status
- [ ] Counties served

Codes 620, 605, and 028 are the ones the practice already describes. The Regional Center still confirms the code. They are not placeholders.

## Upcoming talks — `src/content/talks.json`

- [ ] Talk 1: date, title, host, location or online, link
- [ ] Talk 2: date, title, host, location or online, link
- [ ] Talk 3: date, title, host, location or online, link

Past presentations already listed on the CV are not placeholders.

## CV — `src/content/cv.json`

- [ ] PDF download (`downloadHref` is null; the file is not in the repo)
- [ ] Section “Not yet pasted” (grants, service, remaining papers)

## Affiliates and partnerships — `src/content/partners.json`

- [ ] Affiliate card (name and URL)
- [ ] Collaboration card (name and URL)
- [ ] Lecture-sponsor card (name and URL)

The FTC-style disclosure on `/partners` stays even after real cards replace these.

## Testimonials — `src/content/testimonials.json`

- [ ] Note 1, attribution shape “UCLA student, Spring 2026”
- [ ] Note 2, attribution shape “Parent, Regional Center family”
- [ ] Note 3, attribution shape “Faculty member, campus workshop”

These are format samples, not quotations. Replace the quote text only with words you have permission to publish.

## About photo — `src/pages/about.astro`

- [ ] Date on the Brain Mapping Center caption. The dashed badge reads [DATE] until Amy supplies the day. The rest of that caption is hers.

## Built Different — `src/pages/community.astro`

- [ ] Final art, publisher, and publication date

The picture-book description itself is the practice’s working draft, not a fake title.
