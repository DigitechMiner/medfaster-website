import type { BasePayload, TypedUser } from "payload";
import { getTracking } from "@/lib/cms/tracking";
import { cleanPixelId } from "@/lib/tracking";
import { vercelReport } from "../vercel";
import { googleReport } from "../google";
import { metaReport } from "../meta";
import { inboxReport } from "../inbox";
import type { InboxReport, MetaReport, Period, SourceResult, WebReport } from "../types";

export type AnalyticsReport = {
  period: Period;
  generatedAt: Date;
  vercel: SourceResult<WebReport>;
  google: SourceResult<WebReport>;
  meta: SourceResult<MetaReport>;
  inbox: SourceResult<InboxReport>;
};

// Same four sources as the admin Analytics page, for any period
export async function collectReport(period: Period, payload: BasePayload, user: TypedUser | null): Promise<AnalyticsReport> {
  const { trackingCodes } = await getTracking();
  const propertyId = /^\d{5,15}$/.test(trackingCodes.googleAnalyticsPropertyId.trim()) ? trackingCodes.googleAnalyticsPropertyId.trim() : "";
  const pixelId = cleanPixelId(trackingCodes.metaPixelId);
  const [vercel, google, meta, inbox] = await Promise.all([
    vercelReport(period),
    googleReport(period, propertyId),
    metaReport(period, pixelId),
    inboxReport(period, payload, user),
  ]);
  return { period, generatedAt: new Date(), vercel, google, meta, inbox };
}
