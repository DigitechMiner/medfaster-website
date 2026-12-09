# KeRaeva Website Review: Pages, Content, Visuals, CTAs, Icons and SEO

**Date:** 4 December 2026
**Scope:** keraeva.com as it is live today.
- **Pages:** Home, Organizations, Professionals, KeRaeva AI, About, Careers, Pricing, Contact, Support, Blog and posts, Investors, Privacy and Terms.
- **Also covered:** header, footer, announcement bar, popups and the sitemap.

**Method:**
- Desktop and mobile visual pass in Chrome.
- Automated crawl of the live HTML: titles, descriptions, headings, image alt text, structured data, sitemap and robots.
- Source check of the files behind each finding.

**Priorities:**
- **P0:** misleading, broken or a legal/credibility risk. Fix first.
- **P1:** clearly hurts trust, conversion or SEO.
- **P2:** polish.

**Who does it:**
- **Dev:** code change in this repo.
- **Admin:** content change in the website admin (no code).
- **Founder:** decision or approved facts needed from KeRaeva leadership.
- **Design:** new artwork, photos or Figma work.

---

## 0. Status: what was fixed and what is left (updated 4 December 2026)

**At a glance (execution list in Section 8, 26 items):**

| Status | Items | Count |
|---|---|---|
| ✅ Done and live | 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 16, 17, 19, 20, 22, 25 | 17 |
| ✏️ Finding was wrong, nothing to change | 3 | 1 |
| ✅ Website side done, ⏳ waiting on a founder input | 1, 2, 18, 21, 23, 24 | 6 |
| ⏳ Founder action only (admin fields ready) | 15, 26 | 2 |

Website code and copy: **nothing left to build.** Every open item is now a fact, approval, account, photo or app screenshot, and each one has a place in the admin or the repo (Section 0.4).

**Summary:**
- All Dev items from this review are done and live on keraeva.com (commit `a127f47`, deployed 4 December 2026).
- Everything listed under "Done" below was checked on the live site after the deploy.
- A follow-up pass (commit `78e29e2`) finished every remaining item that did not need founder input (Section 0.3).
- The Professionals phone images now show the current app design with sample data (commit `d199f3d`, Section 0.6). It went live on 4 December 2026 and was checked on keraeva.com.
- What remains needs facts, approvals, accounts or artwork from the founders (Section 0.4). Each one has a place in the admin, so no further code is needed.

**How the content changes reached the live site:**
- They were applied by the data migration `cms/migrations/20261203_195500_review_content_fixes.ts`.
- It only changed text that still had its original value, so earlier admin edits were kept.
- The build log confirmed it ran:
  - Home 2, Organizations 7, Professionals 6, KeRaeva AI 10, Pricing 3, Careers 4;
  - Contact 2, Support 1, Blog 1, Pop-ups 1, Header & Footer 3;
  - SEO titles on 6 blog posts, and 7 sample testimonials hidden.
- The follow-up pass used a second data migration, `cms/migrations/20261203_202500_review_follow_up_content.ts`, which logged:
  - KeRaeva AI 4 and About 1;
  - "Learn more" links added to all 6 blog posts.
- The app screenshot pass used `cms/migrations/20261203_210100_app_screenshots_content.ts`, which logged "page-professionals (3)": 2 alt texts and the new Shifts & Check-In card.

### 0.1 Corrections to this review
Some findings in Sections 2–8 turned out to be wrong when the code was checked. They are marked ✏️ in the tables.
- **Rotation Schedules and Map View are real features.** They are in the Candidate App code, so that copy stays.
- **Recruiter analytics** appear in the real dashboard screenshots, so "Data-Driven Hiring" stays.
- **"Predictive availability"** is no longer anywhere on the site.
- **The site already has scroll motion** (`components/global/scroll-reveal.tsx`): sections fade up and cards stagger in. "No motion" was wrong.
- **Pricing does show plans** ("Free" and "Custom"). Only the word "Transparent" was off.
- **"Login as Recruiter" already opened the recruiter login**, not the registration page.

### 0.2 Done ✅ (verified live)

