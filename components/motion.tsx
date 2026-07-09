"use client";

import {
  LazyMotion,
  domAnimation,
  m,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useInView,
} from "motion/react";
import { useEffect, useState, type ReactNode } from "react";

export { m, useReducedMotion, useScroll, useSpring, useTransform, useInView };

export const EASE_OUT = [0.21, 0.47, 0.32, 0.98] as const;

export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={domAnimation} strict>
      {children}
    </LazyMotion>
  );
}

/**
 * Entrance reveal — fails OPEN. Content is fully visible in the static HTML and
 * for reduced-motion users; the fade+rise is layered on top only after mount,
 * only for motion-OK users. A screenshot at any scroll position, or a no-JS /
 * reduced-motion render, always shows a finished layout — never an empty void.
 * Containers and headings only — never body text.
 */
export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const reduced = useReducedMotion();
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);

  // Static output, pre-hydration, and reduced-motion all render plain + visible.
  if (!ready || reduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <m.div
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 0.3, ease: EASE_OUT, delay }}
    >
      {children}
    </m.div>
  );
}

/** Staggered group: children Reveal with 80ms steps (cap ~5 steps). */
export function RevealGroup({
  children,
  className,
  step = 0.08,
}: {
  children: ReactNode[];
  className?: string;
  step?: number;
}) {
  return (
    <div className={className}>
      {children.map((child, i) => (
        <Reveal key={i} delay={Math.min(i, 5) * step}>
          {child}
        </Reveal>
      ))}
    </div>
  );
}
