import type { AddressMoves } from "@/lib/page-addresses";

// Shared by the announcement bar and pop-ups ("Show On Pages" fields)
export function cleanPath(path: string) {
  return path.split(/[?#]/)[0].trim().toLowerCase().replace(/\/+$/, "") || "/";
}

/** A comma-separated list of page addresses; empty means every page. A page also covers the pages under it. */
export function showsOn(pages: string | null | undefined, pathname: string) {
  const list = (pages ?? "").split(",").map((page) => page.trim()).filter(Boolean).map(cleanPath);
  if (list.length === 0) return true;
  const current = cleanPath(pathname);
  return list.some((page) => current === page || (page !== "/" && current.startsWith(`${page}/`)));
}

/** True when an internal link points at the page being viewed (also through a changed page address) */
export function isCurrentPage(href: string, pathname: string, moves: AddressMoves) {
  if (!href.startsWith("/")) return false;
  const target = cleanPath(href);
  const current = cleanPath(pathname);
  return target === current || (moves[target] !== undefined && cleanPath(moves[target]) === current);
}
