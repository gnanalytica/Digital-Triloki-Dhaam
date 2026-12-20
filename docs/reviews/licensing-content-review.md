# Licensing and content review

**Subsequent update:** the pandit has now confirmed the website organisation/contact, photo/video and PDF publication permissions, and content accuracy through WhatsApp replies supplied by Sandeep. See [the updated confirmation record](privacy-temple-confirmation.md). The findings below describe the original audit, not the current confirmation status. Supporting consent/licence documents were not independently inspected.

Scope: current production source (commit e3fc442), public assets and downloadable PDFs, plus a live Learning Centre check. Read-only review of the public website: no forms submitted, no private Google Sheets or consent records accessed, no content removed or deployment made. The cancelled Om audio feature is absent.

This review identifies evidence and clearance gaps; it does not certify every asset's ownership or establish that a copyright infringement occurred. Absence of a permission record in Git does not prove that the temple lacks permission. The temple must confirm records held elsewhere.

## Priority 1: privacy information and identifiable people

**Confirmed website gap:** no privacy route or privacy link found in the app, shared footer or live Learning Centre. Forms collect name/contact information and enquiries, and send them through an API to Google Sheets. Story sharing has a publication-consent checkbox, but this is not a general privacy notice.

Action: publish NL/EN/HI privacy information describing the actual controller, purposes and lawful bases, recipients/processors (including Google and hosting), retention, contact and rights. Have the temple choose/confirm these facts rather than inventing retention periods or asserting consent for every form. Review the handling of information revealing religious belief and any pastoral enquiries.

**Permission to verify:** public gallery, lesson-blog photos, videos and profiles identify adults and children. No image-by-image photographer licence or subject/parental permission register was found. Ask the temple for both copyright permission and the appropriate privacy basis; these are separate questions. Particular care is needed for children's prayer/temple images and public reuse beyond the original private WhatsApp sharing context.