| Area | What changed | Where to edit it later |
|---|---|---|
| Series A pop-up | Shows on `/about` only, not on customer pages. | Pages → Pop-ups → Series A → **Show On Pages** *(new field)* |
| Testimonials | The 7 sample testimonials are hidden, not deleted. The testimonial sections disappear until a real quote is switched on. | Content → Testimonials → "Visible on the site" |
| Mock-up data | The verified card on Home and Professionals now shows the new Interview Details scorecard: a Licensed Practical Nurse at the fictional "Willowmere Hospital", 92/100, "Highly recommended". No name, photo, email or phone. | Image `public/images/ui/verified-card-sample.webp` |
| Sitemap | The Calgary job URL that returned 404 is removed. Blog posts and CMS pages carry `lastModified`. | Automatic |
| 404 page | Branded page with "Popular pages" links. Unknown nested addresses (e.g. `/a/b/c`) now return a real 404. | Pages → **Page Not Found (404)** *(new page)* |
| KeRaeva AI | iPhone-only features (Siri, Spotlight, Live Activities, Control Center) are worded as "coming in the iOS app". Android features lead. | Pages → KeRaeva AI |
| Share image | Every page now has an `og:image`, including About, Careers, Support and Contact. | Site Settings → Branding → Share image |
| Organization data | Includes social profiles (`sameAs`), legal name, description and a support contact point. | Site Settings → Social links / Company / **SEO → Organization Description** *(new field)* |
| App data | Home describes the app as a MobileApplication (Android, plus web). iOS is added automatically once an App Store URL is set. | Site Settings → App Store URL |
| Service data | Organizations and Professionals each describe their service, audience and Canada as the service area. | Automatic, from the page text |
| Google for Jobs | Each careers job page carries JobPosting data (title, location, employment type, date posted). | Content → Careers jobs |
| Breadcrumbs | Breadcrumb data on job pages and blog posts. | Automatic |
| Blog posts | Short SEO titles (≤ 60 characters) on all 6 live posts. Cover-image alt text, `dateModified`, and a Person author when the author is a named person. | Blog Posts → **SEO Title** *(new field)*, Author, cover alt text in Media |
| Titles and descriptions | Titles of 60 characters or fewer and descriptions of 130–160 on 9 pages: Organizations, Professionals, KeRaeva AI, Pricing, Careers, Contact, Support, Blog and Home. | Each page → SEO |
| Joined words | "Career GoalsMeet", "AboutKeRaeva", "Question?Let's Talk", "Investing?Let's Talk" and "Score.Get Hired" now read correctly to Google and screen readers. | Automatic (shared heading component) |
| Heading order | Professionals: h3 → h2. Testimonial headings: h4 → h3. Looks the same. | — |
| Locale | `lang="en-CA"` and `og:locale` `en_CA`. | — |
| AI assistants | `/llms.txt` is live: a plain-text summary for ChatGPT, Perplexity and Claude. | Site Settings → SEO → **AI Assistant Summary (llms.txt)** *(new field)* |
| Search verification | Fields for the Google Search Console and Bing codes. They are empty until the founders add the codes. | Settings → Tracking & Analytics → **Site Verification** *(new fields)* |
| Pricing address | Pricing lives at `/pricing`. `/subscriptions` redirects permanently (308). Header and footer links updated. | Pages → Pricing → Page address |
| Pricing heading | "Simple, Flexible **Pricing**" (was "Transparent"). | Pages → Pricing |
| Header | "Log In" menu with **Recruiter Login** (recruiter.keraeva.com) and **Professional Login** (candidate.keraeva.com). On mobile it shows one button each. | Header & Footer → Header → **Login Links** *(new list)* |
| Contact | The Contact page shows the support email as a clickable link. | Pages → Contact → **Email label** *(new field)*; address in Site Settings → Contact |
| Careers | The intro separates jobs at KeRaeva from healthcare shifts, and adds a "Find Healthcare Jobs" link. | Pages → Careers |
| Announcement bar | No longer links to the page you are already on (e.g. the investors bar on `/investors-deck`). | Automatic |
| Icons | Every swap from Section 5 is done (see the table there). | Each page's icon pickers |
| Copy | "Healthcare **Career** App" is capitalised consistently. | Pages → Home |

### 0.3 Follow-up pass ✅ (commit `78e29e2`, 4 December 2026)

Everything from the remaining list that did not need founder facts or new artwork is now done. Where a founder input is still needed, it now has a field in the admin, so no further code is required.

| # | Item | What was done | Where to edit it |
|---|---|---|---|
| R2 | Partner logos | A logo row under the Organizations hero, in the site's style: grey logos that turn to colour on hover. **It stays hidden until a logo is uploaded.** | Pages → Healthcare Organizations → **Partners** *(new section)* |
| R8 | Named blog author | Each post has optional **Author's role**, **Author bio** and **profile link** fields. The role and bio show in the "About the author" box. Search engines get a Person with job title and profile. | Blog Posts → **About the author** *(new fields)* |
| R9 | Founding date | A **Founding Date** field (April 2025). It is added to the Organization data Google reads. | Site Settings → Company → **Founding Date** *(new field)*, set to April 2025 |
| R11 | Closing CTA cards | ✏️ Correction: the two orange cards appear only on Home and KeRaeva AI, not on every page. Organizations already has its own "Start Smart Hiring Today" card. The KeRaeva AI cards now speak to AI: **"Interview Once, Get Matched"** and **"See AI Scorecards in Action"**. | Pages → KeRaeva AI → Closing CTAs |
| R12 | Blog internal links | Each of the 6 posts ends with a **"Learn more:"** line linking to 1–2 product pages (Organizations, Professionals, KeRaeva AI, Pricing, Support), using keyword-rich link text. | Blog Posts → the article text |
| R13 | Remaining alt text | About hero: "A KeRaeva team member working at a computer in a bright office". Careers banner: "A smiling professional waving hello" (new field). The three small floating avatars on the Shift-to-Payment card stay decorative (empty alt is correct for them). | Pages → About → Hero; Pages → Careers → Career CTA → **Image alt** *(new field)* |
| R15 | Hover lift | Cards on Home, Professionals and KeRaeva AI rise 3 px with a soft shadow under the mouse. | — |
| R16 | Step-by-step reveal | The 5 Urgent Staffing steps light up one after another (180 ms apart) as they scroll in. | — |
| R17 | Header shadow on scroll | ✏️ Not needed: the header is not sticky, so it never sits over content. | — |
| R18 | Smooth FAQ | Support and custom-page FAQ answers slide open and closed. Closed answers are hidden from keyboard and screen readers. | — |
| R19 | Count-up stats | About stats count up from zero when they scroll into view. It switches on by itself once a stat is a number of 10 or more, for example "1,200+" or "98%". Today's "1 Platform / AI / Canada" stay as they are. | Pages → About (enter real numbers) |
| R20 | Sitemap dates | Every built-in page in the sitemap now carries the date it was last saved in the admin. | Automatic |

All motion is switched off for visitors who ask for reduced motion.

### 0.4 Still remaining ⏳ (needs the founders or design)

