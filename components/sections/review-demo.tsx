"use client";

import { useEffect, useState } from "react";
import { m, useReducedMotion, EASE_OUT, Reveal } from "@/components/motion";
import { Container, Section, SectionHeading, DemoTag } from "@/components/ui";

const STEPS = [
  "Checking load speed",
  "Reading the mobile layout",
  "Looking for a clear call-to-action",
  "Scanning trust signals",
  "Checking the basics Google reads",
];

const RESULTS = [
  { area: "Calls-to-action", room: 78, effort: "Low effort", impact: "High impact" },
  { area: "Mobile usability", room: 70, effort: "Medium effort", impact: "High impact" },
  { area: "Performance", room: 62, effort: "Low effort", impact: "High impact" },
  { area: "SEO basics", room: 55, effort: "Medium effort", impact: "High impact" },
  { area: "Accessibility", room: 48, effort: "Low effort", impact: "Medium impact" },
  { area: "Trust signals", room: 44, effort: "Low effort", impact: "Medium impact" },
];

type Phase = "idle" | "scanning" | "done";

export function ReviewDemo() {
  const reduced = useReducedMotion();
  const [phase, setPhase] = useState<Phase>("idle");
  const [step, setStep] = useState(0);
  const [url, setUrl] = useState("");

  useEffect(() => {
    if (phase !== "scanning") return;
    if (reduced) {
      setPhase("done");
      return;
    }
    if (step >= STEPS.length) {
      const t = setTimeout(() => setPhase("done"), 350);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => setStep((s) => s + 1), 620);
    return () => clearTimeout(t);
  }, [phase, step, reduced]);

  const run = (e: React.FormEvent) => {
    e.preventDefault();
    setStep(0);
    setPhase("scanning");
  };
  const reset = () => {
    setPhase("idle");
    setStep(0);
    setUrl("");
  };

  return (
    <Section id="demo" ariaLabel="Website review demo" className="bg-surface-1/40">
      <Container className="grid items-start gap-12 lg:grid-cols-[1fr_1.15fr]">
        <Reveal className="flex flex-col gap-6 lg:sticky lg:top-28">
          <SectionHeading
            eyebrow="Interactive demo"
            title="What a website review looks like"
            tag="This is a demonstration with sample data — try it. A real review is something we do together on a call, looking at your actual site."
          />
          <ul className="flex flex-col gap-2 text-[0.9063rem] text-ink-2">
            <li className="flex gap-2.5">
              <span aria-hidden className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-accent" />
              Nothing is sent anywhere — this runs entirely in your browser.
            </li>
            <li className="flex gap-2.5">
              <span aria-hidden className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-accent" />
              The results below are sample output, not a real audit.
            </li>
            <li className="flex gap-2.5">
              <span aria-hidden className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-accent" />
              Improvement areas are presented as estimates of effort and impact — the honest way.
            </li>
          </ul>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="card-edge relative rounded-[20px] p-6 md:p-8">
            <div className="absolute -top-3 right-6">
              <DemoTag>Demo — sample output</DemoTag>
            </div>

            <form onSubmit={run} className="flex flex-col gap-3 sm:flex-row">
              <label htmlFor="demo-url" className="sr-only">
                Website address (demo only)
              </label>
              <input
                id="demo-url"
                type="text"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="yourbusiness.com"
                autoComplete="off"
                className="h-12 flex-1 rounded-full border border-line bg-canvas px-5 text-[0.9375rem] text-ink placeholder:text-ink-3 focus:border-line-2"
              />
              <button
                type="submit"
                disabled={phase === "scanning"}
                className="inline-flex h-12 items-center justify-center rounded-full bg-ink px-6 text-[0.9375rem] font-medium text-canvas transition-[transform,background-color] duration-150 hover:bg-white active:scale-[0.97] disabled:opacity-60"
              >
                {phase === "scanning" ? "Reviewing…" : "Run demo review"}
              </button>
            </form>

            <div className="mt-6 min-h-[320px]" aria-live="polite">
              {phase === "idle" ? (
                <div className="flex h-full min-h-[320px] flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-line text-center">
                  <p className="text-[0.9375rem] text-ink-2">Enter any address and run the demo.</p>
                  <p className="text-[0.8125rem] text-ink-3">Sample review, generated locally.</p>
                </div>
              ) : null}

              {phase === "scanning" ? (
                <ol className="flex min-h-[320px] flex-col justify-center gap-4 px-2">
                  {STEPS.map((s, i) => {
                    const state = i < step ? "done" : i === step ? "active" : "todo";
                    return (
                      <li key={s} className="flex items-center gap-3">
                        <span
                          aria-hidden
                          className={`flex h-5 w-5 items-center justify-center rounded-full border text-[0.625rem] ${
                            state === "done"
                              ? "border-accent bg-accent/15 text-accent"
                              : state === "active"
                                ? "border-accent text-accent"
                                : "border-line text-transparent"
                          }`}
                        >
                          {state === "done" ? "✓" : state === "active" ? <m.span className="h-1.5 w-1.5 rounded-full bg-accent" animate={{ opacity: [1, 0.3, 1] }} transition={{ duration: 1, repeat: Infinity }} /> : "·"}
                        </span>
                        <span className={`text-[0.9375rem] ${state === "todo" ? "text-ink-3" : "text-ink"}`}>
                          {s}
                        </span>
                      </li>
                    );
                  })}
                </ol>
              ) : null}

              {phase === "done" ? (
                <div className="flex flex-col gap-5">
                  <div className="flex items-center justify-between">
                    <p className="text-[0.9375rem] font-medium">
                      Sample opportunities{url ? <span className="text-ink-2"> · {url}</span> : null}
                    </p>
                    <button
                      type="button"
                      onClick={reset}
                      className="text-[0.8438rem] text-ink-2 underline-offset-4 hover:text-ink hover:underline"
                    >
                      Reset demo
                    </button>
                  </div>
                  <ul className="flex flex-col gap-3">
                    {RESULTS.map((r, i) => (
                      <li key={r.area} className="flex flex-col gap-1.5 rounded-xl border border-line bg-canvas px-4 py-3">
                        <div className="flex items-baseline justify-between gap-3">
                          <span className="text-[0.9063rem] font-medium">{r.area}</span>
                          <span className="flex gap-1.5 text-[0.6875rem] font-medium text-ink-2">
                            <span className="rounded-full border border-line px-2 py-0.5">{r.effort}</span>
                            <span className="rounded-full border border-accent/30 bg-accent/10 px-2 py-0.5 text-accent-bright">
                              {r.impact}
                            </span>
                          </span>
                        </div>
                        <div className="flex items-center gap-3">
                          <div className="h-1 flex-1 overflow-hidden rounded-full bg-white/8">
                            <m.div
                              className="h-full rounded-full bg-accent"
                              initial={reduced ? false : { width: "4%" }}
                              animate={{ width: `${r.room}%` }}
                              transition={{ duration: 0.5, ease: EASE_OUT, delay: reduced ? 0 : i * 0.07 }}
                            />
                          </div>
                          <span className="tnum w-24 shrink-0 text-right text-[0.75rem] text-ink-2">
                            room to improve
                          </span>
                        </div>
                      </li>
                    ))}
                  </ul>
                  <p className="text-[0.8125rem] leading-relaxed text-ink-3">
                    Sample data for demonstration. Estimates of effort and impact vary by site — a real
                    review happens on the call, with your actual website.
                  </p>
                </div>
              ) : null}
            </div>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
