# KeRaeva Website — Change Log and Evidence

A record of every content and design change made to the KeRaeva website since the refresh started on **7 October 2026**, with proof for each one.

## How to check a change

| Proof | Where to find it |
| --- | --- |
| **The exact change** | Each row in [Full change history](#full-change-history) links to its commit on GitHub. That page shows every line and image that changed, plus the date and author. Locally, `git show <commit>` shows the same thing. |
| **What it looked like before and after** | The screenshots in [`docs/changes/`](changes/). "Before" images were taken from the live site (keraeva.com) before the change was deployed, or rendered from the earlier version in git. "After" images were taken from the updated site. |
| **How the whole site looked on a date** | Full-page screenshots in [`docs/changes/pages-2026-12-09/`](changes/pages-2026-12-09/). |
| **Why a change was made** | The review reports: [Refresh audit (7 Oct)](KERAEVA_WEBSITE_REFRESH_AUDIT.md), [Website review (8 Oct)](WEBSITE_REVIEW_2026-10-08.md), [Post-refresh correction report](POST_REFRESH_CORRECTION_REPORT.md), [Website review (4 Dec)](WEBSITE_REVIEW_2026-12-04.md), [Product screenshot spec](PRODUCT_SCREENSHOT_SPEC.md). |

**Types used in the tables:**
- **Content:** words, facts or links.
- **Design:** layout, styling, images or components.
- **Admin / CMS:** the admin panel and data migrations. Every data migration only replaces text that still has its original value, so edits made in the admin panel are never overwritten.
- **Docs:** reports.
- **Setup:** build and tooling.

To add new changes to the table, run `node scripts/change-log.mjs`. To capture before/after screenshots, run `node scripts/screenshot.mjs jobs.json`.

---

## 12 December 2026

| # | Change | Page | Type | Commit | Evidence |
| --- | --- | --- | --- | --- | --- |
| 23 | **Investors: funding details match the December pitch deck.** The round now open is a **CAD $500K pre-seed / bridge** round (SAFE or equity, 12–18 month runway, 10–15% equity, indicative CAD $3.33M–$5M post-money, funds for Calgary sales, payroll float, product & compliance), replacing "Series A · Now raising · CAD 500k · Marketing, Advertisement & Scaling". Series A now shows as the **next round**, after the Calgary milestones. Hero badge and text, search description and the About page fundraising pop-up updated to match. Seed (CAD 100k raised) unchanged. Live admin content updated by a data-only migration that changes only the earlier wording | Investors, About (pop-up) | Content | `0f65a82` | [Before](changes/2026-12-12/investors-before.webp) · [After](changes/2026-12-12/investors-after.webp) · [Pop-up after](changes/2026-12-12/popup-after.webp). Migration tested on a copy of the live content: 5 values changed on Investors, 2 in the pop-up; a second run changed nothing |

## 11 December 2026

| # | Change | Page | Type | Commit | Evidence |
| --- | --- | --- | --- | --- | --- |
| 22 | **Buttons: one design for every button, set in the admin.** New tab **Settings → Site Settings → Buttons**: shape (pill / rounded / square), corner radius, height and text size for desktop and mobile, text weight and case, side padding, border width, arrow on every button or none, and full-width or fit-to-text on phones. Three built-in styles (Solid, Outline, Light for orange or dark panels) with background, text, border and hover colours. **Added Styles** lets editors create more colour styles, and every button field (Pages, Header & Footer, page builder) has a **Button Style** dropdown to use any style anywhere. Fixed the mixed designs: arrow circle on some buttons only, a phone icon on the footer app button, left vs centred labels on phones, smaller cookie-banner buttons | All pages, Admin panel | Design, Admin / CMS | `1bf60f4` | [Phone: matching buttons](changes/2026-12-11/buttons-mobile-home.webp) · [Admin colours](changes/2026-12-11/admin-buttons-colours.webp) · [Button Style dropdown](changes/2026-12-11/admin-button-style-dropdown.webp) · [Test: rounded, no arrows, added "Dark green" style picked on one button](changes/2026-12-11/buttons-custom-style-test.webp). Audit of all pages at 1440px and 390px: one size and shape for every button (44px desktop, 48px phone) |

## 9 December 2026

| # | Change | Page | Type | Commit | Evidence |
| --- | --- | --- | --- | --- | --- |
| 1 | iOS app launched: App Store link, App Store QR code next to the Google Play one, and "iOS coming soon" wording replaced on the home, investors and careers pages | All pages with app badges | Content, Design | [`f078509`](https://github.com/DigitechMiner/medfaster-website/commit/f078509873641c8753da4e83a4379ca239fdfee8) | [Live on keraeva.com](changes/2026-12-09/ios-app-store-live.webp) |
| 2 | Map View app screen rebuilt in the current app design with sample data (no "Totronto" typo, no "Hospital Name" placeholders) | Professionals | Design | [`b2a0bfe`](https://github.com/DigitechMiner/medfaster-website/commit/b2a0bfe) | [Before / after](changes/2026-12-09/app-screen-map.webp) |
| 3 | Blog cover with an old app screenshot replaced with the new app design | Blog | Design | [`f2bccbb`](https://github.com/DigitechMiner/medfaster-website/commit/f2bccbb) | [Before / after](changes/2026-12-09/blog-cover.webp) |
| 4 | Launch blog post: "with iOS coming soon" → "and on iPhone through the App Store" | Blog | Content | [`2856e3f`](https://github.com/DigitechMiner/medfaster-website/commit/2856e3f) | Text below |
| 5 | "From Opportunity to Completed Work" section redesigned: sample shift card with steps instead of portrait photos, then a dark panel so it stands out | Home, Organizations, Professionals | Design | [`d6d434d`](https://github.com/DigitechMiner/medfaster-website/commit/d6d434d), [`c4a317e`](https://github.com/DigitechMiner/medfaster-website/commit/c4a317e) | [Before / after](changes/2026-12-09/shift-to-payment.webp) |
| 6 | KeRaeva AI page: Siri, Live Activities, Dynamic Island and Control Center described as live (checked against the iOS app source) | KeRaeva AI | Content | [`1da488c`](https://github.com/DigitechMiner/medfaster-website/commit/1da488c) | Text below |
| 7 | Wallet and Document Verification app screens rebuilt in the current app design with sample data | Professionals | Design | [`232356c`](https://github.com/DigitechMiner/medfaster-website/commit/232356c) | [Wallet](changes/2026-12-09/app-screen-wallet.webp), [Documents](changes/2026-12-09/app-screen-documents.webp) |
| 8 | About hero card: badge and three highlights added at the top, so the card is balanced | About | Design | [`37a83a6`](https://github.com/DigitechMiner/medfaster-website/commit/37a83a6) | [Before / after](changes/2026-12-09/about-hero-card.webp) |
| 9 | About story stats: three equal cards with icons instead of one mostly empty card | About | Design | [`37a83a6`](https://github.com/DigitechMiner/medfaster-website/commit/37a83a6) | [Before / after](changes/2026-12-09/about-story-stats.webp) |
| 10 | Mission and vision: fuller statements, three points each, larger text. The CTA "Learn More" went to the Organizations page; it is now "Join Our Mission" → Careers | About | Content, Design | [`37a83a6`](https://github.com/DigitechMiner/medfaster-website/commit/37a83a6) | [Before / after](changes/2026-12-09/about-mission-vision.webp) |
| 11 | Team: each director shown as a profile with role, bio, focus areas and a link to the full team. The Our Team grid no longer shows a clickable-looking arrow without a link | About, Our Team | Content, Design | [`37a83a6`](https://github.com/DigitechMiner/medfaster-website/commit/37a83a6) | [Before / after](changes/2026-12-09/about-team.webp) |
| 12 | Temporary export frames removed from the Figma file after the app screens were exported | Figma (not in this repo) | Design | — | — |
| 13 | Rutvij Patel's photo reframed to match the other director's photo (zoomed out, cropped to the 4:5 profile frame) and the image tool's "✦" watermark removed. The profile photo frame now keeps its portrait shape on wide screens (before, it stretched wide and cut faces off) | About, Our Team | Design | `8706d2d`, `df0501f` | [Before / after](changes/2026-12-09/team-photo-rutvij.webp), [live page](changes/2026-12-09/live-about-team.webp) |
| 14 | Security: all known vulnerabilities in the site's packages fixed (`npm audit`: 26 → 0; GitHub listed 84 alerts for the same packages). Safe updates applied; four packages bundled inside Tailwind and Payload (tar, DOMPurify, happy-dom, esbuild) pinned to patched versions with npm `overrides` | Whole site (packages) | Setup | `acc6415` | `npm audit` output below |
| 15 | Buttons: two designs only, solid and outline (white versions on orange or dark panels), identical in shape and size on mobile and desktop (44px pill, 16px medium text, same arrow chip). Before, the site had 18 button styles on mobile and 22 on desktop. "Meet the Full Team" removed from the About page | Whole site | Design | `b46382b` | Button audit: every button on 12 pages measured in headless Chrome, before and after |
| 16 | Buttons on phones: under 640px every action button fills its column with the label and arrow centred, so stacked pairs (solid on top, outline below) are always the same width and line up. From 640px up buttons still size to their text | Whole site | Design | `b253472` | Phone audit (390px): 34 button groups on 12 pages, 0 with uneven widths or misaligned edges (before: 5) |
| 17 | Recruiter platform screenshots: the six Healthcare Organizations images (hero, four dashboard feature cards, "Hire with Confidence") and the two KeRaeva AI images now show the live recruiter platform (recruiter.keraeva.com) instead of old mockups with "Narayana Hospital", repeated "Dr. Noah Liam", lorem ipsum and a "MedFasterrrr" footer. Captured from the signed-in platform with fictional sample people, jobs and amounts shown in place of the account's real data (contact details are masked by the platform). Feature cards renamed to match what is shown: "Calendar & Scheduling" → "Shift Templates & Rotations", "Hiring Dashboard" → "Jobs at a Glance"; image descriptions now say "sample". Fees, Wallet, Messages and Support pages left out (internal rates, real balances, private conversations) | Healthcare Organizations, KeRaeva AI, Admin panel | Design, Content, Admin / CMS | `a89d90e` | [Before / after](changes/2026-12-09/recruiter-screenshots.webp), [live page](changes/2026-12-09/live-organizations-recruiter.webp) |
| 18 | SEO check of all 26 live pages. Fixed: the share link (`og:url`) on Pricing pointed to the old `/subscriptions` address and on Investors to `/investors`, so it didn't match the page's canonical address; it now follows the address set in the admin on About, Contact, Investors, Our Team, Pricing and Support. The About page's quick link to Investors went through a redirect; quick links now go straight to a moved page's new address. Descriptions that search results would cut off (161 to 175 characters) shortened to 155 or less: Home, Healthcare Organizations and four blog posts (their excerpts). Blog posts without a short SEO title no longer get "\| Blog \|" in the title. Already fine: one H1 per page, unique titles and descriptions, canonical tags, `lang="en-CA"`, sitemap, robots.txt, share images, image alt text, structured data on Home, Organizations, Professionals, Support and every blog post | Whole site, Admin panel | Content, Admin / CMS | `c6d3152` | Before/after page-by-page check (title, description, canonical, og:url, H1, alt text, structured data) |
| 19 | SEO: structured data (schema.org) added to seven more pages, each with a breadcrumb trail linked to the KeRaeva website and organization: About (AboutPage with the company's details), Contact (ContactPage with contact details), Blog (CollectionPage listing every post), Careers (CollectionPage listing open roles), KeRaeva AI, Pricing and Investors (WebPage). Every public page except Privacy Policy and Terms now has structured data. Investors page search title changed from "Investors Deck \| KeRaeva" to "Invest in KeRaeva \| AI Healthcare Workforce Platform" (at the owner's request; a data migration replaced the title set in the admin) | About, Contact, Blog, Careers, KeRaeva AI, Pricing, Investors, Admin panel | Content, Admin / CMS | `544c423` | Live check: structured data found and valid JSON on all 23 pages that should have it; Investors title live |
| 20 | Blog share images (LinkedIn, Facebook, X, Slack): posts shared their WebP cover from `/api/media/file/…`, an address `robots.txt` blocks (LinkedIn's crawler follows it), in a format LinkedIn may not preview. Each post now shares `/blog/<post>/share-image.jpg`, the cover as a 1200×630 JPEG, with its size and alt text in the share tags; X now uses the post's own image too | All 12 blog posts | Design | `edf615b` | Checked as LinkedIn's crawler: all 12 posts return a 200 JPEG share image (30–65 KB) |
| 21 | Address: `www.keraeva.com` now redirects to `keraeva.com` permanently (308, was a temporary 307), so search engines treat keraeva.com as the only address. Changed in Vercel → project Domains on 10 Dec 2026; the page path and query are kept. Same day, LinkedIn Post Inspector confirmed all 12 blog posts show their share image (follow-up to row 20) | All pages | Settings (Vercel) | — (no code change) | `curl -I https://www.keraeva.com/` → `308`, `location: https://keraeva.com/`; Post Inspector: 12/12 posts with image, title, description |

**Text changes (rows 4 and 6)**

| Where | Before | After |
| --- | --- | --- |
| Launch blog post | The KeRaeva app is live on Android through Google Play, with iOS coming soon. | The KeRaeva app is live on Android through Google Play and on iPhone through the App Store. |
| KeRaeva AI: App Actions, Siri & Spotlight | Use Android App Actions to open urgent jobs, your work, saved jobs or start an AI interview. Siri and Spotlight come with the iOS app. | Ask Siri or use Android App Actions to open urgent jobs, your work, saved jobs or start an AI interview. |
| KeRaeva AI: Live Shift & Interview Status | Android live updates for active shifts and interview countdowns, with Live Activities and Dynamic Island coming in the iOS app. | Live Activities, Dynamic Island and Android live updates for active shifts and interview countdowns. |
| KeRaeva AI: Quick Controls | Android Quick Settings tiles for Urgent Jobs, My Work and availability setup, with Control Center controls coming in the iOS app. | Control Center and Quick Settings tiles for Urgent Jobs, My Work and availability setup. |

**Security fix (row 14)**

| Check | Before | After |
| --- | --- | --- |
| `npm audit` | 26 vulnerabilities (2 critical, 14 high, 7 moderate, 3 low) | **0 vulnerabilities** |
| Critical | cross-spawn (command injection), tar (archive parsing) | fixed |
| High | axios, sharp, DOMPurify, happy-dom, form-data, js-yaml, svgo, flatted, brace-expansion, browserslist, source-map-js, Babel and Payload's rich-text editor (through happy-dom) | fixed |
| How it was checked | — | Production build passes; data migrations run on a test database; site pages render |

### Before and after

**About: hero card**
![About hero card, before and after](changes/2026-12-09/about-hero-card.webp)

**About: story stats**
![About story stats, before and after](changes/2026-12-09/about-story-stats.webp)

**About: mission and vision**
![About mission and vision, before and after](changes/2026-12-09/about-mission-vision.webp)

**About: team**
![About team, before and after](changes/2026-12-09/about-team.webp)

**From Opportunity to Completed Work**
![Shift-to-payment section, before and after](changes/2026-12-09/shift-to-payment.webp)

**App screens (Professionals page)**

| Wallet | Documents | Map View |
| --- | --- | --- |
| ![Wallet](changes/2026-12-09/app-screen-wallet.webp) | ![Documents](changes/2026-12-09/app-screen-documents.webp) | ![Map View](changes/2026-12-09/app-screen-map.webp) |

**Blog cover**
![Blog cover, before and after](changes/2026-12-09/blog-cover.webp)

**Team photo: Rutvij Patel**
![Rutvij Patel photo, before and after, next to Kewal's photo for comparison](changes/2026-12-09/team-photo-rutvij.webp)

**iOS launch, live on keraeva.com**
![Download section with Google Play and App Store QR codes](changes/2026-12-09/ios-app-store-live.webp)

### Full pages on 9 December 2026

[Home](changes/pages-2026-12-09/home.webp) · [Professionals](changes/pages-2026-12-09/professionals.webp) · [Organizations](changes/pages-2026-12-09/organizations.webp) · [About](changes/pages-2026-12-09/about.webp) · [Our Team](changes/pages-2026-12-09/our-team.webp) · [KeRaeva AI](changes/pages-2026-12-09/keraeva-ai.webp) · [Investors](changes/pages-2026-12-09/investors.webp) · [Careers](changes/pages-2026-12-09/careers.webp) · [Blog](changes/pages-2026-12-09/blog.webp)

---

## Earlier work (7 October – 6 December 2026)

Each change is listed in the table below and linked to its commit. The reasons, and the "before" state of each page, are written up in the review reports linked at the top. In summary:

| Period | Main work |
| --- | --- |
| 7–8 Oct 2026 | Audit; homepage, Organizations and Professionals refresh; one orange palette; logo marquee removed; header, mobile menu and footer; typography and icons; content accuracy pass; honest Pricing, Careers and Blog states; images optimized (90 MB → 2 MB) |
| 12 Oct – 21 Nov 2026 | Admin panel: every public page editable, blog, team, jobs, legal pages, media, logo, favicon, share image and QR code |
| 1–4 Dec 2026 | Launch blog articles and a 30-article series with covers; website review of 4 December and its fixes; app screenshots rebuilt with sample data (hero, job marketplace, scorecard, "career on the go") |
| 6 Dec 2026 | Steps band photo lined up with the heading |

---

## Full change history

<!-- change-history:start -->

133 changes since 07/10/2026, newest first. Each commit link opens the exact change on GitHub; locally, `git show <commit>` shows the same.

| # | Date | Change | Type | Pages / areas | Files | Commit |
| --- | --- | --- | --- | --- | --- | --- |
| 133 | 12 Dec 2026 | Investors: funding details from the December pitch deck | Admin / CMS, Content | Admin panel, Investors | 5 | [`0f65a82`](https://github.com/DigitechMiner/medfaster-website/commit/0f65a82b28e7b4a30872bae269c9a74c27c1eceb) |
| 132 | 12 Dec 2026 | Change log: universal button settings (row 22) | Docs | — | 5 | [`740dcaa`](https://github.com/DigitechMiner/medfaster-website/commit/740dcaa180c3310430fa1566d5b1aa5ed2b5d2a3) |
| 131 | 11 Dec 2026 | Buttons: one design for every button, set in the admin | Design, Admin / CMS, Content | Investors, Admin panel, All pages | 22 | [`1bf60f4`](https://github.com/DigitechMiner/medfaster-website/commit/1bf60f4ede8383d3aa44ab4bd763559d32ede9de) |
| 130 | 10 Dec 2026 | Change log: www redirect now permanent, LinkedIn previews verified (row 21) | Docs | — | 1 | [`05a1ffc`](https://github.com/DigitechMiner/medfaster-website/commit/05a1ffc1cbe50575371f4353de8243f291140929) |
| 129 | 09 Dec 2026 | Change log script: include every commit from the first day | Docs, Setup | — | 2 | [`69e244c`](https://github.com/DigitechMiner/medfaster-website/commit/69e244ca6acbc6af394edc32e49302bb33fb04ba) |
| 128 | 09 Dec 2026 | Change log: blog share images (row 20) | Docs | — | 1 | [`0149a3d`](https://github.com/DigitechMiner/medfaster-website/commit/0149a3d13a1c6204ad9c88af79341522f8edf139) |
| 127 | 09 Dec 2026 | Blog share images: JPEG at a crawlable address | Design | Blog | 2 | [`edf615b`](https://github.com/DigitechMiner/medfaster-website/commit/edf615b1410031fb5fc1049b39e977fa061a7de7) |
| 126 | 09 Dec 2026 | Change log: structured data and Investors title (row 19) | Docs | — | 1 | [`a6e060b`](https://github.com/DigitechMiner/medfaster-website/commit/a6e060b6ce3aeee75dc1a860cbf723473b43603a) |
| 125 | 09 Dec 2026 | SEO: structured data on seven more pages, clearer Investors title | Design, Admin / CMS, Content | About, Blog, Careers, Contact, Investors, KeRaeva AI, Pricing, Admin panel | 12 | [`544c423`](https://github.com/DigitechMiner/medfaster-website/commit/544c423f372530800f73f13991a7d8f5d59a5486) |
| 124 | 09 Dec 2026 | Change log: SEO check row, commit links, history up to date | Docs | — | 1 | [`4575084`](https://github.com/DigitechMiner/medfaster-website/commit/4575084538e141e80ac6e199d151769805ee9511) |
| 123 | 09 Dec 2026 | SEO: share URLs match canonical, shorter descriptions, direct links | Design, Admin / CMS, Content, Docs | About, Blog, Contact, Investors, Our Team, Pricing, Support, Admin panel, All pages, Home, Organizations | 17 | [`c6d3152`](https://github.com/DigitechMiner/medfaster-website/commit/c6d3152bdda5508d4f8bed839b1e6e599a2e7086) |
| 122 | 09 Dec 2026 | Change log: live screenshot of the recruiter platform images | Docs | — | 2 | [`e6843c5`](https://github.com/DigitechMiner/medfaster-website/commit/e6843c5b48af4f780fbe0946c880a433835cc17e) |
| 121 | 09 Dec 2026 | Organizations and AI pages: real recruiter platform screenshots | Admin / CMS, Content, Docs, Design | Admin panel, KeRaeva AI, Organizations | 22 | [`a89d90e`](https://github.com/DigitechMiner/medfaster-website/commit/a89d90e856f624456725c8f914140cebab26da77) |
| 120 | 09 Dec 2026 | Buttons on phones: full width, label centred, every group aligned | Design | Home, Organizations, All pages | 3 | [`b253472`](https://github.com/DigitechMiner/medfaster-website/commit/b253472e1f8d8c2306b7ecb80dcc2150d666d2ae) |
| 119 | 09 Dec 2026 | Change log: clearer evidence note for the button row | Docs | — | 1 | [`42b251c`](https://github.com/DigitechMiner/medfaster-website/commit/42b251cdadc819617fa0ff8bae03bb63579073b2) |
| 118 | 09 Dec 2026 | Change log: live About team screenshot and button unification row | Docs | — | 2 | [`3a17fa3`](https://github.com/DigitechMiner/medfaster-website/commit/3a17fa3caae5a6c355b18e3c8086673152c357f8) |
| 117 | 09 Dec 2026 | Buttons: two designs (solid, outline), identical size on every screen | Design | About, Blog, Investors, All pages | 6 | [`b46382b`](https://github.com/DigitechMiner/medfaster-website/commit/b46382b5a6059065e6d048f472603b6a67f569f8) |
| 116 | 09 Dec 2026 | About team: keep profile photos portrait on wide screens | Design, Admin / CMS, Content, Docs | About, Admin panel | 9 | [`df0501f`](https://github.com/DigitechMiner/medfaster-website/commit/df0501f022e4261556955aa8471a9ba922a970a6) |
| 115 | 09 Dec 2026 | Trigger production deploy | Other | — | 0 | [`fc2fdc5`](https://github.com/DigitechMiner/medfaster-website/commit/fc2fdc504549bd2a42e03d01eb0d0f82c50805a1) |
| 114 | 09 Dec 2026 | About team: reframe Rutvij Patel's photo to match Kewal's | Admin / CMS, Content, Docs, Design | Admin panel | 7 | [`8706d2d`](https://github.com/DigitechMiner/medfaster-website/commit/8706d2d3a45c836e1b896609d47aabf9db278a21) |
| 113 | 09 Dec 2026 | Security: patch vulnerable dependencies (npm audit fix + overrides) | Setup, Design | — | 3 | [`acc6415`](https://github.com/DigitechMiner/medfaster-website/commit/acc64156f0d6deb06a14dca8dde9902d0c1618be) |
| 112 | 09 Dec 2026 | Change log with evidence: every refresh change, with before/after screenshots | Docs, Setup | — | 22 | [`3c19f6d`](https://github.com/DigitechMiner/medfaster-website/commit/3c19f6d320cf7a9ece664b4567d934fbd87fa655) |
| 111 | 09 Dec 2026 | About page: balanced stats, fuller mission and vision, director profiles | Design, Admin / CMS, Content | About, Our Team, Admin panel | 11 | [`37a83a6`](https://github.com/DigitechMiner/medfaster-website/commit/37a83a630d297f9077b50a821869f6578b40648c) |
| 110 | 09 Dec 2026 | Professionals page: new Wallet and Document Verification app screens | Docs, Design | App screenshots | 4 | [`232356c`](https://github.com/DigitechMiner/medfaster-website/commit/232356c312f5e4b3d5d66dbc584dec8e181a65c8) |
| 109 | 09 Dec 2026 | Shift-to-payment section: dark panel so it stands out | Design | Shared sections | 1 | [`c4a317e`](https://github.com/DigitechMiner/medfaster-website/commit/c4a317ec8d08b044c5d9b01a9ae17f8a2d6d4e3c) |
| 108 | 09 Dec 2026 | KeRaeva AI page: iOS smart features are live | Admin / CMS, Content | Admin panel, KeRaeva AI | 4 | [`1da488c`](https://github.com/DigitechMiner/medfaster-website/commit/1da488c87881044cc52a8904610dc3c88f46f54b) |
| 107 | 09 Dec 2026 | Shift-to-payment section: cleaner layout with a sample shift card | Design | Shared sections | 1 | [`d6d434d`](https://github.com/DigitechMiner/medfaster-website/commit/d6d434da210214402b01789cb40e135f57d32892) |
| 106 | 09 Dec 2026 | Launch blog post: the app is now on the App Store too | Admin / CMS, Content | Admin panel, Blog | 4 | [`2856e3f`](https://github.com/DigitechMiner/medfaster-website/commit/2856e3fba70e503552d6e686a4f5519bfbb438ed) |
| 105 | 09 Dec 2026 | Blog cover: new app design on the agency vs job board vs platform post | Admin / CMS, Content, Design | Admin panel, Blog | 6 | [`f2bccbb`](https://github.com/DigitechMiner/medfaster-website/commit/f2bccbbee5d57bbe7f9182f72f4da67d198161fd) |
| 104 | 09 Dec 2026 | iOS app is live: App Store link, App Store QR code and wording | Design, Admin / CMS, Content, Setup | Careers, Admin panel, All pages, Home, Investors | 12 | [`f078509`](https://github.com/DigitechMiner/medfaster-website/commit/f078509873641c8753da4e83a4379ca239fdfee8) |
| 103 | 09 Dec 2026 | Map View image: new app design with sample data | Docs, Design | App screenshots | 3 | [`b2a0bfe`](https://github.com/DigitechMiner/medfaster-website/commit/b2a0bfeb1a1a11aee885fe88c4c3767537f6bdb9) |
| 102 | 06 Dec 2026 | Steps band: line the photo up with the heading and centre the steps | Design | Organizations, Professionals | 2 | [`5987c90`](https://github.com/DigitechMiner/medfaster-website/commit/5987c90be55335d0ab8aefa2a4f85506fced90e5) |
| 101 | 04 Dec 2026 | Verified scorecard image: new Interview Details design with sample data | Docs, Design | App screenshots | 3 | [`c0bcc3d`](https://github.com/DigitechMiner/medfaster-website/commit/c0bcc3dce2b6089cb2f720c9b497feca4fb3316d) |
| 100 | 04 Dec 2026 | App screenshots: fix the KeRaeva logo cross in the Home and MyWork images | Docs, Design | App screenshots | 3 | [`b53d05f`](https://github.com/DigitechMiner/medfaster-website/commit/b53d05fb9df5deb255e18936d9f7035c1439aec8) |
| 99 | 04 Dec 2026 | Website review report: app screenshots live, remaining screens as R21 | Docs | — | 1 | [`be71d47`](https://github.com/DigitechMiner/medfaster-website/commit/be71d472448437c5ded2e9aecdf9c67f6d860d94) |
| 98 | 04 Dec 2026 | Professionals: new app screenshots with sample data, Shifts & Check-In card | Admin / CMS, Content, Docs, Design | Admin panel, Professionals, App screenshots | 13 | [`d199f3d`](https://github.com/DigitechMiner/medfaster-website/commit/d199f3d564f17de7ff479fe2ad8068b2d63b8a5a) |
| 97 | 04 Dec 2026 | Website review report: scheduled blog series covers R14 | Docs | — | 1 | [`d886f09`](https://github.com/DigitechMiner/medfaster-website/commit/d886f092e068d01ae9b65068b8b91eba72f25e08) |
| 96 | 04 Dec 2026 | Blog: SEO titles and product links for the scheduled series; reseed on fresh databases | Admin / CMS | Admin panel | 3 | [`9d2ad78`](https://github.com/DigitechMiner/medfaster-website/commit/9d2ad781ef744b8eddbe6b53350ceaef78357f8d) |
| 95 | 04 Dec 2026 | Founding date: April 2025 in Organization structured data | Admin / CMS, Content, Docs | Admin panel, All pages | 9 | [`fb54d7d`](https://github.com/DigitechMiner/medfaster-website/commit/fb54d7d716bc6f51d0ef8797aac08b03a0d16c2e) |
| 94 | 04 Dec 2026 | Website review report: at-a-glance status, live check of open items | Docs | — | 1 | [`f196d8f`](https://github.com/DigitechMiner/medfaster-website/commit/f196d8f033c85128f6f9ec5499c84f8550997c90) |
| 93 | 04 Dec 2026 | Website review report: follow-up pass done, founder items remaining | Docs | — | 1 | [`bbaa76e`](https://github.com/DigitechMiner/medfaster-website/commit/bbaa76e7a455e5843af38e642f62d8e417c16127) |
| 92 | 04 Dec 2026 | Website review follow-up: partner logos, author details, CTA copy, blog links, motion polish | Design, Admin / CMS, Content | Home, About, Blog, KeRaeva AI, Organizations, Professionals, Support, Admin panel, All pages, Shared sections, Careers | 32 | [`78e29e2`](https://github.com/DigitechMiner/medfaster-website/commit/78e29e26a310c6aeb3c26b43582bfeb1e460c06d) |
| 91 | 04 Dec 2026 | Website review report: status of fixes and remaining items | Docs | — | 1 | [`2a0c261`](https://github.com/DigitechMiner/medfaster-website/commit/2a0c2616cf04f75606dd0a0b7915f5c82e411a9e) |
| 90 | 04 Dec 2026 | Website review fixes: SEO, 404 page, log-in menu, content corrections | Design, Admin / CMS, Content, Docs | Home, Blog, Careers, Contact, Organizations, Professionals, Admin panel, All pages, KeRaeva AI, Pricing, Support, App screenshots | 52 | [`a127f47`](https://github.com/DigitechMiner/medfaster-website/commit/a127f47e603bd6556613abe67f474465b08d15e2) |
| 89 | 04 Dec 2026 | Footer: Cookie preferences moves to the legal links | Design | All pages | 1 | [`30979d3`](https://github.com/DigitechMiner/medfaster-website/commit/30979d3e92055cd9f1530a444f5129b15c4659f6) |
| 88 | 04 Dec 2026 | Footer: Get the App button uses the standard orange icon chip | Design | All pages | 1 | [`ffbe7a0`](https://github.com/DigitechMiner/medfaster-website/commit/ffbe7a09e80af83bbcd754ba80fed8bd1a1c589a) |
| 87 | 04 Dec 2026 | Footer: social icons in the brand orange | Design | All pages | 1 | [`5a20785`](https://github.com/DigitechMiner/medfaster-website/commit/5a207859d542b0b82b84ef5ce3b997f5c26d2f17) |
| 86 | 04 Dec 2026 | Footer: social icons beside Get the App; credit opposite copyright | Design | All pages | 1 | [`e2f3b4c`](https://github.com/DigitechMiner/medfaster-website/commit/e2f3b4c20e5d2cc85f27e6ea56a9801d81f17107) |
| 85 | 04 Dec 2026 | Investors securities notice and blog article disclaimer | Design, Admin / CMS, Content | Blog, Investors, Admin panel | 8 | [`ca2db17`](https://github.com/DigitechMiner/medfaster-website/commit/ca2db1765ef630403af2aa5e0b8bbe10d2db3b55) |
| 84 | 03 Dec 2026 | Announcement bar: show fundraising news on the investors page only | Admin / CMS, Design, Content | Admin panel, All pages | 7 | [`1aca3d7`](https://github.com/DigitechMiner/medfaster-website/commit/1aca3d74cde34e0cb8e52586a4e6f6bc05ce0c93) |
| 83 | 03 Dec 2026 | Link iPhone users to the candidate web app while iOS is in review | Design, Admin / CMS, Content | Home, Careers, Professionals, Admin panel, All pages | 10 | [`202268c`](https://github.com/DigitechMiner/medfaster-website/commit/202268cf56de548af07f33ed93008951616e66a2) |
| 82 | 03 Dec 2026 | Fix production build: stop parallel build workers racing on migrations | Admin / CMS | Admin panel | 2 | [`19e4b55`](https://github.com/DigitechMiner/medfaster-website/commit/19e4b55df1c7d33bceb687983dcb3a60ee7725be) |
| 81 | 03 Dec 2026 | Inner pages: new page header with intro and quick links | Design, Admin / CMS, Content | About, Blog, Careers, Contact, Investors, Our Team, Support, Admin panel, All pages | 20 | [`65d7683`](https://github.com/DigitechMiner/medfaster-website/commit/65d7683a6e150b0a3d3dba592f3b6df4b82ce223) |
| 80 | 02 Dec 2026 | Blog page: new page header with intro, stats and topic panel | Design, Admin / CMS, Content | Blog, Admin panel | 7 | [`16e358f`](https://github.com/DigitechMiner/medfaster-website/commit/16e358f42e80e098c3cdd43710417ed09b9ef23a) |
| 79 | 02 Dec 2026 | Blog page: remove the Latest writings carousel | Design, Admin / CMS, Content | Blog, Admin panel | 6 | [`5801496`](https://github.com/DigitechMiner/medfaster-website/commit/5801496e9e796a59036acb3594ba0fafc4b5bb7e) |
| 78 | 02 Dec 2026 | Blog page: featured article, topic filters, search and new cards | Design, Admin / CMS, Content | Blog, Admin panel | 10 | [`8387183`](https://github.com/DigitechMiner/medfaster-website/commit/83871832f6e392ba3945b658bc861bb873b26016) |
| 77 | 02 Dec 2026 | Schedule the 30-article blog series | Admin / CMS | Admin panel | 2 | [`8bdf897`](https://github.com/DigitechMiner/medfaster-website/commit/8bdf897c358466b775062d9b1f4a9c7030a91e10) |
| 76 | 02 Dec 2026 | Blog series: 30 articles with covers and infographics (content only) | Design, Admin / CMS, Content, Setup | Blog, Admin panel | 71 | [`bc061fa`](https://github.com/DigitechMiner/medfaster-website/commit/bc061fa722d96e9aaa9677210c9d64babf1189c5) |
| 75 | 02 Dec 2026 | Article page: editorial reading layout | Design, Admin / CMS, Content | Blog, Admin panel | 10 | [`0be376f`](https://github.com/DigitechMiner/medfaster-website/commit/0be376f75ba2ce2b057d3022987e03c8e5cdb475) |
| 74 | 02 Dec 2026 | Blog scheduling | Design, Admin / CMS | Blog, Admin panel | 16 | [`b28864e`](https://github.com/DigitechMiner/medfaster-website/commit/b28864e4c886fc284c848a3c3ff2241d141f4f5f) |
| 73 | 01 Dec 2026 | Series A pop-up for visitors | Design, Admin / CMS, Content | Admin panel, All pages | 10 | [`77f1f12`](https://github.com/DigitechMiner/medfaster-website/commit/77f1f12987fe3d159904390dfe2fbfaed54089d9) |
| 72 | 01 Dec 2026 | Auto-sliding funding rounds and status dots in the announcement bar | Design, Admin / CMS, Content | Investors, Admin panel, All pages | 8 | [`8be6032`](https://github.com/DigitechMiner/medfaster-website/commit/8be6032affd59ef7ca58eaa4396ce4e263bf5714) |
| 71 | 01 Dec 2026 | Investors: funding rounds as sliding cards | Design, Admin / CMS, Content | Investors, Admin panel | 8 | [`5ecbd51`](https://github.com/DigitechMiner/medfaster-website/commit/5ecbd5100a6c9461063c26b55e91d84a841d88d1) |
| 70 | 01 Dec 2026 | Redesign the blog article page | Design, Admin / CMS, Content | Blog, Admin panel | 8 | [`e9b9dfb`](https://github.com/DigitechMiner/medfaster-website/commit/e9b9dfb9953e6d849f71a1daec96f0dbcad07a4e) |
| 69 | 01 Dec 2026 | Treat Pop-ups as pop-ups, not a page | Admin / CMS, Design, Content | Admin panel, All pages | 5 | [`3cc14fb`](https://github.com/DigitechMiner/medfaster-website/commit/3cc14fb508ef97039b50f274f1d374f250e0ff0a) |
| 68 | 01 Dec 2026 | Analytics: read Vercel daily visitors in windows of 100 days | Other | — | 1 | [`71c91ec`](https://github.com/DigitechMiner/medfaster-website/commit/71c91ecd94281101c8a24df381a015bab36ca13b) |
| 67 | 01 Dec 2026 | Fix pitch deck download on Vercel Blob | Admin / CMS | Admin panel | 1 | [`73e4de4`](https://github.com/DigitechMiner/medfaster-website/commit/73e4de4a4598f98ada49251b3a1ed03fac2b9212) |
| 66 | 01 Dec 2026 | Five launch blog articles | Admin / CMS, Content, Design | Admin panel, Blog | 9 | [`20daa99`](https://github.com/DigitechMiner/medfaster-website/commit/20daa99438ae16e46294a2764385fb585b1eb6ac) |
| 65 | 01 Dec 2026 | Rotating announcement bar above the header | Admin / CMS, Design, Content | Admin panel, All pages | 7 | [`ea6b573`](https://github.com/DigitechMiner/medfaster-website/commit/ea6b573b02141f5327cf8ce088fad99cd14dc2ea) |
| 64 | 01 Dec 2026 | Editable page addresses for built-in pages | Design, Admin / CMS | About, Contact, Investors, KeRaeva AI, Organizations, Professionals, Our Team, Pricing, Support, Admin panel | 23 | [`b159cad`](https://github.com/DigitechMiner/medfaster-website/commit/b159caded7440b7c11c84312685d2774004a5f67) |
| 63 | 01 Dec 2026 | Analytics: download a PDF report for any period | Admin / CMS, Design, Setup | Admin panel | 14 | [`11ec3ec`](https://github.com/DigitechMiner/medfaster-website/commit/11ec3ecc2a5bb44ef3f82f494511fadd3d0d9167) |
| 62 | 01 Dec 2026 | Add the Investors link to the saved footer | Admin / CMS | Admin panel | 2 | [`b7a33a9`](https://github.com/DigitechMiner/medfaster-website/commit/b7a33a9fbe4d2da85f2afc5723e3733dae91c338) |
| 61 | 01 Dec 2026 | Investors page with a gated pitch deck download | Design, Admin / CMS, Content | Investors, Admin panel | 28 | [`a42bff9`](https://github.com/DigitechMiner/medfaster-website/commit/a42bff9587fe51bfb9f2314827270b8964573be0) |
| 60 | 21 Nov 2026 | Click-to-edit: reach fields in collapsed sections and lists | Admin / CMS, Design | Admin panel, All pages | 2 | [`39a030e`](https://github.com/DigitechMiner/medfaster-website/commit/39a030e2f6d33d07b550a96ba70a2f2b360a0cd4) |
| 59 | 21 Nov 2026 | Visual page editor: live preview, drafts, click-to-edit, full screen | Design, Admin / CMS, Setup | Admin panel, All pages | 26 | [`afe1b0f`](https://github.com/DigitechMiner/medfaster-website/commit/afe1b0f5e102288231e1a669b9ca594b9ab4b2e3) |
| 58 | 20 Nov 2026 | Refresh analytics numbers every 5 minutes | Admin / CMS | Admin panel | 5 | [`8821a1c`](https://github.com/DigitechMiner/medfaster-website/commit/8821a1cbb5e4937e64865d092a39456fd4beeb99) |
| 57 | 20 Nov 2026 | Google Analytics on the dashboard without a key file | Admin / CMS | Admin panel | 2 | [`a89d8a6`](https://github.com/DigitechMiner/medfaster-website/commit/a89d8a6149ac07c9a1af509b594fb4c930a42379) |
| 56 | 20 Nov 2026 | Google Tag Manager and a Tracking & Analytics settings page | Design, Admin / CMS, Content | Admin panel, All pages | 20 | [`bf48358`](https://github.com/DigitechMiner/medfaster-website/commit/bf48358cba45c2e53859560828008b46980484d0) |
| 55 | 20 Nov 2026 | Analytics page, Google Analytics and Meta Pixel with cookie consent | Design, Admin / CMS, Content | Admin panel, All pages | 23 | [`8e00673`](https://github.com/DigitechMiner/medfaster-website/commit/8e0067310051a174c5915f51dbb97df76af50c83) |
| 54 | 20 Nov 2026 | Editable form labels, error messages and buttons | Design, Admin / CMS, Content | Contact, Support, Admin panel, All pages | 18 | [`58edbfd`](https://github.com/DigitechMiner/medfaster-website/commit/58edbfdad1412535adf8a5d6e8b0f98c1fcdfae7) |
| 53 | 19 Nov 2026 | Regenerate Payload types for form placeholders | Other | — | 1 | [`e14c231`](https://github.com/DigitechMiner/medfaster-website/commit/e14c2315695d59defd17e95435ebdcb27f03f4e0) |
| 52 | 19 Nov 2026 | Editable form placeholders | Design, Admin / CMS, Content | Contact, Professionals, Support, Admin panel, All pages | 18 | [`de50089`](https://github.com/DigitechMiner/medfaster-website/commit/de500890445550720fac6325c13557364ba3377d) |
| 51 | 19 Nov 2026 | Editable logo, favicon, share image, QR code and image placeholder | Design, Admin / CMS, Content | Home, Careers, Professionals, Admin panel, All pages, Shared sections | 22 | [`f66bf35`](https://github.com/DigitechMiner/medfaster-website/commit/f66bf357f86740b9c6c620b7eda01adc60b1a9c5) |
| 50 | 19 Nov 2026 | Admin panel: fix layout on phones | Admin / CMS | Admin panel | 4 | [`a441306`](https://github.com/DigitechMiner/medfaster-website/commit/a441306bd159a835cd215c748e8d26d33d58bfc7) |
| 49 | 19 Nov 2026 | Fix media library in production and let admins import missing content | Admin / CMS | Admin panel | 8 | [`d26577a`](https://github.com/DigitechMiner/medfaster-website/commit/d26577a00f72c5431a975f669023788051815d3e) |
| 48 | 19 Nov 2026 | Make every public page editable in the admin panel | Design, Admin / CMS, Content | Home, About, Blog, Careers, Contact, KeRaeva AI, Organizations, Professionals, Our Team, Pricing, Support, Admin panel, All pages, Shared sections | 75 | [`9196875`](https://github.com/DigitechMiner/medfaster-website/commit/919687517d406a562503f3381bc64720f1fbe90e) |
| 47 | 18 Nov 2026 | List blog articles and job pages from the admin in the sitemap | Design | — | 1 | [`b1e231f`](https://github.com/DigitechMiner/medfaster-website/commit/b1e231fe59a2624383dbed4ef2a4b6f72563eea4) |
| 46 | 18 Nov 2026 | Admin dashboard: one-click import of the website's built-in content | Admin / CMS, Design, Setup | Admin panel | 6 | [`b3a6147`](https://github.com/DigitechMiner/medfaster-website/commit/b3a6147f9a1970353ceed7cd5d1c1fac1f9fdc5b) |
| 45 | 18 Nov 2026 | Connect public pages to the admin panel | Design, Admin / CMS | Home, Blog, Careers, Organizations, Professionals, Legal, Support, Shared sections, Admin panel | 27 | [`c975b1a`](https://github.com/DigitechMiner/medfaster-website/commit/c975b1a1baafaab8e9b87dd7cc6563f504e1e77a) |
| 44 | 18 Nov 2026 | Page builder and Header & Footer editor in the admin panel | Design, Admin / CMS, Content, Setup | Admin panel, All pages | 42 | [`4f2b7be`](https://github.com/DigitechMiner/medfaster-website/commit/4f2b7bea7fef4d71ef9736fe9d1e73039e2e4959) |
| 43 | 18 Nov 2026 | Use Vercel's Neon DATABASE_URL when DATABASE_URI is not set | Admin / CMS | Admin panel | 2 | [`a44fb2e`](https://github.com/DigitechMiner/medfaster-website/commit/a44fb2eed5604e1a1902ddc2cf0d185de622da7f) |
| 42 | 18 Nov 2026 | Admin panel: KeRaeva design, /website route, inbox for website forms | Docs, Admin / CMS, Design, Content, Setup | Admin panel | 32 | [`a691ed5`](https://github.com/DigitechMiner/medfaster-website/commit/a691ed54a47f4c625f2b04f37b5296f2404dd135) |
| 41 | 18 Nov 2026 | Add Payload CMS admin panel (foundation) and upgrade to Next.js 16 | Design, Admin / CMS, Content, Setup | Home, About, Blog, Careers, Contact, KeRaeva AI, Organizations, Professionals, Our Team, Legal, Pricing, Support, Admin panel, All pages | 109 | [`fbe18a0`](https://github.com/DigitechMiner/medfaster-website/commit/fbe18a01952fa5f049e9410caeec1272d862521d) |
| 40 | 18 Nov 2026 | Add CDSW Calgary opening to the Careers page | Design | — | 5 | [`e316a29`](https://github.com/DigitechMiner/medfaster-website/commit/e316a29e90ba3be1a29f08189456bcce69d976c7) |
| 39 | 12 Oct 2026 | hide out team screen | Design | All pages | 4 | [`d06c5b2`](https://github.com/DigitechMiner/medfaster-website/commit/d06c5b28222e659a45ef4877cd2c40a5b7e32321) |
| 38 | 08 Oct 2026 | Fix phone number grouping on verified scorecard image | Docs, Design | App screenshots | 2 | [`9246d12`](https://github.com/DigitechMiner/medfaster-website/commit/9246d123250565cb3af218e16df3f07535dab496) |
| 37 | 08 Oct 2026 | Replace Show Demo video link with Request a Demo form | Design, Docs | Shared sections | 3 | [`383c7b9`](https://github.com/DigitechMiner/medfaster-website/commit/383c7b92a5f97c715f122be0086c114222d86e84) |
| 36 | 08 Oct 2026 | Restore original 2021-2028 Our Journey timeline on About | Design, Docs | — | 2 | [`c7b1134`](https://github.com/DigitechMiner/medfaster-website/commit/c7b1134a5db4f0c38a4bb321dee9449361195a17) |
| 35 | 08 Oct 2026 | Remove inactive "We're hiring!" button from About team section | Design | — | 1 | [`b8b9106`](https://github.com/DigitechMiner/medfaster-website/commit/b8b9106e2f0f35716c3186425a172cc3e2bb07ac) |
| 34 | 08 Oct 2026 | P1 pass: audience-specific copy, SEO, accessibility, Support consolidation | Design, Docs, Setup | All pages, Shared sections, Blog | 60 | [`c9b6205`](https://github.com/DigitechMiner/medfaster-website/commit/c9b6205aa3277b9b87315e964f27f6cf3f665149) |
| 33 | 08 Oct 2026 | P0 fixes: working contact/support forms, About/team/testimonial honesty | Design, Content | All pages | 31 | [`d3a1339`](https://github.com/DigitechMiner/medfaster-website/commit/d3a133926bb50247746039141925557cd2b7adf8) |
| 32 | 08 Oct 2026 | Remove unused login modal (incl. Patient tab) and its dead auth code | Design | All pages | 17 | [`e243470`](https://github.com/DigitechMiner/medfaster-website/commit/e243470862038a8a3485b4c5bd3fb34724def6de) |
| 31 | 08 Oct 2026 | Stop tracking .env.local and ignore local env files | Other | — | 2 | [`8a159dc`](https://github.com/DigitechMiner/medfaster-website/commit/8a159dc9a788e5be8dd348f6ed13924a76bc24a4) |
| 30 | 08 Oct 2026 | Add website review report (images, content, SEO, accessibility) | Docs | — | 1 | [`9fdb5ca`](https://github.com/DigitechMiner/medfaster-website/commit/9fdb5ca0dba5dff1e8a9e821b8773122145a5fa0) |
| 29 | 08 Oct 2026 | Add Apple-style scroll reveal for page sections | Design | All pages | 3 | [`038bc1e`](https://github.com/DigitechMiner/medfaster-website/commit/038bc1e1b08f5b1600f2351a57cc861aef30e0e8) |
| 28 | 08 Oct 2026 | Lazy-load below-the-fold images and size them correctly | Design | All pages, Shared sections | 17 | [`377d77f`](https://github.com/DigitechMiner/medfaster-website/commit/377d77f905891e0d232030fe3261d4e59a05a4ae) |
| 27 | 08 Oct 2026 | Show a grey KeRaeva mark while images load or if they fail | Design | All pages, Shared sections, App screenshots | 31 | [`ef3947a`](https://github.com/DigitechMiner/medfaster-website/commit/ef3947a6661e54c2904a1d8b76a22e8fe8dae5d7) |
| 26 | 08 Oct 2026 | Make heading styles uniform across the site | Design | All pages, Shared sections | 41 | [`892b07f`](https://github.com/DigitechMiner/medfaster-website/commit/892b07f57b285764e1bd101b7b1553aed34a5c5e) |
| 25 | 08 Oct 2026 | Update audit progress log | Docs | — | 1 | [`7a39d13`](https://github.com/DigitechMiner/medfaster-website/commit/7a39d13b736f72ffcd9c129a46113a34b2547ffa) |
| 24 | 08 Oct 2026 | Optimize images: WebP, right-sized, 90 MB -> 2 MB | Docs, Design, Content, Setup | All pages, Shared sections, Blog, App screenshots | 153 | [`61d088a`](https://github.com/DigitechMiner/medfaster-website/commit/61d088a5aee43a90f718bb40733da2055348e233) |
| 23 | 07 Oct 2026 | Improve Privacy Policy and Terms & Conditions | Design | All pages | 9 | [`2b414a9`](https://github.com/DigitechMiner/medfaster-website/commit/2b414a9dcb250e9c1f451b6faba885344850b594) |
| 22 | 07 Oct 2026 | Add KeRaeva AI page listing all AI and smart features | Design | All pages | 5 | [`6d32455`](https://github.com/DigitechMiner/medfaster-website/commit/6d32455936e91f15e9c1f8e84927c667f0c1656c) |
| 21 | 07 Oct 2026 | Remove route-level loading.tsx (left a hidden duplicate of each page) | Design | — | 1 | [`e268b56`](https://github.com/DigitechMiner/medfaster-website/commit/e268b5644f876782519f1feefe4e363a88aab085) |
| 20 | 07 Oct 2026 | Update audit progress log | Docs | — | 1 | [`643fa6e`](https://github.com/DigitechMiner/medfaster-website/commit/643fa6ec0ee05d018ad951848f130501f1ac8a4e) |
| 19 | 07 Oct 2026 | Add KeRaeva logo preloader and route loading state | Design | All pages | 5 | [`28f76da`](https://github.com/DigitechMiner/medfaster-website/commit/28f76da94a52a01c95d4e9881b2db3a01c5f5a7d) |
| 18 | 07 Oct 2026 | Expand Healthcare Professionals page storytelling | Design | Shared sections | 3 | [`b6e8670`](https://github.com/DigitechMiner/medfaster-website/commit/b6e8670a5d9f4590b131dfbd64ea3e7350a79f3b) |
| 17 | 07 Oct 2026 | Unify button and CTA styling | Design | All pages, Shared sections | 21 | [`3c13581`](https://github.com/DigitechMiner/medfaster-website/commit/3c1358171451ade7968e5722c5364ea140b25dfa) |
| 16 | 07 Oct 2026 | Make the mobile menu a full-screen sliding panel | Design | All pages | 1 | [`f9731ce`](https://github.com/DigitechMiner/medfaster-website/commit/f9731ceac5def757990e4aaed21b93fc2418d64a) |
| 15 | 07 Oct 2026 | Correct over-promised and inaccurate content | Design, Content | All pages, App screenshots | 28 | [`b28b7aa`](https://github.com/DigitechMiner/medfaster-website/commit/b28b7aa5d7c3c867a8d4fb55ffe3f7a03717c3d1) |
| 14 | 07 Oct 2026 | Improve mobile responsiveness | Design | All pages | 19 | [`13ee4c3`](https://github.com/DigitechMiner/medfaster-website/commit/13ee4c3de351cd7a124ae46faaadd0071ef013e5) |
| 13 | 07 Oct 2026 | Replace MedFaster brand mentions with KeRaeva | Design | App screenshots | 10 | [`b04933b`](https://github.com/DigitechMiner/medfaster-website/commit/b04933b59177db97b8b1124524d4249fa322fc01) |
| 12 | 07 Oct 2026 | Improve header navigation styling and transitions | Design | All pages | 1 | [`ff5ecd7`](https://github.com/DigitechMiner/medfaster-website/commit/ff5ecd767436a107ca79a0f93f8573929f4fb641) |
| 11 | 07 Oct 2026 | Fix Digitech Miner credit link to digitechminer.in | Docs, Design | All pages | 2 | [`9bb5f66`](https://github.com/DigitechMiner/medfaster-website/commit/9bb5f66a9529c05542d47eecf5654415c0aa353f) |
| 10 | 07 Oct 2026 | Improve footer | Design | All pages | 2 | [`34be520`](https://github.com/DigitechMiner/medfaster-website/commit/34be5201c7dde5c635506e6e3f50e6a0b1fef396) |
| 9 | 07 Oct 2026 | Unify icons on lucide-react with one outline style | Design, Content | All pages, Shared sections | 32 | [`229f918`](https://github.com/DigitechMiner/medfaster-website/commit/229f91820baf20f3b9eb41759e1b19c360e1785f) |
| 8 | 07 Oct 2026 | Unify typography across pages | Design | — | 8 | [`2a85495`](https://github.com/DigitechMiner/medfaster-website/commit/2a8549570fc2e1502dbc02ae2b8d697715a8ee40) |
| 7 | 07 Oct 2026 | Remove company-logo marquee from all pages | Design, Docs, Content | — | 15 | [`ba8eec0`](https://github.com/DigitechMiner/medfaster-website/commit/ba8eec03f9810db8bd3bdb044a41d022fe5023d6) |
| 6 | 07 Oct 2026 | Unify Organizations and Professionals palette with the homepage | Design, Docs | Shared sections | 16 | [`a56fd1c`](https://github.com/DigitechMiner/medfaster-website/commit/a56fd1c245834efbbcf30c22c41543bdeba2feba) |
| 5 | 07 Oct 2026 | Refresh Healthcare Organizations page | Design, Docs | All pages, Shared sections | 11 | [`21eb3a2`](https://github.com/DigitechMiner/medfaster-website/commit/21eb3a2aacdfd40b4826c5b150ebd0b6d8a2679c) |
| 4 | 07 Oct 2026 | Use real Google Play QR on Professionals page; drop placeholder QR images | Design | App screenshots | 3 | [`c6d1659`](https://github.com/DigitechMiner/medfaster-website/commit/c6d16596b232dcff3e9556fa18612f4304e74c25) |
| 3 | 07 Oct 2026 | Refresh homepage for workforce positioning; add demo and app modals | Docs, Design | All pages, App screenshots | 24 | [`298d7f9`](https://github.com/DigitechMiner/medfaster-website/commit/298d7f9bb14fd01a14e3e30c5e82429d362d07cd) |
| 2 | 07 Oct 2026 | Add website refresh audit report | Docs | — | 1 | [`04cc9c7`](https://github.com/DigitechMiner/medfaster-website/commit/04cc9c73ec36ded6ac9a6091ab68e9f01a5c3447) |
| 1 | 07 Oct 2026 | Add website refresh audit, README and Digitech Miner footer credit | Docs, Design | All pages | 4 | [`9932822`](https://github.com/DigitechMiner/medfaster-website/commit/9932822dcf0fabc428e4c13a71ce68486365294e) |

<!-- change-history:end -->
