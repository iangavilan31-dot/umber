import { Container, Section, Eyebrow } from "@/components/ui";
import { Reveal } from "@/components/motion";
import { Specimen } from "@/components/specimen";

/* Real builds by the studio, as a quiet typographic index — hairline rows, serif titles,
   the live sites one click away. No client logos, no fabricated engagements: these are
   our own shipped and in-progress projects, shown as proof of craft. */

function Arrow() {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  );
}

/* --- Bespoke CSS mini-site captures (instant-loading, container-query scaled) --- */

function PosterGavika() {
  return (
    <Specimen url="gavika.vercel.app">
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
        </div>
        <div className="flex items-end gap-[0.5em] px-[1.2em] pb-[1em]">
          {["from-[#0d2634]/25", "from-[#0d2634]/15", "from-[#0d2634]/30", "from-[#0d2634]/10"].map((g, i) => (
            <span key={i} className={`h-[2.4em] flex-1 rounded-[0.3em] bg-gradient-to-t ${g} to-transparent`} />
          ))}
        </div>
      </div>
    </Specimen>
  );
}

function PosterLeah() {
  return (
    <Specimen url="leah-gavilan.vercel.app">
      <div className="flex flex-1 flex-col bg-[#efe9dc] text-[#1b1b1b]">
        <div className="flex items-center justify-between px-[1.3em] py-[0.9em] text-[0.6em] uppercase tracking-[0.22em] text-[#1b1b1b]/55">
          <span className="font-medium tracking-[0.14em] text-[#1b1b1b]">Leah Gavilan</span>
          <span className="flex gap-[1.1em]"><span>Works</span><span>Info</span></span>
        </div>
        <div className="grid flex-1 grid-cols-[1.15fr_1fr] gap-[0.9em] px-[1.3em] pb-[1.1em]">
          <div className="flex flex-col justify-center gap-[0.55em]">
            <span className="font-serif text-[2em] leading-[0.95] tracking-[-0.01em]">Leah<br />Gavilan</span>
            <span className="h-px w-[3.5em] bg-[#1b1b1b]/30" />
          </div>
          <div className="grid grid-cols-2 grid-rows-2 gap-[0.5em]">
            <span className="rounded-[0.25em] bg-[#c9bfa7]" />
            <span className="rounded-[0.25em] bg-[#9a8f77]" />
            <span className="rounded-[0.25em] bg-[#847a64]" />
            <span className="rounded-[0.25em] bg-[#b3a88f]" />
          </div>
        </div>
      </div>
    </Specimen>
  );
}

function PosterOffThePage() {
  return (
    <Specimen url="off-the-page (in development)">
      <div className="flex flex-1 flex-col items-center justify-center gap-[0.6em] bg-[#c9152b] px-[1.4em] text-center">
        <span className="text-[0.6em] font-semibold uppercase tracking-[0.28em] text-white/80">No 001 — The Improv Thread</span>
        <span className="text-[2.6em] font-extrabold uppercase leading-[0.84] tracking-[-0.02em] text-[#f4efe2]">
          Improv<br />Never Died.
        </span>
        <span className="-rotate-1 bg-[#f4efe2] px-[0.7em] py-[0.25em] text-[0.68em] font-medium italic text-[#c9152b]">
          it just changed neighborhoods
        </span>
      </div>
    </Specimen>
  );
}

function PosterBlossom() {
  return (
    <Specimen url="blossom & blade (in development)" dark>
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
    </Specimen>
  );
}

type Project = {
  poster: React.ReactNode;
  title: string;
  status: "Live" | "In development";
  blurb: string;
  href?: string;
};

const PROJECTS: Project[] = [
  {
    poster: <PosterGavika />,
    title: "Gavika",
    status: "Live",
    blurb: "A studio site told through one continuous scroll film — proof a brand can feel unforgettable, not just informative.",
    href: "https://gavika.vercel.app",
  },
  {
    poster: <PosterLeah />,
    title: "Leah Gavilan",
    status: "Live",
    blurb: "A restrained editorial portfolio for an artist — every detail tuned for calm, confident credibility.",
    href: "https://leah-gavilan.vercel.app",
  },
  {
    poster: <PosterOffThePage />,
    title: "Off the Page",
    status: "In development",
    blurb: "A scroll-driven music-history experience — a study in how far a website can move someone.",
  },
  {
    poster: <PosterBlossom />,
    title: "Blossom & Blade",
    status: "In development",
    blurb: "A cinematic museum experience — full-bleed art direction with a sense of occasion.",
  },
];

function Row({ p, index }: { p: Project; index: number }) {
  const inner = (
    <div className="grid items-center gap-x-8 gap-y-5 py-8 md:grid-cols-[3.5rem_240px_1fr_auto] md:py-9">
      <span className="tnum label hidden md:block">{String(index + 1).padStart(2, "0")}</span>
      <div className="w-full max-w-[280px] overflow-hidden rounded-[6px] border border-line transition-transform duration-300 ease-out group-hover:scale-[1.02] md:max-w-none">
        <div className="aspect-[16/10]">{p.poster}</div>
      </div>
      <div className="flex flex-col gap-2">
        <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
          <h3 className="font-display text-[clamp(1.6rem,2.6vw,2.2rem)] leading-[1.05] tracking-[-0.01em]">
            {p.title}
          </h3>
          <span className={`label text-[0.6875rem] ${p.status === "Live" ? "text-accent" : ""}`}>
            {p.status === "Live" ? "● Live" : p.status}
          </span>
        </div>
        <p className="max-w-[52ch] text-[0.9375rem] leading-relaxed text-ink-2">{p.blurb}</p>
      </div>
      {p.href ? (
        <span className="inline-flex items-center gap-2 justify-self-start text-[0.9375rem] font-medium text-ink transition-colors duration-150 md:justify-self-end">
          Visit site
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-line-2 transition-[transform,border-color] duration-200 ease-out group-hover:-translate-y-0.5 group-hover:border-ink/35">
            <Arrow />
          </span>
        </span>
      ) : (
        <span className="label hidden justify-self-end md:block">Soon</span>
      )}
    </div>
  );

  return (
    <li className="rule-top">
      {p.href ? (
        <a
          href={p.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${p.title} — visit the live site`}
          className="group block transition-colors duration-200 hover:bg-surface-1/60 focus-visible:bg-surface-1/60"
        >
          {inner}
        </a>
      ) : (
        <div className="group">{inner}</div>
      )}
    </li>
  );
}

export function Work() {
  return (
    <Section id="portfolio" ariaLabel="Our own work — real, shipped projects" size="tight">
      <Container className="flex flex-col gap-10 md:gap-12">
        <Reveal>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="flex flex-col gap-6">
              <Eyebrow>Our own work</Eyebrow>
              <h2 className="font-display max-w-[16ch] text-[clamp(2.2rem,4.6vw,4.2rem)] leading-[1.02]">
                Shipped, live, and <span className="font-display-italic">ours</span>.
              </h2>
            </div>
            <p className="max-w-[38ch] text-[0.9375rem] leading-relaxed text-ink-2 md:text-right">
              A new studio shows its own work — no borrowed client logos. Click through;
              the sites speak for themselves.
            </p>
          </div>
        </Reveal>

        <Reveal>
          <ul className="border-b border-line">
            {PROJECTS.map((p, i) => (
              <Row key={p.title} p={p} index={i} />
            ))}
          </ul>
        </Reveal>
      </Container>
    </Section>
  );
}
