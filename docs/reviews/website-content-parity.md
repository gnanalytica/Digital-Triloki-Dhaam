# Content parity audit

Baseline: https://digital-triloki-dhaam.vercel.app/nl

Compared the deployed Dutch website with the local single-page redesign. This included rendered HTML, all six visitor-action tabs, all five knowledge categories, every murti selection, resource/image URLs and the complete year programme. The deployed website was read only; no forms were submitted.

## Omissions found and restored

| Area | Finding | Restoration |
| --- | --- | --- |
| First visit | The compact service bar omitted practical explanations and visitor guidance. | Restored the welcome description, all three programme explanations, bell/tilaka/prasad guidance, all six etiquette items and opening-hours note under `#wegwijs`. |
| Full year programme | Date ranges and selected-festival details no longer exposed every separate evening as a table. | Restored a single expandable `#full-year-programme` table. All **37 rows match the deployed date, event and time cells exactly**, including each Navratri evening. No month/view tabs were reintroduced. |
| Volunteering | The inline form retained contact details but lost the original action tab's interests. | Merged all **four `help_with` choices** into the existing volunteer form, retaining required name/phone and optional email. There is still only one volunteer signup form. |
| Between visits | The `#wensen` section was omitted while its links were moved elsewhere. | Restored the livestream and WhatsApp descriptions/actions. Corrected the old introductory claim of six features to describe the two actual features. |
| Temple identity | The brief header no longer contained the founding-year wording. | Retained the original “since 2002” text in `#binnen`. |
| Temple imagery | The Shiva mural was no longer rendered. | Restored the original `/assets/shiva.jpg` mural and its blended scroll treatment. |
| Discovery | Some secondary sections were present but difficult to find. | Added direct menu links for upcoming events, Knowledge Corner, Children's Corner, Student Corner and More from the Mandir. |

## Verified retained content

- Every original section ID is retained across the homepage and Learning Centre: `wegwijs`, `sangam`, `binnen`, `getting-there`, `jaar`, `kennis`, `knowledge-corner`, `kids-corner`, `lessen`, `samen`, `volg`, `puja`, `wensen`, `faq`, `doneren`.
- All **18 knowledge titles match exactly** across the original five categories. Content still comes from the same knowledge data.
- All **13 murti names and descriptions match exactly**, checked by selecting every murti on both sites. The redesign also has the full altar photograph as its opening view.
- All original downloadable resource links and original image sources are retained. The flyer and its verified programme now appear near the top in `#upcoming`.
- Parking, public transport, maps, pandit biographies, Sangam videos, lesson dates/materials, articles, children's activities, volunteer profiles, seva board, diya interaction, puja items, social destinations, donation details/QR/amounts and FAQ remain available.
- Ceremony, conversation, pandit question, volunteer, lesson, story, correction and festival-registration forms remain available within the single-page flow. API delivery was not re-tested by submitting live records during this audit.

## Intentional presentation changes, not missing information

- Temple page routes forward to the corresponding homepage section. Lessons, knowledge and lesson-article routes now forward into the dedicated Learning Centre, preserving bookmarks and query parameters.
- The full altar and murti viewer is shown once in the welcome area rather than repeated in the people section.
- Tap-on-number instructions were replaced by arrows and mobile swipe support; no murti record was removed.
- Knowledge entries and longer lesson articles expand inline. Their content is retained.
- Repeated festival/mantra cards were removed from the social feed; the full festival programme and knowledge library remain available; learning content now lives in the Learning Centre.
- The flyer is part of the top event area instead of a separate calendar subsection.
- An expired lesson session is not presented as the “next” session. The course description and signup remain available.

## Validation

- Live browser comparison: 37/37 programme rows, 18/18 knowledge entries, 13/13 murti records, no missing original section IDs.
- HTML resource comparison: no missing original resource links or image sources after restoration.
- TypeScript check and festival-event/blog-translation tests pass.
- Local changes only. This audit does not claim that production has been updated or that live form submissions were sent.

## Learning Centre follow-up

At the user’s request, `/{lang}/learning` now contains all six courses, the full Hindi schedule, both translated lesson articles, all three student recordings with their original start offsets, student downloads, the unchanged knowledge library, Knowledge Corner and Children’s Corner. The homepage retains a highlighted invitation plus Hindi/Hindu Basics registration using the same contact endpoint. Its next Hindi session comes from the existing 2027 schedule; unconfirmed dates are not invented.

The main navigation and footer link to the centre. Old homepage knowledge/resource fragments and legacy lesson/blog URLs remain usable. Learning pages have language-specific metadata and sitemap entries. No form submissions were made during UI verification.

## Community and registration follow-up

