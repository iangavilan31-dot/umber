"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence } from "motion/react";
import { m, useInView, useReducedMotion, EASE_OUT } from "@/components/motion";
import { Container, CtaLink, DemoTag, Eyebrow } from "@/components/ui";

type Stage = "old" | "scan" | "new" | "metrics";
const ORDER: Stage[] = ["old", "scan", "new", "metrics"];
const HOLD: Record<Stage, number> = { old: 2000, scan: 2600, new: 2200, metrics: 3000 };

const ISSUES = ["Slow on mobile", "No clear next step", "Dated design", "Hard to read"];
const METRICS = [
  { label: "Loads fast", w: "92%" },
  { label: "Clear next step", w: "96%" },
  { label: "Builds trust", w: "88%" },
];

function OldSite() {
  return (
    <div aria-hidden className="flex h-full flex-col bg-[#f2efe4] font-serif text-[#1a1a5e]">
      <div className="flex items-center justify-between bg-[#26268c] px-3 py-2">
        <span className="text-[10px] font-bold uppercase text-[#ffe14d]">Summit Roofing &amp; Sons</span>
        <span className="text-[8px] text-white/80 underline">Home | About Us | Contact Us | Links</span>
      </div>
      <div className="flex flex-1 flex-col items-center justify-center gap-2 px-4 text-center">
        <span className="text-[13px] font-bold italic">** Welcome To Our Web Site!! **</span>
        <span className="max-w-[26ch] text-[8.5px] leading-snug text-[#333]">
          We have proudly served the greater metro area since 1987. Please call today for your roofing
          needs, licensed and insured, free estimates available, se habla espanol...
        </span>
        <span className="mt-1 border border-[#26268c] bg-[#ffe14d] px-2 py-1 text-[8px] font-bold">
          CLICK HERE
        </span>
      </div>
      <div className="bg-[#26268c] px-3 py-1.5 text-center text-[7px] text-white/70">
        © 2011 Summit Roofing. Best viewed in Internet Explorer.
      </div>
    </div>
  );
}

