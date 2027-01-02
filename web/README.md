# Mandir Triloki Dhaam: the website

A Next.js (App Router) site in TypeScript, in the "Colour and Pattern" theme chosen from the mockups
(`../mockups/l-kleur.html`). Three languages, each with its own address: `/nl`, `/en`, `/hi`. Dutch is the default.

## Run it

```bash
npm install
npm run dev
```

`npm run build` builds it, `npm run typecheck` checks the types.

## Where things come from

| What | Where | Notes |
| --- | --- | --- |
| Facts: address, phone, e-mail, default IBAN, service times, festival dates | `../content/*.yml` | Read at build time by `src/lib/content.ts`. A donation file can override the default account. |
| Wording and translations | `src/data/*.json` | Standardised spellings, Hindi, notes, the knowledge section, heritage, FAQ. Imported once from the mockups by `npm run import-mockup-data`; edit the JSON directly from now on. |
| Interface strings | `src/data/strings.json`, plus a few in `src/lib/i18n.ts` | One key, three languages. |
| Design | `src/app/globals.css`, `src/components/Ornament.tsx` | The theme's stylesheet and its drawn ornament. |

Rules the site keeps, taken from the repository's own:

- A festival marked `verify: true` in the YAML is shown as "date to be confirmed", has no calendar button and is
  left out of the calendar file. An unconfirmed end date is not shown at all.
- Empty content the mandir has not supplied yet is not displayed. The local-only seva board is marked as a
  placeholder because its selections are not shared with other visitors.
- No testimonials, follower counts, ANBI claim, or invented devotional text. Funeral rites get a phone number.
- Hindi, and the English of the recovered Dutch texts, are drafts that need a native speaker's and the pandit's check.

## Pages

The home page, `/[lang]`, is the whole site as one flowing page, and the menu scrolls to its sections. Sections make
their entrance as a function of the scroll position, so scrolling back up plays it in reverse
(`src/components/ScrollFlow.tsx`). Each section also has a page of
its own, for sharing and for search engines: `/visit` · `/festivals` · `/knowledge` · `/lessons` · `/join` ·
`/connect` (all channels with QR codes) · `/donate`, plus `/calendar.ics` (the year as a calendar file). The list is in `src/lib/pages.ts`; everything
is assembled from the sections in `src/components/sections/`.

Sangam plays the video IDs listed in `src/lib/sangam-videos.ts` in order and loops back to the first video.
Update that list when the playlist changes. YouTube videos appear one at a time with previous and next arrows;
selecting one opens a player that stops when closed. YouTube must allow each video to be embedded; the viewer can skip
an unavailable video with the next or previous button. The student videos and their starting offsets and
translated descriptions are maintained in `src/components/sections/Lessons.tsx`; both use the same player.

The annual programme groups the existing festival occurrences by month. All occurrences remain in the page
HTML and confirmed events retain their JSON-LD markup; indexing and search-result display are decided by search
engines. The mobile navigation is opened with the Menu button.
The website guide opens once per browser tab session, including on direct links to pages. Its language buttons
switch the site language while keeping the guide open. Visitors can reopen it from the footer; it does not open
automatically in projector mode or on the launch page. Its feature links and
translations are maintained in `src/components/WebsiteGuide.tsx` and `src/lib/i18n.ts`.
The pandit services form accepts requests for other ceremonies and asks for a location; a home request requires
an address. These fields are sent to the same Ceremonies sheet as the rest of the enquiry.
The Learning Centre and annual programme also show three proposed Sanatan programmes; monthly Sunday meetings
are not scheduled until the mandir confirms dates. Interest requests, including the participant’s required age,
go to the Lessons sheet; separate questions go to Questions for the pandit. Programme content is maintained in
`src/lib/sanatan-programmes.ts`. Do not add calendar occurrences until dates have been confirmed.
Festival entries automatically use a flyer from `website/flyers/`, or the shared "Details will be available soon"
image when no matching flyer is found. Hindi lesson entries link to the lesson schedule instead. The home page's
"Upcoming" section shows only the next calendar event and embeds that event's matching flyer, if one exists.
Name a festival flyer `<event-id>-<YYYY-MM-DD>.jpg` (or `.jpeg`), using
the festival's ID and start date from `content/festivals-2027.yml`; for example,
`new-year-hawan-2027-01-01.jpg` or `maha-shivratri-2027-03-06.jpg`. Names are case-sensitive; use only one
flyer per entry.
If both extensions exist, `.jpg` takes precedence. Replace the image at the same filename to update it;
no code or hash changes are needed. Publishing still requires the OneDrive sync and deployment described below,
or a manual commit and deployment; it is not instantaneous.

