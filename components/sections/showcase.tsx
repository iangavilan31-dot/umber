import type { ReactNode } from "react";
import { Container, Section, Eyebrow } from "@/components/ui";
import { Reveal } from "@/components/motion";
import { Stage } from "@/components/specimen";

/*
  THE WORK — the hero chapter of the site (chapter 01, straight after the cover).
  Each live project is presented as its own premium launch: desktop + phone composed
  in one stage, an identity placard (typeface / palette / scope), and the live site
  one click away. Honest framing throughout: our own projects, no borrowed client
  logos (D-007/D-008). Projects still in the studio close the chapter as a quiet
  numbered index — the editions to come.
*/

/* ---------------- Gavika — desktop + phone ---------------- */

function GavikaDesktop() {
  return (
    <div
      className="flex flex-1 flex-col text-[#0d2634]"
      style={{ background: "linear-gradient(155deg,#cbe8f3 0%,#8fcce1 55%,#66aecd 100%)" }}
    >
      <div className="flex items-center justify-between px-[1.4em] py-[1em] text-[0.6em] font-medium uppercase tracking-[0.18em] text-[#0d2634]/70">
        <span className="font-semibold tracking-[0.05em]">Gavika</span>
        <span className="flex gap-[1.4em]">
          <span>Work</span>
          <span>Studio</span>
          <span>Contact</span>
        </span>
      </div>
      <div className="flex flex-1 flex-col justify-center gap-[0.5em] px-[1.4em]">
        <span className="text-[0.56em] font-medium uppercase tracking-[0.26em] text-[#0d2634]/55">
          Creative studio
        </span>
        <span className="text-[3em] font-semibold uppercase leading-[0.86] tracking-[-0.03em]">Gavika</span>
        <span className="max-w-[34ch] text-[0.62em] leading-relaxed text-[#0d2634]/65">
          One continuous scroll film — the brand told in motion, not paragraphs.
        </span>
      </div>
      <div className="flex items-end gap-[0.5em] px-[1.4em] pb-[1.1em]">
        {["from-[#0d2634]/25", "from-[#0d2634]/15", "from-[#0d2634]/30", "from-[#0d2634]/10"].map((g, i) => (
          <span key={i} className={`h-[2.6em] flex-1 rounded-[0.3em] bg-gradient-to-t ${g} to-transparent`} />
        ))}
      </div>
    </div>
  );
}

function GavikaPhone() {
  return (
    <div
      className="flex h-full flex-col text-[#0d2634]"
      style={{ background: "linear-gradient(170deg,#cbe8f3 0%,#8fcce1 62%,#66aecd 100%)" }}
    >
      <div className="flex items-center justify-between px-[1em] pt-[1em] text-[0.6em] font-semibold uppercase tracking-[0.14em] text-[#0d2634]/75">
        <span>Gavika</span>
        <span className="flex flex-col gap-[0.3em]">
          <span className="h-px w-[1.7em] bg-[#0d2634]/60" />
          <span className="h-px w-[1.7em] bg-[#0d2634]/60" />
        </span>
      </div>
      <div className="flex flex-1 flex-col justify-center gap-[0.45em] px-[1em]">
        <span className="text-[0.52em] font-medium uppercase tracking-[0.24em] text-[#0d2634]/55">
          Creative studio
        </span>
        <span className="text-[1.9em] font-semibold uppercase leading-[0.88] tracking-[-0.03em]">Gavika</span>
      </div>
      <div className="flex items-end gap-[0.4em] px-[1em] pb-[1em]">
        {["from-[#0d2634]/25", "from-[#0d2634]/15", "from-[#0d2634]/30"].map((g, i) => (
          <span key={i} className={`h-[2.4em] flex-1 rounded-[0.25em] bg-gradient-to-t ${g} to-transparent`} />
        ))}
      </div>
    </div>
  );
}

/* ---------------- Leah Gavilan — desktop + phone ---------------- */

function LeahDesktop() {
  return (
    <div className="flex flex-1 flex-col bg-[#efe9dc] text-[#1b1b1b]">
      <div className="flex items-center justify-between px-[1.4em] py-[1em] text-[0.58em] uppercase tracking-[0.22em] text-[#1b1b1b]/55">
        <span className="font-medium tracking-[0.14em] text-[#1b1b1b]">Leah Gavilan</span>
        <span className="flex gap-[1.2em]">
          <span>Works</span>
          <span>Info</span>
        </span>
      </div>
      <div className="grid flex-1 grid-cols-[1.1fr_1fr] gap-[1em] px-[1.4em] pb-[1.1em]">
        <div className="flex flex-col justify-center gap-[0.6em]">
          <span className="font-serif text-[2.2em] leading-[0.95] tracking-[-0.01em]">
            Leah
            <br />
            Gavilan
          </span>
          <span className="h-px w-[3.5em] bg-[#1b1b1b]/30" />
          <span className="text-[0.6em] leading-relaxed text-[#1b1b1b]/60">
            Paintings, prints &amp; works on paper
          </span>
        </div>
        <div className="grid grid-cols-2 grid-rows-2 gap-[0.55em]">
          <span className="rounded-[0.25em] bg-[#c9bfa7]" />
          <span className="rounded-[0.25em] bg-[#9a8f77]" />
          <span className="rounded-[0.25em] bg-[#847a64]" />
          <span className="rounded-[0.25em] bg-[#b3a88f]" />
        </div>
      </div>
    </div>
  );
}

