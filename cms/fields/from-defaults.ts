import type { Field } from "payload";
import { ICON_NAMES } from "../../lib/cms/icon-names";
import { CTA_LINK_HELP } from "../../lib/cms/cta-help";

// Builds admin form fields from a page's default content (content/pages/*.ts),
// so the defaults are the single source for both the form and the website.
//
// Conventions in the defaults:
// - `show: boolean`        -> "Show this section" toggle
// - `icon: "<LucideName>"` -> icon picker
// - keys ending in image/photo/logo/screenshot -> image upload (empty keeps the default image)
// - camelCase keys ending in File (deckFile) -> private PDF upload (Files)
// - long strings or strings with line breaks -> multi-line text
// - string arrays -> a list of lines; object arrays -> repeatable items
// - nested objects -> a group of fields

const IMAGE_KEY = /(image|photo|logo|screenshot|avatar|portrait)$/i;
const HEADING_KEY = /heading$/i;

export const ROW_LABEL = "/components/admin/row-label#RowLabel";

const ACCENT_HELP = "Wrap words in **double asterisks** to show them in orange. Start a new line with Enter.";
const PLACEHOLDER_HELP = "Grey hint text shown inside the field until someone types.";
const TOKEN_HELP = "Words in {curly brackets} are filled in automatically. Keep them exactly as they are.";

export function humanize(key: string) {
  return key
    .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
    .replace(/[_-]+/g, " ")
    .replace(/^./, (c) => c.toUpperCase())
    .replace(/\bCtas\b/g, "CTAs")
    .replace(/\bCta\b/g, "CTA")
    .replace(/\bSeo\b/g, "SEO")
    .replace(/\bUrl\b/g, "URL")
    .replace(/\bAi\b/g, "AI");
}

// Short, stable database names keep Postgres identifiers under 63 characters
function shortName(path: string) {
  let hash = 5381;
  for (let i = 0; i < path.length; i++) hash = ((hash << 5) + hash + path.charCodeAt(i)) >>> 0;
  return hash.toString(36);
}

// Upload tips for the brand images in Site Settings → Branding
const IMAGE_TIPS: Record<string, string> = {
  logo: "Shown in the header, footer, pop-ups and loading screen. SVG works best; otherwise a wide transparent PNG.",
  whiteLogo: "White version for orange backgrounds and the share image. SVG or transparent PNG.",
  faviconImage: "Browser tab icon. Square SVG, PNG (at least 512×512) or ICO.",
  shareImage: "Shown when a page is shared on social media or in messages. 1200×630 pixels. When empty, an orange card with the white logo is generated.",
  appQrCodeImage: "QR code that opens the app listing, shown next to the app download buttons.",
  placeholderImage: "Faint mark shown while photos load or when one fails. A simple grey SVG works best.",
};

// Tracking IDs in Site Settings → Tracking. Only the ID itself is accepted.
const TRACKING_IDS: Record<string, { label: string; pattern: RegExp; error: string; help: string }> = {
  googleTagManagerId: {
    label: "Google Tag Manager Container ID",
    pattern: /^GTM-[A-Z0-9]{4,12}$/i,
    error: "Enter only the Container ID, which starts with GTM- (for example GTM-AB12CD3), not the whole code snippet.",
    help: "From Google Tag Manager → your container (starts with GTM-). Loads every tag you publish in Tag Manager. Leave empty to turn it off.",
  },
  googleAnalyticsId: {
    label: "Google Analytics Measurement ID",
    pattern: /^G-[A-Z0-9]{4,20}$/i,
    error: "Enter only the Measurement ID, which starts with G- (for example G-AB12CD34EF), not the whole code snippet.",
    help: "From Google Analytics → Admin → Data streams → your web stream (starts with G-). Adds Google Analytics to the website. If Google Analytics is already a tag inside Tag Manager, leave this empty so visits aren't counted twice.",
  },
  googleAnalyticsPropertyId: {
    label: "Google Analytics Property ID",
    pattern: /^\d{5,15}$/,
    error: "Enter only the Property ID number.",
    help: "From Google Analytics → Admin → Property details (a number such as 412345678). Used to show Google numbers on the admin Analytics page.",
  },
  googleSiteVerification: {
    label: "Google Search Console Verification Code",
    pattern: /^[A-Za-z0-9_-]{10,100}$/,
    error: "Enter only the code from the content=\"...\" part of Google's meta tag.",
    help: "Google Search Console → Add property → URL prefix → HTML tag. Paste only the code inside content=\"...\". Leave empty if the domain is verified another way.",
  },
  bingSiteVerification: {
    label: "Bing Webmaster Tools Verification Code",
    pattern: /^[A-Za-z0-9_-]{10,100}$/,
    error: "Enter only the code from the content=\"...\" part of Bing's meta tag.",
    help: "Bing Webmaster Tools → Add site → HTML meta tag. Paste only the code inside content=\"...\".",
  },
  metaPixelId: {
    label: "Meta Pixel ID",
    pattern: /^\d{10,20}$/,
    error: "Enter only the Pixel ID number (digits), not the whole code snippet.",
    help: "From Meta Events Manager → Data sources → your Pixel (the 15–16 digit number). Records page views and form sign-ups. Leave empty to turn the Pixel off.",
  },
};

