// Site-wide settings. These defaults are used until they are changed in the
// admin panel (Settings → Site Settings), and when the CMS is not configured.
export const SITE_DEFAULTS = {
  contact: {
    email: "support@keraeva.com",
    phone: "(403) 919-6824",
    location: "KeRaeva Canada Head Office",
  },
  apps: {
    googlePlayUrl: "https://play.google.com/store/apps/details?id=com.keraeva",
    appStoreUrl: "https://apps.apple.com/ca/app/keraeva-healthcare-jobs/id6763727004",
    iosComingSoonLabel: "Coming soon on iOS",
    // Candidate web app, linked under the App Store badge only while no App Store link is set
    candidateWebUrl: "https://candidate.keraeva.com",
    candidateWebLabel: "Use it on the web",
    recruiterRegistrationUrl: "https://recruiter.keraeva.com/registration",
  },
  social: {
    linkedinUrl: "",
    facebookUrl: "",
    instagramUrl: "",
  },
  pages: {
    showOurTeamPage: false,
  },
  company: {
    legalName: "MedFaster Health Tech Inc.",
    // When the company was founded (April 2025), for Google's company details (empty = left out)
    foundingDate: "2025-04",
  },
  // What search engines and AI assistants read about KeRaeva (not shown on the pages)
  seo: {
    organizationDescription:
      "KeRaeva is an AI-powered healthcare workforce platform in Canada that connects healthcare organizations and professionals for hiring, urgent shift staffing, AI interviews and shift management.",
    aiSummary: `# KeRaeva

> KeRaeva is an AI-powered healthcare workforce platform in Canada. Healthcare organizations (hospitals, clinics and care organizations) use it to hire and fill urgent shifts; healthcare professionals (such as nurses and allied health workers) use the KeRaeva app to find jobs and shifts, get verified and get paid. KeRaeva is operated by MedFaster Health Tech Inc.

## For healthcare organizations
- [Healthcare Organizations](https://keraeva.com/medical-organizations): job and shift posting, urgent staffing, AI-ranked candidates, AI interview scorecards, candidate pipeline, calendar and hiring dashboard
- [Pricing](https://keraeva.com/pricing): pricing tailored to each organization's hiring and staffing needs

## For healthcare professionals
- [Healthcare Professionals](https://keraeva.com/medical-professionals): free app for verified profiles, AI interviews, recommended jobs, urgent shifts, shift check-in and wallet payouts
- The app is on Google Play (https://play.google.com/store/apps/details?id=com.keraeva) and the App Store (https://apps.apple.com/ca/app/keraeva-healthcare-jobs/id6763727004)

## AI
- [KeRaeva AI](https://keraeva.com/keraeva-ai): AI resume parsing, structured AI voice interviews with identity and liveness checks, scorecards and matching. AI assists; hiring decisions are made by people.

## Company
- [About](https://keraeva.com/about)
- [Blog](https://keraeva.com/blog)
- [Support and FAQs](https://keraeva.com/support)
- [Contact](https://keraeva.com/contact-us): support@keraeva.com
`,
  },
  // Messages shared by every form on the website (shown when a form can't be sent)
  forms: {
    invalidEmailMessage: "Please enter a valid email address.",
    missingFieldsMessage: "Missing required fields: {fields}",
    sendFailedMessage: "Something went wrong. Please try again or email support@keraeva.com.",
    notConnectedMessage: "This form isn't connected yet. Please email support@keraeva.com.",
    networkErrorMessage: "Network error. Please check your connection and try again.",
  },
  // Logos and brand images used across the site. Each keeps the built-in file
  // until a new image is uploaded here. SVG and ICO files are stored as they are.
  branding: {
    logo: "/images/ui/KeRaeva-logo.svg",
    whiteLogo: "/images/company/white-logo.svg",
    faviconImage: "/favicon.ico",
    shareImage: "/opengraph-image",
    appQrCodeImage: "/images/ui/qr-google-play.png",
    placeholderImage: "/images/ui/logo-mark-gray.svg",
  },
};

// Absolute URL for brand images used outside the page (structured data, share cards)
export function absoluteUrl(path: string, siteUrl: string) {
  return /^https?:\/\//.test(path) ? path : `${siteUrl}${path.startsWith("/") ? "" : "/"}${path}`;
}

export type SiteSettings = typeof SITE_DEFAULTS;
