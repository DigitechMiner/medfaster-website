import type { Metadata } from "next";
import { Section } from "@/components/ui/section";
import Header from "@/components/global/header";
import { Footer } from "@/components/global/footer";
import { Screen } from "@/components/global/screen";
import { PageTitle } from "@/components/global/page-title";
import { stripAccents } from "@/components/ui/accent-text";
import { getPageContent } from "@/lib/cms/content";
import { ContactInfoSection } from "./components/info";
import { ContactForm } from "./components/form";
import { pagePath } from "@/lib/cms/page-addresses";
import { BASE_OPEN_GRAPH } from "@/lib/seo/site";
import { JsonLd } from "@/components/global/json-ld";
import { pageGraph, organizationNode } from "@/lib/seo/structured-data";
import { getSiteSettings } from "@/lib/cms/site";

// Text comes from the admin panel (Pages → Contact Us)
export async function generateMetadata(): Promise<Metadata> {
  const { seo } = await getPageContent("contact");
  const canonical = await pagePath("contact");
  const title = stripAccents(seo.title);
  return { title, description: seo.description, alternates: { canonical }, openGraph: { ...BASE_OPEN_GRAPH, url: canonical, title, description: seo.description } };
}

export default async function ContactUsPage() {
  const [content, site, path] = await Promise.all([getPageContent("contact"), getSiteSettings(), pagePath("contact")]);
  return (
    <Screen>
      <JsonLd data={pageGraph({ type: "ContactPage", title: stripAccents(content.seo.title), description: content.seo.description, path, crumb: "Contact Us", mainEntity: organizationNode(site) })} />
      <Header>
        <PageTitle title={content.pageHeader.title} crumbs={[{ label: "Home", href: "/" }, { label: content.pageHeader.breadcrumb }]} eyebrow={content.pageHeader.eyebrow} intro={content.pageHeader.intro} linksHeading={content.pageHeader.linksHeading} links={content.pageHeader.links} />
      </Header>

      <Section className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16">
        <ContactInfoSection content={content.intro} />
        <ContactForm content={content.form} />
      </Section>

      {/* Footer */}
      <Footer />
    </Screen>
  );
}
