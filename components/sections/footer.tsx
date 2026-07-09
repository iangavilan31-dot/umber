import { Container } from "@/components/ui";

const CONTACT_EMAIL = "iangavilan31@gmail.com";

/*
  The editorial close: closing line + CTA, identity (a real, reachable person — the
  trust research's second-strongest lever), the Colophon (the site documents itself —
  CD §7.7 signature; real facts only, measured numbers only when CI-measured), then
  the poster wordmark bookending the cover.
*/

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
            Get your free homepage concept
          </a>
        </div>

        <div className="rule-top pt-10">
          <div className="grid gap-10 md:grid-cols-[1.2fr_1fr_auto] md:gap-14">
            {/* Identity — a real person answers */}
            <div className="flex flex-col gap-3">
              <span className="flex items-baseline gap-2">
                <span className="font-display text-[1.75rem] leading-none tracking-[-0.01em]">Umber</span>
                <span className="label">Studio</span>
              </span>
              <p className="max-w-[38ch] text-[0.9375rem] leading-relaxed text-ink-2">
                An independent web design &amp; development studio, led and built by{" "}
                <span className="font-medium text-ink">Ian Gavilan</span>. You’ll always
                talk to the person who designs and builds your site — and everything we make
                is yours to keep.
              </p>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="w-fit py-1 text-[0.9063rem] text-ink-2 underline-offset-4 transition-colors hover:text-ink hover:underline"
              >
                {CONTACT_EMAIL}
              </a>
            </div>

            {/* Colophon — the site publishes its own spec sheet */}
            <div className="flex flex-col gap-3">
              <span className="label">Colophon</span>
              <p className="max-w-[38ch] text-[0.875rem] leading-relaxed text-ink-2">
                This page is set in Instrument Serif and Instrument Sans on warm paper,
                and was designed and built by hand in this studio — no template, no page
                builder. The site you’re reading is the portfolio.
              </p>
            </div>

            <nav aria-label="Footer" className="flex flex-wrap gap-x-8 gap-y-3 text-[0.9063rem] text-ink-2 md:flex-col md:gap-y-3">
              <a href="#work" className="py-1 transition-colors hover:text-ink">Work</a>
              <a href="#inspect" className="py-1 transition-colors hover:text-ink">Approach</a>
              <a href="#faq" className="py-1 transition-colors hover:text-ink">FAQ</a>
              <a href="#book" className="py-1 transition-colors hover:text-ink">Free concept</a>
            </nav>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-3 border-t border-line pt-6 text-[0.8125rem] text-ink-3 md:flex-row md:items-center">
          <p>© 2026 Umber Studio. All rights reserved.</p>
          <p>Independent — no lock-in, ever. You own everything.</p>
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
