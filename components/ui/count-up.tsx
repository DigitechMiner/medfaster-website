"use client";

import { useEffect, useRef } from "react";

// Counts a stat up from zero the first time it scrolls into view, e.g. "1,200+",
// "98%" or "$480". Values that aren't a number of at least 10 ("1 Platform",
// "AI", "Canada") are shown as they are. The real value is in the page HTML, so
// search engines and visitors without JavaScript always see it.
const NUMBER = /^(\D{0,3}?)(\d[\d,]*(?:\.\d+)?)(.*)$/s;
const DURATION_MS = 1200;

function parse(value: string) {
  const match = NUMBER.exec(value.trim());
  if (!match) return null;
  const [, prefix, digits, suffix] = match;
  const target = Number(digits.replace(/,/g, ""));
  if (!Number.isFinite(target) || target < 10) return null;
  const decimals = digits.includes(".") ? digits.split(".")[1].length : 0;
  return { prefix, target, decimals, grouped: digits.includes(","), suffix };
}

export function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const number = parse(value);
    const element = ref.current;
    // The text node React rendered; the animation only changes its text
    const textNode = element?.firstChild;
    if (!number || !element || !(textNode instanceof Text) || !("IntersectionObserver" in window)) return;
    const setShown = (text: string) => {
      textNode.nodeValue = text;
    };
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Already on screen when the page opened: leave it as it is
    if (element.getBoundingClientRect().top < window.innerHeight) return;

    const format = (n: number) =>
      number.prefix +
      n.toLocaleString("en-CA", { minimumFractionDigits: number.decimals, maximumFractionDigits: number.decimals, useGrouping: number.grouped }) +
      number.suffix;

    let frame = 0;
    setShown(format(0));
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const progress = Math.min((now - start) / DURATION_MS, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          setShown(progress < 1 ? format(number.target * eased) : value);
          if (progress < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.5 }
    );
    observer.observe(element);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      setShown(value);
    };
  }, [value]);

  return <span ref={ref}>{value}</span>;
}
