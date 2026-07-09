import { Container, CtaLink } from "@/components/ui";

/*
  The cover. Almost entirely typography + air — the headline IS the image. One
  cinematic beat (masked line reveal on load), asymmetric composition, one CTA.
  No demo here; the work gets taken apart in the Inspect scene below.
*/

const LINE_DELAY = ["0ms", "90ms", "180ms"];

export function Hero() {
  return (
    <header id="top" className="relative flex min-h-[100svh] flex-col">
      {/* Top matter — tiny labels, wide apart (editorial masthead) */}
      <Container className="flex items-center justify-between pt-24">
        <span className="label">Independent studio</span>
        <span className="label hidden sm:block">Web design &amp; development — Est. 2026</span>
      </Container>

      {/* The headline block, held low and left. Three tapering lines at true poster scale —
          trust leads its own line, the short last line steps in: the silhouette IS the
          composition. Sized against BOTH axes (12vw / 16.5svh) so the longest line runs
          ~85–90% of the measure while the whole cover still fits a ≥900px-tall viewport. */}
      <Container className="flex flex-1 flex-col justify-center py-8">
        <h1 className="font-display text-[clamp(3rem,min(12vw,16.5svh),9.75rem)] leading-[0.96] tracking-[-0.02em]">
          <span className="reveal-mask rise">
            <span style={{ animationDelay: LINE_DELAY[0] }}>A website that earns</span>
          </span>
          <span className="reveal-mask rise">
            <span style={{ animationDelay: LINE_DELAY[1] }}>
              <span className="font-display-italic">trust</span> before you
            </span>
          </span>
          <span className="reveal-mask rise">
            <span className="md:ml-[1.1em]" style={{ animationDelay: LINE_DELAY[2] }}>
              say a word<span className="text-accent">.</span>
            </span>
          </span>
        </h1>

        {/* Supporting matter, offset right and anchored by a hairline — asymmetry */}
        <div className="mt-10 flex flex-col gap-8 md:flex-row md:items-end md:justify-end">
          <div
            className="fade-up flex max-w-[42ch] flex-col gap-6 border-l border-line-2 pl-6 md:ml-auto"
            style={{ animationDelay: "520ms" }}
          >
            <p className="text-[1.125rem] leading-relaxed text-ink-2">
              Custom websites for dentists, contractors, law firms and restaurants —
              built to read as credible in the first second, and to turn quiet visitors
              into calls, quotes and booked work.
            </p>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
              <CtaLink href="#book" variant="pill">
                Get your free homepage concept
              </CtaLink>
              <span className="text-[0.9375rem] text-ink-3">No obligation — keep it either way.</span>
            </div>
          </div>
        </div>
      </Container>

      {/* Baseline + scroll cue */}
      <Container className="pb-6">
        <div className="rule-top flex items-center justify-between pt-5">
          <span className="label">01 — The work</span>
          <a
            href="#work"
            aria-label="Scroll to see the work"
            className="fade-up flex items-center gap-2 py-2 text-[0.8125rem] text-ink-3 transition-colors hover:text-ink"
            style={{ animationDelay: "700ms" }}
          >
            Scroll
            <svg aria-hidden viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 5v14m-6-6 6 6 6-6" />
            </svg>
          </a>
        </div>
      </Container>
    </header>
  );
}
