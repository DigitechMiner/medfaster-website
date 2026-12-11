import { SITE_DEFAULTS, type ButtonColours, type ButtonStyleRow } from "@/content/site";

// Every button on the website gets its look from Settings → Site Settings →
// Buttons. This file turns those settings into CSS variables; the rules that
// use them are in app/(frontend)/globals.css (.kr-btn). Values are checked
// here, so nothing typed in the admin can break or inject page styles.

export type ButtonSettings = typeof SITE_DEFAULTS.buttons;

/** The built-in styles. "light-outline" is derived from Light, for orange or dark panels. */
export const BUILT_IN_STYLES = [
  { value: "solid", label: "Solid" },
  { value: "outline", label: "Outline" },
  { value: "light", label: "Light (on orange or dark backgrounds)" },
] as const;

/** CSS class suffix for a style an editor added: "Dark green" → "c-dark-green" */
export function customStyleKey(name: string) {
  const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 40);
  return slug ? `c-${slug}` : "";
}

/** A button's chosen style (from a button field in the admin) as a CSS class, or "" for the button's own default */
export function styleClass(style?: string) {
  const value = (style ?? "").trim();
  if (!value) return "";
  if (BUILT_IN_STYLES.some((item) => item.value === value)) return `kr-btn--pick-${value}`;
  const key = value.startsWith("c-") ? value.replace(/[^a-z0-9-]/g, "") : customStyleKey(value);
  return key ? `kr-btn--pick-${key}` : "";
}

const HEX = /^#(?:[0-9a-f]{3}|[0-9a-f]{4}|[0-9a-f]{6}|[0-9a-f]{8})$/i;

function colour(value: unknown, fallback: string) {
  const text = typeof value === "string" ? value.trim() : "";
  if (text.toLowerCase() === "transparent") return "transparent";
  return HEX.test(text) ? text : fallback;
}

function number(value: unknown, fallback: number, min: number, max: number) {
  const n = typeof value === "number" && Number.isFinite(value) ? value : fallback;
  return Math.min(max, Math.max(min, n));
}

function pick<T extends string>(value: unknown, allowed: readonly T[], fallback: T): T {
  return allowed.includes(value as T) ? (value as T) : fallback;
}

function coloursOf(style: Partial<ButtonColours> | undefined, fallback: ButtonColours): ButtonColours {
  return {
    backgroundColor: colour(style?.backgroundColor, fallback.backgroundColor),
    textColor: colour(style?.textColor, fallback.textColor),
    borderColor: colour(style?.borderColor, fallback.borderColor),
    hoverBackgroundColor: colour(style?.hoverBackgroundColor, fallback.hoverBackgroundColor),
    hoverTextColor: colour(style?.hoverTextColor, fallback.hoverTextColor),
    hoverBorderColor: colour(style?.hoverBorderColor, fallback.hoverBorderColor),
  };
}

// The arrow circle uses the text colour; the arrow inside uses the background
// colour, or the Solid colour when the background is see-through.
function styleRule(className: string, c: ButtonColours, accent: string) {
  const icon = c.backgroundColor === "transparent" ? accent : c.backgroundColor;
  return (
    `.kr-btn.${className}{--kr-b-bg:${c.backgroundColor};--kr-b-text:${c.textColor};--kr-b-border:${c.borderColor};` +
    `--kr-b-hbg:${c.hoverBackgroundColor};--kr-b-htext:${c.hoverTextColor};--kr-b-hborder:${c.hoverBorderColor};` +
    `--kr-b-chip:${c.textColor};--kr-b-chip-icon:${icon}}`
  );
}

