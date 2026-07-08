import { Container, Section, SectionHeading } from "@/components/ui";
import { Reveal } from "@/components/motion";

const STACK = [
  ["Next.js", "The framework behind some of the fastest sites on the web."],
  ["React + TypeScript", "Reliable, maintainable code that won't rot in two years."],
  ["Tailwind CSS", "A real design system — consistent everywhere, not a theme."],
  ["Motion", "Subtle animation that respects your visitors (and switches off on request)."],
  ["Vercel", "Global hosting that loads fast from everywhere, with zero maintenance."],
  ["Accessibility-first", "Usable by everyone — which search engines also happen to reward."],
] as const;

export function Tech() {
  return (
    <Section ariaLabel="Technology" className="border-y border-line bg-surface-1/40">
      <Container className="flex flex-col gap-12">
        <Reveal>
          <SectionHeading
            eyebrow="Under the hood"
            title="Modern engineering, invisible to your customers"
            tag="Fast. Secure. Found on Google. And entirely yours — we build on open, industry-standard tools, never a proprietary platform you can't leave."
          />
        </Reveal>
        <div className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {STACK.map(([name, why], i) => (
            <Reveal key={name} delay={(i % 3) * 0.06} className="h-full">
              <div className="flex h-full flex-col gap-1.5 bg-surface-1 p-6">
                <h3 className="text-[1rem] font-semibold tracking-[-0.01em]">{name}</h3>
                <p className="text-[0.875rem] leading-relaxed text-ink-2">{why}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
