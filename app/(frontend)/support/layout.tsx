import type { Metadata } from "next";
import { JsonLd } from "@/components/global/json-ld";
import { getFaqs, getPageContent } from "@/lib/cms/content";
import { stripAccents } from "@/components/ui/accent-text";
import { pagePath } from "@/lib/cms/page-addresses";

// Title and description come from the admin panel (Pages → Support)
export async function generateMetadata(): Promise<Metadata> {
  const { seo } = await getPageContent("support");
  const canonical = await pagePath("support");
  return { title: stripAccents(seo.title), description: seo.description, alternates: { canonical } };
}

export default async function Layout({ children }: { children: React.ReactNode }) {
  const faqs = await getFaqs();
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: { "@type": "Answer", text: faq.answer },
          })),
        }}
      />
      {children}
    </>
  );
}
