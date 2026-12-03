import type { CollectionConfig } from "payload";
import { isLoggedIn, livePostsOrLoggedIn } from "../access";
import { revalidateHooks } from "../hooks/revalidate";
import { slugField, textList } from "../fields/text-list";

export const Posts: CollectionConfig = {
  slug: "posts",
  labels: { singular: "Blog Post", plural: "Blog Posts" },
  admin: {
    group: "Content",
    useAsTitle: "title",
    defaultColumns: ["title", "schedule", "publishedDate", "author"],
    description: "Articles on the Blog page. A published post with a future date is scheduled: it appears on the website at that date and time. Plan many at once under Blog Schedule.",
    components: { beforeListTable: ["/components/admin/status-tabs#StatusTabs"] },
    preview: (doc) => `/blog/${doc.slug}`,
  },
  versions: { drafts: true, maxPerDoc: 25 },
  access: { read: livePostsOrLoggedIn, create: isLoggedIn, update: isLoggedIn, delete: isLoggedIn },
  hooks: revalidateHooks,
  defaultSort: "-publishedDate",
  fields: [
    { name: "title", type: "text", required: true },
    slugField("title"),
    {
      type: "row",
      fields: [
        { name: "author", type: "text", required: true, defaultValue: "KeRaeva Team" },
        {
          name: "publishedDate",
          label: "Publish date & time",
          type: "date",
          required: true,
          defaultValue: () => new Date().toISOString(),
          admin: {
            date: { pickerAppearance: "dayAndTime", displayFormat: "MMM d, yyyy h:mm a", timeIntervals: 15 },
            description: "Pick a future date and time, then Publish, to schedule the post. Times are in your computer's timezone.",
          },
        },
      ],
    },
    { name: "excerpt", type: "textarea", required: true, admin: { description: "One or two sentences shown on the blog list. Also used as the description in Google results (best at 150–160 characters)." } },
    {
      name: "seoTitle",
      label: "SEO title",
      type: "text",
      admin: {
        description: "Shorter title for Google results and browser tabs, about 50 characters (\" | KeRaeva\" is added). Leave empty to use the article title.",
      },
    },
    { name: "coverImage", label: "Cover image", type: "upload", relationTo: "media", required: true },
    textList("tags", { label: "Tags", itemLabel: "Tag" }),
    // Live / Scheduled / Draft, worked out from the status and publish date
    {
      name: "schedule",
      label: "Status",
      type: "ui",
      admin: {
        position: "sidebar",
        components: {
          Field: "/components/admin/post-schedule#PostScheduleField",
          Cell: "/components/admin/post-schedule#PostScheduleCell",
        },
      },
    },
    { name: "featured", type: "checkbox", defaultValue: false, admin: { position: "sidebar" } },
    { name: "content", type: "richText", required: true },
  ],
};