// Search engine and AI settings (Site Settings → SEO, Tracking & Analytics)
const FIELD_HELP: Record<string, { label?: string; help: string }> = {
  foundingDate: {
    label: "Founding Date",
    help: "When the company was founded: a year (2025) or year and month (2025-04). Used only in the company details search engines read; leave empty to leave it out.",
  },
  organizationDescription: {
    help: "One or two sentences about KeRaeva for search engines (Google's company details). Facts only: no ratings, prices or statistics.",
  },
  aiSummary: {
    label: "AI Assistant Summary (llms.txt)",
    help: "Plain-text summary served at keraeva.com/llms.txt, read by AI assistants such as ChatGPT, Perplexity and Claude. Use # for headings and \"- [Page](https://keraeva.com/page): note\" for links. Facts only.",
  },
};

export function isImageKey(key: string) {
  return IMAGE_KEY.test(key);
}

// camelCase keys ending in "File" (e.g. deckFile) upload a private PDF to Files
export function isFileKey(key: string) {
  return /[a-z0-9]File$/.test(key);
}

function stringField(key: string, value: string, path: string): Field {
  if (key === "icon") {
    return {
      name: key,
      type: "select",
      defaultValue: value,
      enumName: `e_${shortName(path)}`,
      options: ICON_NAMES.map((name) => ({ label: name, value: name })),
      admin: { description: "Icon from the site's icon set." },
    };
  }
  // Coloured status dot in front of a message (announcement bar)
  if (key === "dot") {
    return {
      name: key,
      label: "Dot",
      type: "select",
      defaultValue: value,
      enumName: `e_${shortName(path)}`,
      options: [
        { label: "Green · now raising / open", value: "green" },
        { label: "Orange · round completed", value: "orange" },
        { label: "No dot", value: "none" },
      ],
      admin: { description: "Green for a round that's raising now, orange for a completed round." },
    };
  }
  if (isFileKey(key)) {
    return {
      name: key,
      label: humanize(key),
      type: "upload",
      relationTo: "documents",
      admin: { description: "Upload a PDF. It stays private: visitors only get it after filling in the form." },
    };
  }
  if (isImageKey(key)) {
    return {
      name: key,
      label: humanize(key),
      type: "upload",
      relationTo: "media",
      admin: {
        description: IMAGE_TIPS[key]
          ? `${IMAGE_TIPS[key]} Leave empty to keep the current image.`
          : `Leave empty to keep the current image (${value}).`,
      },
    };
  }
  if (key in TRACKING_IDS) {
    const rule = TRACKING_IDS[key];
    return {
      name: key,
      label: rule.label,
      type: "text",
      defaultValue: value,
      // Only a bare ID is accepted, so no other code can be added to the site here
      validate: (input: unknown) => !input || rule.pattern.test(String(input).trim()) || rule.error,
      admin: { description: rule.help },
    } as Field;
  }
  if (key === "showOnPages") {
    return {
      name: key,
      label: "Show On Pages",
      type: "text",
      // New messages show everywhere unless pages are listed
      defaultValue: "",
      admin: {
        description:
          "Page addresses where this appears, separated by commas, e.g. /investors, /investors-deck. A page also covers the pages under it (/careers covers every job). Leave empty to show it on every page.",
      },
    };
  }
  if (key === "link" || /(Url|Href)$/.test(key)) {
    return {
      name: key,
      label: humanize(key),
      type: "text",
      defaultValue: value,
      admin: { description: key === "link" ? CTA_LINK_HELP : "Full URL including https://. Leave empty to hide." },
    };
  }
  if (FIELD_HELP[key]) {
    return {
      name: key,
      label: FIELD_HELP[key].label ?? humanize(key),
      type: value.length > 90 || value.includes("\n") ? "textarea" : "text",
      defaultValue: value,
      admin: { description: FIELD_HELP[key].help },
    } as Field;
  }
  const long = value.length > 90 || value.includes("\n");
  const description = /Placeholder$/.test(key)
    ? PLACEHOLDER_HELP
    : /\{[a-z]+\}/.test(value)
      ? TOKEN_HELP
      : HEADING_KEY.test(key) || value.includes("**")
      ? ACCENT_HELP
      : undefined;
  return {
    name: key,
    label: humanize(key),
    type: long ? "textarea" : "text",
    defaultValue: value,
    admin: description ? { description } : undefined,
  } as Field;
}

