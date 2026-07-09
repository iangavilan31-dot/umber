"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence } from "motion/react";
import { m, useScroll, useReducedMotion, EASE_OUT } from "@/components/motion";
import { Container, Section, SectionHeading, DemoTag } from "@/components/ui";

const STAGES = [
  ["Current", "We start with what's live today — and read it the way a first-time visitor does."],
  ["Analysis", "Every friction point named: unclear next step, slow hero, buried hours, hard on mobile."],
  ["Wireframe", "Structure before decoration. We settle hierarchy and flow in plain grey boxes."],
  ["System", "Type scale, colour, and spacing become a system — consistent on every page, not a theme."],
  ["Final", "The finished site: calm, fast, and pointed at one clear action."],
] as const;

const ART_FONT = { fontSize: "clamp(9px, 2.9cqw, 16px)" } as const;

/* --- Per-stage artboard for a fictional café, "Rowan & Oak". --- */

function StageCurrent() {
  return (
    <div className="flex h-full w-full flex-col bg-[#efe7d6] font-serif text-[#4a3b2a]">
      <div className="flex items-center justify-between border-b-[0.25em] border-[#8a6d3b] px-[1.1em] py-[0.6em]">
        <span className="text-[0.85em] font-bold italic">~ Rowan &amp; Oak Coffee ~</span>
        <span className="text-[0.55em] underline">Home | Menu | Hours | Directions | Catering | Links</span>
      </div>
      <div className="flex flex-1 flex-col items-center justify-center gap-[0.5em] px-[1.4em] text-center">
        <span className="text-[0.9em] font-bold">Welcome to our website!!</span>
        <span className="max-w-[32ch] text-[0.6em] leading-snug text-[#5b4a37]">
          We serve fresh coffee daily. Hours vary by season please call. Menu available as PDF
          download (8MB). Now hiring. Find us behind the hardware store.
        </span>
        <span className="mt-[0.3em] border border-[#8a6d3b] bg-[#e5cf9c] px-[0.8em] py-[0.35em] text-[0.58em] font-bold">
          DOWNLOAD MENU.PDF
        </span>
      </div>
      <div className="bg-[#8a6d3b] px-[1em] py-[0.35em] text-center text-[0.48em] text-white/80">
        © 2012 Rowan &amp; Oak · webmaster@rowanoak · Best viewed at 1024×768
      </div>
    </div>
  );
}

function StageAnalysis() {
  const pins = [
    { t: "No clear next step", x: "50%", y: "62%" },
    { t: "Menu locked in a PDF", x: "50%", y: "82%" },
    { t: "Hours buried in prose", x: "30%", y: "40%" },
    { t: "Not built for phones", x: "78%", y: "16%" },
  ];
  return (
    <div className="relative h-full w-full">
      <div className="absolute inset-0 opacity-[0.55]">
        <StageCurrent />
      </div>
      <div className="absolute inset-0 bg-[#101318]/10" />
      {pins.map((p, i) => (
        <m.span
          key={p.t}
          className="absolute flex -translate-x-1/2 -translate-y-1/2 items-center gap-[0.4em] rounded-full border border-[#c0392b]/50 bg-white px-[0.7em] py-[0.32em] text-[0.55em] font-medium text-[#a5281b] shadow-sm"
          style={{ left: p.x, top: p.y }}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3, ease: EASE_OUT, delay: i * 0.1 }}
        >
          <span aria-hidden className="h-[0.45em] w-[0.45em] rounded-full bg-[#c0392b]" />
          {p.t}
        </m.span>
      ))}
    </div>
  );
}