function NewSite({ withBars }: { withBars: boolean }) {
  return (
    <div aria-hidden className="flex h-full flex-col bg-[#100d0b] text-[#ece8e3]">
      <div className="flex items-center justify-between px-3.5 py-2.5">
        <span className="text-[10px] font-semibold tracking-tight">Summit Roofing</span>
        <span className="rounded-full bg-white px-2.5 py-1 text-[8px] font-semibold text-[#100d0b]">
          Free quote
        </span>
      </div>
      <div className="flex flex-1 flex-col justify-center gap-2 px-4">
        <span className="max-w-[16ch] text-[15px] font-semibold leading-[1.12] tracking-[-0.02em]">
          Roofs done right, on schedule.
        </span>
        <span className="text-[8.5px] text-[#a39c94]">Licensed local crews · 25 years in the metro</span>
        <div className="mt-1 flex gap-1.5">
          <span className="rounded-full bg-white px-2.5 py-1 text-[8px] font-semibold text-[#100d0b]">
            Get a free quote
          </span>
          <span className="rounded-full border border-white/20 px-2.5 py-1 text-[8px]">See our work</span>
        </div>
      </div>
      {withBars ? (
        <div className="flex flex-col gap-1.5 border-t border-white/10 px-4 py-2.5">
          {METRICS.map((mt, i) => (
            <div key={mt.label} className="flex items-center gap-2">
              <span className="w-[76px] shrink-0 text-[7.5px] text-[#a39c94]">{mt.label}</span>
              <div className="h-1 flex-1 overflow-hidden rounded-full bg-white/10">
                <m.div
                  className="h-full rounded-full bg-[#e09e5c]"
                  initial={{ width: "8%" }}
                  animate={{ width: mt.w }}
                  transition={{ duration: 0.6, ease: EASE_OUT, delay: 0.15 + i * 0.12 }}
                />
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="flex items-center gap-2 border-t border-white/10 px-4 py-2.5">
          <span className="text-[7.5px] text-[#a39c94]">Licensed &amp; insured · Same-week estimates</span>
        </div>
      )}
    </div>
  );
}

/** The one spectacle on the page: old site → review → redesign → results. Pauses offscreen. */
function BrowserDemo() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.4 });
  const prefersReduced = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  // Lead with craft: the first frame a visitor sees is the finished redesign,
  // not the strawman. The loop then tells the before→after story from there.
  const [stage, setStage] = useState<Stage>("new");
  // Reduced-motion pins the demo to its final state — but only after mount,
  // so server and client first paint identically (no hydration mismatch).
  const reduced = mounted && prefersReduced;

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (reduced || !inView) return;
    const t = setTimeout(() => {
      setStage((s) => ORDER[(ORDER.indexOf(s) + 1) % ORDER.length]);
    }, HOLD[stage]);
    return () => clearTimeout(t);
  }, [stage, inView, reduced]);

  const shown: Stage = reduced ? "metrics" : stage;
  const stageLabel: Record<Stage, string> = {
    old: "Before — a dated website",
    scan: "Reviewing the site",
    new: "The modern redesign",
    metrics: "What improves",
  };

  return (
    <div ref={ref} className="relative">
      <div className="absolute -top-3 right-4 z-10">
        <DemoTag />
      </div>
      <div className="card-edge overflow-hidden rounded-[20px] bg-surface-1">
        {/* Browser chrome */}
        <div className="flex items-center gap-3 border-b border-line px-4 py-3">
          <div aria-hidden className="flex gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          </div>
          <div className="flex h-7 flex-1 items-center rounded-md bg-canvas px-3 text-[0.75rem] text-ink-3">
            summit-roofing-example.com
          </div>
        </div>

        {/* Viewport */}
        <div className="relative aspect-[4/3] sm:aspect-[16/11]">
          <p className="sr-only">
            Animated demonstration: a dated example website is reviewed, redesigned into a modern
            site, and measures of speed, clarity, and trust improve. Fictional concept for
            illustration only.
          </p>
          <AnimatePresence mode="wait" initial={false}>
            <m.div
              key={shown === "scan" ? "old" : shown === "metrics" ? "new" : shown}
              className="absolute inset-0"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25, ease: EASE_OUT }}
            >
              {shown === "old" || shown === "scan" ? <OldSite /> : <NewSite withBars={shown === "metrics"} />}
            </m.div>
          </AnimatePresence>

          {/* Review overlay */}
          {shown === "scan" ? (
            <div className="absolute inset-0 bg-canvas/55">
              <m.div
                aria-hidden
                className="absolute inset-x-0 h-16 bg-gradient-to-b from-transparent via-accent/25 to-transparent"
                initial={{ top: "-15%" }}
                animate={{ top: "100%" }}
                transition={{ duration: 1.4, ease: "linear" }}
              />
              <div className="absolute inset-0 flex flex-col items-start justify-center gap-2 px-6">
                {ISSUES.map((issue, i) => (
                  <m.span
                    key={issue}
                    className="rounded-full border border-accent/35 bg-canvas/90 px-3 py-1 text-[0.75rem] font-medium text-accent-bright"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.25, ease: EASE_OUT, delay: 0.35 + i * 0.3 }}
                  >
                    {issue}
                  </m.span>
                ))}
              </div>
            </div>
          ) : null}
        </div>

        {/* Stage caption */}
        <div className="flex items-center justify-between border-t border-line px-4 py-3">
          <span className="text-[0.8125rem] text-ink-2" aria-live="polite">
            {stageLabel[shown]}
          </span>
          <div aria-hidden className="flex gap-1.5">
            {ORDER.map((s) => (
              <span
                key={s}
                className={`h-1 w-5 rounded-full transition-colors duration-200 ${
                  s === shown ? "bg-accent" : "bg-white/10"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <div id="top" className="relative overflow-hidden">
      {/* Quarantined hero warmth */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(52% 42% at 78% 8%, rgba(224,158,92,0.09) 0%, transparent 70%), radial-gradient(40% 34% at 12% 90%, rgba(224,158,92,0.05) 0%, transparent 70%)",
        }}
      />
      <Container className="relative">
        <div className="grid items-center gap-14 pb-24 pt-36 md:pb-28 md:pt-44 lg:grid-cols-[1.05fr_1fr]">
          {/* Above-the-fold: render instantly (no gated reveal) so the craft lands in the first frame. */}
          <div className="flex flex-col items-start gap-6">
            <Eyebrow>Web design &amp; development studio</Eyebrow>
            <h1 className="max-w-[16ch] text-[clamp(2.75rem,6vw,4.5rem)] font-semibold leading-[1.05] tracking-[-0.03em]">
              A website that works as hard as you do.
            </h1>
            <p className="max-w-[46ch] text-[1.125rem] leading-relaxed text-ink-2">
              We design and build custom websites for local businesses — sites that earn trust at
              first glance and turn visitors into calls, quotes, and booked work.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <CtaLink href="#book" variant="pill">
                Book a 20-minute call
              </CtaLink>
              <CtaLink href="#demo" variant="ghost">
                See the demo review
              </CtaLink>
            </div>
            <p className="text-[0.875rem] text-ink-3">
              Free homepage concept, no obligation. Most projects run{" "}
              <span className="text-ink-2">$3,000–$8,000</span>.
            </p>
          </div>

          <BrowserDemo />
        </div>
      </Container>
    </div>
  );
}
