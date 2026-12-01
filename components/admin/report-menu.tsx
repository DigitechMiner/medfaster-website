"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { Download, FileDown, Loader2 } from "lucide-react";

// "Download report" on the Analytics page: pick the current view, a month, a
// quarter or a year, and the PDF from /api/analytics-report downloads.

type Kind = "range" | "month" | "quarter" | "year";
const FIRST_YEAR = 2025;
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

function options(kind: Kind, now: Date) {
  const year = now.getUTCFullYear();
  const month = now.getUTCMonth();
  const list: { value: string; label: string }[] = [];
  if (kind === "month") {
    for (let i = 0; i < 24; i++) {
      const d = new Date(Date.UTC(year, month - i, 1));
      if (d.getUTCFullYear() < FIRST_YEAR) break;
      list.push({ value: `${d.getUTCFullYear()}-${d.getUTCMonth()}`, label: `${MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()}${i === 0 ? " (so far)" : ""}` });
    }
  } else if (kind === "quarter") {
    let q = Math.floor(month / 3);
    let y = year;
    for (let i = 0; i < 8 && y >= FIRST_YEAR; i++) {
      list.push({ value: `${y}-${q}`, label: `Q${q + 1} ${y}${i === 0 ? " (so far)" : ""}` });
      q -= 1;
      if (q < 0) {
        q = 3;
        y -= 1;
      }
    }
  } else if (kind === "year") {
    for (let y = year; y >= FIRST_YEAR; y--) list.push({ value: `${y}-0`, label: `${y}${y === year ? " (so far)" : ""}` });
  }
  return list;
}

export function ReportMenu({ days }: { days: number }) {
  const id = useId();
  const panelRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const [kind, setKind] = useState<Kind>("range");
  const choices = useMemo(() => options(kind, new Date()), [kind]);
  const [picked, setChoice] = useState("");
  // The picked month/quarter/year, or the latest one when the period type changes
  const choice = choices.some((option) => option.value === picked) ? picked : (choices[0]?.value ?? "");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  // Close on Escape or a click outside
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    const onClick = (event: MouseEvent) => {
      if (!panelRef.current?.contains(event.target as Node) && !buttonRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, [open]);

  const download = async () => {
    const params = new URLSearchParams({ kind });
    if (kind === "range") params.set("days", String(days));
    else {
      const [year, index] = choice.split("-");
      params.set("year", year);
      params.set("index", index);
    }
    setBusy(true);
    setError("");
    try {
      const response = await fetch(`/api/analytics-report?${params}`, { credentials: "same-origin" });
      if (!response.ok) throw new Error((await response.text()) || `The report couldn't be made (${response.status}).`);
      const blob = await response.blob();
      const name = /filename="([^"]+)"/.exec(response.headers.get("Content-Disposition") ?? "")?.[1] ?? "keraeva-analytics.pdf";
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = name;
      document.body.appendChild(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 10_000);
      setOpen(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : "The report couldn't be made.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="kr-report">
      <button ref={buttonRef} type="button" className="kr-btn kr-btn--primary kr-btn--md" aria-expanded={open} aria-controls={`${id}-panel`} onClick={() => setOpen((v) => !v)}>
        <FileDown aria-hidden="true" strokeWidth={1.75} />
        Download report
      </button>
      {open && (
        <div ref={panelRef} id={`${id}-panel`} className="kr-report__panel" role="dialog" aria-label="Download analytics report">
          <p className="kr-strong">Analytics report (PDF)</p>
          <p className="kr-muted kr-small">Visitors, Google Analytics, Meta Pixel and form submissions for the period you choose.</p>
          <label className="kr-field">
            <span className="kr-field__label">Period</span>
            <select value={kind} onChange={(e) => setKind(e.target.value as Kind)}>
              <option value="range">This view (last {days} days)</option>
              <option value="month">A month</option>
              <option value="quarter">A quarter</option>
              <option value="year">A year</option>
            </select>
          </label>
          {kind !== "range" && (
            <label className="kr-field">
              <span className="kr-field__label">{kind === "month" ? "Month" : kind === "quarter" ? "Quarter" : "Year"}</span>
              <select value={choice} onChange={(e) => setChoice(e.target.value)}>
                {choices.map((option) => (
                  <option key={option.value} value={option.value}>{option.label}</option>
                ))}
              </select>
            </label>
          )}
          {error && <p className="kr-report__error" role="alert">{error}</p>}
          <button type="button" className="kr-btn kr-btn--primary kr-btn--md" onClick={download} disabled={busy}>
            {busy ? <Loader2 className="kr-spin" aria-hidden="true" /> : <Download aria-hidden="true" strokeWidth={1.75} />}
            {busy ? "Preparing PDF…" : "Download PDF"}
          </button>
          <p className="kr-muted kr-small">Vercel and Meta keep a limited history, so older periods may show fewer numbers.</p>
        </div>
      )}
    </div>
  );
}
