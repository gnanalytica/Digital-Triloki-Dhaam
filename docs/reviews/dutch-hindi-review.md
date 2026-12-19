# Dutch and Hindi language review

## Scope
Reviewed the active Next.js website: navigation, breadcrumbs, homepage, first-visit guidance, festival/calendar UI, learning content, community/profile copy, store enquiries, contact and donation UI, shared forms, SEO descriptions and media captions. Read the shared dictionaries, data and current YAML sources; visited all eight primary pages in each language locally. Legacy mockups and hidden heritage content are outside this live-site review.

## Corrections
- Hindi festival start times now read `18:00 बजे से`, instead of `से 18:00`; closing times are added only when provided. Dutch and English formatter outputs remain unchanged.
- Improved literal Hindi phrasing in visit, lessons, volunteer, donation and contact text; use `रविवार की पूजा` for Sunday worship to avoid confusion with volunteer service. Standardized photo labels and made resource headings more natural.
- Dutch visitor-facing text uses polite `u`; improved YouTube and WhatsApp calls to action, course copy, and `Leerlingenhoek` for the children's/student learning area. Children's exercises intentionally retain their age-appropriate direct address.
- Rewrote Harry Narain's Dutch and Hindi biography for grammar and readability without changing the supplied 24-year history, duties or names. Corrected `मंडिर` to `मंदिर` in that biography and other awkward Hindi profile phrasing.
- Corrected Dutch `tithi (maandag)` to `tithi (een dag in de maankalender)`. Tithi means a lunar day, not the weekday Monday. Reference: https://www.rmg.co.uk/sites/default/files/Calendars-from-around-the-world.pdf (Indian calendars).
- Hindi astronomical moon-phase labels now describe lunar appearance instead of conflating approximate new/full-moon phases with religious tithis. Replaced literal sickle-tool wording with `चंद्रकला`. The advisory to use the pandit's calendar remains.
- Added localized titles for the nine existing gallery images and known lesson documents. Original filenames/URLs and downloadable files are unchanged; unknown filenames retain a cleaned fallback.
- Sangam and Hindu Basics remain original programme names, including the Hindi article heading and materials label. Sanskrit verses, mantra text, transliteration tables and original names are preserved.

## Verification
- TypeScript and diff check passed.
- 11 focused tests passed: localization completeness/token preservation, protected programme names, Hindi/NL/EN hours, media labels, article translation/verse preservation, SEO.
- All 16 primary NL/HI page routes rendered with the correct language and headings; sampled pages showed no raw translation keys. Hindi Learning Centre checked at 390px, without horizontal overflow.
- No form submissions, content dates, payment details, production settings or deployments changed.

## Remaining human review
This is an editorial/functional review, not certification by native-speaking reviewers. A Dutch speaker and Hindi speaker should approve final tone. The pandit should approve theological explanations and interpretations, especially mantra meanings and calendar guidance.

The Ganesh-mantra explanation uses “a million suns” in Dutch/English and “करोड़ों सूर्यों” in Hindi: this numerical interpretation needs pandit approval; the sacred verse and explanations were not silently harmonized. Existing claims about mantra etymology and festival observance rules also need the pandit's review.

Supplied biographies contain time-sensitive ages, “24 years”, “around 25 years before 2026”, and relocation durations. These need factual confirmation rather than translation guesses.

Uploaded PDF contents, text baked into flyers/images/video and multilingual teaching tables are not translated by the website language switch. Their display labels are localized; full document translation is a separate task. Future arbitrary uploaded filenames need explicit localized captions to avoid fallback labels.

Changes are local on `codex/dutch-hindi-review`; not committed, pushed or deployed.

## Live mobile follow-up
After production deployment of 7ca2dd9, visited all eight primary pages in Dutch and Hindi on trilokidhaam.nl at 390px and 320px (32 page/size checks). No document-wide horizontal overflow, broken loaded images, raw translation keys or sampled untranslated English UI labels were found. Hidden accessibility headings and off-screen honeypot fields were excluded from clipping findings. Opened the Dutch menu and volunteer form, and the Hindi lesson signup form; did not submit data. Proper names and the multilingual welcome film remain intentionally unchanged.

Two narrow-screen presentation issues were reproduced on production: Dutch Facebookgroep extended beyond its text column at 320px, and the Dutch header brand was compressed into three title lines. Added a CSS-only local fix at max-width 380px: wider header content with tighter logo/control gaps, and social-card actions below the name/description. Verified Dutch screenshots and Hindi measurements locally: no clipped social titles or horizontal overflow; temple title fits two lines. Larger layouts are unaffected. These follow-up CSS changes have not yet been committed or deployed.