Sources: [AP: image material](https://autoriteitpersoonsgegevens.nl/nl/onderwerpen/foto-en-film/beeldmateriaal), [AP: event photography](https://autoriteitpersoonsgegevens.nl/themas/internet-slimme-apparaten/beeldmateriaal/fotograferen-en-filmen-op-evenementen), [AP: consent and children](https://autoriteitpersoonsgegevens.nl/themas/basis-avg/avg-algemeen/grondslag-toestemming), [AP: right to information](https://autoriteitpersoonsgegevens.nl/themas/basis-avg/privacyrechten-avg/recht-op-informatie).

## Priority 2: learning PDFs, artwork and reused prose

**Clearance gap, not confirmed infringement:** the historical Hindu Basics PDFs credit contributors and include externally sourced material:

- `web/public/website/hindu-basics/Cursus Hindoe-basics.pdf`: references Aashiqana artwork.
- `Cursusdag 3.pdf` and `Cursusdag 4.pdf`: link an Aashiqana colouring-book product; day 3 also cites Awakening State and OHM Suriname.
- These are published download files. Crediting a source does not establish a right to republish an entire illustration, article or commercial worksheet. Confirm whether contributor permissions cover public web distribution, rather than only classroom use.
- `web/public/website/hindu-dharma-books/gita_shlokas 1.pdf` cites holy-bhagavad-gita.org. Check the provenance of the modern English/Hindi meanings and illustrations. This review has not established that they were copied or that a licence is violated. Ancient verses and modern translations/artwork should be assessed separately.
- `hindi_alphabets.pdf` includes the statement “Visual in this file was generated with Microsoft Copilot.” Record the provenance and review that visual rather than claiming it is original temple photography or automatically rights-cleared.
- `web/src/data/knowledge.json`, `heritage.json` and lesson blogs include explanations/translations but have no comprehensive per-entry rights register. Temple/pandit editorial approval and author/source records are recommended.

Action: record author, source, permission/licence, attribution and permitted reuse for each resource; replace or link out to material where public redistribution cannot be established. Do not silently delete teaching material during an audit.

## Priority 3: misleading or ageing content

1. **Confirmed duplication:** all 11 `web/public/website/hindi-curriculum/Hindi_Lesson_2027-*.pdf` files are byte-identical. The UI correctly calls them sample curriculum and says topics require teacher confirmation, but eleven date-specific download names imply eleven distinct lessons. Prefer one explicitly labelled sample programme until individual lessons exist.
2. **Confirmed label conflict:** “Founding Members” contains Pandit Raghav Narain, whose biography says he is nine, while the temple says it was founded in 2002. The heading was explicitly requested by the owner; do not silently override it. Suggest separate Founders and Pandits headings, or a broader “People who guide our mandir” heading subject to approval.
3. **Two similarly labelled resources:** `Cursus Hindoe basics.pdf` and `Cursus Hindoe-basics.pdf` both appear as “Hindu Basics — course materials”. They are different files (different hashes), so do not simply deduplicate/delete them. Add edition/year labels after confirming which is current.
4. **Ageing facts:** “nine years old”, “for 24 years” and “around 25 years ago” will drift. Prefer a confirmed start year or a dated biography. Confirm education credentials and roles with the profile owners; supplied wording alone is not independent credential verification.
5. **Current schedule gap:** live Hindu Basics text still says “Dates for 2026/2027 to follow.” Confirm/update the forthcoming dates. Do not manufacture a schedule.
6. **AI-assisted visual accuracy:** `web/public/assets/murtis/provenance.json` explicitly says cutouts are reconstructed edits, not exact masks, and that faces/ornaments may differ. The original panorama is preserved. Request pandit review of each cutout; use exact photo masks or actual individual photographs where devotional accuracy matters. The metadata still describes them as local-preview material although they are now live.

## Priority 4: media provenance and unlinked public assets

User-supplied photographs and the logo have a known delivery history; `web/public/assets/logo-refined.md` records the supplied source and AI refinement. That records provenance, not necessarily photographer copyright ownership. Obtain permission from the actual rights holder where different from the sender.

No comprehensive rights/consent register found for altar/hero media, gallery/blog illustrations, portraits or product imagery. In particular check legacy `puja-inventory/diya.jpg` and `hawan_samagri.jpg`: they are no longer in the live seven-product catalogue but remain publicly accessible under `public/`. Removing a card does not unpublish the file. The actual seven catalogue products use the owner's supplied photos and prices; do not replace these with stock imagery.

Action: prepare a private permission register and a public attribution file where required. Keep private consent forms outside the public directory and repository. Audit unused original/alternate portraits before retaining them publicly.

## Priority 5: third-party services and technical notices

- **Panchang:** KaalSetu explicitly permits API use without a key when attribution is retained and requests are reasonable. The app includes source attribution, caching, the calculation method and a ritual-confirmation note. No obvious attribution omission found. [Provider developer page](https://kaalsetu.com/developers). This is not an independent astronomical/pandit certification.
- **YouTube:** the official player uses `youtube-nocookie.com` and is created after the visitor activates a video; no YouTube iframe was present before activation in the live Learning Centre check. This follows the official embedding model rather than rehosting downloaded videos. Embedding still does not clear rights in a channel's music or people shown. Some thumbnails have an external `i.ytimg.com` fallback. [YouTube embedding guidance](https://support.google.com/youtube/answer/171780?expand=PrivacyEnhancedMode&hl=en).
- **Maps:** the homepage directly loads a lazy Google Maps iframe when approached. There is no separate map-activation/consent gate in that component. Review third-party requests and cookie/storage behaviour with the privacy implementation. “Lazy” and “nocookie” should not be treated as a blanket privacy-compliance guarantee.
- **Fonts:** Palanquin and Tiro Devanagari Hindi come from Google Fonts, whose fonts are open source and usable on commercial/noncommercial sites. No paid webfont issue found. Retain the specific upstream licence notices with redistributed font assets/build documentation. [Google Fonts](https://developers.google.com/fonts/), [licence-file guidance](https://googlefonts.github.io/gf-guide/license-file.html).
- **Donations:** no ANBI/tax-deductibility claim found in the rendered donation copy. The foundation named in the footer and donation-account holder are different strings; this is supplied/approved data, not a proven mistake. Board confirmation of the beneficiary relationship is prudent before describing them as the same legal entity.
- **Store:** this is a WhatsApp enquiry catalogue, not online checkout. Supplied prices/heights are present. No material/stock quantity/delivery promise should be inferred beyond the supplied “available” flag; confirm availability periodically and clarify collection/delivery/tax details if sales are expanded.

## Recommended order

1. Temple: confirm photographer/publication permissions and children's permissions; verify whether historical PDFs are cleared for public download.
2. Site: publish an accurate privacy notice and add an appropriate third-party embed activation flow.
3. Content: resolve the Founding Members heading, consolidate the sample curriculum, and distinguish course-book editions.
4. Temple/pandits: approve devotional edits, learning explanations, bios and current schedules.
5. Maintenance: keep a rights/provenance register, licence notices and periodic age/date/stock checks.

## Limits

No permissions were invented; no finding here asserts ownership based only on a filename or visible credit. No private consent forms, publisher contracts, donor-account documentation or platform dashboards were accessed. This was not an exhaustive external-link crawl, independent translation review, full dependency licence audit or legal certification. Some resource publishers' terms could not be retrieved, so their permission status remains unverified.
