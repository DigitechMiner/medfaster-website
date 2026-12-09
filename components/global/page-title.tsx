"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowUpRight, ChevronRight } from "lucide-react";
import { Section } from "@/components/ui/section";
import { Heading } from "@/components/ui/heading";
import { AccentText } from "@/components/ui/accent-text";
import { resolveLink } from "@/lib/links";
import { useModalStore } from "@/stores/modalStore";
import { useSiteSettings } from "@/components/providers/site-settings";
import { usePageMoves } from "@/components/providers/page-moves";

export type Crumb = { label: string; href?: string };
export type QuickLink = { label: string; link: string };

// Orange panel with the site's pattern, used beside the page title on large screens
export function PageTitlePanel({ children }: { children: ReactNode }) {
  return (
    <div
      className="relative hidden flex-col justify-between gap-8 overflow-hidden rounded-2xl bg-[#F3651B] p-8 lg:flex"
      style={{
        backgroundImage: "url(/images/patterns/orange-pattern-1.webp)",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundBlendMode: "overlay",
      }}
    >
      {children}
    </div>
  );
}

// "Quick links" panel: related pages, popups (#request-demo) or sections on this page (#faq)
function QuickLinks({
  heading,
  links,
}: {
  heading?: string;
  links: QuickLink[];
}) {
  const openModal = useModalStore((state) => state.openModal);
  const { apps, pages } = useSiteSettings();
  const moves = usePageMoves();
  const row =
    "group flex w-full items-center justify-between gap-4 py-3.5 text-left text-base font-semibold text-white transition-colors hover:text-white/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white";
  const arrow = (
    <span
      className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/15 transition-colors group-hover:bg-white group-hover:text-[#F3651B]"
      aria-hidden="true"
    >
      <ArrowUpRight className="h-4 w-4" />
    </span>
  );

  return (
    <PageTitlePanel>
      <div>
        {heading && (
          <p className="text-sm font-semibold uppercase tracking-[0.1em] text-white/80">
            {heading}
          </p>
        )}
        <ul className="mt-3 divide-y divide-white/20">
          {links.map((item) => {
            const resolved = resolveLink(item.link, moves);
            if (resolved.kind === "none") return null;
            // Skip the Our Team page while it is turned off in Site Settings
            if (resolved.kind === "internal" && !pages.showOurTeamPage && /^\/our-team(\/|#|\?|$)/.test(resolved.href)) return null;
            let control: ReactNode;
            if (resolved.kind === "modal" || resolved.kind === "recruiter") {
              const action = () =>
                resolved.kind === "modal"
                  ? openModal(resolved.modal)
                  : (window.location.href = apps.recruiterRegistrationUrl);
              control = (
                <button type="button" onClick={action} className={row}>
                  {item.label}
                  {arrow}
                </button>
              );
            } else if (resolved.kind === "external") {
              control = (
                <a
                  href={resolved.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={row}
                >
                  {item.label}
                  {arrow}
                </a>
              );
            } else {
              control = (
                <Link href={resolved.href} className={row}>
                  {item.label}
                  {arrow}
                </Link>
              );
            }
            return <li key={`${item.label}-${item.link}`}>{control}</li>;
          })}
        </ul>
      </div>
    </PageTitlePanel>
  );
}

// Page title area inside the header card on inner pages: breadcrumb, label, title and
// a short intro on the left; an orange panel (quick links, or `aside`) on the right
export function PageTitle({
  title,
  crumbs,
  eyebrow,
  intro,
  meta,
  linksHeading,
  links,
  aside,
}: {
  title: string;
  crumbs: Crumb[];
  eyebrow?: string;
  intro?: string;
  // Extra line under the intro (e.g. article counts on the Blog page)
  meta?: ReactNode;
  linksHeading?: string;
  links?: QuickLink[];
  aside?: ReactNode;
}) {
  const quickLinks = (links ?? []).filter((item) => item.label && item.link);
  const panel =
    aside ??
    (quickLinks.length > 0 ? (
      <QuickLinks heading={linksHeading} links={quickLinks} />
    ) : null);

  return (
    <Section className="pt-2 md:pt-4 lg:pt-6 xl:pt-8">
      <div
        className={
          panel
            ? "grid items-stretch gap-8 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:gap-12"
            : ""
        }
      >
        <div className="flex flex-col justify-center">
          {crumbs.length > 0 && (
            <nav aria-label="Breadcrumb" className="mb-6">
              <ol className="flex flex-wrap items-center gap-1.5 text-sm">
                {crumbs.map((crumb, index) => (
                  <li
                    key={`${crumb.label}-${index}`}
                    className="inline-flex items-center gap-1.5"
                  >
                    {index > 0 && (
                      <ChevronRight
                        className="h-3.5 w-3.5 text-[#A4A7AE]"
                        aria-hidden="true"
                      />
                    )}
                    {crumb.href ? (
                      <Link
                        href={crumb.href}
                        className="text-[#535862] transition-colors hover:text-[#F3651B]"
                      >
                        {crumb.label}
                      </Link>
                    ) : (
                      <span aria-current="page" className="text-[#A4A7AE]">
                        {crumb.label}
                      </span>
                    )}
                  </li>
                ))}
              </ol>
            </nav>
          )}

          {eyebrow && (
            <p className="mb-4 inline-flex w-fit items-center gap-2 rounded-full border border-[#F3651B]/20 bg-[#FEF0E7] px-3 py-1 text-xs font-semibold uppercase tracking-[0.1em] text-[#C44408]">
              <span
                className="h-1.5 w-1.5 rounded-full bg-[#F3651B]"
                aria-hidden="true"
              />
              {eyebrow}
            </p>
          )}

          <Heading
            as="h1"
            size="lg"
            weight="medium"
            className="tracking-[-0.02em] text-[#252B37]"
          >
            <AccentText text={title} />
          </Heading>

          {intro && (
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-[#535862] md:text-xl">
              {intro}
            </p>
          )}

          {meta}
        </div>

        {panel}
      </div>
    </Section>
  );
}
