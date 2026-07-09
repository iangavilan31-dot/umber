"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence } from "motion/react";
import { m, useInView, useReducedMotion, EASE_OUT } from "@/components/motion";
import { Container } from "@/components/ui";

type Lens = "attention" | "conversion" | "performance";

const LENSES: { id: Lens; label: string; blurb: string }[] = [
  {
    id: "attention",
    label: "Attention",
    blurb:
      "Where a visitor actually looks, and in what order. The headline lands first, then the one action, then the proof — nothing competes for the eye.",
  },
  {
    id: "conversion",
    label: "Conversion",
    blurb:
      "Every element earns its place. One primary action at the first decision point, proof placed before the ask, and a single path to booking — no exits, no dead ends.",
  },
  {
    id: "performance",
    label: "Performance",
    blurb:
      "The invisible engineering Google and your customers feel: fast paint, no layout jumps, honest contrast, thumb-sized targets. Old site in red, the rebuild in green.",
  },
];

/* ---- The specimen: a clean modern local-business site (light on the dark stage) ---- */
const SPEC_FONT = { fontSize: "clamp(8px, 2.8cqw, 15px)" } as const;

function Specimen() {
  return (
    <div style={SPEC_FONT} className="flex h-full w-full flex-col bg-white text-[#1c1a17]">
      <div className="flex items-center justify-between px-[1.5em] py-[1em]">
        <span className="text-[0.86em] font-semibold tracking-tight">Rowanwood Dental</span>
        <div className="flex items-center gap-[1em]">
          <span className="text-[0.62em] text-[#7a746a]">Services · Team · Insurance</span>
          <span className="rounded-full bg-[#3a5a41] px-[1em] py-[0.42em] text-[0.6em] font-semibold text-white">
            Book a visit
          </span>
        </div>
      </div>
      <div className="grid flex-1 grid-cols-[1.25fr_0.75fr] items-center gap-[1.2em] bg-[radial-gradient(70%_80%_at_18%_0%,#eef3ec_0%,#ffffff_62%)] px-[1.5em]">
        <div className="flex flex-col gap-[0.7em]">
          <span className="w-fit rounded-full bg-[#3a5a41]/10 px-[0.8em] py-[0.3em] text-[0.56em] font-medium text-[#3a5a41]">
            Same-week appointments
          </span>
          <span className="max-w-[15ch] text-[2em] font-semibold leading-[1.05] tracking-[-0.02em]">
            Gentle dentistry, easy scheduling.
          </span>
          <span className="max-w-[32ch] text-[0.66em] leading-relaxed text-[#6a655c]">
            Most insurance accepted — we check your coverage before you ever sit down.
          </span>
          <div className="mt-[0.3em] flex items-center gap-[0.7em]">
            <span className="rounded-full bg-[#3a5a41] px-[1.2em] py-[0.52em] text-[0.62em] font-semibold text-white">
              Book online
            </span>
            <span className="text-[0.62em] font-medium text-[#3a5a41]">or call (555) 014-2200</span>
          </div>
        </div>
        {/* Hero visual — a finished imagery block, so no region reads as placeholder */}
        <div aria-hidden className="relative h-[82%] overflow-hidden rounded-[0.6em]">
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(160deg,#dcebe0 0%,#b9d4c1 38%,#7fa88c 74%,#54785f 100%)",
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(60% 48% at 68% 26%, rgba(255,255,255,0.55) 0%, rgba(255,255,255,0) 70%)",
            }}
          />
          <div className="absolute inset-x-[8%] bottom-[8%] flex flex-col gap-[0.3em] rounded-[0.45em] bg-white/92 p-[0.7em] shadow-[0_0.4em_1.2em_rgba(23,20,15,0.18)]">
            <span className="text-[0.5em] font-medium uppercase tracking-[0.14em] text-[#3a5a41]">
              Next available
            </span>
            <span className="text-[0.72em] font-semibold text-[#1c1a17]">Tuesday, 9:40 am</span>
            <span className="h-[0.22em] w-[55%] rounded-full bg-[#3a5a41]/25" />
          </div>
        </div>
      </div>
      {/* Reassurance strip — practical fears answered before the ask. No invented
          review counts: this is a labeled concept, so it carries zero fake data. */}
      <div className="flex items-center justify-between border-t border-[#eee] px-[1.5em] py-[0.8em]">
        <span className="text-[0.58em] text-[#6a655c]">
          <span className="font-medium text-[#3a5a41]">Insurance checked</span>
          <span className="text-[#8a847a]"> before you ever sit down</span>
        </span>
        <span className="text-[0.55em] text-[#8a847a]">Downtown · Free parking</span>
      </div>
    </div>
  );
}

/* Anchor points on the specimen (% of the frame), shared by the lenses. */
const EYE_PATH = [
  { n: 1, x: 30, y: 44, note: "Headline" },
  { n: 2, x: 20, y: 67, note: "Primary action" },
  { n: 3, x: 24, y: 92, note: "Reassurance" },
  { n: 4, x: 86, y: 13, note: "Book" },
];

