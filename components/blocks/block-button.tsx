"use client";

import { CtaButton } from "@/components/ui/cta-button";

type ButtonValue = { label?: string | null; link?: string | null; style?: string | null } | null | undefined;

// A section button: popups, recruiter sign-up, site pages or full URLs.
// Its look comes from Site Settings → Buttons (plus the Button Style picked on it).
// eslint-disable-next-line @typescript-eslint/no-unused-vars
export function BlockButton({ button, variant = "primary", arrow, size }: { button: ButtonValue; variant?: "primary" | "secondary" | "inverse"; arrow?: boolean; size?: "md" | "lg" }) {
  if (!button?.label) return null;
  return (
    <CtaButton
      cta={{ label: button.label, link: button.link ?? "", style: button.style ?? "" }}
      variant={variant}
    />
  );
}
