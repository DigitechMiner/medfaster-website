"use client";

import Image from "@/components/ui/image";
import { Section } from "@/components/ui/section";
import { Heading } from "@/components/ui/heading";
import { Paragraph, ResponsiveParagraph } from "@/components/ui/paragraph";
import { CustomButton } from "@/components/ui/custom-button";
import { CtaButton } from "@/components/ui/cta-button";
import { AccentText } from "@/components/ui/accent-text";
import type { Cta } from "@/components/ui/cta-button";
import { Activity, ArrowRight, CalendarCheck, Check, CircleCheck, MapPin, Wallet, type LucideIcon } from "lucide-react";
import { IconChip } from "@/components/ui/icon-chip";
import { useModalStore } from "@/stores/modalStore";
import { useSiteSettings } from "@/components/providers/site-settings";
import { WORKFORCE_STEPS } from "@/utils/constant";

type Audience = "everyone" | "organizations" | "professionals";

export type ShiftToPaymentContent = {
  heading: string;
  body: string;
  steps: string[];
  cta: Cta;
  sampleAmount: string;
  sampleShift: string;
  sampleStatus: string;
};

interface ShiftToPaymentSectionProps {
  // Adjusts the copy and CTA; the layout is the same everywhere
  audience?: Audience;
  // Text and button edited in the admin panel (home page)
  content?: ShiftToPaymentContent;
}

const COPY: Record<Audience, { heading: React.ReactNode; body: string }> = {
  // Home: a concise overview of the flow
  everyone: {
    heading: "From Opportunity to Completed Work",
    body: "KeRaeva doesn’t stop at the hire. Accepted shifts, check-ins and earnings stay connected in one flow.",
  },
  organizations: {
    heading: (
      <>
        From Shift to <span>Payment</span>, Seamlessly
      </>
    ),
    body: "Assigned shifts, attendance and payment status stay connected in the recruiter platform, so your team knows what was worked and what’s been paid.",
  },
  professionals: {
    heading: "From Accepted Shift to Your Wallet",
    body: "Your shifts, check-ins and earnings live in one place in the app, so you always know what you’ve worked and what you’ve earned.",
  },
};

// Step icons: the last step is the payment, the one before it the completed shift, and the
// earlier ones run scheduled → check-in → in progress (works for any number of steps).
const EARLY_STEP_ICONS: LucideIcon[] = [CalendarCheck, MapPin, Activity];
function stepIcon(index: number, count: number): LucideIcon {
  if (index === count - 1) return Wallet;
  if (index === count - 2) return CircleCheck;
  return EARLY_STEP_ICONS[Math.min(index, EARLY_STEP_ICONS.length - 1)];
}

export function ShiftToPaymentSection({ audience = "everyone", content }: ShiftToPaymentSectionProps) {
  const openModal = useModalStore((state) => state.openModal);
  const { branding } = useSiteSettings();
  const copy = content ? { heading: <AccentText text={content.heading} accentClassName="text-[#F3651B]" />, body: content.body } : COPY[audience];
  const steps: readonly string[] = content ? content.steps : WORKFORCE_STEPS[audience];
  const sample = content
    ? { amount: content.sampleAmount, shift: content.sampleShift, status: content.sampleStatus }
    : { amount: "$480", shift: "RN Night Shift", status: "Paid" };

  return (
    <Section
      backgroundColor="bg-[#0E1015]"
      padding={false}
      style={{
        // Dark panel so the flow stands out between the orange sections: a soft orange
        // glow behind the sample card, over the site's wave pattern
        backgroundImage:
          "radial-gradient(ellipse at 78% 50%, rgba(243, 101, 27, 0.38), rgba(243, 101, 27, 0) 58%), url(/images/patterns/orange-pattern-2.webp)",
        backgroundSize: "cover, cover",
        backgroundPosition: "center, center",
        backgroundBlendMode: "normal, soft-light",
        backgroundRepeat: "no-repeat, no-repeat",
      }}
    >
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center p-6 md:p-10 lg:p-16">
        {/* Left: heading, text and button */}
        <div className="space-y-6 md:space-y-8">
          <div className="w-36 md:w-44">
            <Image src={branding.whiteLogo} height={30} width={180} alt="KeRaeva" objectFit="contain" />
          </div>

          <div className="space-y-4">
            <Heading as="h2" size="md" className="text-white">
              {copy.heading}
            </Heading>
            <ResponsiveParagraph size="base" className="text-white/75 max-w-xl">
              {copy.body}
            </ResponsiveParagraph>
          </div>

          {content ? (
            <CtaButton cta={content.cta} variant="inverse" size="lg" rightIcon={ArrowRight} />
          ) : audience === "professionals" ? (
            <CustomButton variant="inverse" size="lg" rightIcon={ArrowRight} onClick={() => openModal("get-app")}>
              Get the App
            </CustomButton>
          ) : (
            <CustomButton variant="inverse" size="lg" rightIcon={ArrowRight} onClick={() => openModal("request-demo")}>
              Request a Demo
            </CustomButton>
          )}
        </div>

        {/* Right: one sample shift, followed from accepted to paid */}
        <div className="w-full max-w-lg lg:ml-auto rounded-3xl bg-white p-5 md:p-7 shadow-2xl shadow-black/10">
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-2">
              {/* Sample label: illustrative figures, not a real payment */}
              <span className="inline-block rounded-full bg-[#FEF0E7] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#C44408]">
                Sample
              </span>
              <Paragraph weight="semibold" className="text-[#181D27] md:text-lg">
                {sample.shift}
              </Paragraph>
            </div>
            <div className="text-right space-y-1">
              <p className="text-3xl md:text-4xl font-bold leading-none text-[#F3651B]">{sample.amount}</p>
              {sample.status ? (
                <span className="inline-flex items-center gap-1 rounded-full bg-[#ECFDF3] px-2.5 py-0.5 text-xs font-semibold text-[#067647]">
                  <Check className="size-3.5" strokeWidth={2.5} aria-hidden="true" />
                  {sample.status}
                </span>
              ) : null}
            </div>
          </div>

          <div className="my-5 h-px bg-[#E9EAEB]" />

          <ol className="relative">
            {steps.map((step, index) => {
              const Icon = stepIcon(index, steps.length);
              const last = index === steps.length - 1;
              return (
                <li key={`${index}-${step}`} className="relative flex items-center gap-4 pb-5 last:pb-0">
                  {/* Line linking each step to the next */}
                  {!last ? <span className="absolute left-5 top-10 bottom-0 w-px bg-[#FCD3B0]" aria-hidden="true" /> : null}
                  <IconChip icon={Icon} variant={last ? "solid" : "light"} size="sm" />
                  <Paragraph className="flex-1 text-[#252B37]">{step}</Paragraph>
                  <CircleCheck className="size-5 flex-shrink-0 text-[#079455]" strokeWidth={2} aria-hidden="true" />
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </Section>
  );
}
