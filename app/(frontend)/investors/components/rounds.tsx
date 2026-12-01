"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { ChevronLeft, ChevronRight, FileText, Pause, Play, TrendingUp } from "lucide-react";
import { Heading } from "@/components/ui/heading";
import { Paragraph } from "@/components/ui/paragraph";
import { IconChip } from "@/components/ui/icon-chip";
import type { InvestorsContent } from "@/content/pages/investors";
import { visibleRounds } from "@/lib/investors/rounds";

// Funding rounds as sliding cards (Pages → Investors → Round). Every round
// added in the admin becomes a slide; the one marked Current shows first.
// Swipe or scroll on touch screens, arrows and dots everywhere.
// With more than one round it moves on every 3 seconds, sliding forward to the
// last round and then back to the first. It pauses while hovered, focused or
// touched, has a pause button, and stays still for reduced-motion visitors.

const AUTO_SECONDS = 3;

function useReducedMotion() {
  return useSyncExternalStore(
    (onChange) => {
      const query = window.matchMedia("(prefers-reduced-motion: reduce)");
      query.addEventListener("change", onChange);
      return () => query.removeEventListener("change", onChange);
    },
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false
  );
}

export function RoundsCard({ round }: { round: InvestorsContent["round"] }) {
  const rounds = visibleRounds(round.rounds);
  const start = Math.max(0, rounds.findIndex((item) => item.current));
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(start);
  // Height of the round on screen, so a short round doesn't leave a gap
  const [height, setHeight] = useState<number | undefined>(undefined);

  const goTo = useCallback((index: number, smooth = true) => {
    const track = trackRef.current;
    if (!track) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.scrollTo({ left: index * track.clientWidth, behavior: smooth && !reduceMotion ? "smooth" : "auto" });
  }, []);

  // Open on the current round without animating, and stay on the shown round
  // when the card changes size (e.g. rotating a phone)
  const activeRef = useRef(start);
  useEffect(() => {
    activeRef.current = active;
  }, [active]);
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const place = (index: number) => {
      if (track.clientWidth) track.scrollLeft = index * track.clientWidth;
    };
    const frame = requestAnimationFrame(() => place(start));
    const observer = new ResizeObserver(() => place(activeRef.current));
    observer.observe(track);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [start]);

  useEffect(() => {
    const track = trackRef.current;
    const slide = track?.children[active] as HTMLElement | undefined;
    if (!slide) return;
    const measure = () => setHeight(slide.offsetHeight);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(slide);
    return () => observer.disconnect();
  }, [active]);

  // Auto-slide: forward to the last round, then back to the first, and so on
  const reducedMotion = useReducedMotion();
  const [hovered, setHovered] = useState(false);
  const [touched, setTouched] = useState(false);
  const [stopped, setStopped] = useState(false);
  const direction = useRef(1);
  const touchTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const autoplay = rounds.length > 1 && !reducedMotion;
  const running = autoplay && !stopped && !hovered && !touched;

  useEffect(() => {
    if (!running) return;
    const timer = setInterval(() => {
      const current = activeRef.current;
      let next = current + direction.current;
      if (next < 0 || next >= rounds.length) {
        direction.current *= -1;
        next = current + direction.current;
      }
      goTo(next);
    }, AUTO_SECONDS * 1000);
    return () => clearInterval(timer);
  }, [running, rounds.length, goTo]);

  useEffect(() => () => {
    if (touchTimer.current) clearTimeout(touchTimer.current);
  }, []);

  // A touch pauses for a few seconds so people can read or swipe
  const onTouch = () => {
    setTouched(true);
    if (touchTimer.current) clearTimeout(touchTimer.current);
    touchTimer.current = setTimeout(() => setTouched(false), 6000);
  };

  const onScroll = () => {
    const track = trackRef.current;
    if (!track || !track.clientWidth) return;
    setActive(Math.round(track.scrollLeft / track.clientWidth));
  };

  const arrow =
    "inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#E9EAEB] text-[#252B37] transition-colors hover:border-[#F3651B] hover:text-[#F3651B] disabled:opacity-40 disabled:pointer-events-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F3651B]/50";

  return (
    <div
      className="rounded-2xl lg:rounded-3xl bg-white p-6 lg:p-7 shadow-sm"
      role="region"
      aria-roledescription="carousel"
      aria-label={round.heading}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setHovered(false);
      }}
      onTouchStart={onTouch}
    >
      <div className="flex items-center gap-3">
        <IconChip icon={TrendingUp} size="sm" />
        <div className="flex-1 min-w-0">
          <Heading as="h3" size="xs" weight="semibold" className="text-[#252B37]">
            {round.heading}
          </Heading>
          {round.subheading && (
            <Paragraph size="sm" className="text-[#717680]">
              {round.subheading}
            </Paragraph>
          )}
        </div>
        {rounds.length > 1 && (
          <div className="flex items-center gap-1.5">
            {autoplay && (
              <button type="button" className={arrow} onClick={() => setStopped((value) => !value)} aria-label={stopped ? "Play slideshow" : "Pause slideshow"}>
                {stopped ? <Play className="h-3.5 w-3.5" aria-hidden="true" /> : <Pause className="h-3.5 w-3.5" aria-hidden="true" />}
              </button>
            )}
            <button type="button" className={arrow} onClick={() => goTo(active - 1)} disabled={active <= 0} aria-label={round.previousLabel}>
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button type="button" className={arrow} onClick={() => goTo(active + 1)} disabled={active >= rounds.length - 1} aria-label={round.nextLabel}>
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>

      <div
        ref={trackRef}
        onScroll={onScroll}
        aria-live={running ? "off" : "polite"}
        className="mt-5 flex items-start snap-x snap-mandatory overflow-x-auto overflow-y-hidden overscroll-x-contain transition-[height] duration-300 motion-reduce:transition-none [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        style={height ? { height } : undefined}
      >
        {rounds.map((item, index) => (
          <section
            key={`${item.name}-${index}`}
            className="w-full shrink-0 snap-start"
            role="group"
            aria-roledescription="slide"
            aria-label={`${item.name} (${index + 1} of ${rounds.length})`}
            aria-hidden={index !== active}
            inert={index !== active}
          >
            <div className="flex items-center justify-between gap-3 pb-3">
              <p className="text-lg font-semibold text-[#252B37]">{item.name}</p>
              {item.status && (
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${
                    item.current ? "bg-[#ECFDF3] text-[#067647]" : "bg-[#F2F4F7] text-[#414651]"
                  }`}
                >
                  {item.current && <span className="h-1.5 w-1.5 rounded-full bg-[#17B26A]" aria-hidden="true" />}
                  {item.status}
                </span>
              )}
            </div>
            <dl>
              {item.items.map((row) => (
                <div key={row.label} className="flex items-start justify-between gap-4 border-t border-[#E9EAEB] py-3.5">
                  <dt className="text-sm text-[#717680]">{row.label}</dt>
                  <dd className="text-sm font-semibold text-[#252B37] text-right">{row.value}</dd>
                </div>
              ))}
            </dl>
          </section>
        ))}
      </div>

      {rounds.length > 1 && (
        <div className="mt-2 flex justify-center gap-1.5" role="group" aria-label="Choose a round">
          {rounds.map((item, index) => (
            <button
              key={`${item.name}-dot-${index}`}
              type="button"
              onClick={() => goTo(index)}
              aria-label={item.name}
              aria-current={index === active ? "true" : undefined}
              className={`h-2 rounded-full transition-all motion-reduce:transition-none ${index === active ? "w-5 bg-[#F3651B]" : "w-2 bg-[#D5D7DA] hover:bg-[#A4A7AE]"}`}
            />
          ))}
        </div>
      )}

      {round.note && (
        <div className="mt-4 flex items-center gap-2 rounded-xl bg-[#F9FAFB] px-4 py-3">
          <FileText className="w-4 h-4 shrink-0 text-[#717680]" aria-hidden="true" />
          <Paragraph size="sm" className="text-[#717680]">
            {round.note}
          </Paragraph>
        </div>
      )}
    </div>
  );
}
