"use client";

import { useRef } from "react";
import { m, useScroll, useSpring, Reveal } from "@/components/motion";
import { Container, Section, SectionHeading } from "@/components/ui";

const STEPS = [
  ["Discovery", "A 20-minute call about your business, your customers, and what a win looks like."],
  ["Website review", "We go through your current site together — what's working, what's quietly costing you."],
  ["Strategy", "One page, plain English: who the site is for, what it must say, what action it drives."],
  ["Design", "Your homepage concept first — free. Then the full design, refined with you."],
  ["Development", "Built by hand with modern engineering. Fast, secure, accessible from day one."],
  ["Testing", "Every page, every device, every button — checked before anyone else sees it."],
  ["Launch", "We handle the domain, hosting, and the switch. No downtime, no drama."],
  ["Support", "An optional care plan — updates, tweaks, a human who answers. Or take the keys: it's yours."],
] as const;

export function Process() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.75", "end 0.55"],
  });
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.4 });

  return (
    <Section id="process" ariaLabel="How we work">
      <Container className="flex flex-col gap-14">
        <Reveal>
          <SectionHeading
            eyebrow="How we work"
            title="A process with no surprises"
            tag="You'll always know where your project is, what happens next, and what it costs. Fixed quotes, honest timelines."
          />
        </Reveal>

        <ol ref={ref} className="relative flex flex-col gap-10 pl-8 md:gap-12">
          {/* Track + progress */}
          <span aria-hidden className="absolute bottom-2 left-[9px] top-2 w-px bg-line" />
          <m.span
            aria-hidden
            className="absolute bottom-2 left-[9px] top-2 w-px origin-top bg-accent"
            style={{ scaleY: progress }}
          />
          {STEPS.map(([title, body], i) => (
            <li key={title} className="relative">
              <span
                aria-hidden
                className="absolute -left-8 top-1 flex h-5 w-5 items-center justify-center rounded-full border border-line bg-canvas"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              </span>
              <Reveal>
                <div className="flex max-w-[62ch] flex-col gap-1.5">
                  <h3 className="flex items-baseline gap-3 text-[1.125rem] font-semibold tracking-[-0.01em]">
                    <span className="tnum text-[0.8125rem] font-medium text-ink-3">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {title}
                  </h3>
                  <p className="text-[0.9375rem] leading-relaxed text-ink-2">{body}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </Container>
    </Section>
  );
}
