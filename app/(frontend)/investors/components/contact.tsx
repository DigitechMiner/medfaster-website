"use client";

import { Mail, MapPin, Phone, type LucideIcon } from "lucide-react";
import { Heading } from "@/components/ui/heading";
import { Paragraph, ResponsiveParagraph } from "@/components/ui/paragraph";
import { AccentText } from "@/components/ui/accent-text";
import { IconChip } from "@/components/ui/icon-chip";
import { useSiteSettings } from "@/components/providers/site-settings";
import { telHref } from "@/lib/links";
import type { InvestorsContent } from "@/content/pages/investors";
import { DeckCard, type DeckContent } from "./deck";
import { InvestorForm } from "./form";

type Props = {
  contact: InvestorsContent["contact"];
  deck: DeckContent;
  form: InvestorsContent["form"];
  hasDeck: boolean;
};

// Left: heading, pitch deck and contact details. Right: the investor form.
export function InvestorContact({ contact, deck, form, hasDeck }: Props) {
  const settings = useSiteSettings();
  const details: { icon: LucideIcon; label: string; value: string; href?: string }[] = [
    { icon: Mail, label: contact.emailLabel, value: settings.contact.email, href: `mailto:${settings.contact.email}` },
    { icon: Phone, label: contact.phoneLabel, value: settings.contact.phone, href: telHref(settings.contact.phone) },
    { icon: MapPin, label: contact.locationLabel, value: settings.contact.location },
  ].filter((item) => Boolean(item.value));

  return (
    <>
      <div className="space-y-8">
        <div className="space-y-4">
          <Heading as="h2" size="md" className="text-[#252B37]">
            <AccentText text={contact.heading} />
          </Heading>
          <ResponsiveParagraph size="base" className="text-[#717680] leading-relaxed">
            {contact.body}
          </ResponsiveParagraph>
        </div>

        {hasDeck && <DeckCard deck={deck} form={form} />}

        {details.length > 0 && (
          <ul className="divide-y divide-[#E9EAEB]">
            {details.map((item) => (
              <li key={item.label} className="flex items-center gap-4 py-4 first:pt-0">
                <IconChip icon={item.icon} variant="solid" size="sm" />
                <div>
                  <Paragraph size="sm" className="text-[#717680]">
                    {item.label}
                  </Paragraph>
                  <Paragraph size="base" weight="medium" className="text-[#252B37]">
                    {item.href ? (
                      <a href={item.href} className="hover:text-[#F3651B] transition-colors">
                        {item.value}
                      </a>
                    ) : (
                      item.value
                    )}
                  </Paragraph>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>

      <InvestorForm form={form} deck={deck} hasDeck={hasDeck} />
    </>
  );
}
