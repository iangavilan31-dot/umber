import { Container } from "@/components/ui";

const CONTACT_EMAIL = "hello@umberstudio.com";

export function Footer() {
  return (
    <footer className="border-t border-line bg-surface-1">
      <Container className="flex flex-col gap-14 pt-20">
        {/* Closing line + CTA */}
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <p className="font-display max-w-[16ch] text-[clamp(1.75rem,3.4vw,2.75rem)] leading-[1.05]">
            Let’s make the first
            <br className="hidden sm:block" /> five seconds count.
          </p>
          <a
            href="#book"
            className="inline-flex h-12 shrink-0 items-center rounded-full bg-ink px-6 text-[0.9375rem] font-medium text-canvas transition-[transform,background-color] duration-150 hover:bg-accent active:scale-[0.98]"
          >
            Book a 20-minute call
          </a>
        </div>

        <div className="rule-top pt-10">
          <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
            <div className="flex flex-col gap-3">
              <span className="flex items-baseline gap-2">
                <span className="font-display text-[1.75rem] leading-none tracking-[-0.01em]">Umber</span>
                <span className="label">Studio</span>
              </span>
              <p className="max-w-[38ch] text-[0.9375rem] leading-relaxed text-ink-2">
                An independent web design &amp; development studio. Every project is designed and
                built by people — and it&apos;s yours to keep.
              </p>
            </div>

            <nav aria-label="Footer" className="flex flex-wrap gap-x-8 gap-y-3 text-[0.9063rem] text-ink-2">
              <a href="#work" className="transition-colors hover:text-ink">Work</a>
              <a href="#inspect" className="transition-colors hover:text-ink">Approach</a>
              <a href="#faq" className="transition-colors hover:text-ink">Pricing &amp; FAQ</a>
              <a href="#book" className="transition-colors hover:text-ink">Book a call</a>
            </nav>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-3 border-t border-line pt-6 text-[0.8125rem] text-ink-3 md:flex-row md:items-center">
          <p>© 2026 Umber Studio. All rights reserved.</p>
          <a href={`mailto:${CONTACT_EMAIL}`} className="transition-colors hover:text-ink-2">
            {CONTACT_EMAIL}
          </a>
        </div>
      </Container>

      {/* The editorial close: the wordmark at poster scale, bookending the cover. */}
      <Container className="overflow-hidden pb-6 pt-2 md:pb-8">
        <span
          aria-hidden
          className="font-display block w-fit whitespace-nowrap text-[clamp(3.25rem,13vw,10.5rem)] leading-[0.9] tracking-[-0.02em] text-ink"
        >
          Umber Studio<span className="text-accent">.</span>
        </span>
      </Container>
    </footer>
  );
}
