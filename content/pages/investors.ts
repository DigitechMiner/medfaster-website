// Investors page content. These defaults are what the site shows until the page
// is edited in the admin panel (Pages → Investors). The pitch deck PDF is
// uploaded there too; it stays private and is handed out only after a visitor
// sends their name and email.
// The current round and the next one, as in the investor pitch deck of
// 12 December 2026. Also used to update the live admin content (lib/cms/content-fixes.ts).
export const FUNDING_ROUNDS = [
  {
    name: "Pre-Seed / Bridge",
    status: "Now raising",
    current: true,
    items: [
      { label: "Raising", value: "CAD $500K" },
      { label: "Structure", value: "SAFE or equity" },
      { label: "Use of funds", value: "Calgary sales, payroll float, product & compliance" },
      { label: "Valuation", value: "CAD $3.33M–$5M post-money (indicative)" },
      { label: "Equity offered", value: "10–15%" },
      { label: "Runway", value: "12–18 months" },
    ],
  },
  {
    name: "Series A",
    status: "Next round",
    current: false,
    items: [{ label: "Timing", value: "After our Calgary milestones are met" }],
  },
];

export const INVESTORS_DEFAULTS = {
  seo: {
    title: "Invest in KeRaeva | AI Healthcare Workforce Platform",
    description: "KeRaeva is raising a CAD $500K pre-seed round. Download our pitch deck or talk to our team about investing in the AI healthcare workforce platform for Canada.",
  },
  // Title area at the top of the page. Quick links show beside it on large screens.
  pageHeader: {
    title: "Investors",
    breadcrumb: "Investors",
    eyebrow: "Investor Relations",
    intro: "Learn about KeRaeva's funding rounds and start a conversation with our team.",
    linksHeading: "Quick links",
    links: [
      { label: "Contact Our Team", link: "#investor-contact" },
      { label: "About KeRaeva", link: "/about" },
      { label: "Meet Our Team", link: "/our-team" },
      { label: "Read Our Blog", link: "/blog" },
    ],
  },
  hero: {
    // Leave empty to hide the badge (e.g. when the round closes)
    badge: "Now raising · CAD $500K pre-seed / bridge round",
    heading: "Invest in the Future of Healthcare Staffing in Canada",
    body: "KeRaeva is an AI-powered healthcare workforce platform connecting healthcare organizations and professionals across Canada, live in Calgary since October 2026. We're raising a CAD $500K pre-seed / bridge round to prove our Calgary economics over the next 12–18 months, and we'd love to talk with investors who share that vision.",
    deckButtonLabel: "Download Pitch Deck",
    contactButtonLabel: "Talk to Our Team",
  },
  // Funding rounds, shown as slides in the hero (Seed, Series A, and any you
  // add). A row shows only once its value is filled in; a round shows once it
  // has a status or a value. The round marked "Current" is shown first.
  round: {
    show: true,
    heading: "Our Funding Rounds",
    subheading: "Key details at a glance",
    rounds: [
      {
        name: "Seed",
        status: "",
        current: false,
        items: [
          { label: "Stage", value: "" },
          { label: "Raised", value: "CAD $100K" },
          { label: "Use of funds", value: "Product research & development" },
          { label: "Valuation", value: "" },
        ],
      },
      ...FUNDING_ROUNDS,
    ],
    previousLabel: "Previous round",
    nextLabel: "Next round",
    note: "Full details are in our pitch deck.",
  },
  why: {
    show: true,
    eyebrow: "Why KeRaeva",
    heading: "A Platform That's Already **Live**",
    body: "We've built and launched a working product for healthcare professionals and the organizations that hire them. Here's what it does today.",
    items: [
      { icon: "Sparkles", title: "AI Interviews & Scorecards", description: "Candidates complete an AI interview and recruiters get a scorecard to review." },
      { icon: "Clock", title: "Urgent Shifts, Filled Fast", description: "Urgent jobs and invites that professionals can accept or decline right in the app." },
      { icon: "Wallet", title: "Shifts, Check-in & Payouts", description: "Shift check-in plus an in-app wallet with Stripe withdrawals." },
      { icon: "Smartphone", title: "Live on Android & iOS", description: "Our app is live on Google Play and the App Store." },
    ],
  },
  contact: {
    heading: "Interested in Investing?\nLet's **Talk**",
    body: "Tell us a little about yourself and your fund, and our founders will get back to you by email. Prefer to read first? Download our pitch deck.",
    emailLabel: "Email",
    phoneLabel: "Phone Number",
    locationLabel: "Location",
  },
  // The pitch deck card and the short form people fill in before downloading
  deck: {
    deckFile: "",
    title: "KeRaeva Pitch Deck",
    description: "PDF · Our product, market and plans",
    buttonLabel: "Download",
    gateHeading: "Get the pitch deck",
    gateBody: "Tell us who you are and your download will start right away.",
    gateSubmitLabel: "Download Pitch Deck",
    downloadingLabel: "Preparing your download...",
    readyMessage: "Thank you. Your download has started.",
    downloadAgainLabel: "Download again",
  },
  form: {
    nameLabel: "Full Name",
    namePlaceholder: "Your full name",
    emailLabel: "Email Address",
    emailPlaceholder: "you@yourfund.com",
    firmLabel: "Firm or Company",
    firmPlaceholder: "Fund, company or “Independent”",
    investorTypeLabel: "Investor Type",
    investorTypePlaceholder: "Select one",
    investorTypes: ["Angel investor", "Venture capital", "Family office", "Strategic / corporate", "Other"],
    chequeSizeLabel: "Typical Cheque Size",
    chequeSizePlaceholder: "Select a range",
    chequeSizes: ["Under $25K", "$25K – $100K", "$100K – $500K", "$500K – $1M", "Over $1M"],
    phoneLabel: "Phone Number",
    phonePlaceholder: "(403) 555-0123",
    optionalLabel: "(optional)",
    messageLabel: "Message",
    messagePlaceholder: "Tell us about your fund, your focus and what you'd like to know about KeRaeva.",
    deckCheckboxLabel: "I'd also like the pitch deck",
    submitLabel: "Send to Our Team",
    sendingLabel: "Sending...",
    successMessage: "Thank you. Your message has been sent and our team will get back to you by email.",
    privacyNote: "We only use your details to reply to you.",
    privacyLinkLabel: "Privacy Policy",
    errorMessages: {
      nameRequired: "Please enter your name",
      emailRequired: "Please enter your email",
      emailInvalid: "Please enter a valid email",
      phoneInvalid: "Please enter a valid phone number",
      investorTypeRequired: "Please choose an investor type",
      messageRequired: "Please enter a message",
      messageTooShort: "Message must be at least 10 characters",
    },
  },
  // Securities notice at the bottom of the page. Have your lawyer review this wording.
  legalNotice: {
    show: true,
    heading: "Important Notice",
    body:
      "The information on this page and in our pitch deck is provided for general information only. It is not an offer to sell, or a solicitation of an offer to buy, any securities of KeRaeva (MedFaster Health Tech Inc.), and it is not investment, legal or tax advice.\n\n" +
      "Any offering of securities will be made only to eligible investors under available exemptions from the prospectus requirements of applicable Canadian securities laws, and only through formal offering documents. Securities of a private company are subject to resale restrictions. Investing in an early-stage company is high risk, and you could lose all of your investment.\n\n" +
      "Some statements on this page and in our pitch deck, such as our plans, market estimates and the timing of funding rounds, are forward-looking. They are based on our current expectations and are subject to risks and uncertainties, so actual results may differ materially. We are under no obligation to update them.",
  },
};

export type InvestorsContent = typeof INVESTORS_DEFAULTS;
