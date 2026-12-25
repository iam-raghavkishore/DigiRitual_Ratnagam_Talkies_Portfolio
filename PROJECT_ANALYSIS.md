# DigiRitual × RatnAgam Talkies portfolio review

25 December 2026 · Local project snapshot · Chrome on Windows

## Post-review deployment update

Use **dist/** for a manual Netlify upload. Rebuild with `node build.mjs` after editing the source. A connected Netlify build uses `netlify.toml`. Set `SITE_URL` to the final HTTPS address for a local build with canonical metadata and a sitemap. Connected builds can use Netlify’s URL. The standalone PDFs and this report are excluded from the upload folder.

Retesting the built site in Chrome found no horizontal overflow at the 12 widths listed below. The initial 390 px layout measured 21,690 px tall after limiting the three large collections to six cards each. Expansion and filtering preserved all entries. The static fallback contains all 83 records. The three shared demo destinations are now labeled as a design gallery. The separate Concepts section retains all six shared projects.

All seven collaborator links are under RatnAgam Talkies. Six responded to automated checks. BookMyShow returned a Cloudflare challenge. The supplied Guru App link opens Kuku’s main site. Confirm those destinations in a normal browser and check embedded playback after deployment.

## Original audit findings before fixes

Keep the static architecture. Fix the two confirmed layout defects and three ambiguous demo destinations before promoting the site. Then make the two studios easier to browse independently. The local galleries and five-video carousel work in Chrome. Public hosting and third-party availability still need verification.

## Priority findings

| Priority | Evidence | Recommended change and acceptance test |
|---|---|---|
| High | At 320 px the page is 327 px wide. The RatnAgam email button extends past the right edge. See index.html line 398 and css/style.css lines 95, 1134 and 1153. | Allow contact links to wrap, including within email addresses. Set a maximum width of 100%. Verify both contact groups at 320 px and increased text size. |
| High | At 901 and 920 px the fixed header pushes “Start a project” outside the visible area even though the document width looks correct. The 960 px test fit. | Move the menu breakpoint in css/style.css line 1020 and js/main.js line 7 together, or compact the desktop header. Check the full button bounds, keyboard focus and menu reset between 900 and 1024 px. |
| High | Courses Master Hub, Elegance Property Listing and StayHome Community Portal all use the same website_design URL despite the “Open interactive demo” label. See js/projects.js lines 799, 939 and 959 and js/main.js line 620. | Supply a distinct demo URL per project or label these links “Browse website designs” on cards and in dialogs. Confirm the destination on the live site. |
| Medium | The fully rendered page is 51,701 px high at 390 px wide, roughly 61 screens at 850 px height. At 680 px it reaches 63,809 px before the two-column layout takes over. | Show a smaller featured set with a visible “Show all” count for each studio and retain access to every project. Keep filters applied across expansion and announce result totals. |
| Medium | Four concept tiles inside DigiRitual’s client and website sections open shared concept dialogs describing both studios. See index.html lines 316–324 and 353–361. | Move the shared tiles to Concepts or explicitly label the collaboration outside the client grids. Keep client work distinct from speculative work. |
| Medium | Without JavaScript the four dynamic grids are empty. Productions and Concepts have limited fallback links. Clients and Websites retain outbound showcase links but lose their listings. | Generate at least featured entries and contact paths as static HTML. Make filters and the mobile menu usable or hide inactive controls when scripts fail. |
| Medium | Repeated “Preview” and “Play preview” buttons have generic accessible names in js/main.js lines 209–217. The enlarged image buttons already include project names. | Include the relevant project or client name in each control’s accessible label. Check keyboard navigation, dialog focus restoration and screen-reader announcements. |
| Medium | The shared iframe in index.html relies on Google Drive and YouTube. A successful dialog opening cannot establish that the embedded asset plays. | Keep the existing direct links visible. Test signed out with third-party cookies restricted, particularly on mobile. |
| Low | Six superseded WebP thumbnails occupy 148,258 bytes. Four pairs of WebPs are byte-identical, including the Apexum and UGC archive images. | Check whether repeated artwork is intentional. Remove only assets with no remaining consumers and keep source backups outside the deployment directory. |

## Architecture and content

The site has a single HTML entry point, one stylesheet and two deferred classic scripts. js/projects.js supplies four collections and must load before js/main.js. No package manager, build pipeline, backend, database, local Git metadata or committed automated tests were present in the inspected root. A static host is sufficient for the existing contact and portfolio features.

| Collection | Count | What was verified |
|---|---:|---|
| RatnAgam productions | 39 | 6 cinema, 6 docudramas, 12 micro/audio, 13 commercials and 2 books. 35 image previews and 4 designed posters. 16 embedded previews. |
| DigiRitual clients | 12 | 6 commerce, 4 healthcare and 2 education. Six clients have image preview buttons. |
| DigiRitual web builds | 26 | 4 marked live, 22 marked as demos. 24 unique destination URLs. |
| Shared concepts | 6 | All six detail dialogs opened. Categories overlap. |

The 83 entries include demonstrations and creative concepts. Avoid presenting this number as completed client engagements. All 54 distinct URLs from the supplied list were found in the HTML or data. No DigiRitual references appeared in the production records. No RatnAgam or Google Drive references appeared in the client and website records. Populess and the Kuku FM audio series remain without external links as specified.

The HTML repeats the portfolio totals. Derive counts from the collections, validate IDs, asset paths and URLs before deployment, and keep a single source for each project's title, links and media. The five carousel IDs correspond to production records. A missing ID is silently dropped by the current filter, so a validation check would catch accidental removals.

## Media, design and performance

The pre-report project contained 114 files totaling 44,271,868 bytes. Six MP4s account for 38.22 MB, about 86% of stored bytes. The five ads total 27.27 MB and the showreel is 10.95 MB. This is disk usage. Initial network transfer was not measured. The videos use deferred loading, the first hero image has high fetch priority, many images load lazily and the fonts are self-hosted.

The current Published & directed cards use a consistent 4:3 display area with centered, uncropped images. A 9:16 portrait occupies only about 42% of that frame’s width. The side margins follow from preserving the full artwork. For larger subjects, group portrait-heavy releases into taller cards or use a portrait-focused filter layout. Replacing a tightly framed source still requires an alternate original. Enlarging it cannot recover missing content.

The initial rendered DOM contained 1,652 elements and 106 image elements with sources. Filtering rebuilds grids. Before changing frameworks, measure the hosted page on a slower mobile connection, especially hero rendering, scroll responsiveness, layout shifts and bytes downloaded while the automatic carousel runs. Verify video byte-range responses, caching and compression on the host. Consider a data-saving option and stop playback when only a sliver of the video remains visible.

## Search, accessibility and enquiries

- The title, description, Open Graph fields, favicon and section headings are present. The social image path is relative. Add a canonical URL, absolute social image and page URLs after confirming the public domain. Provide stable project URLs for work that visitors need to share directly. No sitemap or robots file was present.
- Native dialogs, a skip link, visible focus styling, filter status regions, reduced-motion support and carousel pause controls are useful foundations. No caption tracks are declared for the local videos. Provide captions for spoken material. Check contrast, zoom, screen readers and touch targets manually.
- Email, phone, Instagram and WhatsApp links are grouped by studio. There is no on-site enquiry submission or attribution tracking. Preserve direct contact options. If lead quality is a priority, pass the selected project and intended studio into the enquiry so visitors do not need to retype them.
- Standardize “Ratnagam” and “RatnAgam” across the title, header, dialogs and footer. Confirm public performance claims with the studio before publication.
- The rendered page had no new-tab links missing noopener. Dynamic text generally uses textContent. Third-party iframe permissions, hosting headers, redirects and HTTPS behavior require a deployed-site review.

## Verification record

Both JavaScript files passed Node syntax checks. All 96 local JPG and WebP assets decoded. Chrome found no duplicate IDs, broken internal anchors or failed images after forced loading. The browser opened 35 release image dialogs, 6 client previews, 26 website previews, 6 concept cards and 8 concept shortcuts. All filter groups returned the expected totals. The carousel passed simulated swipes in both directions, mute and unmute, pause and resume, and transitions through all five clips back to the first. Audio decoding was observed programmatically.

| Tested widths in px | Horizontal layout result |
|---|---|
| 320 | Email contact overflow |
| 360, 390, 680, 768, 900 | No horizontal overflow detected in the tested controls |
| 901, 920 | Header action clipped |
| 960, 1024, 1280, 1440 | No horizontal overflow detected in the tested controls |

These tests used local files, a temporary Chrome profile and emulated viewport sizes. They do not establish real-device compatibility, external link availability, third-party playback, end-to-end enquiry delivery, search rankings, live performance or accessibility conformance. No application code or media was changed during this review.
