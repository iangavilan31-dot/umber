import type { ReactNode } from "react";
import { Container, Section, SectionHeading, Card, Chip } from "@/components/ui";
import { Reveal } from "@/components/motion";

/* Real builds by the studio. No client logos, no fabricated engagements —
   these are our own shipped and in-progress projects, shown as proof of craft. */

function Arrow() {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  );
}

/* --- Bespoke CSS posters (instant-loading, evoke each real project) --- */

function PosterOffThePage() {
  return (
    <div aria-hidden className="flex h-full w-full flex-col items-center justify-center gap-2 bg-[#c9152b] px-6 py-5 text-center">
      <span className="text-[0.5rem] font-semibold uppercase tracking-[0.28em] text-white/80">No 001 — The Improv Thread</span>
      <span className="text-[clamp(1.6rem,4.4vw,2.6rem)] font-extrabold uppercase leading-[0.86] tracking-[-0.02em] text-[#f4efe2]">
        Improv<br />Never<br />Died.
      </span>
      <span className="mt-1 -rotate-1 bg-[#f4efe2] px-2 py-0.5 text-[0.6rem] font-medium italic text-[#c9152b]">
        it just changed neighborhoods
      </span>
    </div>
  );
}

function PosterLeah() {
  return (
    <div aria-hidden className="flex h-full w-full flex-col justify-between bg-[#efe9dc] px-6 py-5 text-[#1b1b1b]">
      <div className="flex items-center justify-between text-[0.55rem] uppercase tracking-[0.22em] text-[#1b1b1b]/60">
        <span>Works</span><span>Info</span>
      </div>
      <div className="flex flex-col gap-1.5">
        <span className="font-serif text-[clamp(1.5rem,4vw,2.3rem)] leading-[0.95] tracking-[-0.01em]">Leah<br />Gavilan</span>
        <span className="h-px w-16 bg-[#1b1b1b]/30" />
        <span className="max-w-[22ch] text-[0.62rem] leading-relaxed text-[#1b1b1b]/70">Composer, violist &amp; photographer — a quiet editorial portfolio.</span>
      </div>
    </div>
  );
}

function PosterGavika() {
  return (
    <div
      aria-hidden
      className="flex h-full w-full flex-col justify-center gap-2 px-6 py-5 text-[#0d2634]"
      style={{ background: "linear-gradient(155deg,#bfe4f1 0%,#8fcce1 55%,#6fb6d2 100%)" }}
    >
      <span className="text-[0.55rem] font-medium uppercase tracking-[0.28em] text-[#0d2634]/60">Creative studio</span>
      <span className="text-[clamp(1.8rem,5vw,3rem)] font-semibold uppercase leading-[0.9] tracking-[-0.03em]">Gavika</span>
      <span className="max-w-[24ch] text-[0.65rem] leading-relaxed text-[#0d2634]/75">Scroll-cinema homepage — one continuous WebGL film.</span>
    </div>
  );
}

function PosterBlossom() {
  return (
    <div aria-hidden className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#0a0a0b]">
      <span className="absolute right-6 top-5 h-14 w-14 rounded-full bg-[#d11a2a]/90 blur-[0.5px]" />
      <div className="relative flex flex-col items-center gap-2 text-center">
        <span className="font-serif text-[clamp(1.3rem,3.6vw,2rem)] leading-[1.05] tracking-[0.02em] text-[#f0e9df]">Blossom<br />&amp; Blade</span>
        <span className="h-px w-10 bg-[#d11a2a]" />
        <span className="text-[0.55rem] uppercase tracking-[0.28em] text-[#f0e9df]/60">A cinematic museum</span>
      </div>
    </div>
  );
}

type Project = {
  poster: ReactNode;
  title: string;
  role: string;
  blurb: string;
  tags: string[];
  href?: string;
  liveLabel?: string;
};

const PROJECTS: Project[] = [
  {
    poster: <PosterGavika />,
    title: "Gavika",
    role: "Design & build · Live",
    blurb: "A scroll-driven studio site built around a single continuous WebGL film. Proof we can make a brand feel unforgettable — not just informative.",
    tags: ["WebGL", "Scroll cinema", "Brand"],
    href: "https://gavika.vercel.app",
    liveLabel: "View live",
  },
  {
    poster: <PosterLeah />,
    title: "Leah Gavilan",
    role: "Design & build · Live",
    blurb: "A restrained editorial portfolio with a photograph gallery and lightbox. Every detail tuned for calm, confident credibility.",
    tags: ["Editorial", "Gallery", "Performance"],
    href: "https://leah-gavilan.vercel.app",
    liveLabel: "View live",
  },
  {
    poster: <PosterOffThePage />,
    title: "Off the Page",
    role: "Design & build · In development",
    blurb: "A one-page, scroll-driven music-history experience with kinetic type and era-morphing design. A study in how far a website can move someone.",
    tags: ["Interactive", "Motion", "Storytelling"],
  },
  {
    poster: <PosterBlossom />,
    title: "Blossom & Blade",
    role: "Design & build · In development",
    blurb: "A cinematic museum experience — full-bleed art direction, considered typography, and a sense of occasion the moment the page loads.",
    tags: ["Cinematic", "Art direction", "Next.js"],
  },
];

export function Work() {
  return (
    <Section id="portfolio" ariaLabel="Our own work — real, shipped projects">
      <Container className="flex flex-col gap-14">
        <Reveal>
          <SectionHeading
            eyebrow="Our own work"
            title="Real sites we've designed and built — go see them live"
            tag="A new studio, so no borrowed client logos here — this is our own work. The same care goes into every project, whatever the business."
          />
        </Reveal>

        <div className="grid gap-5 sm:grid-cols-2">
          {PROJECTS.map((p, i) => (
            <Reveal key={p.title} delay={(i % 2) * 0.08}>
              <Card className="group flex h-full flex-col overflow-hidden hover:bg-surface-2">
                <div className="relative aspect-[16/10] overflow-hidden border-b border-line">
                  <div className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.035]">
                    {p.poster}
                  </div>
                </div>
                <div className="flex flex-1 flex-col gap-3 p-6">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex flex-col gap-1">
                      <h3 className="text-[1.1875rem] font-semibold tracking-[-0.01em]">{p.title}</h3>
                      <span className="text-[0.8125rem] text-ink-3">{p.role}</span>
                    </div>
                    {p.href ? (
                      <a
                        href={p.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-line-2 px-3 py-1.5 text-[0.8125rem] font-medium text-ink transition-colors duration-150 hover:border-white/25 hover:bg-surface-3"
                      >
                        {p.liveLabel} <Arrow />
                      </a>
                    ) : null}
                  </div>
                  <p className="text-[0.9375rem] leading-relaxed text-ink-2">{p.blurb}</p>
                  <ul className="mt-auto flex flex-wrap gap-2 pt-1">
                    {p.tags.map((t) => (
                      <li key={t}>
                        <Chip>{t}</Chip>
                      </li>
                    ))}
                  </ul>
                </div>
              </Card>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
