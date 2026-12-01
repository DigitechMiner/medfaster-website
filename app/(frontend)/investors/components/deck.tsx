"use client";

import Link from "next/link";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { Download } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Paragraph } from "@/components/ui/paragraph";
import { submitLead } from "@/utils/leads";
import { useSiteSettings } from "@/components/providers/site-settings";
import type { InvestorsContent } from "@/content/pages/investors";

// The pitch deck is private: people leave their name and email first, then the
// server hands back a 24-hour link and the download starts straight away.

const OPEN_EVENT = "kr:open-pitch-deck";
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export type DeckContent = Omit<InvestorsContent["deck"], "deckFile">;
type FormText = InvestorsContent["form"];

export const labelClass = "block text-sm font-medium text-[#717680] mb-2";
export const fieldErrorClass = "border-red-500 focus:ring-red-500";

/** Starts a file download without leaving the page */
export function startDownload(url: string) {
  const link = document.createElement("a");
  link.href = url;
  link.download = "";
  link.rel = "noopener";
  document.body.appendChild(link);
  link.click();
  link.remove();
}

// Hero button: opens the deck form further down the page
export function DeckButton({ label }: { label: string }) {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event(OPEN_EVENT))}
      className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 min-h-12 text-base font-medium text-[#C44408] shadow-sm transition-shadow hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#F3651B]"
    >
      {label}
      <Download className="w-4 h-4" aria-hidden="true" />
    </button>
  );
}

export function DeckCard({ deck, form }: { deck: DeckContent; form: FormText }) {
  const { forms } = useSiteSettings();
  const id = useId();
  const cardRef = useRef<HTMLDivElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [website, setWebsite] = useState(""); // honeypot
  const [errors, setErrors] = useState<{ name?: string; email?: string }>({});
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const [downloadUrl, setDownloadUrl] = useState("");

  const openForm = useCallback(() => {
    setOpen(true);
    requestAnimationFrame(() => {
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      cardRef.current?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "center" });
      nameRef.current?.focus({ preventScroll: true });
    });
  }, []);

  useEffect(() => {
    window.addEventListener(OPEN_EVENT, openForm);
    return () => window.removeEventListener(OPEN_EVENT, openForm);
  }, [openForm]);

  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const next: typeof errors = {};
    if (!name.trim()) next.name = form.errorMessages.nameRequired;
    if (!email.trim()) next.email = form.errorMessages.emailRequired;
    else if (!EMAIL_REGEX.test(email)) next.email = form.errorMessages.emailInvalid;
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setSending(true);
    setError("");
    const result = await submitLead({ type: "investor", name, email, wantsDeck: "yes", website }, forms);
    setSending(false);
    if (result.ok && result.downloadUrl) {
      setDownloadUrl(result.downloadUrl);
      startDownload(result.downloadUrl);
    } else {
      setError(result.ok ? forms.sendFailedMessage : result.message);
    }
  };

  return (
    <div ref={cardRef} id="pitch-deck" className="rounded-2xl bg-[#FEF0E7] p-4 sm:p-5 scroll-mt-6">
      <div className="flex flex-col sm:flex-row sm:items-center gap-4">
        <div className="flex items-center gap-4 flex-1 min-w-0">
          <div className="flex h-[60px] w-20 shrink-0 flex-col justify-end rounded-lg bg-[#F3651B] p-2 text-white" aria-hidden="true">
            <span className="text-[10px] font-bold leading-tight">KeRaeva</span>
            <span className="text-[8px] font-medium leading-tight">Pitch Deck</span>
          </div>
          <div className="min-w-0">
            <Paragraph size="base" weight="semibold" className="text-[#252B37]">
              {deck.title}
            </Paragraph>
            <Paragraph size="sm" className="text-[#717680]">
              {deck.description}
            </Paragraph>
          </div>
        </div>
        {!open && (
          <button
            type="button"
            onClick={openForm}
            aria-expanded={open}
            aria-controls={`${id}-form`}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#F3651B] px-5 min-h-11 text-sm font-medium text-white shadow hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F3651B]/50 focus-visible:ring-offset-2"
          >
            {deck.buttonLabel}
            <Download className="w-4 h-4" aria-hidden="true" />
          </button>
        )}
      </div>

      {open && (
        <div id={`${id}-form`} className="mt-5 border-t border-[#F3651B]/20 pt-5">
          {downloadUrl ? (
            <div role="status" className="space-y-2">
              <Paragraph size="sm" weight="medium" className="text-[#252B37]">
                {deck.readyMessage}
              </Paragraph>
              <a href={downloadUrl} download className="inline-flex items-center gap-2 text-sm font-medium text-[#C44408] underline underline-offset-2 hover:text-[#F3651B]">
                <Download className="w-4 h-4" aria-hidden="true" />
                {deck.downloadAgainLabel}
              </a>
            </div>
          ) : (
            <form onSubmit={submit} noValidate className="space-y-4">
              <div>
                <Paragraph size="base" weight="semibold" className="text-[#252B37]">
                  {deck.gateHeading}
                </Paragraph>
                <Paragraph size="sm" className="text-[#717680]">
                  {deck.gateBody}
                </Paragraph>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor={`${id}-name`} className={labelClass}>{form.nameLabel}</label>
                  <Input
                    ref={nameRef}
                    id={`${id}-name`}
                    autoComplete="name"
                    value={name}
                    onChange={(e) => { setName(e.target.value); setErrors((v) => ({ ...v, name: undefined })); }}
                    placeholder={form.namePlaceholder}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? `${id}-name-error` : undefined}
                    className={`rounded-lg bg-white h-11 ${errors.name ? fieldErrorClass : ""}`}
                  />
                  {errors.name && <p id={`${id}-name-error`} className="text-xs text-red-600 mt-1">{errors.name}</p>}
                </div>
                <div>
                  <label htmlFor={`${id}-email`} className={labelClass}>{form.emailLabel}</label>
                  <Input
                    id={`${id}-email`}
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => { setEmail(e.target.value); setErrors((v) => ({ ...v, email: undefined })); }}
                    placeholder={form.emailPlaceholder}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? `${id}-email-error` : undefined}
                    className={`rounded-lg bg-white h-11 ${errors.email ? fieldErrorClass : ""}`}
                  />
                  {errors.email && <p id={`${id}-email-error`} className="text-xs text-red-600 mt-1">{errors.email}</p>}
                </div>
              </div>
              <input type="text" name="website" value={website} onChange={(e) => setWebsite(e.target.value)} tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
              {error && (
                <div role="alert" className="rounded-lg border border-red-200 bg-red-50 p-3">
                  <Paragraph size="sm" className="text-red-700">{error}</Paragraph>
                </div>
              )}
              <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                <button
                  type="submit"
                  disabled={sending}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#F3651B] px-5 min-h-11 text-sm font-medium text-white shadow hover:opacity-90 disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F3651B]/50 focus-visible:ring-offset-2"
                >
                  {sending ? deck.downloadingLabel : deck.gateSubmitLabel}
                  {!sending && <Download className="w-4 h-4" aria-hidden="true" />}
                </button>
                <Paragraph size="xs" className="text-[#717680]">
                  {form.privacyNote}{" "}
                  <Link href="/privacy-policy" className="underline underline-offset-2 hover:text-[#F3651B]">{form.privacyLinkLabel}</Link>
                </Paragraph>
              </div>
            </form>
          )}
        </div>
      )}
    </div>
  );
}
