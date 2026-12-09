import sharp from "sharp";
import { getBlogPost } from "@/lib/cms/content";

// A blog post's share image (LinkedIn, Facebook, X, Slack…) as a 1200x630 JPEG.
// Cover images are stored as WebP under /api/, which robots.txt keeps crawlers
// out of, and LinkedIn may not show WebP previews. This address is crawlable
// and JPEG works everywhere.
export async function GET(request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getBlogPost(slug);
  if (!post?.image) return new Response("Not found", { status: 404 });

  const source = await fetch(new URL(post.image, request.url));
  if (!source.ok) return new Response("Not found", { status: 404 });

  const jpeg = await sharp(Buffer.from(await source.arrayBuffer()))
    .resize(1200, 630, { fit: "cover" })
    .flatten({ background: "#ffffff" })
    .jpeg({ quality: 85, mozjpeg: true })
    .toBuffer();

  return new Response(new Uint8Array(jpeg), {
    headers: {
      "Content-Type": "image/jpeg",
      "Cache-Control": "public, max-age=86400, s-maxage=604800, stale-while-revalidate=86400",
    },
  });
}