function StageWireframe() {
  return (
    <div className="flex h-full w-full flex-col bg-[#f3f1ec] p-[1.1em] text-[#b9b4a8]">
      <div className="flex items-center justify-between">
        <span className="h-[0.9em] w-[4em] rounded-[0.2em] bg-[#d9d4c7]" />
        <div className="flex gap-[0.5em]">
          <span className="h-[0.7em] w-[2em] rounded-[0.2em] bg-[#e2ddd1]" />
          <span className="h-[0.7em] w-[2em] rounded-[0.2em] bg-[#e2ddd1]" />
          <span className="h-[0.7em] w-[2.4em] rounded-[0.2em] bg-[#cfc9ba]" />
        </div>
      </div>
      <div className="mt-[1.2em] flex flex-1 flex-col justify-center gap-[0.5em]">
        <span className="h-[0.6em] w-[6em] rounded-[0.2em] bg-[#e2ddd1]" />
        <span className="h-[1.4em] w-[11em] rounded-[0.2em] bg-[#d3cdbe]" />
        <span className="h-[1.4em] w-[8em] rounded-[0.2em] bg-[#d3cdbe]" />
        <span className="h-[0.6em] w-[9em] rounded-[0.2em] bg-[#e2ddd1]" />
        <div className="mt-[0.4em] flex gap-[0.5em]">
          <span className="h-[1.2em] w-[4em] rounded-full bg-[#cfc9ba]" />
          <span className="h-[1.2em] w-[3em] rounded-full border border-dashed border-[#cfc9ba]" />
        </div>
      </div>
      <div className="grid grid-cols-3 gap-[0.5em]">
        <span className="h-[2.2em] rounded-[0.2em] bg-[#e2ddd1]" />
        <span className="h-[2.2em] rounded-[0.2em] bg-[#e2ddd1]" />
        <span className="h-[2.2em] rounded-[0.2em] bg-[#e2ddd1]" />
      </div>
    </div>
  );
}

function StageSystem() {
  /* A printed-specimen spec sheet: four hairline-divided quadrants, no dead space. */
  return (
    <div className="grid h-full w-full grid-rows-[auto_1fr] bg-white text-[#1c1a17]">
      <div className="flex items-center justify-between border-b border-[#eae5d9] px-[1.1em] py-[0.6em]">
        <span className="text-[0.55em] font-medium uppercase tracking-[0.16em] text-[#8a847a]">Design system — Rowan &amp; Oak</span>
        <span className="text-[0.5em] text-[#b0aa9e]">v1.0</span>
      </div>
      <div className="grid grid-cols-[1.15fr_1fr] grid-rows-2">
        {/* Type specimen */}
        <div className="flex flex-col justify-between border-b border-r border-[#eae5d9] p-[1em]">
          <span
            className="text-[2.6em] leading-[0.9]"
            style={{ fontFamily: "var(--font-instrument-serif), Georgia, serif" }}
          >
            Aa
          </span>
          <div className="flex items-baseline justify-between">
            <span className="text-[0.72em] font-semibold leading-none">Display / Serif</span>
            <span className="text-[0.55em] leading-none text-[#8a847a]">48–96px</span>
          </div>
        </div>
        {/* Palette */}
        <div className="flex flex-col justify-between border-b border-[#eae5d9] p-[1em]">
          <div className="grid flex-1 grid-cols-3 gap-[0.4em]">
            {["#f4f0e7", "#211d18", "#3a5a41"].map((c) => (
              <span key={c} className="rounded-[0.25em] border border-black/5" style={{ background: c }} />
            ))}
          </div>
          <span className="mt-[0.6em] text-[0.55em] text-[#8a847a]">Paper · Ink · One accent</span>
        </div>
        {/* Body rhythm */}
        <div className="flex flex-col justify-between border-r border-[#eae5d9] p-[1em]">
          <div className="flex flex-col gap-[0.35em]">
            <span className="h-[0.5em] w-full rounded-full bg-[#eae5d9]" />
            <span className="h-[0.5em] w-[82%] rounded-full bg-[#eae5d9]" />
            <span className="h-[0.5em] w-[64%] rounded-full bg-[#eae5d9]" />
          </div>
          <div className="flex items-baseline justify-between">
            <span className="text-[0.72em] font-semibold leading-none">Body / Sans</span>
            <span className="text-[0.55em] leading-none text-[#8a847a]">16–18px · 1.6</span>
          </div>
        </div>
        {/* Spacing scale */}
        <div className="flex flex-col justify-between p-[1em]">
          <div className="flex flex-1 items-end gap-[0.35em]">
            {[4, 8, 12, 16, 24].map((s) => (
              <span
                key={s}
                className="flex-1 rounded-[0.15em] bg-[#3a5a41]/25"
                style={{ height: `${18 + s * 3.4}%` }}
              />
            ))}
          </div>
          <span className="mt-[0.6em] text-[0.55em] text-[#8a847a]">Spacing · 4px scale</span>
        </div>
      </div>
    </div>
  );
}