For event galleries, upload photos to the same flat `website/gallery/` folder as the existing gallery. Name each
photo `<event-id>-<YYYY-MM-DD>--<description>.jpg` (also `.jpeg` or `.png`), for example
`holi-2027-03-22--Celebration.jpg` and `holi-2027-03-22--Group photo.jpg`. Hindi lessons use
`hindi-<YYYY-MM-DD>--<description>.jpg`. The date separates different years and occurrences; for a multi-day
event, use its start date. Use the event ID from `content/festivals-2027.yml`. The description after `--` is
displayed as the photo caption. The programme shows a gallery button only when matching photos exist; the general
gallery continues to show all photos, including uncategorized ones. For recurring entries such as Shravan Somvaar,
use the particular occurrence date in the filename. When OneDrive sync is enabled, rename the files in OneDrive
too: it is the source of truth and will otherwise restore the old filenames. The same sync and deployment delay applies.

The student corner in Lessons links to the Hindi lesson stories at `/[lang]/lessons/blog/[slug]`. Each article
is a separate HTML fragment in `src/data/lesson-blogs/`, named for its slug. Card translations and the list of
published slugs are in `src/lib/lesson-blogs.ts`; photos are in `public/assets/blogs/`. The articles use
manually authored Dutch and Hindi translations in `src/lib/blog-translations.ts`. Existing multilingual
tables and passages are preserved. When editing an English fragment, update its matching translation entries;
a missing source entry fails rather than silently displaying stale text. Have translations reviewed by a
native speaker and the pandit.

The collapsible Hindi schedule is in Lessons and courses; its 2027 dates and proposed topics are in
`src/lib/hindi-sessions.ts`. The topics adapt the original
eight-week sample to 11 sessions and need the teacher's confirmation. The original PDF is still a sample with
its own weekly timetable, not the 2027 schedule; the OneDrive sync can replace it.
Each date links to its matching `hindi-curriculum/Hindi_Lesson_YYYY-MM-DD.pdf` when present. The bundled files
are identical copies of the sample, not date-specific lesson materials.
Keep each filename exactly the same when uploading its real lesson PDF. When OneDrive sync is
enabled, put the files in the matching OneDrive folder as well: otherwise the next sync removes them from the website.
A missing file is shown as unavailable rather than a broken link.

The altar photo and the transparent logo are `public/assets/altar.jpg` and `public/assets/logo.png`. The altar
markers and descriptions are in `src/data/extras.json`, in the left-to-right order supplied for the photograph;
the descriptions should be checked by the pandit. The individual portraits are `public/assets/murtis/<name>.webp`,
mapped in `src/components/MurtiViewer.tsx`. Their current sources are the supplied photographs in
`public/website/temp/<name>.jpg`; initial processing and review notes are in `public/assets/murtis/provenance.json`.
The portraits now have transparent backgrounds on matching 1500 by 1800 pixel canvases. Background removal is
approximate and any cropping in the supplied photographs remains. The `temp` folder is not included in the OneDrive
sync; preserve the source photographs separately.

## Publishing OneDrive files

