// Website header and footer. These defaults are what the site shows until they
// are edited in the admin panel (Pages → Header & Footer); the admin form is built from them.
// Links can be a page (/about), a full URL, or #get-app, #get-started,
// #request-demo or #start-hiring to open the matching popup or recruiter sign-up.
export const HEADER_FOOTER_DEFAULTS = {
  // Slim bar above the header on every page. With more than one message it
  // rotates (pausing while hovered); visitors can close it until it changes.
  announcementBar: {
    show: true,
    messages: [
      // Fundraising news stays on the investors page (both of its addresses), not in front of hospitals and nurses
      { dot: "green", text: "We're raising our Series A. Investors, let's talk.", linkLabel: "Learn more", link: "/investors", showOnPages: "/investors, /investors-deck" },
    ],
    secondsPerMessage: 6,
    closeLabel: "Close announcement",
  },
  header: {
    menu: [
      { label: "Home", link: "/", dropdownLinks: [] as { label: string; link: string; description: string }[] },
      {
        label: "Our Platforms",
        link: "",
        dropdownLinks: [
          { label: "Healthcare Organizations", link: "/medical-organizations", description: "Hire, fill urgent shifts and manage your workforce" },
          { label: "Healthcare Professionals", link: "/medical-professionals", description: "Find jobs and shifts, get verified and get paid" },
          { label: "KeRaeva AI", link: "/keraeva-ai", description: "Every AI and smart feature across the platform" },
        ],
      },
      { label: "Why KeRaeva?", link: "/about", dropdownLinks: [] as { label: string; link: string; description: string }[] },
      { label: "Contact Us", link: "/contact-us", dropdownLinks: [] as { label: string; link: string; description: string }[] },
    ],
    secondaryButton: { label: "Get the App", link: "#get-app" },
    primaryButton: { label: "Log In", link: "https://recruiter.keraeva.com" },
    // With links here, the primary button opens a small menu instead of going straight to its link
    loginLinks: [
      { label: "Recruiter Login", link: "https://recruiter.keraeva.com", description: "For healthcare organizations and hiring teams" },
      { label: "Professional Login", link: "https://candidate.keraeva.com", description: "For healthcare professionals on the web" },
    ],
  },
  footer: {
    newsletter: {
      show: true,
      heading: "Healthcare Hiring Insights & **Job Alerts**",
      body: "Product updates, hiring insights and new opportunities. No spam.",
      emailPlaceholder: "Enter your email address",
      buttonLabel: "Subscribe",
      sendingLabel: "Subscribing...",
      successMessage: "Subscribed with {email}. Thank you!",
      invalidEmailMessage: "Please enter a valid email address",
    },
    tagline: "The AI-powered healthcare workforce platform connecting organizations and professionals across Canada.",
    appButton: { label: "Get the App", link: "#get-app" },
    columns: [
      {
        title: "Platform",
        links: [
          { label: "Healthcare Organizations", link: "/medical-organizations" },
          { label: "Healthcare Professionals", link: "/medical-professionals" },
          { label: "KeRaeva AI", link: "/keraeva-ai" },
          { label: "Pricing", link: "/subscriptions" },
          { label: "Request a Demo", link: "#request-demo" },
        ],
      },
      {
        title: "Company",
        links: [
          { label: "About KeRaeva", link: "/about" },
          { label: "Careers", link: "/careers" },
          { label: "Investors", link: "/investors" },
          { label: "Blog", link: "/blog" },
          { label: "Contact Us", link: "/contact-us" },
        ],
      },
      {
        title: "Support",
        links: [
          { label: "Help & Support", link: "/support" },
          { label: "FAQs", link: "/support#faq" },
          { label: "Privacy Policy", link: "/privacy-policy" },
          { label: "Terms & Conditions", link: "/terms-conditions" },
        ],
      },
    ],
    copyright: "Copyright © {year} KeRaeva, All Rights Reserved. KeRaeva is operated by MedFaster Health Tech Inc.",
    creditPrefix: "Designed & Developed by",
    creditLabel: "Digitech Miner",
    creditUrl: "https://digitechminer.in",
  },
};

export type HeaderFooter = typeof HEADER_FOOTER_DEFAULTS;
