import type { Access, CollectionConfig } from "payload";
import { isLoggedIn } from "../access";
import { isValidDeckToken } from "../../lib/investors/deck-token";

// Private files such as the investor pitch deck. Unlike the Media Library they
// are not public: only signed-in editors can open them, plus visitors holding
// the short-lived download link the Investors page gives after its form.
// The file request itself, including the lookup cloud storage (Vercel Blob)
// makes while serving it, which runs without isReadingStaticFile
function isFileRequest(req: Parameters<Access>[0]["req"], isReadingStaticFile?: boolean) {
  if (isReadingStaticFile) return true;
  if (req.routeParams?.filename) return true;
  try {
    return /\/documents\/file\/[^/]+$/.test(new URL(req.url ?? "", "http://localhost").pathname);
  } catch {
    return false;
  }
}

const canRead: Access = ({ req, isReadingStaticFile }) =>
  Boolean(req.user) || (isFileRequest(req, isReadingStaticFile) && isValidDeckToken(req.searchParams?.get("token")));

export const Documents: CollectionConfig = {
  slug: "documents",
  labels: { singular: "File", plural: "Files" },
  admin: {
    group: "Content",
    defaultColumns: ["filename", "title", "updatedAt"],
    description: "Private PDF files, such as the investor pitch deck. Visitors can only download them after filling in the form on the Investors page.",
  },
  access: { read: canRead, create: isLoggedIn, update: isLoggedIn, delete: isLoggedIn },
  fields: [
    {
      name: "title",
      type: "text",
      admin: { description: "Name for your own reference, e.g. Pitch deck – December 2026." },
    },
  ],
  upload: {
    mimeTypes: ["application/pdf"],
  },
};
