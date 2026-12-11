import type { Metadata } from "next";
import { draftMode } from "next/headers";
import "./globals.css";
import { fonts } from "@/lib/font";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { Analytics } from "@vercel/analytics/next";
import { Tracking } from "@/components/global/tracking";
import { PreviewMode } from "@/components/global/preview-mode";
import { GlobalModals } from "@/components/global/modals";
import { getPageContent } from "@/lib/cms/content";
import { Preloader } from "@/components/global/preloader";
import { ScrollReveal } from "@/components/global/scroll-reveal";
import { BASE_OPEN_GRAPH, SITE_URL } from "@/lib/seo/site";
import { getSiteSettings } from "@/lib/cms/site";
import { getHeaderFooter } from "@/lib/cms/header-footer";
import { SiteSettingsProvider } from "@/components/providers/site-settings";
import { HeaderFooterProvider } from "@/components/providers/header-footer";
import { TrackingProvider } from "@/components/providers/tracking";
import { getTracking } from "@/lib/cms/tracking";
import { getAddressMoves, pagePath } from "@/lib/cms/page-addresses";
import { PageMovesProvider } from "@/components/providers/page-moves";
import { visibleRounds } from "@/lib/investors/rounds";
import { buttonCss } from "@/lib/buttons";

// Favicon comes from Settings → Site Settings → Branding
export async function generateMetadata(): Promise<Metadata> {
  const [{ branding }, { siteVerification }] = await Promise.all([getSiteSettings(), getTracking()]);
  return {
    metadataBase: new URL(SITE_URL),
    title: "KeRaeva | AI-Powered Healthcare Workforce Platform in Canada",
    description:
      "KeRaeva is an AI-powered healthcare workforce platform connecting healthcare organizations and professionals across Canada for hiring, urgent staffing, shifts and payments.",
    // "./" resolves to each page's own URL
    alternates: { canonical: "./" },
    // Share image on every page (Site Settings → Branding → Share Image)
    openGraph: BASE_OPEN_GRAPH,
    twitter: { card: "summary_large_image" },
    // Search Console / Bing Webmaster Tools codes (Settings → Tracking & Analytics)
    verification: {
      google: siteVerification.googleSiteVerification || undefined,
      other: siteVerification.bingSiteVerification ? { "msvalidate.01": siteVerification.bingSiteVerification } : undefined,
    },
    icons: { icon: branding.faviconImage, shortcut: branding.faviconImage, apple: branding.faviconImage },
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Shared by the header, footer, popups and buttons on every page
  const [siteSettings, headerFooter, popups, tracking, { isEnabled: previewing }, investors, investorsPath, pageMoves] = await Promise.all([getSiteSettings(), getHeaderFooter(), getPageContent("popups"), getTracking(), draftMode(), getPageContent("investors"), pagePath("investors"), getAddressMoves()]);
  // The round marked Current on the Investors page, for the Series A pop-up
  const current = visibleRounds(investors.round.rounds).find((round) => round.current);
  const currentRound = current ? { name: current.name, items: current.items } : null;
  return (
    <html lang="en-CA" className={fonts}>
      <body
        className="font-sans"
        // Loading placeholder for photos (Site Settings → Branding)
        style={{ "--kr-placeholder-image": `url("${siteSettings.branding.placeholderImage}")` } as React.CSSProperties}
      >
        {/* Every button's shape, size and colours (Site Settings → Buttons) */}
        <style id="kr-buttons" dangerouslySetInnerHTML={{ __html: buttonCss(siteSettings.buttons) }} />
        <SiteSettingsProvider value={siteSettings}>
        <HeaderFooterProvider value={headerFooter}>
        <TrackingProvider value={tracking}>
        <PageMovesProvider value={pageMoves}>
        <Preloader />
        {children}
        <GlobalModals content={popups} currentRound={currentRound} investorsPath={investorsPath} />
        <ScrollReveal />
        <ToastContainer
          position="top-right"
          autoClose={3000}
          hideProgressBar={false}
          newestOnTop={false}
          closeOnClick
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
          theme="light"
        />
        {!previewing && <Analytics />}
        {/* Tag Manager, Google Analytics and Meta Pixel (Settings → Tracking & Analytics), after cookie consent.
            Off while previewing drafts, so editors' visits aren't counted. */}
        {previewing ? <PreviewMode /> : <Tracking />}
        </PageMovesProvider>
        </TrackingProvider>
        </HeaderFooterProvider>
        </SiteSettingsProvider>
      </body>
    </html>
  );
}
