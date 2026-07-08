import { Container, Chip } from "@/components/ui";
import { Reveal } from "@/components/motion";

const NICHES = [
  "Dentists",
  "Roofing",
  "HVAC",
  "Plumbing",
  "Law firms",
  "Restaurants",
  "Contractors",
  "Accountants",
];

const COMMITMENTS = [
  { figure: "100%", label: "custom-designed — no themes, no templates" },
  { figure: "Yours", label: "you own the site, the code, and the domain" },
  { figure: "Free", label: "homepage concept before you commit to anything" },
];

export function Proof() {
  return (
    <div className="border-y border-line bg-surface-1/40">
      <Container className="flex flex-col gap-10 py-14">
        <Reveal>
          <div className="flex flex-col items-start gap-4 md:flex-row md:items-center md:justify-between">
            <p className="text-[0.9375rem] font-medium text-ink-2">
              Built for local businesses that live on trust
            </p>
            <ul className="flex flex-wrap gap-2" aria-label="Industries we design for">
              {NICHES.map((n) => (
                <li key={n}>
                  <Chip>{n}</Chip>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
        <div className="grid gap-4 sm:grid-cols-3">
          {COMMITMENTS.map((c, i) => (
            <Reveal key={c.figure} delay={i * 0.08}>
              <div className="flex items-baseline gap-3 rounded-2xl border border-line bg-canvas px-5 py-4">
                <span className="tnum shrink-0 text-[1.5rem] font-semibold tracking-[-0.02em] text-accent">
                  {c.figure}
                </span>
                <span className="text-[0.9063rem] leading-snug text-ink-2">{c.label}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </div>
  );
}
