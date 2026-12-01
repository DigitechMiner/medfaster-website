import { NextResponse, type NextRequest } from "next/server";
import { ADDRESSABLE_PAGES, type AddressMoves } from "./lib/page-addresses";

// Optional admin subdomain.
// Set ADMIN_HOST in the Vercel project settings (for example "manage.keraeva.com")
// to serve the admin panel from its own subdomain:
// - every page on that host opens the admin (its "/" is the admin dashboard),
// - keraeva.com/website redirects there,
// - the whole host is kept out of search engines.
// Without ADMIN_HOST the admin stays at keraeva.com/website.

const ADMIN_PATH = "/website";
const ADMIN_HOST = (process.env.ADMIN_HOST || "").trim().toLowerCase().replace(/^https?:\/\//, "").replace(/\/.*$/, "");

// Requests that must reach the app unchanged on the admin host
const PASSTHROUGH = /^\/(api|_next|website)(\/|$)|\.[a-z0-9]+$/i;

// Page addresses changed in the admin (Pages → <page> → Page address).
// Read from /api/page-addresses and reused for 30 seconds per server instance.
const BUILT_IN_PATHS = new Set<string>(Object.values(ADDRESSABLE_PAGES));
const SINGLE_SEGMENT = /^\/[a-z0-9-]+$/;
let moves: { value: AddressMoves; at: number } = { value: {}, at: 0 };

async function addressMoves(request: NextRequest): Promise<AddressMoves> {
  if (Date.now() - moves.at < 30_000) return moves.value;
  try {
    const response = await fetch(new URL("/api/page-addresses", request.url), { headers: { "x-kr-proxy": "1" }, cache: "no-store" });
    if (response.ok) moves = { value: (await response.json()) as AddressMoves, at: Date.now() };
  } catch {
    // keep the last known addresses
  }
  if (!moves.at) moves.at = Date.now() - 20_000; // retry soon after a failed first load
  return moves.value;
}

async function pageAddress(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const path = pathname.toLowerCase().replace(/\/+$/, "") || "/";
  if (!SINGLE_SEGMENT.test(path)) return null;
  const current = await addressMoves(request);
  // Built-in address of a page that moved: forward to the new one
  if (BUILT_IN_PATHS.has(path) && current[path]) return NextResponse.redirect(new URL(`${current[path]}${search}`, request.url), 308);
  // New address: show the built-in page, keeping the new address in the browser
  const builtIn = Object.keys(current).find((from) => current[from] === path);
  if (builtIn) return NextResponse.rewrite(new URL(`${builtIn}${search}`, request.url));
  return null;
}

export async function proxy(request: NextRequest) {
  const host = (request.headers.get("host") || "").toLowerCase().split(":")[0];
  const { pathname, search } = request.nextUrl;

  if (!ADMIN_HOST || host !== ADMIN_HOST) {
    const moved = await pageAddress(request);
    if (moved) return moved;
  }

  if (!ADMIN_HOST) return NextResponse.next();

  if (host === ADMIN_HOST) {
    if (pathname === "/robots.txt") {
      return new NextResponse("User-agent: *\nDisallow: /\n", { headers: { "Content-Type": "text/plain", "X-Robots-Tag": "noindex, nofollow" } });
    }
    const response = PASSTHROUGH.test(pathname)
      ? NextResponse.next()
      : NextResponse.rewrite(new URL(`${ADMIN_PATH}${pathname === "/" ? "" : pathname}${search}`, request.url));
    response.headers.set("X-Robots-Tag", "noindex, nofollow");
    return response;
  }

  // On the main site the admin lives only on its subdomain
  if (pathname === ADMIN_PATH || pathname.startsWith(`${ADMIN_PATH}/`)) {
    const target = new URL(`${pathname}${search}`, `https://${ADMIN_HOST}`);
    return NextResponse.redirect(target, 308);
  }

  return NextResponse.next();
}

export const config = {
  // Skip static assets and image optimisation
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
