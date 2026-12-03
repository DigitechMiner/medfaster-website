import { cache } from "react";
import type { Payload } from "payload";
import { PAGE_REGISTRY } from "@/content/pages";
import { ADDRESSABLE_PAGES, ADDRESS_PATTERN, cleanAddress, type AddressMoves, type AddressableKey } from "@/lib/page-addresses";
import { fromCms } from "./payload";

type GlobalSlug = Parameters<Payload["findGlobal"]>[0]["slug"];

// Published page addresses set in the admin (Pages → <page> → Page address)
export const getAddressMoves = cache(
  async (): Promise<AddressMoves> =>
    fromCms({}, async (payload) => {
      const moves: AddressMoves = {};
      await Promise.all(
        (Object.keys(ADDRESSABLE_PAGES) as AddressableKey[]).map(async (key) => {
          const doc = (await payload.findGlobal({ slug: PAGE_REGISTRY[key].slug as GlobalSlug, depth: 0, select: { pageAddress: true } as never })) as { pageAddress?: string | null };
          const address = cleanAddress(doc?.pageAddress);
          const builtIn = ADDRESSABLE_PAGES[key];
          if (address && ADDRESS_PATTERN.test(address) && `/${address}` !== builtIn) moves[builtIn] = `/${address}`;
        })
      );
      return moves;
    })
);

/** Where a built-in page is served now: its new address, or its built-in path */
export async function pagePath(key: AddressableKey) {
  const builtIn = ADDRESSABLE_PAGES[key];
  return (await getAddressMoves())[builtIn] ?? builtIn;
}

/** When each built-in page's content was last saved, keyed by its built-in path (for the sitemap) */
export const getPageUpdatedDates = cache(
  async (): Promise<Record<string, string>> =>
    fromCms({}, async (payload) => {
      const dates: Record<string, string> = {};
      await Promise.all(
        Object.values(PAGE_REGISTRY)
          .filter((page) => page.path.startsWith("/") && !("popup" in page && page.popup))
          .map(async (page) => {
            try {
              const doc = (await payload.findGlobal({ slug: page.slug as GlobalSlug, depth: 0, select: { updatedAt: true } as never })) as { updatedAt?: string | null };
              if (doc?.updatedAt && !dates[page.path]) dates[page.path] = doc.updatedAt;
            } catch {
              // a page that can't be read is listed without a date
            }
          })
      );
      return dates;
    })
);