| # | Item | What is needed | Then |
|---|---|---|---|
| R1 | Real testimonials | 2–3 real quotes with written permission (name, role, organization). | Admin: add them in Testimonials and tick "Visible on the site". The sections reappear automatically. |
| R2 | Partner logos | 2–3 logos you have permission to show. | Admin: upload them in Pages → Healthcare Organizations → Partners. The row appears automatically. |
| R3 | Series A figures | Confirm "CAD 500k / CAD 5M" may be shown publicly on `/about`. Otherwise turn the pop-up off. | Admin: Pages → Pop-ups. |
| R4 | About stats | Real numbers (professionals signed up, organizations onboarded, shifts posted). | Admin: Pages → About. They count up automatically (R19). |
| R5 | Careers mailbox | Create `careers@keraeva.com` (or `hr@`). | Admin: Pages → Careers → the email link label and address. |
| R6 | Google Search Console + Bing | Verify the domain, paste the two codes, then submit `https://keraeva.com/sitemap.xml`. | Settings → Tracking & Analytics → Site Verification. |
| R7 | Google Business Profile | Create a profile for KeRaeva / MedFaster Health Tech Inc. as a service-area business in Canada. | Founder (outside the website). |
| R8 | Named blog author | A founder or clinical advisor, with their role, a short bio and a LinkedIn link. | Admin: Blog Posts → Author and About the author. |
| R9 | ~~Founding year~~ | ✅ Done: April 2025, in Site Settings → Company → Founding Date. | — |
| R10 | Stock photo | Replace the Organizations "Smarter, Faster…" photo with a real Canadian care setting, or the product on a device in a clinic. | Design, then Admin: Pages → Healthcare Organizations → Hiring image. |
| R21 | Remaining app screenshots | App screenshots of **Map View**, **Wallet** and **Document Verification** in the current design. The website images for these still show old placeholder data (Section 0.6). | Rebuilt in Figma with sample data, the same way as Section 0.6, then swapped on the Professionals page. |
| R14 | Blog after 1 Jan 2027 | ✅ Until then, a 30-article series publishes one post a day (3 Dec 2026 to 1 Jan 2027). All 35 built-in articles, live and scheduled, now have short SEO titles and "Learn more" links to the product pages. After that, keep to about one post a month; topics on Alberta licensing need fact-checking first. | Admin: Blog Posts. |

### 0.5 Live check of the open items (4 December 2026)

Read from the live site and its public admin data after the follow-up deploy. Nothing on this list has been filled in yet.

| # | Item | Live now | Done when |
|---|---|---|---|
| R1 | Testimonials | 0 visible; 7 samples hidden | At least 2 real quotes are switched on |
| R2 | Partner logos | Row hidden, 0 logos | Logos uploaded in Pages → Healthcare Organizations → Partners |
| R3 | Series A pop-up | On, shown on `/about` only | Founders approve the figures, or switch it off |
| R4 | About stats | "1 Platform / AI / Canada" | Real numbers are entered |
| R5 | Careers email | `support@keraeva.com` | It shows `careers@` (or `hr@`) |
| R6 | Search Console + Bing | Both code fields empty; no verification tag on the page | Both codes saved and the sitemap submitted |
| R7 | Google Business Profile | Not created | A profile is live |
| R8 | Blog author | All 6 posts by "KeRaeva Team"; no author role set | At least one named author with role and bio |
| R9 | Founding date | ✅ April 2025 (`2025-04`) | Done |
| R10 | Organizations photo | The original stock photo | A real or commissioned photo is uploaded |
| R21 | App screenshots | ✅ Hero, Job Marketplace, Shifts & Check-In and "career on the go" show the new design. ✅ Map View shows the new design (9 Dec). ⏳ Wallet and Document Verification are designed in Figma; their website images are still the old ones. | The last 3 images are replaced |
| R14 | Blog | 6 live; 29 more scheduled, one a day until 1 Jan 2027 | ✅ Covered to 1 Jan 2027; plan the next batch after that |

**Suggested order for the founders (most value first):**
1. **R6, Search Console and Bing.** About 30 minutes. It shows which searches already reach the site, and gets the sitemap crawled.
2. **R1 and R2, testimonials and logos.** These are the biggest trust gap on the customer pages.
3. **R4, About stats.** A quick fact. (R9, the founding date, is done: April 2025.)
4. **R8, a named author.** Then the posts after the scheduled series (R14) are written under that name.
5. **R21, app screenshots.** Send screenshots of the Map View, Wallet and Document Verification screens.
6. **R5, R7 and R10.** Do these when convenient.

### 0.6 New app screenshots on the Professionals page ✅ (commit `d199f3d`, live 4 December 2026)

The Figma file did not show the app's new design, so the current Candidate App screens were rebuilt in Figma from app screenshots. They are in the **"Website screenshots"** section on the Candidate App page; the original screens are unchanged. All data is clearly fictional:
- Willowmere Hospital and Brightwater Rehab Clinic;
- no real logos or street addresses;
- consistent shifts and pay: 11h × $42 = $462.

| Where | Image | Now shows |
|---|---|---|
| Professionals hero | `public/images/hero/mobile-address.webp` | Job detail for a Registered Nurse role |
| App features → Job Marketplace | `public/images/features/job-marketplace.webp` | Home with the new recommended job card |
| App features → **Shifts & Check-In** (new card, makes the grid 3×2) | `public/images/features/shift-check-in.webp` | Active shift with IN/OUT times and estimated earnings |
| "Career on the go" | `public/images/ui/mobile-screen.webp` | MyWork → Active Jobs |

