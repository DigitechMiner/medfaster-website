// Text in the site-wide pop-ups (Pages → Pop-ups). App store and recruiter links
// come from Site Settings → Apps.
export const POPUPS_DEFAULTS = {
  getStarted: {
    heading: "How will you use **KeRaeva**?",
    body: "Choose your path to get started.",
    professionalTitle: "I'm a Healthcare Professional",
    professionalDescription: "Build a verified profile, find jobs and urgent shifts, and get paid through the KeRaeva app.",
    hiringTitle: "I'm Hiring",
    hiringDescription: "Post jobs, fill urgent shifts and review AI-assessed, verified professionals.",
    demoPrompt: "Want a walkthrough first?",
    demoLinkLabel: "Request a demo",
  },
  getApp: {
    heading: "**Download** the App",
    body: "Create your free profile, complete your AI interview and start finding opportunities near you.",
    backLabel: "Back",
  },
  requestDemo: {
    heading: "Request a **Demo**",
    body: "See how KeRaeva helps your organization hire, fill urgent shifts and manage your healthcare workforce.",
    nameLabel: "Full Name *",
    namePlaceholder: "Emily Wilson",
    emailLabel: "Work Email *",
    emailPlaceholder: "emily@hospital.ca",
    organizationLabel: "Organization *",
    organizationPlaceholder: "Organization name",
    roleLabel: "Your Role",
    rolePlaceholder: "HR Director",
    phoneLabel: "Phone",
    phonePlaceholder: "(403) 555-0123",
    organizationTypeLabel: "Organization Type",
    organizationTypePlaceholder: "Select type",
    organizationTypes: ["Hospital", "Clinic", "Long-Term Care", "Home Care", "Staffing Agency", "Other"],
    provinceLabel: "Province / Territory",
    provincePlaceholder: "Select province or territory",
    messageLabel: "What would you like to see?",
    messagePlaceholder: "e.g. urgent shift staffing, AI interviews, onboarding our team",
    submitLabel: "Request Demo",
    sendingLabel: "Sending...",
    successHeading: "Thanks, we'll be in touch",
    successBody: "Our team will contact you shortly to schedule your KeRaeva demo.",
    closeLabel: "Close",
  },
  // Shown once per visit a few seconds after someone arrives (not on the
  // Investors page). The figures come from Pages → Investors → Round, from the
  // round marked Current.
  seriesA: {
    show: true,
    delaySeconds: 4,
    // Fundraising stays off the pages hospitals and nurses use. Admin: Pages → Pop-ups → Series A → Show On Pages
    showOnPages: "/about",
    badge: "Now raising",
    heading: "Our Pre-Seed Round Is **Open**",
    body: "KeRaeva is raising a CAD $500K pre-seed / bridge round to prove our Calgary economics and grow across Canada. If you're interested in investing, we'd love to hear from you.",
    showRoundDetails: true,
    primaryButton: { label: "Learn More & Invest", link: "/investors" },
    dismissLabel: "Maybe later",
  },
};

export type PopupsContent = typeof POPUPS_DEFAULTS;