function LeahPhone() {
  return (
    <div className="flex h-full flex-col bg-[#efe9dc] text-[#1b1b1b]">
      <div className="flex items-center justify-between px-[1em] pt-[1em] text-[0.55em] uppercase tracking-[0.18em] text-[#1b1b1b]/60">
        <span className="font-medium text-[#1b1b1b]">L.G.</span>
        <span>Works</span>
      </div>
      <div className="flex flex-1 flex-col justify-center gap-[0.5em] px-[1em]">
        <span className="font-serif text-[1.55em] leading-[0.98]">
          Leah
          <br />
          Gavilan
        </span>
        <span className="h-px w-[2.6em] bg-[#1b1b1b]/30" />
      </div>
      <div className="grid grid-cols-2 gap-[0.45em] px-[1em] pb-[1em]">
        <span className="aspect-square rounded-[0.25em] bg-[#c9bfa7]" />
        <span className="aspect-square rounded-[0.25em] bg-[#9a8f77]" />
      </div>
    </div>
  );
}

/* ---------------- The collectible placard ---------------- */

function PaletteChips({ colors }: { colors: string[] }) {
  return (
    <span className="flex items-center gap-1.5">
      {colors.map((c) => (
        <span
          key={c}
          aria-hidden
          className="h-4 w-4 rounded-[3px] border border-ink/10"
          style={{ background: c }}
        />
      ))}
    </span>
  );
}

function Placard({
  rows,
}: {
  rows: { k: string; v: ReactNode }[];
}) {
  return (
    <dl className="mt-2">
      {rows.map(({ k, v }) => (
        <div key={k} className="grid grid-cols-[6.5rem_1fr] items-center gap-4 border-t border-line py-3">
          <dt className="label text-[0.6875rem]">{k}</dt>
          <dd className="flex items-center gap-3 text-[0.9063rem] leading-snug text-ink-2">{v}</dd>
        </div>
      ))}
    </dl>
  );
}

function Arrow() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      className="h-4 w-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  );
}

/* ---------------- One launch (a "case") ---------------- */

type Case = {
  edition: string;
  name: string;
  sector: string;
  href: string;
  idea: string;
  stage: ReactNode;
  typeface: { sample: ReactNode; note: string };
  palette: { colors: string[]; note: string };
  scope: string;
  measured?: string;
};

const CASES: Case[] = [
  {
    edition: "01",
    name: "Gavika",
    sector: "Creative studio",
    href: "https://gavika.vercel.app",
    idea: "A studio site told as one continuous scroll film — proof that a brand can feel unforgettable, not just informative. Built end to end here: identity, motion, engineering.",
    stage: <Stage url="gavika.vercel.app" desktop={<GavikaDesktop />} phone={<GavikaPhone />} />,
    typeface: {
      sample: <span className="text-[1.35rem] font-bold leading-none tracking-[-0.03em] text-ink">Aa</span>,
      note: "Grotesk, set at poster scale",
    },
    palette: { colors: ["#cbe8f3", "#66aecd", "#0d2634"], note: "Sky · water · ink" },
    scope: "Brand, design, build",
    measured: "Lighthouse 92 · 100 · 100",
  },
  {
    edition: "02",
    name: "Leah Gavilan",
    sector: "Working artist",
    href: "https://leah-gavilan.vercel.app",
    idea: "A restrained editorial portfolio for a working artist — every margin, weight and pause tuned for calm, confident credibility. The kind of quiet that makes buyers trust the work.",
    stage: <Stage url="leah-gavilan.vercel.app" desktop={<LeahDesktop />} phone={<LeahPhone />} />,
    typeface: {
      sample: <span className="font-display text-[1.5rem] leading-none text-ink">Aa</span>,
      note: "Editorial serif, wide margins",
    },
    palette: { colors: ["#efe9dc", "#c9bfa7", "#1b1b1b"], note: "Paper · stone · ink" },
    scope: "Design, build — live gallery & lightbox",
  },
];

