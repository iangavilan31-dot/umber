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

/* --- Bespoke CSS mini-site captures (instant-loading, container-query scaled) --- */

const POSTER = "relative flex h-full w-full flex-col overflow-hidden [container-type:inline-size]";
const POSTER_FONT = { fontSize: "clamp(8px, 2.9cqw, 15px)" } as const;

/** A tiny neutral browser bar so each poster reads as a real screenshot, not a graphic. */
function MiniChrome({ url, dark = false }: { url: string; dark?: boolean }) {
  return (
    <div
      className={`flex items-center gap-[0.6em] px-[0.9em] py-[0.55em] ${
        dark ? "bg-black/30" : "bg-black/5"
      }`}
    >
      <span className="flex gap-[0.35em]">
        <span className={`h-[0.5em] w-[0.5em] rounded-full ${dark ? "bg-white/25" : "bg-black/20"}`} />
        <span className={`h-[0.5em] w-[0.5em] rounded-full ${dark ? "bg-white/25" : "bg-black/20"}`} />
        <span className={`h-[0.5em] w-[0.5em] rounded-full ${dark ? "bg-white/25" : "bg-black/20"}`} />
      </span>
      <span
        className={`flex-1 truncate rounded-[0.4em] px-[0.7em] py-[0.25em] text-[0.6em] ${
          dark ? "bg-white/10 text-white/55" : "bg-black/5 text-black/45"
        }`}
      >
        {url}
      </span>
    </div>
  );
}

function PosterGavika() {
  return (
    <div aria-hidden style={POSTER_FONT} className={POSTER}>
      <MiniChrome url="gavika.vercel.app" />
      <div
        className="flex flex-1 flex-col text-[#0d2634]"
        style={{ background: "linear-gradient(155deg,#cbe8f3 0%,#8fcce1 55%,#66aecd 100%)" }}
      >
        <div className="flex items-center justify-between px-[1.2em] py-[0.9em] text-[0.62em] font-medium uppercase tracking-[0.18em] text-[#0d2634]/70">
          <span className="font-semibold tracking-[0.05em]">Gavika</span>
          <span className="flex gap-[1.2em]"><span>Work</span><span>Studio</span><span>Contact</span></span>
        </div>
        <div className="flex flex-1 flex-col justify-center gap-[0.5em] px-[1.2em]">
          <span className="text-[0.58em] font-medium uppercase tracking-[0.26em] text-[#0d2634]/55">Creative studio</span>
          <span className="text-[2.9em] font-semibold uppercase leading-[0.86] tracking-[-0.03em]">Gavika</span>
          <span className="max-w-[24ch] text-[0.72em] leading-relaxed text-[#0d2634]/75">
            A scroll-cinema homepage told through one continuous WebGL film.
          </span>
        </div>
        <div className="flex items-end gap-[0.5em] px-[1.2em] pb-[1em]">
          {["from-[#0d2634]/25", "from-[#0d2634]/15", "from-[#0d2634]/30", "from-[#0d2634]/10"].map((g, i) => (
            <span key={i} className={`h-[2.4em] flex-1 rounded-[0.3em] bg-gradient-to-t ${g} to-transparent`} />
          ))}
        </div>
      </div>
    </div>
  );
}

function PosterLeah() {
  return (
    <div aria-hidden style={POSTER_FONT} className={POSTER}>
      <MiniChrome url="leah-gavilan.vercel.app" />
      <div className="flex flex-1 flex-col bg-[#efe9dc] text-[#1b1b1b]">
        <div className="flex items-center justify-between px-[1.3em] py-[0.9em] text-[0.6em] uppercase tracking-[0.22em] text-[#1b1b1b]/55">
          <span className="font-medium tracking-[0.14em] text-[#1b1b1b]">Leah Gavilan</span>
          <span className="flex gap-[1.1em]"><span>Works</span><span>Info</span></span>
        </div>
        <div className="grid flex-1 grid-cols-[1.15fr_1fr] gap-[0.9em] px-[1.3em] pb-[1.1em]">
          <div className="flex flex-col justify-center gap-[0.55em]">
            <span className="font-serif text-[2em] leading-[0.95] tracking-[-0.01em]">Leah<br />Gavilan</span>
            <span className="h-px w-[3.5em] bg-[#1b1b1b]/30" />
            <span className="text-[0.68em] leading-relaxed text-[#1b1b1b]/65">
              Composer, violist &amp; photographer — a quiet editorial portfolio.
            </span>
          </div>
          <div className="grid grid-cols-2 grid-rows-2 gap-[0.5em]">
            <span className="rounded-[0.25em] bg-[#c9bfa7]" />
            <span className="rounded-[0.25em] bg-[#9a8f77]" />
            <span className="rounded-[0.25em] bg-[#847a64]" />
            <span className="rounded-[0.25em] bg-[#b3a88f]" />
          </div>
        </div>
      </div>
    </div>
  );
}

function PosterOffThePage() {
  return (
    <div aria-hidden style={POSTER_FONT} className={POSTER}>
      <MiniChrome url="off-the-page (in development)" />
      <div className="flex flex-1 flex-col items-center justify-center gap-[0.6em] bg-[#c9152b] px-[1.4em] text-center">
        <span className="text-[0.6em] font-semibold uppercase tracking-[0.28em] text-white/80">No 001 — The Improv Thread</span>
        <span className="text-[2.6em] font-extrabold uppercase leading-[0.84] tracking-[-0.02em] text-[#f4efe2]">
          Improv<br />Never Died.
        </span>
        <span className="-rotate-1 bg-[#f4efe2] px-[0.7em] py-[0.25em] text-[0.68em] font-medium italic text-[#c9152b]">
          it just changed neighborhoods
        </span>
        <span className="mt-[0.3em] flex gap-[0.4em] text-[0.55em] uppercase tracking-[0.22em] text-white/70">
          <span>Bach</span><span>·</span><span>Jazz</span><span>·</span><span>Today</span>
        </span>
      </div>
    </div>
  );
}

function PosterBlossom() {
  return (
    <div aria-hidden style={POSTER_FONT} className={POSTER}>
      <MiniChrome url="blossom & blade (in development)" dark />
      <div className="relative flex flex-1 items-center justify-center overflow-hidden bg-[#0a0a0b]">
        <span className="absolute right-[1.4em] top-[1.2em] h-[3.2em] w-[3.2em] rounded-full bg-[#d11a2a]/90" />
        <span
          className="absolute inset-0 opacity-40"
          style={{ background: "radial-gradient(60% 50% at 50% 120%, rgba(209,26,42,0.35), transparent 70%)" }}
        />
        <div className="relative flex flex-col items-center gap-[0.5em] text-center">
          <span className="font-serif text-[2em] leading-[1.02] tracking-[0.02em] text-[#f0e9df]">Blossom<br />&amp; Blade</span>
          <span className="h-px w-[2.6em] bg-[#d11a2a]" />
          <span className="text-[0.58em] uppercase tracking-[0.28em] text-[#f0e9df]/60">A cinematic museum</span>
        </div>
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
