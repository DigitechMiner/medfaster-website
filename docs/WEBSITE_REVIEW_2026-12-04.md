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

## 0. Status after the fix pass (4 December 2026)

Most items below have been implemented. Code changes are listed in the commit. Content changes reach the live site through the data migration `cms/migrations/20261203_195500_review_content_fixes.ts`. That migration only changes text that still has its original value, so admin edits are kept.

**Corrections to this review:**
- **Rotation Schedules and Map View are verified features.** The refresh audit found them in the Candidate App code, so that copy stays.
- **Recruiter analytics appear in the real dashboard screenshots**, so "Data-Driven Hiring" stays.
- **The site already has scroll-reveal motion** (`components/global/scroll-reveal.tsx`). Sections fade and rise, and cards stagger in. "No motion" was wrong.
- **Pricing does show plans** ("Free" and "Custom"). Only the word "Transparent" was off.
- **"Login as Recruiter" already went to the recruiter login**, not registration.

**Done:**
- **Popup:** the Series A pop-up shows on `/about` only.
  - New admin field: Pages → Pop-ups → Series A → Show On Pages.
- **Testimonials:** the 7 sample testimonials are hidden (Content → Testimonials → "Visible on the site"). The sections disappear until real quotes are switched on.
- **Mock-up data:** the home and professionals card now shows `noah.liam@example.com` and `+1 555 010 0123`.
- **Sitemap:** the 404 job URL is removed.
- **404 page:** a branded page, editable under Pages → Page Not Found (404).
- **KeRaeva AI:** iPhone-only features are worded as "coming in the iOS app".
- **Share image:** now on every page.
- **Structured data:**
  - Organization, with social profiles, description and contact point;
  - MobileApplication on Home;
  - Service on Organizations and Professionals;
  - JobPosting on each job page, for Google for Jobs;
  - BreadcrumbList on job and blog pages;
  - a named-author Person on blog posts.
- **Search results:**
  - titles of 60 characters or fewer and descriptions of 130–160, for 9 pages;
  - a short SEO title field on blog posts, filled for the 6 live posts.
- **Page text and accessibility:**
  - joined words fixed ("GoalsMeet", "Talk" and others);
  - heading order fixed;
  - blog images use their media-library alt text.
- **Locale:** `lang="en-CA"`.
- **AI assistants:** `/llms.txt` is live, editable under Site Settings → SEO → AI Assistant Summary.
- **Search engine verification:** Google and Bing code fields added (Settings → Tracking & Analytics → Site Verification).
- **Pricing address:** Pricing now lives at `/pricing`; `/subscriptions` redirects there.
- **Header:** "Log In" menu with Recruiter Login and Professional Login (Header & Footer → Header → Login Links).
- **Contact:** the Contact page shows the support email.
- **Careers:** the intro explains company jobs vs healthcare shifts, and adds a "Find Healthcare Jobs" link.
- **Announcement bar:** it no longer links to the page you are already on.
- **Icons:** all swaps from Section 5, using icons already in the admin icon list.
- **Copy:** "Healthcare Career App" capitalised; pricing heading changed to "Simple, Flexible Pricing".

**Still needs the founders (no code can do it):**
- real testimonials with permission, and partner logos;
- a replacement for the stock photo on Organizations;
- real numbers for the About stats;
- a careers mailbox;
- the Google/Bing verification codes and sitemap submission;
- a Google Business Profile;
- a named blog author;
- tailored copy for the closing CTA cards on each page (all editable in the admin).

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

Fix those first. After that, the best value comes from changes visitors never see:
- structured data;
- share images;
- titles and descriptions;
- job-posting markup.

The SEO section below is built entirely from those invisible changes. **Nothing in Section 4 changes the current look of the website.**

Motion: sections already fade up on scroll (see the corrections in Section 0).

---

## 2. P0: fix before promoting the site

