"use client";

import {
  LazyMotion,
  domAnimation,
  m,
  useReducedMotion,
  useScroll,
  useSpring,
  useInView,
} from "motion/react";
import type { ReactNode } from "react";

export { m, useReducedMotion, useScroll, useSpring, useInView };

export const EASE_OUT = [0.21, 0.47, 0.32, 0.98] as const;

export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={domAnimation} strict>
      {children}
    </LazyMotion>
  );
}

/** Entrance reveal: fade + 24px rise, once, ≤300ms. Containers and headings only — never body text. */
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
  return (
    <m.div
      className={className}
      initial={{ opacity: 0, y: reduced ? 0 : 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.3, ease: EASE_OUT, delay }}
    >
      {children}
    </m.div>
  );
}

/** Staggered group: children Reveal with 80ms steps (cap ~3 visible groups per view). */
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
