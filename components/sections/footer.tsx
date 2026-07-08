import { Container } from "@/components/ui";

export function Footer() {
  return (
    <footer className="border-t border-line">
      <Container className="flex flex-col gap-8 py-14">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div className="flex flex-col gap-2">
            <p className="flex items-baseline gap-1.5 text-[1.0625rem] font-semibold tracking-[-0.01em]">
              Umber
              <span className="font-normal text-ink-2">Studio</span>
            </p>
            <p className="max-w-[40ch] text-[0.875rem] leading-relaxed text-ink-2">
              An independent web design &amp; development studio. Every project designed and built by
              people.
            </p>
          </div>
          <nav aria-label="Footer" className="flex flex-wrap gap-x-7 gap-y-3 text-[0.875rem] text-ink-2">
            <a href="#why" className="hover:text-ink">Why it matters</a>
            <a href="#work" className="hover:text-ink">Work</a>
            <a href="#process" className="hover:text-ink">Process</a>
            <a href="#faq" className="hover:text-ink">Pricing &amp; FAQ</a>
            <a href="#book" className="hover:text-ink">Book a call</a>
          </nav>
        </div>
        <div className="flex flex-col items-start justify-between gap-3 border-t border-line pt-6 text-[0.8125rem] text-ink-3 md:flex-row">
          <p>© 2026 Umber Studio. All rights reserved.</p>
          <a href="mailto:hello@umberstudio.com" className="hover:text-ink-2">
            hello@umberstudio.com
          </a>
        </div>
      </Container>
    </footer>
  );
}
