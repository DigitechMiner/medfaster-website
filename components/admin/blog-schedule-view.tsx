import { redirect } from "next/navigation";
import { Plus } from "lucide-react";
import type { AdminViewServerProps } from "payload";
import { DefaultTemplate } from "@payloadcms/next/templates";
import { ButtonLink, PageHeader } from "./ui";
import { adminUrl } from "./paths";
import { ScheduleBoard, type SchedulePost } from "./blog-schedule-board";

// /website/blog-schedule: see what goes live when, and spread finished drafts
// over the coming days (e.g. one a day at 9:00) so the blog keeps posting itself.
export async function BlogScheduleView({ initPageResult, params, searchParams }: AdminViewServerProps) {
  const { req, permissions, visibleEntities, locale } = initPageResult;
  const { payload, user } = req;
  if (!user) redirect(adminUrl(`/login?redirect=${encodeURIComponent(adminUrl("/blog-schedule"))}`));

  let posts: SchedulePost[] = [];
  try {
    // Without draft: published posts as they are on the website, unpublished ones as their latest draft
    const result = await payload.find({
      collection: "posts",
      depth: 1,
      limit: 500,
      sort: "publishedDate",
      user,
      overrideAccess: false,
      select: { title: true, slug: true, excerpt: true, coverImage: true, content: true, _status: true, publishedDate: true, updatedAt: true },
    });
    posts = result.docs.map((doc) => {
      const cover = doc.coverImage && typeof doc.coverImage === "object" ? doc.coverImage : null;
      return {
        id: doc.id,
        title: doc.title,
        slug: doc.slug,
        status: doc._status ?? "draft",
        publishedDate: doc.publishedDate,
        updatedAt: doc.updatedAt,
        thumbnail: cover?.url ?? null,
        // Publishing needs these, so the planner can warn before trying
        missing: [!doc.excerpt?.trim() && "summary", !doc.coverImage && "cover image", !doc.content && "article text"].filter(Boolean) as string[],
      };
    });
  } catch {
    // not readable
  }

  return (
    <DefaultTemplate
      i18n={req.i18n}
      locale={locale}
      params={params}
      payload={payload}
      permissions={permissions}
      searchParams={searchParams}
      user={user}
      viewActions={payload.config.admin?.components?.actions}
      visibleEntities={visibleEntities}
    >
      <div className="kr-view">
        <PageHeader
          title="Blog Schedule"
          subtitle="Write posts ahead, then spread them over the coming days. Each one appears on the website by itself at its time."
          actions={<ButtonLink href={adminUrl("/collections/posts/create")} icon={Plus}>New post</ButtonLink>}
        />
        <ScheduleBoard posts={posts} />
      </div>
    </DefaultTemplate>
  );
}