| # | Issue | Where | Fix | Who |
|---|---|---|---|---|
| 1 | **The "Our Series A Is Open" popup shows on the Home page after scrolling.** It shows hospitals and clinicians "Raising CAD 500k / Valuation CAD 5M". This is the same concern as the LinkedIn feedback, which we already applied to the announcement bar. | Root layout (`currentRound` popup) | Show it only on `/investors` and `/investors-deck`, using the same page-targeting rule as the announcement bar. Also confirm the figures are approved for public display. | Dev + Founder |
| 2 | **Testimonials are placeholders.** "Sarah M." and "David L." are not real, and one quote praises a "map view" feature that has not been verified. | `lib/constants.ts:111-123` (fallback); Home, Organizations, Professionals | Replace them with real, permission-backed quotes in Admin → Testimonials, or hide the section until real ones exist. | Founder + Admin |
| 3 | **Unverified feature claims.** Examples: "Make Data-Driven Hiring Decisions", hiring analytics, "Rotation Schedules", "Map View", "Predictive availability". The refresh audit marks all of these UNKNOWN. | Organizations, Professionals | Have the product team confirm each claim. Soften the wording or remove anything not live. | Founder → Admin |
| 4 | **The KeRaeva AI page sells iPhone features** (Siri, Spotlight, widgets) while the iOS app is not published. | `/keraeva-ai` | Label them "Coming soon on iOS", or lead with Android and web features. | Admin |
| 5 | **Realistic-looking personal data in a mockup.** The Home verified-card shows `noahliamdoc@gmail.com` and `+1 123 123 1213`. A gmail address can belong to a real person. | Home verified-card mock | Use `alex.chen@example.com` and a `555` number. | Dev/Design |
| 6 | **The sitemap lists a page that returns 404.** | `/careers/community-disability-support-worker-calgary` in `lib/seo/site.ts` (PUBLIC_ROUTES, line 16) | Remove it from the static list. Careers jobs are already added dynamically. | Dev |
| 7 | **There is no branded 404 page.** Broken links show the default Next.js page. | `app/(frontend)/not-found.tsx` is missing | Add a 404 page in the site style, with links to Home, Professionals, Organizations and Support. | Dev |

---

## 3. Page-by-page findings

### Home
- **Copy:**
  - "Your All-in-One Healthcare career App": capitalise consistently ("Career").
  - The "iOS is coming soon" copy is fine. Pair it everywhere with the new "Use it on the web" link (already done on the badges).
- **Words run together.** Headings with line breaks join words in the page text that Google and screen readers read: "Career GoalsMeet", "Verified Score.Get Hired". The look is fine; the underlying text is not. *(Dev: render a space before each `<br/>`.)*
- **Icon duplication:**
  - "Availability-Aware Staffing" uses the same calendar-check icon as "Shift Filled".
  - "Urgent" uses a siren, which reads as an emergency or police alarm.
  - Suggested replacements are in Section 5.
