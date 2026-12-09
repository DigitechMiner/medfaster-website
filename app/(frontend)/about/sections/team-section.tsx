import { ArrowRight, Linkedin, Twitter } from "lucide-react";
import Image from "@/components/ui/image";
import { Section } from "@/components/ui/section";
import { Heading } from "@/components/ui/heading";
import { Paragraph } from "@/components/ui/paragraph";
import { AccentText } from "@/components/ui/accent-text";
import Link from "next/link";
import type { TeamMember } from "@/lib/cms/team";
import type { AboutContent } from "@/content/pages/about";

// A bio is a statement, optionally followed by "- " lines (focus areas)
function splitBio(text?: string) {
  const lines = (text ?? "").split("\n").map((line) => line.trim()).filter(Boolean);
  const isPoint = (line: string) => /^[-•]\s+/.test(line);
  return {
    statement: lines.filter((line) => !isPoint(line)).join(" "),
    focus: lines.filter(isPoint).map((line) => line.replace(/^[-•]\s+/, "")),
  };
}

const isProfileUrl = (url?: string) =>
  Boolean(url && /^https:\/\/(www\.)?(linkedin\.com\/(in|company)\/|(twitter|x)\.com\/)[^/?#]+/.test(url));

const initialsOf = (name: string) =>
  name.split(" ").filter(Boolean).slice(0, 2).map((part) => part[0]?.toUpperCase()).join("");

// Team preview: members marked "Show on About page" in Content → Team, each as a
// horizontal profile (photo, name, role, bio and focus areas from Content → Team)
export function TeamSection({ content, members }: { content: AboutContent["team"]; members: TeamMember[] }) {
  if (members.length === 0) return null;
  return (
    <Section>
      <div className="mb-10 lg:mb-14 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          <Heading as="h2" size="md" className="text-[#252B37] mb-3">
            <AccentText text={content.heading} />
          </Heading>
          <Paragraph size="base" className="text-[#717680] leading-relaxed">
            {content.body}
          </Paragraph>
        </div>
        <Link
          href="/our-team"
          className="group inline-flex w-fit items-center gap-3 rounded-full border border-[#F3651B] py-2 pl-5 pr-2 font-medium text-[#F3651B] transition-colors hover:bg-[#F3651B] hover:text-white"
        >
          Meet the Full Team
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#F3651B] text-white group-hover:bg-white group-hover:text-[#F3651B]">
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </span>
        </Link>
      </div>

      <div className="space-y-6 lg:space-y-8">
        {members.map((member, index) => {
          const { statement, focus } = splitBio(member.bio);
          const flip = index % 2 === 1;
          return (
            <article
              key={member.id}
              className={`grid grid-cols-1 ${flip ? "md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]" : "md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]"} gap-6 lg:gap-12 items-center rounded-3xl border border-gray-200 p-4 md:p-6 lg:p-8`}
            >
              <div className={`relative w-full max-w-[420px] mx-auto aspect-[4/5] rounded-2xl overflow-hidden bg-gray-100 ${flip ? "md:order-2 md:mr-0" : "md:ml-0"}`}>
                {member.image ? (
                  <Image src={member.image} alt={member.name} fill sizes="(max-width: 768px) 100vw, 420px" className="object-cover object-top" />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center bg-[#F3651B]" aria-hidden="true">
                    <span className="text-white text-7xl font-medium tracking-wide">{initialsOf(member.name)}</span>
                  </div>
                )}
              </div>

              <div className={`flex flex-col ${flip ? "md:order-1" : ""} md:py-4`}>
                <span className="inline-flex w-fit items-center rounded-full bg-[#FFF1E7] px-3 py-1 text-sm font-medium text-[#C44408]">
                  {member.role}
                </span>
                <Heading as="h3" size="lg" className="text-[#252B37] mt-4">
                  {member.name}
                </Heading>
                {statement && <p className="mt-5 text-lg leading-relaxed text-[#535862]">{statement}</p>}
                {focus.length > 0 && (
                  <div className="mt-8">
                    <p className="text-sm font-semibold uppercase tracking-wider text-[#717680]">Focus areas</p>
                    <ul className="mt-3 flex flex-wrap gap-2">
                      {focus.map((item) => (
                        <li key={item} className="rounded-full border border-gray-200 bg-[#FAFAFA] px-4 py-2 text-sm text-[#414651]">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                {(isProfileUrl(member.linkedin) || isProfileUrl(member.twitter)) && (
                  <div className="mt-8 flex gap-3">
                    {isProfileUrl(member.linkedin) && (
                      <a href={member.linkedin} target="_blank" rel="noopener noreferrer" aria-label={`${member.name} on LinkedIn`} className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-gray-200 text-[#414651] hover:border-[#F3651B] hover:text-[#F3651B] transition-colors">
                        <Linkedin className="h-5 w-5" strokeWidth={1.5} />
                      </a>
                    )}
                    {isProfileUrl(member.twitter) && (
                      <a href={member.twitter} target="_blank" rel="noopener noreferrer" aria-label={`${member.name} on X (Twitter)`} className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-gray-200 text-[#414651] hover:border-[#F3651B] hover:text-[#F3651B] transition-colors">
                        <Twitter className="h-5 w-5" strokeWidth={1.5} />
                      </a>
                    )}
                  </div>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </Section>
  );
}
