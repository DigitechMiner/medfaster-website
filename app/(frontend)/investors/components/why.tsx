import { Section } from "@/components/ui/section";
import { Heading } from "@/components/ui/heading";
import { Paragraph, ResponsiveParagraph } from "@/components/ui/paragraph";
import { AccentText } from "@/components/ui/accent-text";
import { IconChip } from "@/components/ui/icon-chip";
import { iconFor } from "@/lib/cms/icons";
import type { InvestorsContent } from "@/content/pages/investors";

// What the product already does, as proof for investors
export function WhyKeraeva({ content }: { content: InvestorsContent["why"] }) {
  return (
    <Section>
      <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4 lg:gap-12 mb-8 lg:mb-10">
        <div className="space-y-3">
          {content.eyebrow && (
            <Paragraph size="sm" weight="semibold" className="text-[#C44408] uppercase tracking-[0.08em]">
              {content.eyebrow}
            </Paragraph>
          )}
          <Heading as="h2" size="md" className="text-[#252B37]">
            <AccentText text={content.heading} />
          </Heading>
        </div>
        {content.body && (
          <ResponsiveParagraph size="base" className="text-[#717680] leading-relaxed lg:max-w-md">
            {content.body}
          </ResponsiveParagraph>
        )}
      </div>
      <ul className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 lg:gap-5">
        {content.items.map((item) => (
          <li key={item.title} className="flex flex-col gap-4 rounded-2xl border border-[#E9EAEB] bg-[#F9FAFB] p-6">
            <IconChip icon={iconFor(item.icon)} variant="solid" />
            <Heading as="h3" size="xs" weight="semibold" className="text-[#252B37]">
              {item.title}
            </Heading>
            <Paragraph size="base" className="text-[#717680] leading-relaxed">
              {item.description}
            </Paragraph>
          </li>
        ))}
      </ul>
    </Section>
  );
}
