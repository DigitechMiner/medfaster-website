import type { ModalId } from "@/stores/modalStore";
import type { AddressMoves } from "@/lib/page-addresses";

// How a link typed in the admin panel behaves on the website
export type ResolvedLink =
  | { kind: "modal"; modal: ModalId }
  | { kind: "recruiter" }
  | { kind: "external"; href: string }
  | { kind: "internal"; href: string }
  | { kind: "none" };

const MODAL_LINKS: Record<string, ModalId> = {
  "#get-app": "get-app",
  "#get-started": "get-started",
  "#request-demo": "request-demo",
};

// An internal link to a built-in page whose address was changed in the admin
// goes straight to the new address (keeping any #section or ?query), not through a redirect
function followMove(href: string, moves?: AddressMoves) {
  if (!moves || !href.startsWith("/")) return href;
  const [, path, rest] = href.match(/^([^?#]*)(.*)$/) as RegExpMatchArray;
  const moved = moves[path.replace(/\/+$/, "").toLowerCase() || "/"];
  return moved ? moved + rest : href;
}

export function resolveLink(link?: string | null, moves?: AddressMoves): ResolvedLink {
  const value = (link || "").trim();
  if (!value) return { kind: "none" };
  if (MODAL_LINKS[value]) return { kind: "modal", modal: MODAL_LINKS[value] };
  if (value === "#start-hiring") return { kind: "recruiter" };
  if (/^(https?:|mailto:|tel:)/i.test(value)) return { kind: "external", href: value };
  return { kind: "internal", href: followMove(value.startsWith("/") || value.startsWith("#") ? value : `/${value}`, moves) };
}

// Digits for tel: links, assuming North American numbers
export function telHref(phone: string) {
  const digits = phone.replace(/\D/g, "");
  return `tel:+${digits.length === 10 ? "1" + digits : digits}`;
}
