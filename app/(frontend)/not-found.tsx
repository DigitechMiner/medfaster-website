import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Header from "@/components/global/header";
import { Footer } from "@/components/global/footer";
import { Screen } from "@/components/global/screen";
import { Section } from "@/components/ui/section";
import { Heading } from "@/components/ui/heading";
import { Paragraph } from "@/components/ui/paragraph";
import { AccentText, stripAccents } from "@/components/ui/accent-text";
import { CtaButton } from "@/components/ui/cta-button";
import { getPageContent } from "@/lib/cms/content";

// Shown for any page that doesn't exist. Text and links: Pages → Page Not Found (404).
// Next.js adds noindex to this page automatically.
export async function generateMetadata(): Promise<Metadata> {
  const { seo } = await getPageContent("notFound");
  return { title: stripAccents(seo.title), description: seo.description };
}

export default async function NotFound() {
  const { content } = await getPageContent("notFound");
  const links = content.links.filter((link) => link.label && link.link);

  return (
    <Screen>
      <Header>
        <Section className="pt-6 md:pt-10 lg:pt-14 pb-10 md:pb-16">
          <div className="mx-auto max-w-3xl text-center space-y-5">
            {content.eyebrow && (
              <Paragraph size="sm" className="text-[#C44408] font-semibold uppercase tracking-wider">
                {content.eyebrow}
              </Paragraph>
            )}
            <Heading as="h1" size="lg" className="text-[#252B37]">
              <AccentText text={content.heading} />
            </Heading>
            <Paragraph size="lg" className="text-[#717680] leading-relaxed">
              {content.body}
            </Paragraph>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <CtaButton cta={content.primaryButton} className="my-0" />
              <CtaButton cta={content.secondaryButton} variant="secondary" className="my-0" />
            </div>
          </div>
        </Section>
      </Header>

      {links.length > 0 && (
        <Section>
          <Heading as="h2" size="sm" className="text-[#252B37] mb-6">
            {content.linksHeading}
          </Heading>
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {links.map((link) => (
              <li key={`${link.label}-${link.link}`}>
                <Link
                  href={link.link}
                  className="group flex h-full flex-col rounded-2xl border border-[#E9EAEB] bg-white p-5 transition duration-300 hover:-translate-y-1 hover:border-[#F3651B]/40 hover:shadow-[0_16px_40px_rgba(37,43,55,0.08)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F3651B]/50 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                >
                  <span className="flex items-center justify-between gap-2 font-semibold text-[#252B37] group-hover:text-[#F3651B]">
                    {link.label}
                    <ArrowUpRight className="size-4 shrink-0 text-[#F3651B]" aria-hidden="true" />
                  </span>
                  {link.description && <span className="mt-1 text-sm text-[#717680]">{link.description}</span>}
                </Link>
              </li>
            ))}
          </ul>
        </Section>
      )}
      <Footer />
    </Screen>
  );
}