- The alt text now says "Sample KeRaeva …", as `docs/PRODUCT_SCREENSHOT_SPEC.md` asks.
- The data migration `20261203_210100_app_screenshots_content` updates the live alt text and adds the new card, but only where they still have their original values.
- Logo fix: in the first export the red cross of the KeRaeva logo was missing its bottom arm. It is now rebuilt as one shape with the brand red-to-orange gradient, and the Home and MyWork images were re-exported.
- The phone images use the same iPhone frame as the earlier mockups. They are exported at 2x (52–69 KB each, smaller than before).
- Figma also holds all six rebuilt screens as flat screens and phone mockups, ready for other pages:
  - Home;
  - MyWork;
  - Job detail (overview and rotation schedule);
  - Active shift (check in and in progress).

**Checked on keraeva.com after the deploy:**
- the four images are served at their new sizes;
- both "Sample KeRaeva …" alt texts are in the page HTML;
- the Shifts & Check-In card shows with its screenshot.

**Still showing the old design:**
- **Map View** still shows "Hospital Name" on a map of Sweden.
- **Wallet** still shows CA$ 50,000 amounts.
- **Document Verification** still shows government ID specimens.

These need new app exports, or screens rebuilt the same way (R21).

---

## 1. Overall opinion

The site looks professional and consistent:
- one palette, one icon set and one button system;
- clean product mockups;
- quick to load.

The biggest risks are trust and accuracy, not looks:
- placeholder testimonials;
- a fundraising popup on the customer-facing home page;
- a few feature claims that the product team has not confirmed;
- marketing copy for iPhone features while the iOS app is not yet published.

*(Update: all four have been addressed; see Section 0.)*

Fix those first. After that, the best value comes from changes visitors never see:
- structured data;
- share images;
- titles and descriptions;
- job-posting markup.

The SEO section below is built entirely from those invisible changes. **Nothing in Section 4 changes the current look of the website.**

Motion: sections already fade up on scroll (see the corrections in Section 0).

---

## 2. P0: fix before promoting the site

| # | Issue | Where | Fix | Who | Status |
|---|---|---|---|---|---|
| 1 | **The "Our Series A Is Open" popup shows on the Home page after scrolling.** It shows hospitals and clinicians "Raising CAD 500k / Valuation CAD 5M". This is the same concern as the LinkedIn feedback, which we already applied to the announcement bar. | Root layout (`currentRound` popup) | Show it only on `/investors` and `/investors-deck`, using the same page-targeting rule as the announcement bar. Also confirm the figures are approved for public display. | Dev + Founder | ✅ Shows on `/about` only. ⏳ Founders to approve the figures (R3) |
| 2 | **Testimonials are placeholders.** "Sarah M." and "David L." are not real, and one quote praises a "map view" feature that has not been verified. | `lib/constants.ts:111-123` (fallback); Home, Organizations, Professionals | Replace them with real, permission-backed quotes in Admin → Testimonials, or hide the section until real ones exist. | Founder + Admin | ✅ Samples hidden. ⏳ Real quotes needed (R1) |
| 3 | **Unverified feature claims.** Examples: "Make Data-Driven Hiring Decisions", hiring analytics, "Rotation Schedules", "Map View", "Predictive availability". The refresh audit marks all of these UNKNOWN. | Organizations, Professionals | Have the product team confirm each claim. Soften the wording or remove anything not live. | Founder → Admin | ✏️ Verified real; copy kept. "Predictive availability" is not on the site |
| 4 | **The KeRaeva AI page sells iPhone features** (Siri, Spotlight, widgets) while the iOS app is not published. | `/keraeva-ai` | Label them "Coming soon on iOS", or lead with Android and web features. | Admin | ✅ Worded as "coming in the iOS app" |
| 5 | **Realistic-looking personal data in a mockup.** The Home verified-card shows `noahliamdoc@gmail.com` and `+1 123 123 1213`. A gmail address can belong to a real person. | Home verified-card mock | Use `alex.chen@example.com` and a `555` number. | Dev/Design | ✅ `noah.liam@example.com`, `+1 555 010 0123` |
| 6 | **The sitemap lists a page that returns 404.** | `/careers/community-disability-support-worker-calgary` in `lib/seo/site.ts` (PUBLIC_ROUTES, line 16) | Remove it from the static list. Careers jobs are already added dynamically. | Dev | ✅ Removed |
| 7 | **There is no branded 404 page.** Broken links show the default Next.js page. | `app/(frontend)/not-found.tsx` is missing | Add a 404 page in the site style, with links to Home, Professionals, Organizations and Support. | Dev | ✅ Live, editable in Admin |

---

## 3. Page-by-page findings

Status marks: ✅ done · ⏳ remaining (see Section 0.4) · ✏️ finding was wrong (see Section 0.1).

### Home
- **Copy:**
  - "Your All-in-One Healthcare career App": capitalise consistently ("Career").
  - The "iOS is coming soon" copy is fine. Pair it everywhere with the new "Use it on the web" link (already done on the badges).
- ✅ **Words run together.** Headings with line breaks join words in the page text that Google and screen readers read: "Career GoalsMeet", "Verified Score.Get Hired". The look is fine; the underlying text is not. *(Dev: render a space before each `<br/>`.)*
- ✅ **Icon duplication:**
  - "Availability-Aware Staffing" uses the same calendar-check icon as "Shift Filled".
  - "Urgent" uses a siren, which reads as an emergency or police alarm.
  - Suggested replacements are in Section 5.
