"use client";

import { useEffect, useState } from "react";
import { useDocumentInfo, useFormFields } from "@payloadcms/ui";
import { scheduleState, whenLabel } from "./schedule-format";

// Live / Scheduled / Draft for a blog post: in the editor sidebar and the posts list

function useNow() {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    const tick = () => setNow(Date.now());
    tick();
    const timer = setInterval(tick, 30_000);
    return () => clearInterval(timer);
  }, []);
  return now;
}

const TONES = { live: "success", scheduled: "info", draft: "neutral" } as const;
const LABELS = { live: "Live", scheduled: "Scheduled", draft: "Draft" } as const;

export function PostScheduleField() {
  const now = useNow();
  const date = useFormFields(([fields]) => fields.publishedDate?.value as string | undefined);
  const { hasPublishedDoc, unpublishedVersionCount } = useDocumentInfo();
  if (now === null) return null;

  const state = scheduleState(hasPublishedDoc ? "published" : "draft", date, now);
  const pending = hasPublishedDoc && (unpublishedVersionCount ?? 0) > 0;
  const time = date ? whenLabel(date, now) : "";

  return (
    <div className="kr-schedule-field">
      <span className="kr-schedule-field__label">Website status</span>
      <span className={`kr-badge kr-badge--${TONES[state]}`}>
        <span className="kr-badge__dot" aria-hidden="true" />
        {LABELS[state]}
      </span>
      <p className="kr-schedule-field__text">
        {state === "live" && <>On the website since {time}.</>}
        {state === "scheduled" && <>Goes live {time}. It stays hidden on the website until then.</>}
        {state === "draft" && (date && new Date(date).getTime() > now
          ? <>Click <strong>Publish</strong> to schedule it for {time}.</>
          : <>Not on the website. Set a future date and click <strong>Publish</strong> to schedule it, or Publish now.</>)}
      </p>
      {pending && <p className="kr-schedule-field__text kr-schedule-field__text--warn">You have unpublished changes. Publish again to include them.</p>}
    </div>
  );
}

export function PostScheduleCell({ rowData }: { rowData?: { _status?: string; publishedDate?: string } }) {
  const now = useNow();
  if (now === null || !rowData) return null;
  const state = scheduleState(rowData._status, rowData.publishedDate, now);
  return (
    <span className={`kr-badge kr-badge--${TONES[state]}`}>
      <span className="kr-badge__dot" aria-hidden="true" />
      {LABELS[state]}
    </span>
  );
}