/** CSS for every button, built from the admin settings (falls back to the defaults field by field). */
export function buttonCss(settings: Partial<ButtonSettings> | undefined): string {
  const d = SITE_DEFAULTS.buttons;
  const s = settings ?? d;
  const shape = pick(s.shape, ["pill", "rounded", "square"] as const, "pill");
  const height = number(s.height, d.height, 32, 72);
  const mobileHeight = number(s.mobileHeight, d.mobileHeight, 32, 72);
  const textSize = number(s.textSize, d.textSize, 12, 24);
  const mobileTextSize = number(s.mobileTextSize, d.mobileTextSize, 12, 24);
  const padding = number(s.sidePadding, d.sidePadding, 8, 48);
  const border = number(s.borderWidth, d.borderWidth, 0, 4);
  const corner = number(s.cornerRadius, d.cornerRadius, 0, 36);
  const weight = pick(s.textWeight, ["400", "500", "600", "700"] as const, "500");
  const textCase = pick(s.textCase, ["normal", "uppercase"] as const, "normal");
  const arrow = pick(s.arrow, ["show", "hide"] as const, "show");
  const mobileWidth = pick(s.mobileWidth, ["full", "auto"] as const, "full");

  const radius = shape === "pill" ? "9999px" : shape === "rounded" ? `${corner}px` : "0px";
  const chipRadius = shape === "pill" ? "9999px" : shape === "rounded" ? `${Math.max(corner - 4, 2)}px` : "0px";
  // With the arrow, the right side makes room for the circle (button height) plus a small gap
  const rightPadding = (h: number) => (arrow === "show" ? `${h + 6}px` : `${padding}px`);

  const solid = coloursOf(s.solid, d.solid);
  const outline = coloursOf(s.outline, d.outline);
  const light = coloursOf(s.light, d.light);
  // Outline version of Light, for orange or dark panels
  const lightOutline: ButtonColours = {
    backgroundColor: "transparent",
    textColor: light.backgroundColor,
    borderColor: light.backgroundColor,
    hoverBackgroundColor: `color-mix(in srgb, ${light.backgroundColor} 12%, transparent)`,
    hoverTextColor: light.backgroundColor,
    hoverBorderColor: light.backgroundColor,
  };

  const rules = [
    `:root{--kr-btn-h:${height}px;--kr-btn-fs:${textSize}px;--kr-btn-fw:${weight};--kr-btn-case:${textCase === "uppercase" ? "uppercase" : "none"};` +
      `--kr-btn-px:${padding}px;--kr-btn-pr:${rightPadding(height)};--kr-btn-bw:${border}px;--kr-btn-radius:${radius};` +
      `--kr-btn-chip-radius:${chipRadius};--kr-btn-arrow:${arrow === "show" ? "block" : "none"};--kr-btn-mw:${mobileWidth === "full" ? "100%" : "fit-content"}}`,
    `@media (max-width:639.98px){:root{--kr-btn-h:${mobileHeight}px;--kr-btn-fs:${mobileTextSize}px;--kr-btn-pr:${rightPadding(mobileHeight)}}}`,
    styleRule("kr-btn--solid", solid, solid.backgroundColor),
    styleRule("kr-btn--outline", outline, solid.backgroundColor),
    styleRule("kr-btn--light", light, solid.backgroundColor),
    styleRule("kr-btn--light-outline", lightOutline, solid.backgroundColor),
    // A style picked on a button field in the admin comes after the defaults, so it wins
    styleRule("kr-btn--pick-solid", solid, solid.backgroundColor),
    styleRule("kr-btn--pick-outline", outline, solid.backgroundColor),
    styleRule("kr-btn--pick-light", light, solid.backgroundColor),
  ];

  // Styles added in the admin (only ever used when picked on a button)
  const seen = new Set<string>();
  for (const row of (Array.isArray(s.customStyles) ? s.customStyles : []) as Partial<ButtonStyleRow>[]) {
    const key = customStyleKey(String(row?.name ?? ""));
    if (!key || seen.has(key)) continue;
    seen.add(key);
    rules.push(styleRule(`kr-btn--pick-${key}`, coloursOf(row, solid), solid.backgroundColor));
  }
  return rules.join("\n");
}

/** The Button Style picked on a button field in the admin ("" when none). */
export function chosenStyle(button: unknown): string {
  const style = button && typeof button === "object" ? (button as { style?: unknown }).style : undefined;
  return typeof style === "string" ? style : "";
}
