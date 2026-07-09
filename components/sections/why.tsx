import type { ReactNode } from "react";
import { Container, Section, SectionHeading, Card } from "@/components/ui";
import { Reveal } from "@/components/motion";
import { Annotation } from "@/components/blueprint";

function Icon({ path }: { path: ReactNode }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      className="h-5 w-5 text-accent"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {path}
    </svg>
  );
}

const REASONS = [
  {
    title: "It struggles on phones",
    body: "Most visitors arrive on a phone. If they have to pinch and zoom, they leave.",
    good: "Thumb-friendly layout that feels made for the small screen.",
    icon: <Icon path={<><rect x="7" y="2.5" width="10" height="19" rx="2.5" /><path d="M11 18.5h2" /></>} />,
  },
  {
    title: "It loads too slowly",
    body: "Every extra second of loading quietly costs you visitors — and jobs.",
    good: "Pages that appear before anyone thinks to wait.",
    icon: <Icon path={<path d="M13 2.5 4.5 13.5H11l-1 8L18.5 10.5H13l1-8Z" />} />,
  },
  {
    title: "There's no clear next step",
    body: "If finding your phone number takes hunting, people call the next result instead.",
    good: "One obvious action — call, book, request a quote — on every screen.",
    icon: <Icon path={<><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="3.5" /><path d="M12 3v3.5M12 17.5V21M3 12h3.5M17.5 12H21" /></>} />,
  },
  {
    title: "It looks out of date",
    body: "A site that reads 2012 makes people wonder if the business is still open.",
    good: "A current, professional face that says you take your work seriously.",
    icon: <Icon path={<><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3.5 2" /></>} />,
  },
  {
    title: "Google can't read it well",
    body: "Unstructured pages sit below competitors in local search results.",
    good: "Clean structure search engines understand — and rank.",
    icon: <Icon path={<><circle cx="11" cy="11" r="6.5" /><path d="m20 20-4.4-4.4" /></>} />,
  },
  {
    title: "Some customers can't use it",
    body: "Low-contrast text and fiddly menus turn real people away at the door.",
    good: "Readable, usable by everyone, on any device.",
    icon: <Icon path={<><path d="M2.5 12s3.5-6.5 9.5-6.5S21.5 12 21.5 12s-3.5 6.5-9.5 6.5S2.5 12 2.5 12Z" /><circle cx="12" cy="12" r="2.5" /></>} />,
  },
];

export function Why() {
  return (
    <Section id="why" ariaLabel="Why most business websites underperform">
      <Container className="flex flex-col gap-14">
        <Reveal>
          <SectionHeading
            eyebrow="The honest diagnosis"
            title="Why most business websites underperform"
            tag="It's rarely one big thing. It's a handful of quiet problems that add up — and every one of them is fixable."
          />
        </Reveal>
        <div className="relative grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <Annotation
            label="Grid · 3 cols · 16px gutter"
            detail="Equal-height cards · scannable at a glance"
            align="right"
            className="-top-9 right-0"
          />
          {REASONS.map((r, i) => (
            <Reveal key={r.title} delay={(i % 3) * 0.08}>
              <Card className="flex h-full flex-col gap-3 p-6 hover:bg-surface-2">
                {r.icon}
                <h3 className="text-[1.125rem] font-semibold tracking-[-0.01em]">{r.title}</h3>
                <p className="text-[0.9375rem] leading-relaxed text-ink-2">{r.body}</p>
                <p className="mt-auto border-t border-line pt-3 text-[0.875rem] leading-snug text-ink-2">
                  <span className="font-medium text-accent-bright">What good looks like: </span>
                  {r.good}
                </p>
              </Card>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