/* Tooltip anchors. `vAlign: "top"` grows the tooltip upward (for anchors near the
   bottom edge) so nothing ever clips out of the frame. Widths are container-capped. */
const CONV_LABELS = [
  { x: 50, y: 27, side: "right" as const, vAlign: "middle" as const, title: "One message", why: "A single promise — no clutter" },
  { x: 40, y: 71, side: "right" as const, vAlign: "middle" as const, title: "Primary action", why: "Isolated at the first decision point" },
  { x: 40, y: 88, side: "right" as const, vAlign: "top" as const, title: "Reassurance", why: "The visitor's fears answered before the ask" },
  { x: 84, y: 23, side: "left" as const, vAlign: "middle" as const, title: "Standing CTA", why: "The same next step, always reachable" },
];

const METRICS = [
  { k: "Largest paint", old: "4.1s", now: "0.9s" },
  { k: "Layout shift", old: "0.34", now: "0.01" },
  { k: "Interaction", old: "310ms", now: "40ms" },
  { k: "Contrast (AA)", old: "Fails", now: "Passes" },
  { k: "Tap targets", old: "Tiny", now: "48px+" },
];

export function Inspect() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.35, once: false });
  const prefersReduced = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  const reduced = mounted && prefersReduced;
  const [lens, setLens] = useState<Lens>("attention");
  useEffect(() => setMounted(true), []);

  const play = inView || reduced;
  const active = LENSES.find((l) => l.id === lens)!;

  return (
    <section
      id="inspect"
      aria-label="Inspect the work"
      data-nav-theme="dark"
      className="bg-void text-[#f4f0e7]"
    >
      <Container className="py-24 md:py-36">
        {/* Lead */}
        <div className="flex flex-col gap-6">
          <p className="label flex items-center gap-3 text-[#b9b1a0]">
            <span aria-hidden className="h-px w-7 bg-[#b9b1a0]/50" />
            Inspect the work
          </p>
          <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
            <h2 className="font-display max-w-[16ch] text-[clamp(2.2rem,4.8vw,4.2rem)] leading-[1.02]">
              This is how we build.
              <br />
              <span className="font-display-italic text-[#cdbfa6]">Take it apart.</span>
            </h2>
            <p className="max-w-[46ch] text-[1.0625rem] leading-relaxed text-[#c9c1b2] lg:pb-3">
              Most studios ask you to trust the result. We’ll show you the thinking — switch
              lenses and watch how the same page is engineered to be seen, understood, and acted on.
            </p>
          </div>
        </div>

        {/* Stage */}
        <div ref={ref} className="mt-14 grid gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:gap-14">
          {/* Lens switcher */}
          <div className="flex flex-col gap-2">
            {LENSES.map((l, i) => {
              const on = l.id === lens;
              return (
                <button
                  key={l.id}
                  type="button"
                  onClick={() => setLens(l.id)}
                  aria-pressed={on}
                  className={`group flex flex-col gap-2 rounded-[var(--radius-frame)] border px-5 py-4 text-left transition-colors duration-200 ${
                    on
                      ? "border-[#4a7052] bg-[#4a7052]/12"
                      : "border-[var(--line-void)] hover:border-[#f4f0e7]/25"
                  }`}
                >
                  <span className="flex items-baseline justify-between gap-3">
                    <span className={`text-[1.0625rem] font-medium ${on ? "text-[#f4f0e7]" : "text-[#d8d0c1]"}`}>
                      {l.label}
                    </span>
                    <span className="tnum label text-[#a39b8a]">{String(i + 1).padStart(2, "0")}</span>
                  </span>
                  <AnimatePresence initial={false}>
                    {on ? (
                      <m.span
                        key="blurb"
                        initial={reduced ? false : { opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3, ease: EASE_OUT }}
                        className="block overflow-hidden text-[0.9063rem] leading-relaxed text-[#b3ab9c]"
                      >
                        {l.blurb}
                      </m.span>
                    ) : null}
                  </AnimatePresence>
                </button>
              );
            })}
            <p className="mt-2 px-5 text-[0.8125rem] leading-relaxed text-[#b9b1a0]">
              A concept build. Metrics are illustrative targets, not a live audit.
            </p>
          </div>

          {/* Specimen + overlays */}
          <div className="relative">
            <div className="overflow-hidden rounded-[var(--radius-frame)] border border-[var(--line-void)] bg-[#0f0d0a] shadow-[var(--shadow-soft)]">
              {/* frame chrome */}
              <div className="flex items-center gap-2.5 border-b border-[var(--line-void)] px-4 py-2.5">
                <div aria-hidden className="flex gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-[#f4f0e7]/15" />
                  <span className="h-2 w-2 rounded-full bg-[#f4f0e7]/15" />
                  <span className="h-2 w-2 rounded-full bg-[#f4f0e7]/15" />
                </div>
                <span className="flex-1 truncate rounded bg-[#f4f0e7]/8 px-2.5 py-1 text-[0.6875rem] text-[#8a847a]">
                  rowanwood-dental.example
                </span>
                <span className="label text-[0.625rem] text-[#4a7052]">{active.label} lens</span>
              </div>

              {/* viewport */}
              <div className="relative aspect-[16/11] [container-type:inline-size]">
                <Specimen />

                {/* dim veil so overlays read — heavier for the data lenses */}
                <div
                  className="pointer-events-none absolute inset-0 bg-[#100d09] transition-opacity duration-500"
                  style={{ opacity: lens === "performance" ? 0.94 : lens === "conversion" ? 0.62 : 0.32 }}
                />

                {/* ATTENTION */}
                {lens === "attention" ? (
                  <div className="pointer-events-none absolute inset-0">
                    <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
                      <m.polyline
                        points={EYE_PATH.map((p) => `${p.x},${p.y}`).join(" ")}
                        fill="none"
                        stroke="#e7c98a"
                        strokeWidth={1.4}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeDasharray="0.6 2.4"
                        vectorEffect="non-scaling-stroke"
                        initial={reduced ? false : { pathLength: 0 }}
                        animate={{ pathLength: play ? 1 : 0 }}
                        transition={{ duration: 1.6, ease: EASE_OUT }}
                      />
                    </svg>
                    {EYE_PATH.map((p, i) => (
                      <m.span
                        key={p.n}
                        className="absolute flex -translate-x-1/2 -translate-y-1/2 items-center gap-1.5"
                        style={{ left: `${p.x}%`, top: `${p.y}%` }}
                        initial={reduced ? false : { opacity: 0, scale: 0.6 }}
                        animate={{ opacity: play ? 1 : 0, scale: play ? 1 : 0.6 }}
                        transition={{ duration: 0.35, ease: EASE_OUT, delay: play && !reduced ? 0.3 + i * 0.35 : 0 }}
                      >
                        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#e7c98a] text-[0.75rem] font-semibold text-[#17140f] shadow-[0_2px_10px_rgba(0,0,0,0.5)]">
                          {p.n}
                        </span>
                      </m.span>
                    ))}
                  </div>
                ) : null}

                {/* CONVERSION */}
                {lens === "conversion" ? (
                  <div className="pointer-events-none absolute inset-0">
                    {CONV_LABELS.map((c, i) => (
                      <m.span
                        key={c.title}
                        className="absolute flex max-w-[min(13rem,46cqw)] flex-col gap-0.5 rounded-lg border border-[var(--line-void)] bg-[#141009]/92 px-2.5 py-1.5 shadow-[0_8px_24px_rgba(0,0,0,0.55)] backdrop-blur-sm"
                        style={{
                          left: `${c.x}%`,
                          top: `${c.y}%`,
                          transform: `translate(${c.side === "left" ? "-100%" : "0"}, ${c.vAlign === "top" ? "-100%" : "-50%"})`,
                        }}
                        initial={reduced ? false : { opacity: 0, y: 6 }}
                        animate={{ opacity: play ? 1 : 0, y: play ? 0 : 6 }}
                        transition={{ duration: 0.35, ease: EASE_OUT, delay: play && !reduced ? i * 0.12 : 0 }}
                      >
                        <span className="flex items-center gap-1.5 text-[0.8125rem] font-semibold text-[#f4f0e7]">
                          <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-[#e7c98a]" />
                          {c.title}
                        </span>
                        <span className="text-[0.72rem] leading-snug text-[#c4bcad]">{c.why}</span>
                      </m.span>
                    ))}
                  </div>
                ) : null}

                {/* PERFORMANCE — paired old → new values. No decorative bars: a bar
                    that isn't scaled to real data reads as fake the moment anyone
                    looks twice, so the red/green numbers carry it alone. */}
                {lens === "performance" ? (
                  <div className="absolute inset-0 flex items-center justify-center p-5">
                    <div className="w-full max-w-[24rem]">
                      <div className="mb-3 grid grid-cols-[1fr_4.2rem_1.5rem_4.2rem] items-baseline gap-2 text-[0.6875rem]">
                        <span className="label text-[#a39b8a]">Metric</span>
                        <span className="label text-right text-[var(--bad)]">Old site</span>
                        <span aria-hidden />
                        <span className="label text-right text-[var(--good)]">Rebuilt</span>
                      </div>
                      <div className="flex flex-col">
                        {METRICS.map((mt, i) => (
                          <m.div
                            key={mt.k}
                            className="grid grid-cols-[1fr_4.2rem_1.5rem_4.2rem] items-baseline gap-2 border-t border-[#f4f0e7]/10 py-2.5"
                            initial={reduced ? false : { opacity: 0 }}
                            animate={{ opacity: play ? 1 : 0 }}
                            transition={{ duration: 0.35, ease: EASE_OUT, delay: play && !reduced ? 0.1 + i * 0.09 : 0 }}
                          >
                            <span className="text-[0.8125rem] text-[#d8d0c1]">{mt.k}</span>
                            <span className="text-right text-[0.8125rem] tabular-nums text-[var(--bad)]">{mt.old}</span>
                            <span aria-hidden className="text-center text-[0.75rem] text-[#a39b8a]">→</span>
                            <span className="text-right text-[0.8125rem] font-medium tabular-nums text-[var(--good)]">{mt.now}</span>
                          </m.div>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : null}
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
