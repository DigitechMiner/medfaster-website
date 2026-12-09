import type { Metadata } from "next";
import Header from "@/components/global/header";
import { Footer } from "@/components/global/footer";
import { Screen } from "@/components/global/screen";
import { PageTitle } from "@/components/global/page-title";
import { Section } from "@/components/ui/section";
import { stripAccents } from "@/components/ui/accent-text";
import { getPageContent } from "@/lib/cms/content";
import { InvestorsHero } from "./components/hero";
import { WhyKeraeva } from "./components/why";
import { InvestorContact } from "./components/contact";
import { pagePath } from "@/lib/cms/page-addresses";
import { BASE_OPEN_GRAPH } from "@/lib/seo/site";
import { JsonLd } from "@/components/global/json-ld";
import { pageGraph } from "@/lib/seo/structured-data";

// Text, round details and the pitch deck PDF come from the admin panel (Pages → Investors)
export async function generateMetadata(): Promise<Metadata> {
  const { seo } = await getPageContent("investors");
  const canonical = await pagePath("investors");
  const title = stripAccents(seo.title);
  return { title, description: seo.description, alternates: { canonical }, openGraph: { ...BASE_OPEN_GRAPH, url: canonical, title, description: seo.description } };
}

export default async function InvestorsPage() {
  const [content, path] = await Promise.all([getPageContent("investors"), pagePath("investors")]);
  // Only whether a deck exists reaches the browser; the file itself is private
  const { deckFile, ...deck } = content.deck;
  const hasDeck = Boolean(deckFile);

  return (
    <Screen>
      <JsonLd data={pageGraph({ title: stripAccents(content.seo.title), description: content.seo.description, path, crumb: "Investors" })} />
      <Header>
        <PageTitle title={content.pageHeader.title} crumbs={[{ label: "Home", href: "/" }, { label: content.pageHeader.breadcrumb }]} eyebrow={content.pageHeader.eyebrow} intro={content.pageHeader.intro} linksHeading={content.pageHeader.linksHeading} links={content.pageHeader.links} />
      </Header>

      <InvestorsHero hero={content.hero} round={content.round} hasDeck={hasDeck} />

      {content.why.show && <WhyKeraeva content={content.why} />}

      <Section id="investor-contact" className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 scroll-mt-6">
        <InvestorContact contact={content.contact} deck={deck} form={content.form} hasDeck={hasDeck} />
      </Section>

      {content.legalNotice.show && content.legalNotice.body.trim() && (
        <Section>
          <aside aria-labelledby="investor-legal-notice" className="max-w-4xl">
            <h2 id="investor-legal-notice" className="text-sm font-semibold text-[#252B37]">
              {content.legalNotice.heading}
            </h2>
            <div className="mt-3 space-y-3 text-xs md:text-sm leading-relaxed text-[#535862]">
              {content.legalNotice.body.split(/\n\s*\n/).map((paragraph, i) => (
                <p key={i}>{paragraph.trim()}</p>
              ))}
            </div>
          </aside>
        </Section>
      )}

      <Footer />
    </Screen>
  );
}
