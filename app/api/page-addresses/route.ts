import { NextResponse } from "next/server";
import { getAddressMoves } from "@/lib/cms/page-addresses";

// Published page address changes, read by proxy.ts: { "/investors": "/investors-deck" }
export const dynamic = "force-dynamic";

export async function GET() {
  const moves = await getAddressMoves();
  return NextResponse.json(moves, { headers: { "Cache-Control": "public, max-age=0, s-maxage=20, stale-while-revalidate=60" } });
}
