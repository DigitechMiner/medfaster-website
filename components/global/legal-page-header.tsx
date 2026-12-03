import { PageTitle } from "./page-title";

// Title + breadcrumb used at the top of legal pages (same style as other inner pages)
export function LegalPageHeader({ title, showBreadcrumb = true }: { title: string; showBreadcrumb?: boolean }) {
  return <PageTitle title={title} eyebrow="Legal" crumbs={showBreadcrumb ? [{ label: "Home", href: "/" }, { label: title }] : []} />;
}