At the user’s request, the Navratri example seva roster was removed. The year-round volunteer interests, contact details, diya interaction and corrections form remain. Photos moved from the festival calendar into `#community`, alongside Sangam, social videos, volunteers and connection channels; their existing section IDs remain usable.

Navigation is now Home, Visit, Festivals, Learning Centre and Our Community, with a separate Donate action. Contact and FAQ links remain under Visit and in the footer.

Lesson, volunteer and event actions open a single active inline signup with a purpose selector beside the selected action. Course/event choices are preselected; entered information survives switching purposes or inline locations on the same page. Volunteer callbacks still require a phone number; event registration retains the family/group count. The existing Google Sheet categories and contact API are unchanged. Ceremony requests, private conversations, stories and corrections retain their distinct forms. UI verification did not submit records to the production Sheet.

## Welcome animation follow-up

Restored the original `hero-film.mp4` Namaste animation in the welcome area, with muted looping playback, a translated pause/play control and reduced-motion autoplay protection. The full temple photograph and all murti portraits remain in the Inside the Mandir viewer, rendered once below the welcome area.

## Separate volunteer and contact sections

Community retains volunteer profiles, the diya interaction, photos, Sangam and social channels. Year-round Volunteer / Seva is a separate `#samen` section with ways to help and the shared inline registration preselected to volunteering. Community and footer links lead directly to it.

Contact Us is now a separate `#contact` section, linked from the main menu. It groups both WhatsApp/phone contacts, email/address, directions and parking/entry videos, ceremony and private-conversation requests, and corrections. Existing `#getting-there` and `#route-contact` bookmarks still resolve. Social/group channels remain within Community, without duplicating personal contact cards there.

## Visual first-visit guide

Directions now live once inside `#wegwijs`, preserving the `#getting-there` bookmark and Contact Us link. The guide follows three stages: Plan your journey, When you arrive, During the service. It retains the parking image/map link, embedded temple map, 9292 link, both parking/entrance video IDs, all six visitor guidelines, all three programme explanations, bell/tilaka/prasad guidance and opening-hours note. Arrival videos share a compact two-clip viewer inside an optional disclosure; closing it pauses playback. Desktop/390px layouts, three stage links, clip selection and content counts were checked in the browser.

## Compact homepage learning preview

The two large learning blocks were replaced by one visual Learning Centre section. A real temple teaching photograph links to the full centre. Hindu Basics and Hindi have native expandable previews with their existing descriptions/times and shared inline registration. The confirmed next Hindi date remains visible before opening the preview. Knowledge, children's activities and student materials have direct links; the complete learning page remains unchanged. Browser checks confirmed expansion, Hindi signup preselection, one section heading and no horizontal overflow at 390px. No registrations were submitted.

## Whole-site repetition cleanup

Reviewed the homepage, Learning Centre, section components and downloadable files.

- Combined social media previews and platform links into one section. Removed the unnecessary two-item filter and end-of-feed narration; all videos/reels and five social destinations remain available.
- Moved the five visiting FAQs into the visit guide, preserving answers and the `#faq` bookmark. Shortened the introduction already covered by the hero.
- Removed redundant Sangam introduction/subheading, duplicate student-video descriptions, repeated murti instructions and an unnecessary second Contact heading. Video descriptions remain in their viewer captions.
- Content hashes now suppress duplicate document cards. The identical Hindi alphabet PDF appears once in Student Corner; its original file URLs are preserved. Date-specific sample curriculum rows remain because they serve different sessions and are labelled samples.
- Marked the existing example volunteer and inventory JSON as examples. Hidden fake profiles/prices and empty placeholder sections; kept real volunteering registration, the diya interaction and puja enquiries.
- Removed duplicate phone links from the puja enquiry block; direct phone actions remain under Contact Us and in the footer.
- Expired flyers no longer displace the next festival in the featured-event area. Other flyers remain available in the existing announcements disclosure.

Intentional repeats retained: concise hero/footer navigation, the selected festival's detail view, homepage course previews linking to the full Learning Centre, and the mantra-of-the-day feature. These serve different tasks and are not extra copies of whole sections.

Validation: TypeScript, 14 relevant tests, English browser review, Dutch homepage/Hindi Learning Centre at 390px with no horizontal overflow. Verified one social group, one displayed alphabet-PDF card, six courses, three student recordings, all five FAQs and no visible example profiles/products. No live forms were submitted, and nothing was deployed.

## Responsive audit — 19 December 2026

