import type { Metadata } from "next";
import { JobListingsSection } from "./components/job-listings";
import { CareerCTASection } from "@/components/section/career";
import Header from "@/components/global/header";
import { Footer } from "@/components/global/footer";
import { Screen } from "@/components/global/screen";
import { PageTitle } from "@/components/global/page-title";
import { stripAccents } from "@/components/ui/accent-text";
import { getJobs, getPageContent } from "@/lib/cms/content";
import { JsonLd } from "@/components/global/json-ld";
import { pageGraph } from "@/lib/seo/structured-data";
import { SITE_URL } from "@/lib/seo/site";

// Text comes from the admin panel (Pages → Careers); openings from Content → Job Openings
export async function generateMetadata(): Promise<Metadata> {
  const { seo } = await getPageContent("careers");
  return { title: stripAccents(seo.title), description: seo.description };
}

export default async function CareersPage() {
  const [content, jobs] = await Promise.all([getPageContent("careers"), getJobs()]);
  // Open roles, each with its own JobPosting on /careers/[slug]
  const openings = jobs.length
    ? { "@type": "ItemList", itemListElement: jobs.map((job, index) => ({ "@type": "ListItem", position: index + 1, name: job.title, url: `${SITE_URL}/careers/${job.slug}` })) }
    : undefined;
  return (
    <Screen>
      <JsonLd data={pageGraph({ type: "CollectionPage", title: stripAccents(content.seo.title), description: content.seo.description, path: "/careers", crumb: "Careers", mainEntity: openings })} />
      <Header>
        <PageTitle
          title={content.pageHeader.title}
          eyebrow={content.pageHeader.eyebrow}
          intro={content.pageHeader.intro}
          linksHeading={content.pageHeader.linksHeading}
          links={content.pageHeader.links}
          crumbs={[{ label: content.pageHeader.parentLabel, href: "/about" }, { label: content.pageHeader.breadcrumb }]}
        />
      </Header>

      <JobListingsSection jobs={jobs} noOpenings={content.noOpenings} />

      {/* Career CTA */}
      {content.careerCta.show && <CareerCTASection content={content.careerCta} />}

      <Footer />
    </Screen>
  );
}