function StageFinal() {
  return (
    <div className="flex h-full w-full flex-col bg-white text-[#1c1a17]">
      <div className="flex items-center justify-between px-[1.3em] py-[0.85em]">
        <span className="text-[0.82em] font-semibold">Rowan &amp; Oak</span>
        <div className="flex items-center gap-[0.9em]">
          <span className="text-[0.6em] text-[#7a746a]">Menu · Hours · Visit</span>
          <span className="rounded-full bg-[#3a5a41] px-[0.9em] py-[0.38em] text-[0.58em] font-semibold text-white">
            Order ahead
          </span>
        </div>
      </div>
      <div className="flex flex-1 flex-col justify-center gap-[0.55em] bg-[radial-gradient(70%_80%_at_20%_0%,#eef3ec_0%,#ffffff_65%)] px-[1.3em]">
        <span className="w-fit rounded-full bg-[#3a5a41]/10 px-[0.75em] py-[0.28em] text-[0.54em] font-medium text-[#3a5a41]">
          Open today · 7am–4pm
        </span>
        <span className="max-w-[15ch] font-semibold leading-[1.05] tracking-[-0.02em]" style={{ fontSize: "1.7em" }}>
          Small-batch coffee, roasted in the neighbourhood.
        </span>
        <span className="max-w-[32ch] text-[0.64em] leading-relaxed text-[#6a655c]">
          Order ahead, skip the queue — or drop in and stay a while.
        </span>
        <div className="mt-[0.3em] flex items-center gap-[0.6em]">
          <span className="rounded-full bg-[#3a5a41] px-[1.1em] py-[0.5em] text-[0.6em] font-semibold text-white">Order ahead</span>
          <span className="text-[0.6em] font-medium text-[#3a5a41]">See the menu →</span>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-px border-t border-[#eee] bg-[#eee]">
        {["Espresso bar", "Fresh pastry", "Roastery tours"].map((s) => (
          <span key={s} className="bg-[#faf9f6] px-[0.8em] py-[0.6em] text-center text-[0.55em] font-medium text-[#3a3630]">
            {s}
          </span>
        ))}
      </div>
    </div>
  );
}

const ARTBOARDS = [StageCurrent, StageAnalysis, StageWireframe, StageSystem, StageFinal];

function Artboard({ idx }: { idx: number }) {
  const Comp = ARTBOARDS[idx] ?? StageFinal;
  return (
    <div aria-hidden className="card overflow-hidden rounded-[var(--radius-frame)] shadow-[var(--shadow-soft)]">
      <div className="flex items-center gap-2.5 border-b border-line px-3.5 py-2.5">
        <div aria-hidden className="flex gap-1.5">
          <span className="h-2 w-2 rounded-full bg-ink/10" />
          <span className="h-2 w-2 rounded-full bg-ink/10" />
          <span className="h-2 w-2 rounded-full bg-ink/10" />
        </div>
        <div className="flex h-6 flex-1 items-center rounded bg-surface-1 px-2.5 text-[0.6875rem] text-ink-3">
          rowan-and-oak.example
        </div>
      </div>
      <div className="relative aspect-[16/11] [container-type:inline-size]" style={ART_FONT}>
        <AnimatePresence mode="wait" initial={false}>
          <m.div
            key={idx}
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: EASE_OUT }}
          >
            <Comp />
          </m.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

export function Timeline() {
  const prefersReduced = useReducedMotion();
  const trackRef = useRef<HTMLDivElement>(null);
  const [idx, setIdx] = useState(0);
  const [mounted, setMounted] = useState(false);
  // Gate reduced-motion behind mount so server + first client render match
  // (useReducedMotion resolves synchronously and would otherwise mismatch).
  const reduced = mounted && prefersReduced;

  useEffect(() => setMounted(true), []);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });

  useEffect(() => {
    if (reduced) {
      setIdx(STAGES.length - 1);
      return;
    }
    const unsub = scrollYProgress.on("change", (p) => {
      const next = Math.min(STAGES.length - 1, Math.max(0, Math.floor(p * STAGES.length)));
      setIdx(next);
    });
    return () => unsub();
  }, [scrollYProgress, reduced]);

  return (
    <Section id="timeline" ariaLabel="How a redesign takes shape" className="bg-surface-1">
      <Container className="flex flex-col gap-6">
        <SectionHeading
          eyebrow="The redesign, step by step"
          title={
            <>
              You don’t just get a new site.
              <br />
              You watch it take shape.
            </>
          }
          tag="Scroll through the five stages every project moves through — from the site you have today to the one that finally does it justice."
        />
        <DemoTag>Concept — a fictional café</DemoTag>
      </Container>

      {/* Tall track drives the sticky artboard. Reduced-motion collapses it. */}
      <div ref={trackRef} className="relative mt-6" style={{ height: reduced ? "auto" : "320vh" }}>
        <div className={reduced ? "" : "sticky top-[14vh]"}>
          <Container>
            <div className="grid items-center gap-10 lg:grid-cols-[0.85fr_1.15fr]">
              {/* Stage rail */}
              <ol className="relative flex flex-col gap-6 pl-7">
                <span aria-hidden className="absolute bottom-2 left-[7px] top-2 w-px bg-line-2" />
                <m.span
                  aria-hidden
                  className="absolute left-[7px] top-2 w-px origin-top bg-accent"
                  style={reduced ? { height: "100%" } : { scaleY: scrollYProgress, height: "calc(100% - 1rem)" }}
                />
                {STAGES.map(([title, body], i) => {
                  const active = i === idx;
                  const done = i < idx;
                  return (
                    <li key={title} className="relative">
                      <span
                        aria-hidden
                        className={`absolute -left-7 top-1 flex h-4 w-4 items-center justify-center rounded-full border transition-colors duration-300 ${
                          active
                            ? "border-accent bg-accent"
                            : done
                              ? "border-accent bg-canvas"
                              : "border-line-2 bg-canvas"
                        }`}
                      >
                        <span className={`h-1.5 w-1.5 rounded-full transition-colors duration-300 ${active ? "bg-canvas" : done ? "bg-accent" : "bg-transparent"}`} />
                      </span>
                      <div className="flex flex-col gap-1">
                        <h3 className={`flex items-baseline gap-2.5 text-[1.0625rem] font-semibold tracking-[-0.01em] transition-colors duration-300 ${active || reduced ? "text-ink" : "text-ink-2"}`}>
                          <span className={`tnum text-[0.75rem] font-medium ${active || reduced ? "text-ink-3" : "text-ink-2"}`}>{String(i + 1).padStart(2, "0")}</span>
                          {title}
                        </h3>
                        <p className="max-w-[42ch] text-[0.9063rem] leading-relaxed text-ink-2">{body}</p>
                      </div>
                    </li>
                  );
                })}
              </ol>

              {/* Artboard */}
              {reduced ? (
                <Artboard idx={STAGES.length - 1} />
              ) : (
                <Artboard idx={idx} />
              )}
            </div>
          </Container>
        </div>
      </div>
    </Section>
  );
}