The `Sync OneDrive website files` GitHub Actions workflow can copy gallery images, flyers, learning materials, donation files,
volunteer profiles and puja inventory
from the OneDrive owner's account into `web/public/website/` and deploy the default branch. It runs every hour
and can also be started manually. It must first be merged to the default branch and configured as below;
until then, the website does not read OneDrive automatically.

The workflow mirrors the supported file types: **removing a file from OneDrive removes it from the website**
on the next successful sync, including files originally copied manually into the corresponding folders. If
any of the ten OneDrive folders is missing or inaccessible, the run fails without committing changes. Check
the Actions run for failures. The workflow triggers a Vercel deployment after every successful run, even when
files have not changed, so that a previous failed deployment can be retried.

### One-time sync setup

1. Install [rclone](https://rclone.org/downloads/) on a computer with a browser. Create a dedicated config:
   `rclone --config "$HOME/mandir-website-rclone.conf" config`. Create a remote named `mandir`, choose
   **Microsoft OneDrive**, and leave the client ID and secret blank to use rclone's shared app.
2. Select advanced configuration. At `access_scopes`, enter `Files.Read offline_access`; accept defaults for
   unrelated options. Sign in as the OneDrive owner and select their drive. Check the Microsoft consent screen
   before accepting: the read permission applies to the account's OneDrive, not just the `website` folder.
   The config file contains tokens; keep it private and do not commit it or share it in chat.
3. Ensure the ten supported folders listed below exist directly under the OneDrive `website` folder, even if empty.
   Run `rclone --config "$HOME/mandir-website-rclone.conf" lsd "mandir:"` and browse the path as needed to
   determine the `website` folder's path relative to the drive root.
4. In GitHub, open repository **Settings → Secrets and variables → Actions**. Add the entire dedicated rclone
   config file as the repository secret `ONEDRIVE_RCLONE_CONFIG`. Under **Variables**, add
   `ONEDRIVE_WEBSITE_PATH` as that relative path, for example `Digital Mandir Triloki Dham/website`.
5. Create a fine-grained GitHub personal access token restricted to this repository with **Secrets: read and
   write** permission. Save it as the repository secret `SYNC_SECRETS_TOKEN`. The workflow uses it to update
   the rclone config secret when Microsoft rotates its token. Renew the GitHub token before it expires; an
   organization may require approval. Do not send the token in chat.
6. In the Vercel project's **Settings → Git → Deploy Hooks**, create a hook for the repository's default
   production branch. Store its URL as the repository secret `VERCEL_DEPLOY_HOOK`. Treat the URL as a secret.
7. Enable Actions, merge the workflow to the default branch, then run **Actions → Sync OneDrive website files →
   Run workflow** on that branch. Check that the run and Vercel deployment succeed. The workflow needs
   permission to push to the default branch; branch protection or organization policy may block it. Resolve
   that with the repository administrator rather than disabling protections blindly.

Rclone uses a shared Microsoft app, so access can be revoked in the Microsoft account's app permissions.
Microsoft or GitHub may revoke tokens; failures require reauthorization or updating the corresponding secret.
GitHub schedules can be delayed or disabled, and the workflow is not a real-time feed.

### Optional: register your own Microsoft Graph app

The workflow above already accesses Microsoft Graph through rclone's shared app; it does **not** require your
own app registration. The following steps prepare a separate app for a future direct Graph integration. The
website does not yet have a direct Graph connector or a token-storage mechanism, so registering the app alone
will not make the website sync.

1. Make sure you have an Azure account and an Entra tenant where you are allowed to register applications.
   Microsoft's [registration prerequisites](https://learn.microsoft.com/en-us/entra/identity-platform/quickstart-register-app)
   include an active Azure subscription and an appropriate role. Check the subscription terms before signing up.
   If your Outlook account reports that it must be added as an external user, switch to a tenant where you have
   access or ask that tenant's administrator for the required access and application-registration permission.
2. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com/), select the appropriate tenant,
   then open **Entra ID → App registrations → New registration**.
