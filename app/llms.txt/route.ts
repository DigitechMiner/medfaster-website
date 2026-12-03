import { getSiteSettings } from "@/lib/cms/site";

// Plain-text summary for AI assistants (Settings → Site Settings → SEO → AI Assistant Summary)
export const revalidate = 300;

export async function GET() {
  const { seo } = await getSiteSettings();
  const text = seo.aiSummary?.trim();
  if (!text) return new Response("Not found", { status: 404 });
  return new Response(`${text}\n`, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
