"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Download } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Paragraph } from "@/components/ui/paragraph";
import { CustomButton } from "@/components/ui/custom-button";
import { submitLead } from "@/utils/leads";
import { useSiteSettings } from "@/components/providers/site-settings";
import type { InvestorsContent } from "@/content/pages/investors";
import { fieldErrorClass, labelClass, startDownload, type DeckContent } from "./deck";

const MESSAGE_MAX_LENGTH = 1000;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type Fields = {
  name: string;
  email: string;
  firm: string;
  investorType: string;
  chequeSize: string;
  phone: string;
  message: string;
  wantsDeck: boolean;
  website: string; // honeypot
};
type ErrorKey = "name" | "email" | "investorType" | "phone" | "message";

const INITIAL: Fields = { name: "", email: "", firm: "", investorType: "", chequeSize: "", phone: "", message: "", wantsDeck: false, website: "" };

const selectClass =
  "w-full h-11 rounded-lg border border-input bg-white px-3 text-base md:text-sm text-[#252B37] outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]";

export function InvestorForm({ form, deck, hasDeck }: { form: InvestorsContent["form"]; deck: DeckContent; hasDeck: boolean }) {
  const { forms } = useSiteSettings();
  const text = form.errorMessages;
  const [data, setData] = useState<Fields>(INITIAL);
  const [errors, setErrors] = useState<Partial<Record<ErrorKey, string>>>({});
  const [sending, setSending] = useState(false);
  const [result, setResult] = useState<{ ok: boolean; message: string; downloadUrl?: string } | null>(null);

  const validate = () => {
    const next: Partial<Record<ErrorKey, string>> = {};
    if (!data.name.trim()) next.name = text.nameRequired;
    if (!data.email.trim()) next.email = text.emailRequired;
    else if (!EMAIL_REGEX.test(data.email)) next.email = text.emailInvalid;
    if (!data.investorType) next.investorType = text.investorTypeRequired;
    if (data.phone.trim() && data.phone.replace(/\D/g, "").length < 10) next.phone = text.phoneInvalid;
    if (!data.message.trim()) next.message = text.messageRequired;
    else if (data.message.trim().length < 10) next.message = text.messageTooShort;
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const change = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = event.target;
    const checked = event.target instanceof HTMLInputElement && event.target.type === "checkbox" ? event.target.checked : undefined;
    setData((prev) => ({ ...prev, [name]: checked ?? value }));
    if (errors[name as ErrorKey]) setErrors((prev) => ({ ...prev, [name]: undefined }));
    if (result) setResult(null);
  };

  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!validate()) return;
    setSending(true);
    setResult(null);
    const { wantsDeck, ...rest } = data;
    const response = await submitLead({ type: "investor", ...rest, ...(hasDeck && wantsDeck ? { wantsDeck: "yes" as const } : {}) }, forms);
    setSending(false);
    if (response.ok) {
      setResult({ ok: true, message: form.successMessage, downloadUrl: response.downloadUrl });
      setData(INITIAL);
      if (response.downloadUrl) startDownload(response.downloadUrl);
    } else {
      setResult({ ok: false, message: response.message });
    }
  };

  const errorText = (key: ErrorKey) =>
    errors[key] ? (
      <p id={`investor-${key}-error`} className="text-xs text-red-600 mt-1">
        {errors[key]}
      </p>
    ) : null;
  const describedBy = (key: ErrorKey) => (errors[key] ? `investor-${key}-error` : undefined);
  const optional = <span className="font-normal">{form.optionalLabel}</span>;

  return (
    <div id="investor-form" className="scroll-mt-6">
      <form onSubmit={submit} noValidate className="space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label htmlFor="investor-name" className={labelClass}>{form.nameLabel}</label>
            <Input id="investor-name" name="name" autoComplete="name" value={data.name} onChange={change} placeholder={form.namePlaceholder} aria-invalid={Boolean(errors.name)} aria-describedby={describedBy("name")} className={`rounded-lg h-11 ${errors.name ? fieldErrorClass : ""}`} required />
            {errorText("name")}
          </div>
          <div>
            <label htmlFor="investor-email" className={labelClass}>{form.emailLabel}</label>
            <Input id="investor-email" type="email" name="email" autoComplete="email" value={data.email} onChange={change} placeholder={form.emailPlaceholder} aria-invalid={Boolean(errors.email)} aria-describedby={describedBy("email")} className={`rounded-lg h-11 ${errors.email ? fieldErrorClass : ""}`} required />
            {errorText("email")}
          </div>
          <div>
            <label htmlFor="investor-firm" className={labelClass}>{form.firmLabel} {optional}</label>
            <Input id="investor-firm" name="firm" autoComplete="organization" value={data.firm} onChange={change} placeholder={form.firmPlaceholder} className="rounded-lg h-11" />
          </div>
          <div>
            <label htmlFor="investor-type" className={labelClass}>{form.investorTypeLabel}</label>
            <select id="investor-type" name="investorType" value={data.investorType} onChange={change} aria-invalid={Boolean(errors.investorType)} aria-describedby={describedBy("investorType")} className={`${selectClass} ${errors.investorType ? fieldErrorClass : ""}`} required>
              <option value="">{form.investorTypePlaceholder}</option>
              {form.investorTypes.map((type) => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
            {errorText("investorType")}
          </div>
          <div>
            <label htmlFor="investor-cheque" className={labelClass}>{form.chequeSizeLabel} {optional}</label>
            <select id="investor-cheque" name="chequeSize" value={data.chequeSize} onChange={change} className={selectClass}>
              <option value="">{form.chequeSizePlaceholder}</option>
              {form.chequeSizes.map((size) => (
                <option key={size} value={size}>{size}</option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="investor-phone" className={labelClass}>{form.phoneLabel} {optional}</label>
            <Input id="investor-phone" type="tel" name="phone" autoComplete="tel" value={data.phone} onChange={change} placeholder={form.phonePlaceholder} aria-invalid={Boolean(errors.phone)} aria-describedby={describedBy("phone")} className={`rounded-lg h-11 ${errors.phone ? fieldErrorClass : ""}`} />
            {errorText("phone")}
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-2">
            <label htmlFor="investor-message" className="block text-sm font-medium text-[#717680]">{form.messageLabel}</label>
            <Paragraph size="xs" className="text-[#717680]">
              <span aria-live="polite">{data.message.length}/{MESSAGE_MAX_LENGTH}</span>
            </Paragraph>
          </div>
          <textarea
            id="investor-message"
            name="message"
            value={data.message}
            onChange={change}
            placeholder={form.messagePlaceholder}
            maxLength={MESSAGE_MAX_LENGTH}
            rows={5}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={describedBy("message")}
            className={`w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F3651B] focus:border-transparent resize-none ${errors.message ? fieldErrorClass : ""}`}
            required
          />
          {errorText("message")}
        </div>

        {hasDeck && (
          <label htmlFor="investor-deck" className="flex items-center gap-3 text-sm text-[#252B37] cursor-pointer w-fit">
            <input id="investor-deck" type="checkbox" name="wantsDeck" checked={data.wantsDeck} onChange={change} className="h-[18px] w-[18px] rounded accent-[#F3651B]" />
            {form.deckCheckboxLabel}
          </label>
        )}

        <input type="text" name="website" value={data.website} onChange={change} tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

        {result && (
          <div role={result.ok ? "status" : "alert"} className={`p-4 rounded-lg border ${result.ok ? "bg-green-50 border-green-200" : "bg-red-50 border-red-200"}`}>
            <Paragraph size="sm" className={result.ok ? "text-green-700" : "text-red-700"}>
              {result.message}
            </Paragraph>
            {result.downloadUrl && (
              <a href={result.downloadUrl} download className="mt-2 inline-flex items-center gap-2 text-sm font-medium text-green-800 underline underline-offset-2">
                <Download className="w-4 h-4" aria-hidden="true" />
                {deck.downloadAgainLabel}
              </a>
            )}
          </div>
        )}

        <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-5">
          <CustomButton type="submit" disabled={sending} rightIcon={ArrowRight} size="lg" className="w-full sm:w-auto my-0 justify-center">
            {sending ? form.sendingLabel : form.submitLabel}
          </CustomButton>
          <Paragraph size="xs" className="text-[#717680]">
            {form.privacyNote}{" "}
            <Link href="/privacy-policy" className="underline underline-offset-2 hover:text-[#F3651B]">{form.privacyLinkLabel}</Link>
          </Paragraph>
        </div>
      </form>
    </div>
  );
}