- Browser checks: homepage and Learning Centre at 320px in Dutch, English and Hindi, English at 768px and 1280px; Dutch/Hindi desktop header checks, plus Dutch 1121px/1201px breakpoint checks. No document horizontal overflow after fixes.
- Fixed Dutch header overflow just above the previous tablet breakpoint by switching to the compact menu through 1200px.
- Enlarged film toggle and signup checkbox labels to 44px touch targets; verified computed dimensions in the phone preview. Text inputs/selects are 16px.
- Exercised volunteer/lesson/event form selectors without submitting, murti previous/next, calendar expansion, photo lightbox and Escape dismissal, mobile menu open/close. Scroll-to-section and active navigation were checked in the preceding menu update.
- Genuine device touch/swipe, iOS Safari/Android browser differences, OS text scaling, mobile keyboard behavior, slow-network performance and third-party media playback are not fully verified by desktop viewport emulation. No live form submissions in this audit.

## Dedicated page layout — supersedes one-page navigation

- Home now contains the existing Namaste film/welcome, next service, featured upcoming event and short Learning/Community/Puja & Services previews.
- Visit owns the full arrival/etiquette/service/FAQ guide and temple/murti viewer. Festivals owns the complete calendar and annual programme. Learning retains all classes, signup and resources.
- Community owns all people/core-team profiles, year-round volunteer signup, diya interaction, gallery, Sangam and social media. Store owns puja enquiries/inventory and ceremony requests. Contact owns contact channels/conversations/questions/corrections. Donate owns the updated PR #17 account and QR.
- Header has six page links in one compact desktop row, language choices and Donate. Contact remains in the footer. Each page scrolls normally and keeps the theme and gentle ScrollFlow; no loop.
- Legacy homepage section hashes route to their owning page; verified `/en#people` resolves to `/en/community#people`. Old connect/join/knowledge/lessons routes remain compatibility redirects. Sitemap and page language alternates updated.
- TypeScript and 12 targeted tests passed; all eight English destinations returned HTTP 200. Browser navigation checked Visit/Community/Store; phone overflow checks passed for Community, Festivals, Dutch Visit, Hindi Store, Contact and Donate. No live form submissions or deployment.

## Learning studio, community chapters and catalogue restoration

- Learning has a real teaching-photo feature, gently animated Vidya lettering, three discovery paths, a dated next-Hindi-session feature and a featured Hindu Basics course. All six courses, PDFs, articles, recordings and knowledge entries remain.
- Added a shared sticky, horizontally scrollable chapter bar to Learning, Community and Store. Community sequence: Volunteer/Seva, Sangam, Follow the mandir, Photos, People/core team, Diya. Replaced its duplicate hidden page heading with one real H1.
- Store restores searchable image-based catalogue cards and per-item WhatsApp enquiries. Current inventory is explicitly example data; display-only previews omit fake prices/availability and are labelled. Actual stock/prices still require temple data.
- Navigation: route prefetching on links/hover/focus, a shared loading skeleton, and metadata-keyed cached file hashes. Development first-route compilation can still be slow; production navigation performance has not been benchmarked.
- Found and removed a hydration race: ScrollFlow mutated SSR classes/styles before streamed client components hydrated. Motion now uses CSS view timelines with reduced-motion/fallback handling and no element-level DOM mutations. Fresh browser initial/cross-page checks reported no console errors.
- TypeScript, diff checks and 12 targeted tests passed (including preview-price omission and hash-cache invalidation). Desktop visual review completed; Learning and Hindi Store fit at 320px with no page overflow. Catalogue search and Community section order verified. No live form submissions or deployment.


## SEO preparation
- Added distinct Dutch, English and Hindi descriptions, matching canonical/language links, social sharing metadata, and home-page HinduTemple structured data from canonical contact/service facts.
- Legacy client redirect pages point their canonical metadata at the destination and are noindex. Preview/development builds cannot become indexable even if SITE_INDEXABLE is accidentally enabled.
- Sitemap uses absolute canonical URLs and includes only the 24 primary pages when indexing is enabled. No invented update timestamps, coordinates, ratings or event rich-result claims.
- Vercel Production configured with SITE_URL=https://trilokidhaam.nl and SITE_INDEXABLE=1; Preview configured with SITE_INDEXABLE=0. Settings apply at the next build.
- Domain audit: apex trilokidhaam.nl did not resolve on 19 December 2026 despite verified domain ownership in Vercel. No DNS changes or production promotion performed. Restore domain DNS and launch approved code before Search Console submission. Google Business Profile hours remain separately managed.
- Three SEO regression tests and TypeScript passed.


## Proper-name translation audit
- Sangam now uses the original programme name in Dutch, English and Hindi, including its chapter link. Hindu Basics keeps its original course name in Hindi headings/copy instead of a transliterated brand name.
- People/core-team/volunteer names and the temple brand are already shared strings; protect their labels with translate=no. Added the same browser-translation hint to Sangam, Hindu Basics and festival-name labels. The murti viewer already protects its name label.
- Festival/deity/ceremony names retain their original identities (Diwali, Navratri, Krishna, etc.), including native Devanagari spellings in Hindi. Generic labels, explanatory text, service descriptions and navigation remain translated.
