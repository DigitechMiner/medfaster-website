// Built-in pages whose web address can be changed in the admin panel
// (Pages → <page> → Page address). The page still lives at its built-in route;
// proxy.ts serves it at the new address and forwards the old one there.
// Kept free of heavy imports: proxy.ts loads this file on every request.

/** Page registry key → built-in path. Home, Blog and Careers are left out (they have sub-pages). */
export const ADDRESSABLE_PAGES = {
  professionals: "/medical-professionals",
  organizations: "/medical-organizations",
  contact: "/contact-us",
  investors: "/investors",
  support: "/support",
  pricing: "/subscriptions",
  about: "/about",
  keraevaAi: "/keraeva-ai",
  ourTeam: "/our-team",
  comingSoon: "/coming-soon",
} as const;

export type AddressableKey = keyof typeof ADDRESSABLE_PAGES;

// First path segments the website or admin already uses, so no page can take them
export const RESERVED_SEGMENTS = [
  "api",
  "website",
  "admin",
  "_next",
  "blog",
  "careers",
  "privacy-policy",
  "terms-conditions",
  "mobile-about-us",
  "mobile-privacy-policy",
  "mobile-terms-conditions",
  "robots.txt",
  "sitemap.xml",
  "opengraph-image",
  "favicon.ico",
  "images",
  "fonts",
  "img",
];

/** "/Investors-Deck/ " → "investors-deck" */
export function cleanAddress(value: unknown) {
  return String(value ?? "")
    .trim()
    .toLowerCase()
    .replace(/^https?:\/\/[^/]+/, "")
    .replace(/^\/+|\/+$/g, "")
    .replace(/\s+/g, "-");
}

export const ADDRESS_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

/** Published address changes, as built-in path → new path (only pages that changed) */
export type AddressMoves = Record<string, string>;
