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

// Text, round details and the pitch deck PDF come from the admin panel (Pages → Investors)
export async function generateMetadata(): Promise<Metadata> {
  const { seo } = await getPageContent("investors");
  const canonical = await pagePath("investors");
  return { title: stripAccents(seo.title), description: seo.description, alternates: { canonical } };
}

export default async function InvestorsPage() {
  const content = await getPageContent("investors");
  // Only whether a deck exists reaches the browser; the file itself is private
  const { deckFile, ...deck } = content.deck;
  const hasDeck = Boolean(deckFile);

  return (
    <Screen>
      <Header>
        <PageTitle title={content.pageHeader.title} crumbs={[{ label: "Home", href: "/" }, { label: content.pageHeader.breadcrumb }]} eyebrow={content.pageHeader.eyebrow} intro={content.pageHeader.intro} linksHeading={content.pageHeader.linksHeading} links={content.pageHeader.links} />
      </Header>

      <InvestorsHero hero={content.hero} round={content.round} hasDeck={hasDeck} />

      {content.why.show && <WhyKeraeva content={content.why} />}

      <Section id="investor-contact" className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 scroll-mt-6">
        <InvestorContact contact={content.contact} deck={deck} form={content.form} hasDeck={hasDeck} />
      </Section>

      <Footer />
    </Screen>
  );
}
