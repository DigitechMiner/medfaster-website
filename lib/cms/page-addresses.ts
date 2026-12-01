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
