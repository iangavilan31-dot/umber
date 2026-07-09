import { Container } from "@/components/ui";
import { Reveal } from "@/components/motion";

/* A single full-width editorial beat — breaks the section rhythm and states the
   thesis at poster scale. Ties to the goal: credibility in the first seconds. */
export function Statement() {
  return (
    <section aria-label="What we believe" className="py-28 md:py-40">
      <Container>
        <div className="mx-auto flex max-w-[46rem] flex-col items-center gap-8 text-center">
          <span className="flex items-center gap-3 text-[0.75rem] font-medium uppercase tracking-[0.16em] text-ink-3">
            <span aria-hidden className="h-px w-6 bg-ink-3/60" />
            What we believe
            <span aria-hidden className="h-px w-6 bg-ink-3/60" />
          </span>

          <Reveal>
            <p className="font-display text-[clamp(2rem,4.6vw,3.4rem)] font-[440] leading-[1.08]">
              Trust is built in the{" "}
              <span className="font-display-italic">first five seconds</span>.
              <br className="hidden sm:block" /> So that&apos;s what we design.
            </p>
          </Reveal>

          <Reveal delay={0.08}>
            <p className="max-w-[48ch] text-[1.0625rem] leading-relaxed text-ink-2">
              Not louder. Clearer. The load, the first line, and the single obvious next step —
              the quiet decisions that make a stranger decide you&apos;re worth calling.
            </p>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
