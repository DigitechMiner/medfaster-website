import type { Metadata } from "next";
import Header from "@/components/global/header";
import HeroSection from "./sections/hero";
import GetHiredSection from "./sections/get-hired";
import { Footer } from "@/components/global/footer";
import TestimonialsSection from "./sections/testimonials";
import {
  AIHelpsSection,
  AllInOneSection,
  VerifiedSection,
  NextCareer,
} from "./sections";
import { UrgentStaffingSection } from "@/components/section/urgent-staffing";
import { ShiftToPaymentSection } from "@/components/section/shift-to-payment";
import { Screen } from "@/components/global/screen";
import { JsonLd } from "@/components/global/json-ld";
import { ORGANIZATION_ID, organizationNode } from "@/lib/seo/structured-data";
import { BASE_OPEN_GRAPH, SITE_NAME, SITE_URL } from "@/lib/seo/site";
import { getSiteSettings } from "@/lib/cms/site";
import type { SiteSettings } from "@/content/site";
import { getPageContent, getTestimonials } from "@/lib/cms/content";
import { stripAccents } from "@/components/ui/accent-text";

// Facts only: no ratings, prices or statistics
function structuredData(site: SiteSettings) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      organizationNode(site),
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        name: SITE_NAME,
        url: SITE_URL,
        inLanguage: "en-CA",
        publisher: { "@id": ORGANIZATION_ID },
      },
      {
        "@type": "MobileApplication",
        name: "KeRaeva",
        description:
          "The KeRaeva app for healthcare professionals: profile and document verification, AI interviews, jobs and urgent shifts, check-in and earnings.",
        applicationCategory: "BusinessApplication",
        // iOS is listed once its App Store link is set in Site Settings
        operatingSystem: site.apps.appStoreUrl ? "Android, iOS" : "Android",
        installUrl: site.apps.googlePlayUrl,
        downloadUrl: [site.apps.googlePlayUrl, site.apps.appStoreUrl].filter(Boolean),
        offers: { "@type": "Offer", price: "0", priceCurrency: "CAD" },
        publisher: { "@id": ORGANIZATION_ID },
      },
    ],
  };
}

// Text, images and buttons come from the admin panel (Pages → Home)
export async function generateMetadata(): Promise<Metadata> {
  const { seo } = await getPageContent("home");
  return {
    title: stripAccents(seo.title),
    description: seo.description,
    openGraph: {
      ...BASE_OPEN_GRAPH,
      title: stripAccents(seo.shareTitle || seo.title),
      description: seo.shareDescription || seo.description,
    },
  };
}

export default async function Home() {
  const [content, testimonials, site] = await Promise.all([
    getPageContent("home"),
    getTestimonials("home"),
    getSiteSettings(),
  ]);

  return (
    <Screen>
      <JsonLd data={structuredData(site)} />
      <Header>
        <HeroSection content={content.hero} />
      </Header>
      {content.journey.show && <GetHiredSection content={content.journey} />}
      {content.urgentStaffing.show && (
        <UrgentStaffingSection content={content.urgentStaffing} />
      )}
      {content.ai.show && <AIHelpsSection content={content.ai} />}
      {content.trust.show && <VerifiedSection content={content.trust} />}
      {content.ecosystem.show && (
        <AllInOneSection content={content.ecosystem} />
      )}
      {content.shiftToPayment.show && (
        <ShiftToPaymentSection content={content.shiftToPayment} />
      )}
      {content.testimonials.show && (
        <TestimonialsSection
          items={testimonials}
          content={content.testimonials}
        />
      )}
      {content.closingCtas.show && <NextCareer content={content.closingCtas} />}
      <Footer />
    </Screen>
  );
}
