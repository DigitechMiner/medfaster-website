import type { Metadata } from "next";
import Header from "@/components/global/header";
import { Footer } from "@/components/global/footer";
import { Screen } from "@/components/global/screen";
import { PageTitle } from "@/components/global/page-title";
import { stripAccents } from "@/components/ui/accent-text";
import { getPageContent } from "@/lib/cms/content";
import { getTeam } from "@/lib/cms/team";
import { AboutSections } from "./sections";
import { pagePath } from "@/lib/cms/page-addresses";
import { BASE_OPEN_GRAPH } from "@/lib/seo/site";
import { JsonLd } from "@/components/global/json-ld";
import { pageGraph, organizationNode } from "@/lib/seo/structured-data";
import { getSiteSettings } from "@/lib/cms/site";

// Text, images and buttons come from the admin panel (Pages → About)
export async function generateMetadata(): Promise<Metadata> {
  const { seo } = await getPageContent("about");
  const canonical = await pagePath("about");
  const title = stripAccents(seo.title);
  return { title, description: seo.description, alternates: { canonical }, openGraph: { ...BASE_OPEN_GRAPH, url: canonical, title, description: seo.description } };
}

export default async function AboutUsPage() {
  const [content, team, site, path] = await Promise.all([getPageContent("about"), getTeam(), getSiteSettings(), pagePath("about")]);

  return (
    <Screen>
      <JsonLd data={pageGraph({ type: "AboutPage", title: stripAccents(content.seo.title), description: content.seo.description, path, crumb: "About", mainEntity: organizationNode(site) })} />
      <Header>
        <PageTitle title={content.pageHeader.title} crumbs={[{ label: "Home", href: "/" }, { label: content.pageHeader.breadcrumb }]} eyebrow={content.pageHeader.eyebrow} intro={content.pageHeader.intro} linksHeading={content.pageHeader.linksHeading} links={content.pageHeader.links} />
      </Header>
      <AboutSections content={content} team={team} />
      <Footer />
    </Screen>
  );
}
