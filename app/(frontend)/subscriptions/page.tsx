import type { Metadata } from "next";
import { Section } from "@/components/ui/section";
import Header from "@/components/global/header";
import { Footer } from "@/components/global/footer";
import { Screen } from "@/components/global/screen";
import { Heading } from "@/components/ui/heading";
import { Paragraph } from "@/components/ui/paragraph";
import { AccentText, stripAccents } from "@/components/ui/accent-text";
import { getPageContent } from "@/lib/cms/content";
import { PricingCards } from "./components/pricing-cards";
import { pagePath } from "@/lib/cms/page-addresses";
import { BASE_OPEN_GRAPH } from "@/lib/seo/site";
import { JsonLd } from "@/components/global/json-ld";
import { pageGraph } from "@/lib/seo/structured-data";

// Text and plans come from the admin panel (Pages → Pricing)
export async function generateMetadata(): Promise<Metadata> {
  const { seo } = await getPageContent("pricing");
  const canonical = await pagePath("pricing");
  const title = stripAccents(seo.title);
  return { title, description: seo.description, alternates: { canonical }, openGraph: { ...BASE_OPEN_GRAPH, url: canonical, title, description: seo.description } };
}

export default async function SubscriptionsPage() {
  const [content, path] = await Promise.all([getPageContent("pricing"), pagePath("pricing")]);
  return (
    <Screen>
      <JsonLd data={pageGraph({ title: stripAccents(content.seo.title), description: content.seo.description, path, crumb: "Pricing" })} />
      <Header>
        {/* Hero */}
        <Section className="pt-2 md:pt-4 lg:pt-6 xl:pt-8 text-center">
          <div className="space-y-4 max-w-2xl mx-auto">
            <Heading as="h1" size="lg" className="text-[#252B37]" weight="normal">
              <AccentText text={content.hero.heading} accentClassName="font-medium" />
            </Heading>
            <Paragraph size="sm" className="text-[#717680]">
              {content.hero.body}
            </Paragraph>
          </div>
        </Section>
      </Header>

      {/* Pricing Cards */}
      <Section className="bg-[#FDF3EC]">
        <PricingCards plans={content.plans.items} />
      </Section>

      <Footer />
    </Screen>
  );
}
