import { SITE_NAME, SITE_URL } from "@/lib/seo/site";
import { absoluteUrl, type SiteSettings } from "@/content/site";
import { telHref } from "@/lib/links";
import type { Job } from "@/app/(frontend)/careers/components/job-card";

// schema.org structured data shared by several pages. Facts only: no ratings,
// prices or statistics. Company facts come from Settings → Site Settings.

export const ORGANIZATION_ID = `${SITE_URL}/#organization`;

export function organizationNode(site: SiteSettings) {
  const sameAs = [site.social.linkedinUrl, site.social.facebookUrl, site.social.instagramUrl].filter(Boolean);
  return {
    "@type": "Organization",
    "@id": ORGANIZATION_ID,
    name: SITE_NAME,
    legalName: site.company.legalName || undefined,
    foundingDate: /^\d{4}(-\d{2}(-\d{2})?)?$/.test(site.company.foundingDate?.trim() ?? "") ? site.company.foundingDate.trim() : undefined,
    description: site.seo.organizationDescription || undefined,
    url: SITE_URL,
    logo: absoluteUrl(site.branding.logo, SITE_URL),
    email: site.contact.email || undefined,
    telephone: site.contact.phone ? telHref(site.contact.phone).replace(/^tel:/, "") : undefined,
    areaServed: { "@type": "Country", name: "Canada" },
    sameAs: sameAs.length ? sameAs : undefined,
    contactPoint: site.contact.email
      ? [{ "@type": "ContactPoint", contactType: "customer support", email: site.contact.email, areaServed: "CA", availableLanguage: "English" }]
      : undefined,
  };
}

export const WEBSITE_ID = `${SITE_URL}/#website`;

const pageUrl = (path: string) => `${SITE_URL}${path === "/" ? "" : path}`;

type Crumb = { name: string; path: string };

function breadcrumbNode(items: Crumb[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: pageUrl(item.path),
    })),
  };
}

/**
 * One page of the site (WebPage, AboutPage, ContactPage, CollectionPage) with
 * its breadcrumb trail, linked to the KeRaeva website and organization.
 * "Page title | KeRaeva" becomes the name "Page title".
 */
export function pageGraph({
  type = "WebPage",
  title,
  description,
  path,
  crumb,
  mainEntity,
}: {
  type?: "WebPage" | "AboutPage" | "ContactPage" | "CollectionPage";
  title: string;
  description?: string;
  path: string;
  crumb: string;
  mainEntity?: Record<string, unknown>;
}) {
  const url = pageUrl(path);
  const breadcrumb = { "@id": `${url}#breadcrumb`, ...breadcrumbNode([{ name: "Home", path: "/" }, { name: crumb, path }]) };
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": type,
        "@id": `${url}#webpage`,
        url,
        name: title.replace(/\s*\|\s*KeRaeva\s*$/i, "") || title,
        description: description || undefined,
        inLanguage: "en-CA",
        isPartOf: { "@type": "WebSite", "@id": WEBSITE_ID, name: SITE_NAME, url: SITE_URL },
        publisher: { "@type": "Organization", "@id": ORGANIZATION_ID, name: SITE_NAME, url: SITE_URL },
        breadcrumb: { "@id": breadcrumb["@id"] },
        ...(mainEntity ? { mainEntity } : {}),
      },
      breadcrumb,
    ],
  };
}

/** Home › … › current page. Each item is a label and a site path. */
export function breadcrumbList(items: Crumb[]) {
  return {
    "@context": "https://schema.org",
    ...breadcrumbNode(items),
  };
}

/** A service KeRaeva offers to one audience (Organizations and Professionals pages) */
export function serviceNode({ name, description, audience, path }: { name: string; description: string; audience: string; path: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    serviceType: "Healthcare staffing and hiring platform",
    url: `${SITE_URL}${path}`,
    areaServed: { "@type": "Country", name: "Canada" },
    audience: { "@type": "Audience", audienceType: audience },
    provider: { "@type": "Organization", "@id": ORGANIZATION_ID, name: SITE_NAME, url: SITE_URL },
  };
}

const EMPLOYMENT_TYPES: [RegExp, string][] = [
  [/full/i, "FULL_TIME"],
  [/part/i, "PART_TIME"],
  [/contract/i, "CONTRACTOR"],
  [/temp|casual|per[\s-]?diem/i, "TEMPORARY"],
  [/intern/i, "INTERN"],
  [/volunteer/i, "VOLUNTEER"],
];

/** Google for Jobs listing for a careers opening */
export function jobPosting(job: Job & { details: NonNullable<Job["details"]> }, path: string) {
  const parts = job.location.split(",").map((part) => part.trim()).filter(Boolean);
  const posted = new Date(job.postedAt);
  const remote = /remote/i.test(`${job.mode} ${job.location}`);
  const list = (title: string, items: string[]) => (items.length ? `<p><strong>${title}</strong></p><ul>${items.map((item) => `<li>${item}</li>`).join("")}</ul>` : "");
  const description = [
    job.details.summary.map((line) => `<p>${line}</p>`).join(""),
    list("Why join", job.details.whyJoin),
    list("Skills", job.details.skills),
    list("Documents", job.details.documents),
    list("How to apply", job.details.howToApply),
  ].join("");
  const employmentType = EMPLOYMENT_TYPES.filter(([pattern]) => pattern.test(job.type)).map(([, type]) => type);
  return {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title: job.title,
    description,
    datePosted: Number.isNaN(posted.getTime()) ? undefined : posted.toISOString().slice(0, 10),
    employmentType: employmentType.length ? employmentType : undefined,
    hiringOrganization: { "@type": "Organization", name: job.company || SITE_NAME, sameAs: SITE_URL },
    jobLocation: {
      "@type": "Place",
      address: {
        "@type": "PostalAddress",
        addressLocality: parts[0],
        addressRegion: parts.length > 2 ? parts[1] : undefined,
        addressCountry: "CA",
      },
    },
    jobLocationType: remote ? "TELECOMMUTE" : undefined,
    applicantLocationRequirements: remote ? { "@type": "Country", name: "Canada" } : undefined,
    directApply: false,
    url: `${SITE_URL}${path}`,
  };
}
