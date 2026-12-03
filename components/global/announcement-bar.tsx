"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Megaphone, X } from "lucide-react";
import { useHeaderFooter } from "@/components/providers/header-footer";
import { useModalStore } from "@/stores/modalStore";
import { resolveLink } from "@/lib/links";
import { cn } from "@/lib/utils";

// Announcement bar above the header (Pages → Header & Footer → Announcement bar).
// Several messages fade from one to the next, pausing while hovered or focused
// and staying put for visitors who prefer reduced motion. Closing it is
// remembered in this browser until the messages change.

const STORAGE_KEY = "kr-announcement-closed";
const CHANGE_EVENT = "kr-announcement-change";

function fingerprint(texts: string[]) {
  let hash = 5381;
  for (const char of texts.join("|")) hash = ((hash << 5) + hash + char.charCodeAt(0)) >>> 0;
  return hash.toString(36);
}

// "Show on pages" for a message: comma-separated addresses; a page covers the pages under it.
// Empty means every page.
function showsOn(pages: string | null | undefined, pathname: string) {
  const clean = (path: string) => path.trim().toLowerCase().replace(/\/+$/, "") || "/";
  const list = (pages ?? "").split(",").map((page) => page.trim()).filter(Boolean).map(clean);
  if (list.length === 0) return true;
  const current = clean(pathname);
  return list.some((page) => current === page || (page !== "/" && current.startsWith(`${page}/`)));
}

function readClosed() {
  try {
    return window.localStorage.getItem(STORAGE_KEY) ?? "";
  } catch {
    return "";
  }
}

function subscribe(onChange: () => void) {
  window.addEventListener(CHANGE_EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(CHANGE_EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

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

export function AnnouncementBar() {
  const { announcementBar: bar } = useHeaderFooter();
  const openModal = useModalStore((state) => state.openModal);
  const pathname = usePathname() ?? "/";
  const messages = bar.messages.filter((message) => message.text.trim() && showsOn(message.showOnPages, pathname));
  const id = fingerprint(messages.map((message) => `${message.text}${message.link}`));
  const closed = useSyncExternalStore(subscribe, readClosed, () => "") === id;
  const reducedMotion = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const rotates = messages.length > 1 && !reducedMotion && !paused;
  const seconds = Math.max(3, Number(bar.secondsPerMessage) || 6);

  useEffect(() => {
    if (!rotates) return;
    const timer = setInterval(() => setIndex((i) => (i + 1) % messages.length), seconds * 1000);
    return () => clearInterval(timer);
  }, [rotates, messages.length, seconds]);

  if (!bar.show || messages.length === 0 || closed) return null;

  const close = () => {
    try {
      window.localStorage.setItem(STORAGE_KEY, id);
    } catch {
      // storage blocked: hides until the next page load
    }
    window.dispatchEvent(new Event(CHANGE_EVENT));
  };

  return (
    <div
      role="region"
      aria-label="Announcement"
      className="w-full rounded-lg md:rounded-xl bg-[#252B37] text-white"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="flex items-center gap-3 px-3 py-2 md:px-5">
        <Megaphone className="hidden sm:block w-4 h-4 shrink-0 text-[#F3651B]" strokeWidth={1.75} aria-hidden="true" />
        <div className="relative flex-1 min-w-0 grid" aria-live={rotates ? "off" : "polite"}>
          {messages.map((message, i) => {
            const active = i === index % messages.length;
            const resolved = resolveLink(message.link);
            const linkClass = "inline-flex items-center gap-1 font-semibold underline underline-offset-2 decoration-[#F3651B] decoration-2 hover:text-[#FFB38A] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded";
            return (
              <p
                key={i}
                aria-hidden={!active}
                className={cn(
                  "col-start-1 row-start-1 text-center text-xs sm:text-sm leading-snug transition-opacity duration-500 motion-reduce:transition-none",
                  active ? "opacity-100" : "opacity-0 pointer-events-none"
                )}
              >
                {message.dot === "green" || message.dot === "orange" ? <StatusDot color={message.dot} /> : null}
                <span>{message.text}</span>
                {message.linkLabel && resolved.kind !== "none" && (
                  <>
                    {" "}
                    {resolved.kind === "modal" ? (
                      <button type="button" tabIndex={active ? 0 : -1} onClick={() => openModal(resolved.modal)} className={linkClass}>
                        {message.linkLabel}
                        <ArrowRight className="w-3.5 h-3.5 text-[#F3651B]" aria-hidden="true" />
                      </button>
                    ) : resolved.kind === "internal" ? (
                      <Link href={resolved.href} tabIndex={active ? 0 : -1} className={linkClass}>
                        {message.linkLabel}
                        <ArrowRight className="w-3.5 h-3.5 text-[#F3651B]" aria-hidden="true" />
                      </Link>
                    ) : resolved.kind === "external" ? (
                      <a href={resolved.href} tabIndex={active ? 0 : -1} target="_blank" rel="noopener noreferrer" className={linkClass}>
                        {message.linkLabel}
                        <ArrowRight className="w-3.5 h-3.5 text-[#F3651B]" aria-hidden="true" />
                      </a>
                    ) : null}
                  </>
                )}
              </p>
            );
          })}
        </div>
        {messages.length > 1 && (
          <div className="hidden sm:flex items-center gap-1" role="group" aria-label="Choose announcement">
            {messages.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Announcement ${i + 1} of ${messages.length}`}
                aria-current={i === index % messages.length ? "true" : undefined}
                className={cn("h-1.5 rounded-full bg-white transition-all motion-reduce:transition-none", i === index % messages.length ? "w-4 bg-[#F3651B]" : "w-1.5 opacity-50 hover:opacity-80")}
              />
            ))}
          </div>
        )}
        <button
          type="button"
          onClick={close}
          aria-label={bar.closeLabel}
          className="shrink-0 rounded-full p-1 hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          <X className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

// Green: a round that's raising now (gently pulses). Orange: a completed round.
function StatusDot({ color }: { color: "green" | "orange" }) {
  const fill = color === "green" ? "bg-[#17B26A]" : "bg-[#F3651B]";
  return (
    <span className="relative mr-2 inline-flex h-2 w-2 align-middle" aria-hidden="true">
      {color === "green" && <span className={`absolute inline-flex h-full w-full rounded-full ${fill} opacity-70 motion-safe:animate-ping`} />}
      <span className={`relative inline-flex h-2 w-2 rounded-full ${fill}`} />
    </span>
  );
}