function rowDefault(value: unknown): unknown {
  if (typeof value === "string") return { text: value };
  return stripImages(value);
}

// Upload fields cannot hold a path as their default value
function stripImages(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(stripImages);
  if (value && typeof value === "object") {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value)) {
      if (typeof v === "string" && (isImageKey(k) || isFileKey(k))) continue;
      out[k] = Array.isArray(v) && v.every((item) => typeof item === "string") ? v.map((text) => ({ text })) : stripImages(v);
    }
    return out;
  }
  return value;
}

// Union of keys across items, so optional fields on later items are editable too
function mergeItemShapes(items: Record<string, unknown>[]) {
  const shape: Record<string, unknown> = {};
  for (const item of items) {
    for (const [k, v] of Object.entries(item)) {
      const current = shape[k];
      const empty = current === undefined || current === "" || (Array.isArray(current) && current.length === 0);
      if (!(k in shape) || empty) shape[k] = v;
    }
  }
  return shape;
}

export function fieldsFromDefaults(defaults: Record<string, unknown>, path = ""): Field[] {
  const fields: Field[] = [];

  for (const [key, value] of Object.entries(defaults)) {
    const fieldPath = `${path}.${key}`;

    if (key === "show" && typeof value === "boolean") {
      fields.push({
        name: key,
        label: "Show this section",
        type: "checkbox",
        defaultValue: value,
      });
    } else if (typeof value === "boolean") {
      fields.push({ name: key, label: humanize(key), type: "checkbox", defaultValue: value });
    } else if (typeof value === "number") {
      fields.push({ name: key, label: humanize(key), type: "number", defaultValue: value });
    } else if (typeof value === "string") {
      fields.push(stringField(key, value, fieldPath));
    } else if (Array.isArray(value)) {
      const strings = value.length === 0 || value.every((item) => typeof item === "string");
      const longText = strings && (value as string[]).some((item) => item.length > 90);
      fields.push({
        name: key,
        label: humanize(key),
        type: "array",
        dbName: `a_${shortName(fieldPath)}`,
        labels: { singular: "Item", plural: humanize(key) },
        defaultValue: value.map(rowDefault),
        admin: { initCollapsed: !strings, components: { RowLabel: ROW_LABEL } },
        fields: strings
          ? [{ name: "text", label: "Text", type: longText ? "textarea" : "text", required: true } as Field]
          : fieldsFromDefaults(mergeItemShapes(value as Record<string, unknown>[]), fieldPath),
      });
    } else if (value && typeof value === "object") {
      const nested = value as Record<string, unknown>;
      fields.push({
        name: key,
        label: humanize(key),
        type: "group",
        admin: typeof nested.show === "boolean" ? { description: undefined } : undefined,
        fields: fieldsFromDefaults(nested, fieldPath),
      });
    }
  }

  return fields;
}
