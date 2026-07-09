import { Container } from "@/components/ui";
import { Reveal } from "@/components/motion";

/* The Act II pivot — a single quiet poster beat that turns the page from craft
   (everything above) to the visitor's business (everything below). */
export function Statement() {
  return (
    <section id="point" aria-label="The point of the craft" className="py-28 md:py-40">
      <Container>
        <div className="mx-auto flex max-w-[46rem] flex-col items-center gap-8 text-center">
          <span className="flex items-center gap-3 text-[0.75rem] font-medium uppercase tracking-[0.16em] text-ink-3">
            <span aria-hidden className="h-px w-6 bg-ink-3/60" />
            The point
            <span aria-hidden className="h-px w-6 bg-ink-3/60" />
          </span>

          <Reveal>
            <p className="font-display text-[clamp(2rem,4.6vw,3.4rem)] leading-[1.08]">
              We don’t design websites to be admired.
              <br className="hidden sm:block" /> We design them to be{" "}
              <span className="font-display-italic">chosen</span><span className="text-accent">.</span>
            </p>
          </Reveal>

          <Reveal delay={0.08}>
            <p className="max-w-[48ch] text-[1.0625rem] leading-relaxed text-ink-2">
              Everything you just scrolled past, from the type to the pacing to the restraint,
              has one job: making a stranger decide your business is the safe choice.
            </p>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