function Launch({ c, flip }: { c: Case; flip?: boolean }) {
  return (
    <article aria-label={`${c.name} — ${c.sector}, live project`}>
      {/* Folio line — the catalogue rule that makes the editions collectible */}
      <div className="rule-top flex items-baseline justify-between pt-4">
        <span className="tnum label">Edition {c.edition} · Live project</span>
        <span className="label hidden sm:block">{c.sector}</span>
      </div>

      <div
        className={`mt-10 grid items-center gap-10 md:mt-12 lg:gap-16 ${
          flip ? "lg:grid-cols-[0.82fr_1.18fr]" : "lg:grid-cols-[1.18fr_0.82fr]"
        }`}
      >
        {/* The stage — whole thing is the link; the phone lifts on hover */}
        <a
          href={c.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open ${c.name} — live site`}
          className={`group block outline-offset-8 ${flip ? "lg:order-2" : ""}`}
        >
          <div className="transition-transform duration-300 ease-out group-hover:-translate-y-1 motion-reduce:transition-none motion-reduce:group-hover:translate-y-0">
            {c.stage}
          </div>
        </a>

        {/* The matter — name, idea, placard, live link */}
        <div className={flip ? "lg:order-1" : ""}>
          <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
            <h3 className="font-display text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.02] tracking-[-0.015em]">
              {c.name}
            </h3>
            <span className="label text-accent">● Live</span>
          </div>
          <p className="mt-5 max-w-[46ch] text-[1.0313rem] leading-relaxed text-ink-2">{c.idea}</p>

          <div className="mt-8">
            <Placard
              rows={[
                {
                  k: "Typeface",
                  v: (
                    <>
                      {c.typeface.sample}
                      <span>{c.typeface.note}</span>
                    </>
                  ),
                },
                {
                  k: "Palette",
                  v: (
                    <>
                      <PaletteChips colors={c.palette.colors} />
                      <span>{c.palette.note}</span>
                    </>
                  ),
                },
                { k: "Scope", v: c.scope },
                ...(c.measured
                  ? [{ k: "Measured", v: <span className="tnum">{c.measured}</span> }]
                  : []),
              ]}
            />
          </div>

          <a
            href={c.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-8 inline-flex items-center gap-3 text-[0.9375rem] font-medium text-ink"
          >
            Visit the live site
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-line-2 transition-[transform,border-color] duration-200 ease-out group-hover:-translate-y-0.5 group-hover:border-ink/35 motion-reduce:transition-none motion-reduce:group-hover:translate-y-0">
              <Arrow />
            </span>
          </a>
        </div>
      </div>
    </article>
  );
}

/* ---------------- Next editions — the quiet index ---------------- */

const UPCOMING = [
  {
    edition: "03",
    name: "Off the Page",
    note: "A scroll-driven music-history experience — a study in how far a website can move someone.",
  },
  {
    edition: "04",
    name: "Blossom & Blade",
    note: "A cinematic museum experience — full-bleed art direction with a sense of occasion.",
  },
];

export function Showcase() {
  return (
    <Section id="work" ariaLabel="The work — live studio projects" size="airy">
      <Container>
        {/* Asymmetric lead: claim left, honesty right */}
        <Reveal>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="flex flex-col gap-6">
              <Eyebrow>The work</Eyebrow>
              <h2 className="font-display max-w-[14ch] text-[clamp(2.2rem,4.6vw,4.2rem)] leading-[1.02]">
                Judge us by what we <span className="font-display-italic">ship</span>.
              </h2>
            </div>
            <p className="max-w-[38ch] text-[0.9375rem] leading-relaxed text-ink-2 md:text-right">
              Our own projects — designed and built end to end in this studio, live on the
              open web. No borrowed client logos. Click through and judge for yourself.
            </p>
          </div>
        </Reveal>

        {/* The launches */}
        <div className="mt-16 flex flex-col gap-24 md:mt-20 md:gap-32">
          {CASES.map((c, i) => (
            <Reveal key={c.name}>
              <Launch c={c} flip={i % 2 === 1} />
            </Reveal>
          ))}
        </div>

        {/* Next editions */}
        <Reveal>
          <div className="mt-24 md:mt-28">
            <p className="label">In the studio now</p>
            <ul className="mt-6 border-b border-line">
              {UPCOMING.map((u) => (
                <li key={u.name} className="rule-top">
                  <div className="grid items-baseline gap-x-8 gap-y-2 py-6 md:grid-cols-[3.5rem_260px_1fr_auto]">
                    <span className="tnum label hidden md:block">{u.edition}</span>
                    <h3 className="font-display text-[1.5rem] leading-[1.05] tracking-[-0.01em]">{u.name}</h3>
                    <p className="max-w-[56ch] text-[0.9063rem] leading-relaxed text-ink-2">{u.note}</p>
                    <span className="label hidden md:block">In development</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
