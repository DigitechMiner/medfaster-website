import type { Field, FieldHook, TextFieldSingleValidation } from "payload";
import { ADDRESSABLE_PAGES, ADDRESS_PATTERN, RESERVED_SEGMENTS, cleanAddress, type AddressableKey } from "../../lib/page-addresses";
import { PAGE_REGISTRY } from "../../content/pages";

// "Page address" at the top of a built-in page's editor. Empty keeps the
// built-in address; a new one goes live when the page is published, and the
// old address forwards to it (proxy.ts).

const normalize: FieldHook = ({ value }) => (value == null ? value : cleanAddress(value) || null);

export function pageAddressField(builtInPath: string): Field {
  const validate: TextFieldSingleValidation = async (value, { req }) => {
    const address = cleanAddress(value);
    if (!address) return true;
    if (!ADDRESS_PATTERN.test(address)) return "Use lowercase letters, numbers and dashes only, e.g. investors-deck.";
    const path = `/${address}`;
    if (path === builtInPath) return true;
    if (RESERVED_SEGMENTS.includes(address)) return `“${address}” is already used by the website. Choose another address.`;
    // Another built-in page's address (built-in or changed)
    for (const [key, otherPath] of Object.entries(ADDRESSABLE_PAGES)) {
      if (otherPath === builtInPath) continue;
      if (otherPath === path) return `${otherPath} belongs to another page. Choose another address.`;
      try {
        const doc = (await req.payload.findGlobal({ slug: PAGE_REGISTRY[key as AddressableKey].slug as never, depth: 0, req })) as { pageAddress?: string | null };
        if (cleanAddress(doc?.pageAddress) === address) return `Another page already uses /${address}. Choose another address.`;
      } catch {
        // global not found under that slug
      }
    }
    // A custom page (Pages → New page) with the same address
    try {
      const { totalDocs } = await req.payload.count({ collection: "pages", where: { slug: { equals: address } }, req });
      if (totalDocs > 0) return `A custom page already uses /${address}. Choose another address.`;
    } catch {
      // no custom pages collection
    }
    return true;
  };

  return {
    name: "pageAddress",
    label: "Page address",
    type: "text",
    hooks: { beforeValidate: [normalize] },
    validate,
    admin: {
      placeholder: builtInPath.slice(1),
      description: `The page's web address: keraeva.com/your-address. Leave empty to keep ${builtInPath}. After you publish, the old address forwards to the new one, so existing links keep working. Changes reach the live site within about a minute.`,
    },
  };
}