3. Name the app, for example `Mandir OneDrive Reader`. Under **Supported account types**, choose **Personal
   Microsoft accounts only** for the Outlook OneDrive account. Leave the redirect URI blank for device-code
   authentication and select **Register**.
4. On **Overview**, save the **Application (client) ID**. It identifies the app and is not a password.
5. Open **API permissions → Add a permission → Microsoft Graph → Delegated permissions**. Add **Files.Read**.
   This read permission covers the signed-in user's OneDrive, not only the `website` folder. Do not select
   application permissions or write permissions for this read-only setup.
6. Under **Authentication → Advanced settings**, set **Allow public client flows** to **Yes**, then save.
   The planned device-code flow does not need a client secret or redirect URI. A future sign-in helper must
   request `Files.Read offline_access` and have the OneDrive owner sign in and consent.
7. A direct connector must still be implemented and configured to store and rotate refresh tokens securely,
   handle reauthorization, and read the actual folder from the owner's drive. Keep tokens out of source control,
   public files and chat. The `Files.Read` setup above assumes the owner signs in and reads their own drive;
   accessing another person's shared folder may require different permissions.

Standard OneDrive read calls are not listed among Microsoft's
[metered Graph APIs](https://learn.microsoft.com/en-us/graph/metered-api-list), though usage limits and
separate storage or hosting charges can apply. See also Microsoft's
[device-code flow](https://learn.microsoft.com/en-us/entra/identity-platform/v2-oauth2-device-code) and
[folder-listing permissions](https://learn.microsoft.com/en-us/graph/api/driveitem-list-children?view=graph-rest-1.0).

As an alternative, copy files into `web/public/website/` in this repository and commit, push and deploy
manually. On GitHub, for example, open `web/public/website/flyers/`, select **Add file → Upload files**, upload
the JPGs, and commit. Once automatic sync is enabled, its OneDrive folders become the source of truth.

The website uses each filename without its extension as the title. For example,
`Holi celebration.jpg` appears as “Holi celebration”; learning-resource cards replace underscores with spaces.
Gallery photos flow continuously side by side in square 10 cm frames (smaller on narrow screens), unless reduced
motion is requested. The arrows wrap around and visitors can swipe the strip without a visible scrollbar. Clicking a
photo opens a larger view on the same page. The flow can be paused and also pauses while the larger view is open.
Rename files to change their titles. Titles are not
automatically translated, and a filename alone does not provide structured event dates. Empty sections are
hidden. All copied files become publicly accessible; publish only content you have permission to share.
Hindi lesson materials and Hindu Basics materials appear in Student Corner; session curricula are linked from
the lesson schedule, and the two book categories appear in Knowledge Corner.
Flyer descriptions are maintained in `src/lib/flyer-details.ts` for specific image filenames and SHA-256 hashes.
When adding or replacing a flyer, update its translated details and hash (`sha256sum` on the image); until then,
the site shows its filename and links to the flyer rather than guessing event details.

The supported folders under `web/public/website/` are:

```text
gallery/              gallery images (JPG, JPEG or PNG)
flyers/               event and lesson flyers (JPG or JPEG)
hindi-lessons/        Hindi lesson materials (PDF, JPG, JPEG or PNG)
hindu-basics/         Hindu Basics materials (PDF, JPG, JPEG or PNG)
hindi-curriculum/     Hindi lesson curriculum (PDF)
hindi-basics-books/   Hindi Basics digital books (PDF)
hindu-dharma-books/   Hindu Dharma digital books (PDF)
donations/            donations.json and donation QR image (JPG, JPEG or PNG)
volunteers/           volunteers.json and volunteer photos (JPG, JPEG or PNG)
puja-inventory/       inventory.json and item images (JPG, JPEG or PNG)
```

Only files directly inside those folders are displayed; subfolders and other formats are ignored. The gallery
advances automatically unless the visitor prefers reduced motion, and includes controls to pause and navigate.

The OneDrive `website` folder may also contain `people/`, which is not currently synchronized:

```text
Digital Mandir Triloki Dham/
  website/
    gallery/              gallery images (JPG or PNG)
    flyers/               event and lesson flyers (JPG images)
    hindi-lessons/        Hindi lesson materials
    hindu-basics/         Hindu Basics materials
    hindi-curriculum/     Hindi lesson curriculum (PDF)
    hindi-basics-books/   Hindi Basics digital books (PDF)
    hindu-dharma-books/   Hindu Dharma digital books (PDF)
    people/               photos (JPG or PNG) and people.json
    volunteers/           photos (JPG or PNG) and volunteers.json
    donations/            donation QR image and donations.json
    puja-inventory/       product images and inventory.json
```

The `people` JSON file is not read by the site. Donation, volunteer and inventory files marked
`"_example": true` are ignored by the page. Files in `public/website/` are still publicly accessible even
when not displayed; do not put private information or unapproved photos there.

`volunteers.json` contains `items` with `name`, `photo` (file name), and translated `description`.
Publish pictures and descriptions only with each person's permission, including parental permission where
appropriate. The volunteer heading remains visible when there are no profiles; no example profiles are shown.
`inventory.json` contains `items`
with `id`, translated `name` and `description`, `image` (file name), `price`, `currency` and `available`.
Each translation needs `nl`; `en` and `hi` are optional and fall back to Dutch. Images must be regular local
JPG or PNG files in the same folder. Replace the example data and remove `_example` to display the cards;
invalid entries or missing images fail the build. Unavailable items remain visible with an unavailable label.
Prices and stock are informational and visitors are asked to confirm with the mandir. The website does not
process orders or payments. Do not put credentials, private contact details or unpublished material in the share.
The sync copies only `volunteers.json` and `inventory.json` by those names, plus supported images; missing
source folders cause the entire sync to fail before any folder is changed.

### Publishing donation details and QR

The donation folder is mirrored hourly. Its `donations.json` must contain `accountHolder`, `iban`, and the
local `qrImage` filename. Remove `_example` only after replacing example data. The image must be a regular
PNG or JPG file and the IBAN must have a valid checksum.
If there is no donation JSON, or it is marked as an example, the existing YAML bank details remain visible;
a `donation-qr.png` in the same folder is displayed with them automatically.

No separate approval or hash is required. Manually uploaded files become visible after committing, pushing
and deploying; OneDrive changes appear after the next successful hourly sync and deployment. Before uploading,
scan the QR with a banking app and check its recipient and IBAN: the website cannot verify what the image
contains. Invalid JSON, an invalid IBAN or a missing QR fails the build.

Example `people.json` or `volunteers.json`:

```json
{"items":[{"name":"Name","photo":"photo.jpg","description":{"nl":"Beschrijving","en":"Description","hi":"परिचय"}}]}
```

Example `donations.json` and `inventory.json` (replace all example values with verified information):

```json
{"accountHolder":"Account holder","iban":"Verified IBAN","qrImage":"donation-qr.png"}
```

```json
{"items":[{"id":"diya","name":{"nl":"Diya","en":"Diya","hi":"दीया"},"description":{"nl":"Beschrijving","en":"Description","hi":"विवरण"},"image":"diya.jpg","price":2.5,"currency":"EUR","available":true}]}
```

The YouTube and Instagram video selectors use the existing, manually maintained items in `src/data/site.json`;
they are not automatic feeds. Embedding individual posts depends on the platform and the post's permissions.

## Daily panchang

The festival section links to Drik Panchang for the daily panchang. Visitors should select Eindhoven and check
the date there; the external site controls its own location, content and availability.

### On-site calculation candidates

[panchanga](https://github.com/SODIYAL/panchanga) is an MIT-licensed TypeScript candidate using the
MIT-licensed Astronomy Engine. It documents sunrise-based tithi, nakshatra, yoga and karana for specified
coordinates and IANA time zones, including DST. Its current release is pre-1.0; its own documentation lists
known festival-date limitations. It is not installed or displayed: package access returned HTTP 403, and
its Eindhoven results have not been independently checked. An integration needs Eindhoven coordinates,
`Europe/Amsterdam`, the documented Lahiri/Smarta conventions and comparison against trusted Eindhoven
timings, including DST transitions.

The alternative [Drik Panchanga](https://github.com/bdsatish/drik-panchanga) is
[AGPL-3.0-or-later](https://github.com/bdsatish/drik-panchanga/blob/master/LICENSE).
[Swiss Ephemeris](https://github.com/aloistr/swisseph/blob/master/LICENSE), which it uses, has AGPL and
professional-license options. A Swiss Ephemeris professional license alone does not remove Drik Panchanga's
AGPL obligations. Review the licenses and deployment architecture before using either in a public service;
this is not legal advice. No panchang is currently calculated on this site, and the site's approximate moon phase is not a
substitute.
Automatic Instagram, TikTok and Facebook feeds require authorized platform API access; a public account or group
link alone does not grant API permission. The Sangam player uses the supplied YouTube playlist link; playback and
playlist availability must be checked from a network that can reach YouTube.

Dates on a page (next service, next festival, lit lamps) are rendered on the server for "today in Amsterdam",
refreshed hourly, and then follow the visitor's own clock in the browser.

## Forms

Every form posts to `src/app/api/contact/route.ts`, which adds one row to the mandir's Google Sheet: one tab per kind
of form (Lessons, Volunteers, Ceremonies, Questions for the pandit…). That Sheet is the pandit's overview of who signed
up. The row is written by the Apps Script in `google-sheet/Code.gs`; the set-up steps are at the top of that file and
end with two values to set in Vercel (see `.env.example`):

- `SHEET_WEBHOOK_URL`: the script's web app URL. Required.
- `SHEET_SECRET`: optional, only if a phrase was set in the script.

No e-mail service is involved. The Sheet can e-mail the mandir about new rows by itself (Tools → Notification
settings). Until the URL is set, the forms say they are not connected yet and show the phone number and e-mail
address instead. They never claim a message was sent when it was not.

Seva sign-ups and lit diyas are kept in the visitor's browser only; sharing them between visitors needs a database
and is not built.

## Deploying on Vercel

Set the project's **Root Directory** to `web` (Project → Settings → Build and Deployment). The framework is detected
as Next.js; nothing else needs setting. Do not add a `vercel.json` at the repository root: Vercel applies it even with
the Root Directory set to `web`, and the one that used to serve the static mockups from there made this site 404.

The site tells search engines not to index it until `SITE_INDEXABLE=1` is set. Set `SITE_URL` to the public address
at the same time.

The 2027 programme is in `../content/festivals-2027.yml`. The festivals page renders every scheduled date as
readable text and as schema.org Event data, including each evening of Navratri and each Shravan Monday. Times are
in Europe/Amsterdam; an end time is included only when supplied. Structured data does not guarantee Google listings
or update the temple's Google Business Profile opening hours: manage those separately in the profile.

### The domain

`trilokidhaam.nl` stays registered at TransIP, and its DNS stays there too, so the mandir keeps control of it; do not
move the nameservers to Vercel. The domain is added to the Vercel project (`www` redirects to the bare domain), and
the site goes live on it when these records are set in TransIP (Domeinen → trilokidhaam.nl → DNS):

| Name | Type | Value |
| --- | --- | --- |
| `@` | A | `216.150.1.1` |
| `@` | A | `216.150.16.1` |
| `www` | CNAME | `bb4ce80d3e8f771b.vercel-dns-016.com.` |

Remove the old `@` A record (85.10.159.95, the WordPress server) and any AAAA records. Leave MX and the mail TXT
records alone: they carry the mandir's e-mail. If there are CAA records, they must allow `letsencrypt.org`.

Every page of the old WordPress site redirects permanently to the page that now covers it; the list is in
`next.config.ts`.
