// "Page not found" (404) page content (Pages → Page Not Found)
export const NOT_FOUND_DEFAULTS = {
  seo: {
    title: "Page Not Found | KeRaeva",
    description: "The page you were looking for has moved or no longer exists.",
  },
  content: {
    eyebrow: "Error 404",
    heading: "We Couldn't Find **That Page**",
    body: "The link may be out of date, or the page may have moved. Here are some good places to continue.",
    primaryButton: { label: "Back to Home", link: "/" },
    secondaryButton: { label: "Contact Us", link: "/contact-us" },
    linksHeading: "Popular pages",
    links: [
      { label: "Healthcare Organizations", link: "/medical-organizations", description: "Hire faster and fill urgent shifts" },
      { label: "Healthcare Professionals", link: "/medical-professionals", description: "Find jobs and shifts near you" },
      { label: "Help & Support", link: "/support", description: "Answers to common questions" },
      { label: "Blog", link: "/blog", description: "Guides for healthcare hiring and careers" },
    ],
  },
};

export type NotFoundContent = typeof NOT_FOUND_DEFAULTS;
