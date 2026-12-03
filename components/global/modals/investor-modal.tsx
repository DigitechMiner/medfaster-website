"use client";

import { useCallback, useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import { usePathname } from "next/navigation";
import { Heading } from "@/components/ui/heading";
import { Paragraph } from "@/components/ui/paragraph";
import { AccentText } from "@/components/ui/accent-text";
import { CtaButton } from "@/components/ui/cta-button";
import { useModalStore } from "@/stores/modalStore";
import { useTracking } from "@/components/providers/tracking";
import { hasTrackingCodes, readConsent, subscribeConsent } from "@/lib/tracking";
import type { PopupsContent } from "@/content/pages/popups";
import { ModalShell } from "./modal-shell";
import { showsOn } from "@/lib/page-match";

// Series A pop-up (Pages → Pop-ups → Series A). Opens by itself once per visit,
// a few seconds after someone arrives, only on the pages listed in "Show On Pages",
// and never over the cookie banner or on the Investors page.

export type CurrentRound = { name: string; items: { label: string; value: string }[] } | null;

const SEEN_KEY = "kr-series-a-seen";

function fingerprint(text: string) {
  let hash = 5381;
  for (const char of text) hash = ((hash << 5) + hash + char.charCodeAt(0)) >>> 0;
  return hash.toString(36);
}

export function InvestorModal({ content, round, investorsPath }: { content: PopupsContent["seriesA"]; round: CurrentRound; investorsPath: string }) {
  const { activeModal, openModal, closeModal } = useModalStore();
  const pathname = usePathname();
  const { trackingCodes } = useTracking();
  const isOpen = activeModal === "investor";
  const id = fingerprint(`${content.badge}|${content.heading}|${content.body}`);
  const rows = content.showRoundDetails && round ? round.items : [];

  // Wait until the cookie banner has been answered (or isn't shown at all)
  const [consentReady, setConsentReady] = useState(false);
  useEffect(() => {
    const check = () => setConsentReady(!hasTrackingCodes(trackingCodes) || readConsent() !== null);
    check();
    return subscribeConsent(check);
  }, [trackingCodes]);

  useEffect(() => {
    if (!content.show || !consentReady) return;
    if (pathname === investorsPath || pathname?.startsWith("/website")) return;
    if (!showsOn(content.showOnPages, pathname ?? "/")) return;
    // The site's own preview (Pages → Pop-ups) opens it from the switcher instead
    if (new URLSearchParams(window.location.search).has("kr-popup")) return;
    try {
      if (window.sessionStorage.getItem(SEEN_KEY) === id) return;
    } catch {
      // storage blocked: show it once on this page load
    }
    const timer = setTimeout(() => {
      if (useModalStore.getState().activeModal) return; // another pop-up is open
      openModal("investor");
      try {
        window.sessionStorage.setItem(SEEN_KEY, id);
      } catch {
        // storage blocked
      }
    }, Math.max(0, Number(content.delaySeconds) || 0) * 1000);
    return () => clearTimeout(timer);
  }, [content.show, content.showOnPages, content.delaySeconds, consentReady, pathname, investorsPath, id, openModal]);

  const close = useCallback(() => closeModal(), [closeModal]);
  const cta = { ...content.primaryButton, link: content.primaryButton.link === "/investors" ? investorsPath : content.primaryButton.link };

  return (
    <ModalShell isOpen={isOpen} onClose={close} labelledBy="series-a-title">
      <div className="space-y-5 text-center">
        {content.badge && (
          <span className="inline-flex items-center gap-2 rounded-full bg-[#ECFDF3] px-3 py-1 text-sm font-medium text-[#067647]">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full rounded-full bg-[#17B26A] opacity-70 motion-safe:animate-ping" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#17B26A]" />
            </span>
            {content.badge}
          </span>
        )}
        <Heading id="series-a-title" as="h2" size="sm" className="text-[#252B37]">
          <AccentText text={content.heading} />
        </Heading>
        <Paragraph size="base" className="text-[#535862] leading-relaxed">
          {content.body}
        </Paragraph>

        {rows.length > 0 && (
          <dl className="rounded-xl border border-[#E9EAEB] bg-[#F9FAFB] px-4 text-left">
            {rows.map((row, index) => (
              <div key={`${row.label}-${index}`} className={`flex items-start justify-between gap-4 py-3 ${index > 0 ? "border-t border-[#E9EAEB]" : ""}`}>
                <dt className="text-sm text-[#717680]">{row.label}</dt>
                <dd className="text-sm font-semibold text-[#252B37] text-right">{row.value}</dd>
              </div>
            ))}
          </dl>
        )}

        <div className="flex flex-col items-center gap-2 pt-1">
          <div onClickCapture={close}>
            <CtaButton cta={cta} size="lg" rightIcon={ArrowRight} className="my-0 justify-center" />
          </div>
          {content.dismissLabel && (
            <button type="button" onClick={close} className="py-2 text-sm font-medium text-[#717680] hover:text-[#252B37] focus-visible:outline-none focus-visible:underline">
              {content.dismissLabel}
            </button>
          )}
        </div>
      </div>
    </ModalShell>
  );
}
