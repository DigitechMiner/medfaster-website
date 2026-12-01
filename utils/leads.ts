import { trackConversion } from "@/lib/tracking";

export type LeadPayload =
  | {
      type: "demo";
      name: string;
      email: string;
      organization: string;
      phone?: string;
      role?: string;
      organizationType?: string;
      province?: string;
      message?: string;
      website?: string;
    }
  | { type: "newsletter"; email: string; audience?: string; website?: string }
  | {
      type: "contact";
      name: string;
      email: string;
      message: string;
      phone?: string;
      enquiryType?: string;
      website?: string;
    }
  | {
      type: "investor";
      name: string;
      email: string;
      firm?: string;
      investorType?: string;
      chequeSize?: string;
      phone?: string;
      message?: string;
      wantsDeck?: "yes";
      website?: string;
    }
  | {
      type: "support";
      issueType: string;
      subject: string;
      email: string;
      description: string;
      phone?: string;
      website?: string;
    };

export interface LeadResult {
  ok: boolean;
  message: string;
  // Investor pitch deck link, when one was asked for and a deck is uploaded
  downloadUrl?: string;
}

// Messages from Site Settings → Forms
type LeadMessages = { networkErrorMessage?: string };

export async function submitLead(payload: LeadPayload, messages: LeadMessages = {}): Promise<LeadResult> {
  try {
    const response = await fetch("/api/leads", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await response.json().catch(() => ({}));
    if (response.ok && !payload.website) {
      trackConversion(payload.type, payload.type === "newsletter" ? payload.audience : undefined);
    }
    return {
      ok: response.ok,
      message: data.message ?? (response.ok ? "Thank you." : "Something went wrong. Please try again."),
      downloadUrl: typeof data.downloadUrl === "string" ? data.downloadUrl : undefined,
    };
  } catch {
    return { ok: false, message: messages.networkErrorMessage || "Network error. Please check your connection and try again." };
  }
}
