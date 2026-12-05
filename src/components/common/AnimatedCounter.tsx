"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";

const noopSubscribe = () => () => {};

/**
 * Counts up to `value` once when scrolled into view. The server renders the final value,
 * so the number is correct without JavaScript; screen readers always get the final value.
 */
export function AnimatedCounter({ value, locale, suffix, className }: { value: number; locale: string; suffix?: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });
  const reduce = useReducedMotion();
  const hydrated = useSyncExternalStore(noopSubscribe, () => true, () => false);
  const [display, setDisplay] = useState(0);
  const fmt = new Intl.NumberFormat("en-IN");

  useEffect(() => {
    if (!inView || reduce) return;
    const controls = animate(0, value, {
      duration: 1.8,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setDisplay(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, reduce, value]);

  const shown = !hydrated || reduce ? value : display;
  return (
    <span ref={ref} className={className}>
      <span aria-hidden="true">{fmt.format(shown)}</span>
      <span className="sr-only">{fmt.format(value)}</span>
      {suffix}
    </span>
  );
}