- ✅ **Investor messaging.** The popup must go (P0 #1). Now on `/about` only. The announcement bar is already limited to investor pages ✅.

### Medical Organizations
- ✅ **Hero:**
  - Strong headline. The two CTAs ("Request Demo", "Post a Job") are good.
  - The description runs to 196 characters; trim it to 150–160 for search results.
- ⏳ **Stock photo.** "Smarter, Faster, and More Reliable Hiring" uses a generic stock photo (a woman with a tablet). Replace it with a real Canadian care setting, or the product on a device in a clinic. *(Design)*
- **Urgent Staffing steps.** The 5-step flow is clear. It is the best candidate for a step-by-step reveal animation (Section 6).
- ✅ **"Built for Healthcare Staffing" grid:**
  - Two icons are near-duplicates (Automated Screening wand vs Smart Matching sparkles).
  - "Rotation Schedules" uses a generic repeat icon.
  - See Section 5.
- ✏️ **Unverified claims.** Analytics, "data-driven hiring" and rotation schedules need confirming (P0 #3). Verified as real.
- ⏳ **Social proof.** There are no partner logos or organization quotes. Even "Trusted by early partners in Alberta" with 2–3 approved logos would raise trust a lot. *(Founder)* The logo row is built and waits for logos (R2).

### Medical Professionals
- ✅ **Heading order.** An h3 appears before the first h2. Fix the hierarchy (invisible change).
- ✅ **Icons:**
  - "Start Working" and "Work the Shift" both use a briefcase.
  - "Hiring Organizations" uses a generic building.
  - "Shift Check-In" duplicates the calendar icon.
  - See Section 5.
- ✏️ **"Map View"** is an unverified feature (P0 #3). Verified as real.
- ✅ **Login path.** The header only offers "Login as Recruiter". Professionals have no visible way back in. Add "Professional login" pointing to candidate.keraeva.com (Section 7).

### KeRaeva AI
- ✅ **iOS features** need coming-soon labels (P0 #4).
- ✅ **Duplicate icons:**
  - "Live Shift & Interview Status" and "Liveness Check" both use the activity icon.
  - "Strengths & Areas to Improve" uses a thumbs-up, which reads as a "like" button.
- ✅ **Description** runs to 196 characters; trim it.

### About
- ✅ **Run-together text.** "AboutKeRaeva" joins in the page text.
- ⏳ **Stat row.** "1 Platform / AI / Canada" are labels, not statistics. Either replace them with real numbers (for example professionals signed up, organizations onboarded, shifts posted), or turn the row into "Our values" chips. *(Founder for numbers; Admin)*
- **Journey timeline.** Keep the original 2021–2028 journey as it is (agreed earlier).

### Careers
- ✅ **Mixed content.** Company jobs at KeRaeva are mixed with the "find healthcare jobs" CTA, which confuses applicants. Add a one-line intro: "Jobs at KeRaeva. Looking for healthcare shifts? Download the app →".
- ⏳ **Contact address.** The page uses `support@`. Use `careers@` (or `hr@`) if that mailbox exists. *(Founder)*
- ✅ **No job-posting markup.** Google for Jobs cannot pick up these roles (Section 4).

### Pricing (now `/pricing`)
- ✅ **Heading.** "Simple, Transparent Pricing" appears with no prices shown. Rename it to "Plans for Every Team", or add "Contact us for pricing" under the heading. *(Admin)*
- ✅ **URL.** The address `/subscriptions` does not match the "Pricing" label. Set the page address to `pricing` in Admin; the old URL redirects automatically. *(Admin)*
- ✅ **Page title.** "Pricing | KeRaeva" is 17 characters; expand it (Section 4).

### Contact (`/contact-us`)
- ✅ **Run-together text.** "Got a Question?Let's Talk" joins in the page text.
- ✅ **No visible email or phone.** Some visitors, especially hospitals, will not use a form. Show `hello@` / `support@` and a response-time note ("We reply within 1 business day"). *(Admin)*

### Support
- **Working well.** The FAQ already has FAQ structured data ✅.
- ✅ **Page title.** "Support | KeRaeva" is too short; expand it (Section 4).

### Blog
- ✅ **Long titles.** Post titles are 72–105 characters, so Google truncates them. Keep the on-page H1, and set a shorter SEO title of 60 characters or fewer for each post.
- ✅ **Missing alt text.** 6 of the 10 images on `/blog` have empty alt text. Give cover images descriptive alt text.
- ⏳ **Author.** (Fields ready, R8.) Posts are authored by "KeRaeva" (an organization). A named author with a short bio, such as a founder or a nurse advisor, is a strong trust signal for health-related content.
- ✅ **Internal links.** Each post should link to the matching product page (for example the urgent-shifts post → Organizations "Urgent Staffing").

### Investors (`/investors-deck`)
- **Legal notice.** The Important Notice is live ✅.
- ✅ **Self-link.** On this page, the announcement bar links to the page itself. Hide the link (or the bar) when the visitor is already on the target page. *(Dev)*
- ✅ **Description.** "Interested in Investing?Let's Talk" joins in the page text.

### Header and footer
- **Header:**
  - ✅ Only "Login as Recruiter" is offered. Add a professional login (Section 7).
  - ✏️ Check that "Login as Recruiter" opens the recruiter **login** and not only the registration page. It already opened the login.
- **Footer.** The recent rearrangement (social icons, credit line, cookie link) is done ✅.

### Site-wide
- ✏️ **Repeated CTA cards.** The same two large orange CTA cards appear at the bottom of every page. They are only on Home and KeRaeva AI; the KeRaeva AI copy is now AI-specific (R11). Tailor the copy per page (for example Pricing: "Talk to sales"; Blog: "Get the app"), or keep only one card on content pages.

---

## 4. SEO: improvements with **no change to how the site looks**

Everything below lives in page metadata, structured data or server files. Visitors see exactly the same site; Google, LinkedIn, WhatsApp and AI search tools see much richer information.

### 4.1 What is already good ✅
- `robots.txt` and `sitemap.xml` exist and are correct, apart from the 404 job URL.
- Every page has a canonical URL, a single H1, `twitter:card` tags and `lang="en"`.
- Home has Organization, WebSite and SoftwareApplication structured data.
- Blog posts have BlogPosting markup; Support has FAQPage markup.

### 4.2 What to add

| # | Improvement | Why it matters | Where | Visible? | Who | Status |
|---|---|---|---|---|---|---|
| S1 | **Share image on every page.** About, Blog, Careers, Contact, Pricing, Support, Investors and the legal pages have no `og:image`. Add the default `/opengraph-image` to the root metadata, and optionally a per-page variant with the page title. | Links shared on LinkedIn, WhatsApp or Slack currently show no preview card for these pages, and LinkedIn is the main channel for this audience. | `app/(frontend)/layout.tsx` metadata, `lib/seo/site.ts` | No | Dev | ✅ |
| S2 | **JobPosting structured data** on each careers job page: title, location, employment type, date posted, valid through, salary if known. | Roles become eligible for **Google for Jobs**, the job panel at the top of search results. This is the single biggest free traffic win for a hiring company. | `app/(frontend)/careers/[slug]/page.tsx` | No | Dev | ✅ |
| S3 | **Titles of 60 characters or fewer.** Current lengths: Organizations, Professionals and KeRaeva AI 73–79 (cut off in Google); Pricing and Support only 17 (wasted space). Example: "Pricing for Healthcare Hiring Teams \| KeRaeva". | Google shows about 60 characters. Better titles mean more clicks at the same ranking. | Admin → each page's SEO fields | No | Admin (Dev provides the list) | ✅ |
| S4 | **Descriptions of 150–160 characters.** Trim KeRaeva AI and Organizations (196); widen Contact (96). Include the main keyword and "Canada". | Search snippets stay readable and keyword-matched. | Admin → SEO fields | No | Admin | ✅ |
| S5 | **BreadcrumbList structured data** on inner pages (Home › Blog › Post, Home › Careers › Role). | Google shows the breadcrumb path instead of a raw URL. | Shared `json-ld` component | No | Dev | ✅ Jobs + blog |
| S6 | **Service / Product schema** on Organizations and Professionals, with `areaServed: Canada`, `audience` (hospitals, clinics, nurses) and `provider` linked to the Organization. | Helps Google and AI assistants understand who the product is for. | Organizations and Professionals pages | No | Dev | ✅ |
| S7 | **Richer Organization schema:** `logo`, `sameAs` (LinkedIn, Instagram, X, Facebook, YouTube), `contactPoint` (support email, area served CA), legal name "MedFaster Health Tech Inc.", founding date. | Feeds the Google knowledge panel and ties the social profiles to the brand. | `components/global/json-ld.tsx` | No | Dev + Founder (facts) | ✅ |
| S8 | **MobileApplication schema** for the Android app (with the Play Store URL, operating system and category `MedicalApplication`/`BusinessApplication`), and later iOS. | Lets the app show as an app result for brand searches. | Home and Professionals pages | No | Dev | ✅ Android + web |
| S9 | **Blog author as a Person**, plus `dateModified` and an `image` in BlogPosting. | Health-related content is judged on expertise. Named authors help rankings. | `blog/[slug]/page.tsx` + Admin author field | No (or a tiny byline) | Dev + Admin | ✅ (named author: R8) |
| S10 | **Fix run-together words** (`Career GoalsMeet`, `AboutKeRaeva`, `Question?Let's Talk`, `Investing?Let's Talk`, `Score.Get Hired`). Line breaks render without a space in the page text. | Google indexes "GoalsMeet" as one word. Screen readers misread it too. | Shared heading/line-break rendering | No | Dev | ✅ |
| S11 | **Heading hierarchy:** no h3 before an h2 (Professionals). Keep exactly one h1 per page (already true). | Clean outline for search engines and accessibility. | Professionals page section | No (same styles, different tag) | Dev | ✅ |
| S12 | **Alt text for every meaningful image.** Empty alt counts: Blog 6/10, Home 3/12, Organizations 3/16, About 1/7, Careers 1/5. Decorative images can stay empty; product screenshots and cover images need descriptions such as "KeRaeva recruiter dashboard showing candidate pipeline". | Image search traffic and accessibility. | Admin media alt fields + mockup components | No | Admin + Dev | ✅ |
| S13 | **`lang="en-CA"`** instead of `en`, plus `og:locale = en_CA`. | Signals that the site targets Canadian searchers. | Root layout | No | Dev | ✅ |
| S14 | **Sitemap hygiene:** remove the 404 job URL (P0 #6); add `lastModified` from CMS `updatedAt` for pages and posts. | Google re-crawls changed pages sooner. | `app/sitemap.ts`, `lib/seo/site.ts` | No | Dev | ✅ |
| S15 | **Pricing URL alias:** set the page address to `/pricing`; the old `/subscriptions` redirects with a 308. | "keraeva pricing" matches the URL; no broken links. | Admin → Pricing → page address | No (URL only) | Admin | ✅ |
| S16 | **`llms.txt`** (currently 404): a short plain-text summary of KeRaeva, its audiences and key page links. | AI assistants (ChatGPT, Perplexity, Claude) increasingly read it when answering "best healthcare staffing app in Canada". | `public/llms.txt` or a route | No | Dev | ✅ |
| S17 | **Internal linking** from every blog post to 1–2 product pages and the Support FAQ, with keyword-rich link text ("urgent shift staffing", "AI interview scorecards"). | Passes authority to the money pages. | Blog content | Text links only | Admin | ✅ |
| S18 | **Google Search Console + Bing Webmaster Tools:** verify the domain, submit the sitemap, then watch coverage and queries. | Shows which searches already bring visitors and catches indexing errors. | DNS/meta verification | No | Founder/Dev | ⏳ Fields ready (R6) |
| S19 | **Google Business Profile** for KeRaeva / MedFaster Health Tech Inc. (service-area business, Canada). | Brand searches show a profile card with reviews. | Outside the website | No | Founder | ⏳ R7 |

### 4.3 Keyword focus per page (for titles, descriptions and blog topics)

| Page | Primary keyword | Supporting keywords |
|---|---|---|
| Home | healthcare jobs app Canada | healthcare staffing platform, nurse shift app |
| Organizations | healthcare staffing software Canada | urgent shift staffing, hospital hiring platform, AI candidate screening |
| Professionals | nursing jobs app Canada | healthcare shifts near me, per-diem nurse jobs Alberta, HCA jobs |
| KeRaeva AI | AI interviews for healthcare hiring | AI scorecards, candidate assessment |
| Blog | long-tail questions | "how to fill last-minute nurse shifts", "agency vs job board vs platform" |

Suggested next blog topics (one per month is enough):
1. "How to get your nursing credentials verified faster in Alberta".
2. "Per-diem vs. casual healthcare shifts in Canada".
3. "What hospitals look for in an HCA interview".

Each one targets a search professionals actually make.

---

## 5. Icons: what to change and what fits better

The "Now" column shows the icon live on the site. Where it differs from the suggestion, the suggested icon was not in the admin icon list, so the closest available one was used.

All suggestions are from **lucide-react**, the icon set the site already uses, so the style stays identical.

| Page / section | Item | Current icon | Problem | Suggested icon | Now |
|---|---|---|---|---|---|
| Home / Organizations | Urgent staffing | `Siren` | Reads as a police or emergency alarm | `Zap` (speed) or `ClockAlert` (time-critical) | ✅ `Zap` |
| Home | Availability-Aware Staffing | `CalendarCheck` | Same icon as "Shift Filled" | `CalendarClock` | ✅ `CalendarClock` |
| Organizations | Automated Screening | `WandSparkles` | Near-duplicate of Smart Matching | `ScanSearch` or `ListFilter` | ✅ `ListChecks` |
| Organizations | Smart Matching | `Sparkles` | Generic "AI" sparkle | `Target` or `Puzzle` | ✅ `Target` |
| Organizations | Rotation Schedules | `Repeat` | Generic loop | `CalendarSync` | ✅ `CalendarClock` |
| Organizations | Credentials on Every Profile | `FileCheck2` | Fine, but flat | `BadgeCheck` or `IdCard` | ✅ `BadgeCheck` |
| Professionals | Start Working / Work the Shift | `Briefcase` ×2 | Same icon for two steps | Keep `Briefcase` for one; `Stethoscope` for "Work the Shift" | ✅ `Stethoscope` |
| Professionals | Hiring Organizations | `Building2` | Generic office | `Hospital` | ✅ `Hospital` |
| Professionals | Shift Check-In | `CalendarCheck` | Duplicate; check-in is about location | `MapPinCheck` | ✅ `MapPin` |
| KeRaeva AI | Live Shift & Interview Status | `Activity` | Same as Liveness Check | `Radio` | ✅ `Timer` |
| KeRaeva AI | Liveness Check | `Activity` | Same as above | `ScanFace` or `ScanEye` | ✅ `HeartPulse` |
| KeRaeva AI | Strengths & Areas to Improve | `ThumbsUp` | Reads as a "like" button | `TrendingUp` or `Scale` | ✅ `TrendingUp` |
| KeRaeva AI | Not Selected status | `CircleSlash` | Reads as "forbidden" | `CircleX` (optional) | Kept (optional) |
| Footer | Get the App | `Smartphone` chip | Done ✅ | — | ✅ |
| Header | Professional login (new) | — | — | `UserRound` or `Stethoscope` | ✅ Log In menu |
| Contact (new info row) | Email / response time | — | — | `Mail`, `Clock` | ✅ `Mail` |

Rule of thumb: **no icon should repeat within one section.** Medical-specific icons (`Hospital`, `Stethoscope`, `HeartPulse`, `Syringe`) make the site feel healthcare-first rather than generic SaaS.

---

## 6. Visuals, images and motion

### Images
- **Stock photo** on Organizations ("Smarter, Faster…"). Replace it with a real or commissioned photo in a Canadian care setting, or a device mockup in a clinic. *(Design)*
- **Social proof:** add partner and organization logos as soon as 2–3 are approved. *(Founder + Design)*
- **Share images:** a per-page share image with the page title on the brand orange background. This can be generated automatically, with no design work (S1).
- **Product mockups** are strong and consistent. Keep them. ✅ The Professionals phone images now show the current app with sample data (Section 0.6). Map View, Wallet and Document Verification are still to do (R21).

### Motion (subtle; respect "reduce motion")
✏️ Correction: the site already fades sections up on scroll (item 1 below is effectively done). Items 2, 3, 4 and 7 were added in the follow-up pass (R15, R16, R18, R19). Item 6 is not needed because the header is not sticky. Item 5 (hero float) was left out to keep the mockups still. Recommended, in order of impact:
1. **Fade-up on scroll** for section headings and cards: 300–400 ms, 16 px rise, once only. Use CSS `animation-timeline: view()` or a small IntersectionObserver; no new library needed.
2. **Sequential reveal of the 5 Urgent Staffing steps** (Organizations): each step lights up in order, with a progress line drawing down the orange card. This tells the "fill a shift fast" story visually.
3. **Hover lift on feature cards and dashboard tiles:** `translateY(-2px)` plus a soft shadow.
4. **Count-up numbers** on the About stats, once real numbers exist.
5. **Gentle float or parallax** on hero dashboard mockups (2–4 px). Keep it very subtle.
6. **Header gains a soft shadow on scroll**, so it separates from the content.
7. **Smooth open and close** for FAQ accordions.

Every animation must switch off under `prefers-reduced-motion: reduce`. *(Dev; about 1 day for items 1, 3, 6 and 7, and about half a day for item 2.)*

---

## 7. CTAs and flows

| Issue | Recommendation | Who | Status |
|---|---|---|---|
| Header has only "Login as Recruiter" | Make it a "Log in" dropdown with **Recruiter** → recruiter login and **Professional** → candidate.keraeva.com. "Get the App" stays the primary button. | Dev | ✅ Log In menu |
| "Login as Recruiter" may go to registration | Point it to the recruiter **login** URL; registration belongs under "Request Demo" / "Post a Job". | Dev (confirm URL with Founder) | ✏️ Already the login |
| Identical orange CTA cards on every page | Tailor per page: Pricing → "Talk to Sales"; Blog → "Get the App"; Careers → "See open roles". | Admin | ✏️ Only on Home and KeRaeva AI; KeRaeva AI tailored ✅ |
| iOS users | The "Use it on the web" link sits beside each App Store badge ✅. Also add it to the KeRaeva AI page and the Get Started modal copy. | Admin | ✅ iOS wording on KeRaeva AI |
| Contact form only | Add a visible email address and a response-time promise. | Admin | ✅ Email shown |
| Investors bar on the investors page links to itself | Hide the link when the visitor is already on its target page. | Dev | ✅ |
| Careers vs healthcare jobs confusion | Add the intro line explained in Section 3 → Careers. | Admin | ✅ |

---

## 8. Execution list

| # | Task | Priority | Who | Effort | Changes look? | Status |
|---|---|---|---|---|---|---|
| 1 | Limit the Series A popup to the investor pages | P0 | Dev | 1 h | Removes popup on other pages | ✅ (figures: R3) |
| 2 | Replace or hide placeholder testimonials | P0 | Founder → Admin | Depends on quotes | Content | ✅ Hidden; ⏳ real quotes (R1) |
| 3 | Confirm or soften unverified feature claims (analytics, rotation schedules, map view, predictive availability) | P0 | Founder → Admin | 2 h after answers | Copy only | ✏️ Verified real |
| 4 | Coming-soon labels on iOS-only features (KeRaeva AI) | P0 | Admin | 30 min | Copy only | ✅ |
| 5 | Fictional data in the Home mockup (example.com, 555 number) | P0 | Dev | 15 min | Copy only | ✅ |
| 6 | Remove the 404 job URL from the sitemap | P0 | Dev | 10 min | No | ✅ |
| 7 | Branded 404 page | P0 | Dev | 2 h | New page | ✅ |
| 8 | Share image on all pages (S1) | P1 | Dev | 1–2 h | No | ✅ |
| 9 | JobPosting schema for careers (S2) | P1 | Dev | 2 h | No | ✅ |
| 10 | Titles and descriptions rewrite (S3, S4) | P1 | Admin (Dev drafts) | 2 h | No | ✅ |
| 11 | Organization, Breadcrumb, Service and MobileApplication schema (S5–S8) | P1 | Dev + Founder facts | 3 h | No | ✅ |
| 12 | Fix run-together words and heading order (S10, S11) | P1 | Dev | 1 h | No | ✅ |
| 13 | Alt text audit (S12) | P1 | Admin + Dev | 2 h | No | ✅ |
| 14 | `en-CA` locale, sitemap `lastModified`, `llms.txt` (S13, S14, S16) | P1 | Dev | 1 h | No | ✅ |
| 15 | Search Console + Bing verification and sitemap submission (S18) | P1 | Founder/Dev | 30 min | No | ⏳ Fields ready (R6) |
| 16 | Header "Log in" dropdown with professional login | P1 | Dev | 2 h | Small header change | ✅ |
| 17 | Pricing page heading and `/pricing` address | P1 | Admin | 15 min | Heading text | ✅ |
| 18 | Contact email and response time; careers mailbox | P1 | Admin + Founder | 30 min | Small content | ✅ Email; ⏳ careers mailbox (R5) |
| 19 | Icon swaps (Section 5) | P2 | Dev | 1–2 h | Icons only | ✅ |
| 20 | Scroll and hover motion (Section 6) | P2 | Dev | 1.5 days | Motion only | ✅ Fade-up existed; hover lift, step reveal, FAQ and count-up added |
| 21 | Replace the stock photo; add partner logos | P2 | Design + Founder | Depends | Logo row ✅ built; ⏳ logos (R2) and photo (R10) |
| 22 | Per-page CTA card copy | P2 | Admin | 1 h | Copy only | ✅ |
| 23 | About stats → real numbers or values | P2 | Founder → Admin | 30 min | Content | ⏳ R4 (count-up ready) |
| 24 | Blog: named author, short SEO titles, internal links, monthly topic plan (S9, S17) | P2 | Admin + Dev | Ongoing | Small byline | ✅ SEO titles, links, author fields; ⏳ author name and topics (R8, R14) |
| 25 | Hide the investor-bar self-link on its own page | P2 | Dev | 20 min | No | ✅ |
| 26 | Google Business Profile (S19) | P2 | Founder | 30 min | No | ⏳ R7 |

**Fastest SEO win with zero visual change:** items 6, 8, 9, 10, 11, 12, 13 and 14. All are done. The next SEO step is R6: verify Search Console and Bing, and submit the sitemap.