- **Investor messaging.** The popup must go (P0 #1). The announcement bar is already limited to investor pages ✅.

### Medical Organizations
- **Hero:**
  - Strong headline. The two CTAs ("Request Demo", "Post a Job") are good.
  - The description runs to 196 characters; trim it to 150–160 for search results.
- **Stock photo.** "Smarter, Faster, and More Reliable Hiring" uses a generic stock photo (a woman with a tablet). Replace it with a real Canadian care setting, or the product on a device in a clinic. *(Design)*
- **Urgent Staffing steps.** The 5-step flow is clear. It is the best candidate for a step-by-step reveal animation (Section 6).
- **"Built for Healthcare Staffing" grid:**
  - Two icons are near-duplicates (Automated Screening wand vs Smart Matching sparkles).
  - "Rotation Schedules" uses a generic repeat icon.
  - See Section 5.
- **Unverified claims.** Analytics, "data-driven hiring" and rotation schedules need confirming (P0 #3).
- **Social proof.** There are no partner logos or organization quotes. Even "Trusted by early partners in Alberta" with 2–3 approved logos would raise trust a lot. *(Founder)*

### Medical Professionals
- **Heading order.** An h3 appears before the first h2. Fix the hierarchy (invisible change).
- **Icons:**
  - "Start Working" and "Work the Shift" both use a briefcase.
  - "Hiring Organizations" uses a generic building.
  - "Shift Check-In" duplicates the calendar icon.
  - See Section 5.
- **"Map View"** is an unverified feature (P0 #3).
- **Login path.** The header only offers "Login as Recruiter". Professionals have no visible way back in. Add "Professional login" pointing to candidate.keraeva.com (Section 7).

### KeRaeva AI
- **iOS features** need coming-soon labels (P0 #4).
- **Duplicate icons:**
  - "Live Shift & Interview Status" and "Liveness Check" both use the activity icon.
  - "Strengths & Areas to Improve" uses a thumbs-up, which reads as a "like" button.
- **Description** runs to 196 characters; trim it.

### About
- **Run-together text.** "AboutKeRaeva" joins in the page text.
- **Stat row.** "1 Platform / AI / Canada" are labels, not statistics. Either replace them with real numbers (for example professionals signed up, organizations onboarded, shifts posted), or turn the row into "Our values" chips. *(Founder for numbers; Admin)*
- **Journey timeline.** Keep the original 2021–2028 journey as it is (agreed earlier).

### Careers
- **Mixed content.** Company jobs at KeRaeva are mixed with the "find healthcare jobs" CTA, which confuses applicants. Add a one-line intro: "Jobs at KeRaeva. Looking for healthcare shifts? Download the app →".
- **Contact address.** The page uses `support@`. Use `careers@` (or `hr@`) if that mailbox exists. *(Founder)*
- **No job-posting markup.** Google for Jobs cannot pick up these roles (Section 4).

### Pricing (`/subscriptions`)
- **Heading.** "Simple, Transparent Pricing" appears with no prices shown. Rename it to "Plans for Every Team", or add "Contact us for pricing" under the heading. *(Admin)*
- **URL.** The address `/subscriptions` does not match the "Pricing" label. Set the page address to `pricing` in Admin; the old URL redirects automatically. *(Admin)*
- **Page title.** "Pricing | KeRaeva" is 17 characters; expand it (Section 4).

### Contact (`/contact-us`)
- **Run-together text.** "Got a Question?Let's Talk" joins in the page text.
- **No visible email or phone.** Some visitors, especially hospitals, will not use a form. Show `hello@` / `support@` and a response-time note ("We reply within 1 business day"). *(Admin)*

### Support
- **Working well.** The FAQ already has FAQ structured data ✅.
- **Page title.** "Support | KeRaeva" is too short; expand it (Section 4).

### Blog
- **Long titles.** Post titles are 72–105 characters, so Google truncates them. Keep the on-page H1, and set a shorter SEO title of 60 characters or fewer for each post.
- **Missing alt text.** 6 of the 10 images on `/blog` have empty alt text. Give cover images descriptive alt text.
- **Author.** Posts are authored by "KeRaeva" (an organization). A named author with a short bio, such as a founder or a nurse advisor, is a strong trust signal for health-related content.
- **Internal links.** Each post should link to the matching product page (for example the urgent-shifts post → Organizations "Urgent Staffing").

### Investors (`/investors-deck`)
- **Legal notice.** The Important Notice is live ✅.
- **Self-link.** On this page, the announcement bar links to the page itself. Hide the link (or the bar) when the visitor is already on the target page. *(Dev)*
- **Description.** "Interested in Investing?Let's Talk" joins in the page text.

### Header and footer
- **Header:**
  - Only "Login as Recruiter" is offered. Add a professional login (Section 7).
  - Check that "Login as Recruiter" opens the recruiter **login** and not only the registration page. The code currently routes to `recruiterRegistrationUrl`.
- **Footer.** The recent rearrangement (social icons, credit line, cookie link) is done ✅.

### Site-wide
- **Repeated CTA cards.** The same two large orange CTA cards appear at the bottom of every page. Tailor the copy per page (for example Pricing: "Talk to sales"; Blog: "Get the app"), or keep only one card on content pages.

---

## 4. SEO: improvements with **no change to how the site looks**

Everything below lives in page metadata, structured data or server files. Visitors see exactly the same site; Google, LinkedIn, WhatsApp and AI search tools see much richer information.

### 4.1 What is already good ✅
- `robots.txt` and `sitemap.xml` exist and are correct, apart from the 404 job URL.
- Every page has a canonical URL, a single H1, `twitter:card` tags and `lang="en"`.
- Home has Organization, WebSite and SoftwareApplication structured data.
- Blog posts have BlogPosting markup; Support has FAQPage markup.

### 4.2 What to add

| # | Improvement | Why it matters | Where | Visible? | Who |
|---|---|---|---|---|---|
| S1 | **Share image on every page.** About, Blog, Careers, Contact, Pricing, Support, Investors and the legal pages have no `og:image`. Add the default `/opengraph-image` to the root metadata, and optionally a per-page variant with the page title. | Links shared on LinkedIn, WhatsApp or Slack currently show no preview card for these pages, and LinkedIn is the main channel for this audience. | `app/(frontend)/layout.tsx` metadata, `lib/seo/site.ts` | No | Dev |
| S2 | **JobPosting structured data** on each careers job page: title, location, employment type, date posted, valid through, salary if known. | Roles become eligible for **Google for Jobs**, the job panel at the top of search results. This is the single biggest free traffic win for a hiring company. | `app/(frontend)/careers/[slug]/page.tsx` | No | Dev |
| S3 | **Titles of 60 characters or fewer.** Current lengths: Organizations, Professionals and KeRaeva AI 73–79 (cut off in Google); Pricing and Support only 17 (wasted space). Example: "Pricing for Healthcare Hiring Teams \| KeRaeva". | Google shows about 60 characters. Better titles mean more clicks at the same ranking. | Admin → each page's SEO fields | No | Admin (Dev provides the list) |
| S4 | **Descriptions of 150–160 characters.** Trim KeRaeva AI and Organizations (196); widen Contact (96). Include the main keyword and "Canada". | Search snippets stay readable and keyword-matched. | Admin → SEO fields | No | Admin |
| S5 | **BreadcrumbList structured data** on inner pages (Home › Blog › Post, Home › Careers › Role). | Google shows the breadcrumb path instead of a raw URL. | Shared `json-ld` component | No | Dev |
| S6 | **Service / Product schema** on Organizations and Professionals, with `areaServed: Canada`, `audience` (hospitals, clinics, nurses) and `provider` linked to the Organization. | Helps Google and AI assistants understand who the product is for. | Organizations and Professionals pages | No | Dev |
| S7 | **Richer Organization schema:** `logo`, `sameAs` (LinkedIn, Instagram, X, Facebook, YouTube), `contactPoint` (support email, area served CA), legal name "MedFaster Health Tech Inc.", founding date. | Feeds the Google knowledge panel and ties the social profiles to the brand. | `components/global/json-ld.tsx` | No | Dev + Founder (facts) |
| S8 | **MobileApplication schema** for the Android app (with the Play Store URL, operating system and category `MedicalApplication`/`BusinessApplication`), and later iOS. | Lets the app show as an app result for brand searches. | Home and Professionals pages | No | Dev |
| S9 | **Blog author as a Person**, plus `dateModified` and an `image` in BlogPosting. | Health-related content is judged on expertise. Named authors help rankings. | `blog/[slug]/page.tsx` + Admin author field | No (or a tiny byline) | Dev + Admin |
| S10 | **Fix run-together words** (`Career GoalsMeet`, `AboutKeRaeva`, `Question?Let's Talk`, `Investing?Let's Talk`, `Score.Get Hired`). Line breaks render without a space in the page text. | Google indexes "GoalsMeet" as one word. Screen readers misread it too. | Shared heading/line-break rendering | No | Dev |
| S11 | **Heading hierarchy:** no h3 before an h2 (Professionals). Keep exactly one h1 per page (already true). | Clean outline for search engines and accessibility. | Professionals page section | No (same styles, different tag) | Dev |
| S12 | **Alt text for every meaningful image.** Empty alt counts: Blog 6/10, Home 3/12, Organizations 3/16, About 1/7, Careers 1/5. Decorative images can stay empty; product screenshots and cover images need descriptions such as "KeRaeva recruiter dashboard showing candidate pipeline". | Image search traffic and accessibility. | Admin media alt fields + mockup components | No | Admin + Dev |
| S13 | **`lang="en-CA"`** instead of `en`, plus `og:locale = en_CA`. | Signals that the site targets Canadian searchers. | Root layout | No | Dev |
| S14 | **Sitemap hygiene:** remove the 404 job URL (P0 #6); add `lastModified` from CMS `updatedAt` for pages and posts. | Google re-crawls changed pages sooner. | `app/sitemap.ts`, `lib/seo/site.ts` | No | Dev |
| S15 | **Pricing URL alias:** set the page address to `/pricing`; the old `/subscriptions` redirects with a 308. | "keraeva pricing" matches the URL; no broken links. | Admin → Pricing → page address | No (URL only) | Admin |
| S16 | **`llms.txt`** (currently 404): a short plain-text summary of KeRaeva, its audiences and key page links. | AI assistants (ChatGPT, Perplexity, Claude) increasingly read it when answering "best healthcare staffing app in Canada". | `public/llms.txt` or a route | No | Dev |
| S17 | **Internal linking** from every blog post to 1–2 product pages and the Support FAQ, with keyword-rich link text ("urgent shift staffing", "AI interview scorecards"). | Passes authority to the money pages. | Blog content | Text links only | Admin |
| S18 | **Google Search Console + Bing Webmaster Tools:** verify the domain, submit the sitemap, then watch coverage and queries. | Shows which searches already bring visitors and catches indexing errors. | DNS/meta verification | No | Founder/Dev |
| S19 | **Google Business Profile** for KeRaeva / MedFaster Health Tech Inc. (service-area business, Canada). | Brand searches show a profile card with reviews. | Outside the website | No | Founder |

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

All suggestions are from **lucide-react**, the icon set the site already uses, so the style stays identical.

| Page / section | Item | Current icon | Problem | Suggested icon |
|---|---|---|---|---|
| Home / Organizations | Urgent staffing | `Siren` | Reads as a police or emergency alarm | `Zap` (speed) or `ClockAlert` (time-critical) |
| Home | Availability-Aware Staffing | `CalendarCheck` | Same icon as "Shift Filled" | `CalendarClock` |
| Organizations | Automated Screening | `WandSparkles` | Near-duplicate of Smart Matching | `ScanSearch` or `ListFilter` |
| Organizations | Smart Matching | `Sparkles` | Generic "AI" sparkle | `Target` or `Puzzle` |
| Organizations | Rotation Schedules | `Repeat` | Generic loop | `CalendarSync` |
| Organizations | Credentials on Every Profile | `FileCheck2` | Fine, but flat | `BadgeCheck` or `IdCard` |
| Professionals | Start Working / Work the Shift | `Briefcase` ×2 | Same icon for two steps | Keep `Briefcase` for one; `Stethoscope` for "Work the Shift" |
| Professionals | Hiring Organizations | `Building2` | Generic office | `Hospital` |
| Professionals | Shift Check-In | `CalendarCheck` | Duplicate; check-in is about location | `MapPinCheck` |
| KeRaeva AI | Live Shift & Interview Status | `Activity` | Same as Liveness Check | `Radio` |
| KeRaeva AI | Liveness Check | `Activity` | Same as above | `ScanFace` or `ScanEye` |
| KeRaeva AI | Strengths & Areas to Improve | `ThumbsUp` | Reads as a "like" button | `TrendingUp` or `Scale` |
| KeRaeva AI | Not Selected status | `CircleSlash` | Reads as "forbidden" | `CircleX` (optional) |
| Footer | Get the App | `Smartphone` chip | Done ✅ | — |
| Header | Professional login (new) | — | — | `UserRound` or `Stethoscope` |
| Contact (new info row) | Email / response time | — | — | `Mail`, `Clock` |

Rule of thumb: **no icon should repeat within one section.** Medical-specific icons (`Hospital`, `Stethoscope`, `HeartPulse`, `Syringe`) make the site feel healthcare-first rather than generic SaaS.

---

## 6. Visuals, images and motion

### Images
- **Stock photo** on Organizations ("Smarter, Faster…"). Replace it with a real or commissioned photo in a Canadian care setting, or a device mockup in a clinic. *(Design)*
- **Social proof:** add partner and organization logos as soon as 2–3 are approved. *(Founder + Design)*
- **Share images:** a per-page share image with the page title on the brand orange background. This can be generated automatically, with no design work (S1).
- **Product mockups** are strong and consistent. Keep them.

### Motion (subtle; respect "reduce motion")
The site currently has no scroll animation. Recommended, in order of impact:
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

| Issue | Recommendation | Who |
|---|---|---|
| Header has only "Login as Recruiter" | Make it a "Log in" dropdown with **Recruiter** → recruiter login and **Professional** → candidate.keraeva.com. "Get the App" stays the primary button. | Dev |
| "Login as Recruiter" may go to registration | Point it to the recruiter **login** URL; registration belongs under "Request Demo" / "Post a Job". | Dev (confirm URL with Founder) |
| Identical orange CTA cards on every page | Tailor per page: Pricing → "Talk to Sales"; Blog → "Get the App"; Careers → "See open roles". | Admin |
| iOS users | The "Use it on the web" link sits beside each App Store badge ✅. Also add it to the KeRaeva AI page and the Get Started modal copy. | Admin |
| Contact form only | Add a visible email address and a response-time promise. | Admin |
| Investors bar on the investors page links to itself | Hide the link when the visitor is already on its target page. | Dev |
| Careers vs healthcare jobs confusion | Add the intro line explained in Section 3 → Careers. | Admin |

---

## 8. Execution list

| # | Task | Priority | Who | Effort | Changes look? |
|---|---|---|---|---|---|
| 1 | Limit the Series A popup to the investor pages | P0 | Dev | 1 h | Removes popup on other pages |
| 2 | Replace or hide placeholder testimonials | P0 | Founder → Admin | Depends on quotes | Content |
| 3 | Confirm or soften unverified feature claims (analytics, rotation schedules, map view, predictive availability) | P0 | Founder → Admin | 2 h after answers | Copy only |
| 4 | Coming-soon labels on iOS-only features (KeRaeva AI) | P0 | Admin | 30 min | Copy only |
| 5 | Fictional data in the Home mockup (example.com, 555 number) | P0 | Dev | 15 min | Copy only |
| 6 | Remove the 404 job URL from the sitemap | P0 | Dev | 10 min | No |
| 7 | Branded 404 page | P0 | Dev | 2 h | New page |
| 8 | Share image on all pages (S1) | P1 | Dev | 1–2 h | No |
| 9 | JobPosting schema for careers (S2) | P1 | Dev | 2 h | No |
| 10 | Titles and descriptions rewrite (S3, S4) | P1 | Admin (Dev drafts) | 2 h | No |
| 11 | Organization, Breadcrumb, Service and MobileApplication schema (S5–S8) | P1 | Dev + Founder facts | 3 h | No |
| 12 | Fix run-together words and heading order (S10, S11) | P1 | Dev | 1 h | No |
| 13 | Alt text audit (S12) | P1 | Admin + Dev | 2 h | No |
| 14 | `en-CA` locale, sitemap `lastModified`, `llms.txt` (S13, S14, S16) | P1 | Dev | 1 h | No |
| 15 | Search Console + Bing verification and sitemap submission (S18) | P1 | Founder/Dev | 30 min | No |
| 16 | Header "Log in" dropdown with professional login | P1 | Dev | 2 h | Small header change |
| 17 | Pricing page heading and `/pricing` address | P1 | Admin | 15 min | Heading text |
| 18 | Contact email and response time; careers mailbox | P1 | Admin + Founder | 30 min | Small content |
| 19 | Icon swaps (Section 5) | P2 | Dev | 1–2 h | Icons only |
| 20 | Scroll and hover motion (Section 6) | P2 | Dev | 1.5 days | Motion only |
| 21 | Replace the stock photo; add partner logos | P2 | Design + Founder | Depends | Images |
| 22 | Per-page CTA card copy | P2 | Admin | 1 h | Copy only |
| 23 | About stats → real numbers or values | P2 | Founder → Admin | 30 min | Content |
| 24 | Blog: named author, short SEO titles, internal links, monthly topic plan (S9, S17) | P2 | Admin + Dev | Ongoing | Small byline |
| 25 | Hide the investor-bar self-link on its own page | P2 | Dev | 20 min | No |
| 26 | Google Business Profile (S19) | P2 | Founder | 30 min | No |

**Fastest SEO win with zero visual change:** items 6, 8, 9, 10, 11, 12, 13 and 14. That is about one day of developer time plus two hours in the admin.
