"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Container, Section, Eyebrow, DemoTag } from "@/components/ui";
import { Reveal } from "@/components/motion";
import { Stage } from "@/components/specimen";

/*
  Featured concepts as a horizontal editorial gallery — one large art-directed panel per
  industry, user-scrolled (native snap, never hijacked). Each concept is shown as a
  complete experience — desktop AND phone, because that's where their customers are —
  with the "before" small: the magazine way round. Honest labeling throughout (D-007).
*/

/* ---------- The "before" insets — deliberately dated, kept small ---------- */

function LawBefore() {
  return (
    <div aria-hidden className="flex h-full flex-col bg-[#f3ecdd] p-2.5 font-serif text-[#4c3a2e]">
      <span className="text-[8px] font-bold tracking-wide text-[#6b1f1f]">HARLAN &amp; REYES, ATTORNEYS AT LAW</span>
      <span className="mt-1 text-[6px] leading-relaxed">
        Serving the tri-county area for over 30 years. Personal injury, family law, estates, criminal
        defense, business disputes, real estate closings, and more. Call our offices today...
      </span>
      <div className="mt-auto flex gap-1">
        <span className="border border-[#6b1f1f] px-1.5 py-0.5 text-[5.5px] font-bold">HOME</span>
        <span className="border border-[#6b1f1f] px-1.5 py-0.5 text-[5.5px]">ATTORNEYS</span>
        <span className="border border-[#6b1f1f] px-1.5 py-0.5 text-[5.5px]">CONTACT US</span>
      </div>
    </div>
  );
}

function HvacBefore() {
  return (
    <div aria-hidden className="flex h-full flex-col bg-white p-2.5 text-[#333]">
      <div className="flex items-center justify-between">
        <span className="text-[8px] font-black italic text-[#c62222]">NORTHWIND AIR!!</span>
        <span className="rotate-6 bg-[#ffd91c] px-1.5 py-0.5 text-[6px] font-black text-[#c62222]">SAVE $$$</span>
      </div>
      <span className="mt-1 text-[6px] leading-relaxed text-[#444]">
        Heating, cooling, ventilation, water heaters, duct cleaning, 24/7 emergency service, financing
        available OAC, senior discounts, military discounts, click here for coupons...
      </span>
      <span className="mt-auto w-fit bg-[#c62222] px-1.5 py-0.5 text-[6px] font-bold text-white">CALL NOW</span>
    </div>
  );
}

function RestoBefore() {
  return (
    <div aria-hidden className="flex h-full flex-col bg-[#3a0e0e] p-2.5 font-serif text-[#f1d9a0]">
      <span className="text-center text-[8px] font-bold italic">~ Osteria Lume ~</span>
      <span className="mt-1 text-center text-[6px] leading-relaxed text-[#e8caa0]/80">
        Authentic Italian cuisine · Family owned · View our menu (PDF, 14MB) · Hours: seasonal,
        please call · Cash preferred · Located behind the plaza
      </span>
      <span className="mx-auto mt-auto border border-[#f1d9a0] px-1.5 py-0.5 text-[5.5px] font-bold">
        DOWNLOAD MENU.PDF
      </span>
    </div>
  );
}

/* ---------- The concepts, at panel scale (em-driven, container-scaled) ---------- */

function LawDesktop() {
  return (
      <div className="flex flex-1 flex-col bg-[#101623] px-[1.6em] pb-[1.3em] pt-[1em] text-[#eef1f6]">
        <div className="flex items-center justify-between text-[0.62em]">
          <span className="font-semibold tracking-[0.02em]">Harlan &amp; Reyes</span>
          <span className="flex items-center gap-[1.6em] text-white/60">
            <span>Injury</span><span>Family</span><span>Estates</span>
            <span className="rounded-full bg-white px-[1.1em] py-[0.4em] font-semibold text-[#101623]">Free consult</span>
          </span>
        </div>
        <div className="mt-auto flex flex-col gap-[0.55em] pb-[0.4em]">
          <span className="text-[0.55em] font-medium uppercase tracking-[0.24em] text-[#9fb4d8]">Tri-county · 30 years</span>
          <span className="max-w-[13ch] text-[1.7em] font-semibold leading-[1.05] tracking-[-0.015em]">
            Clear answers when it matters most.
          </span>
          <div className="mt-[0.35em] flex items-center gap-[1em] text-[0.62em]">
            <span className="rounded-full bg-white px-[1.2em] py-[0.5em] font-semibold text-[#101623]">Book a consultation</span>
            <span className="text-white/65">or call (555) 014-3300</span>
          </div>
        </div>
        <div className="flex items-center justify-between border-t border-white/10 pt-[0.8em] text-[0.56em] text-white/50">
          <span>No fee unless we win — injury cases</span>
          <span>Same-week appointments</span>
        </div>
      </div>
  );
}

function LawPhone() {
  return (
    <div className="flex h-full flex-col bg-[#101623] px-[1em] pb-[1em] pt-[0.9em] text-[#eef1f6]">
      <div className="flex items-center justify-between text-[0.6em]">
        <span className="font-semibold">Harlan &amp; Reyes</span>
        <span className="flex flex-col gap-[0.3em]">
          <span className="h-px w-[1.6em] bg-white/50" />
          <span className="h-px w-[1.6em] bg-white/50" />
        </span>
      </div>
      <div className="mt-auto flex flex-col gap-[0.5em]">
        <span className="text-[0.52em] font-medium uppercase tracking-[0.22em] text-[#9fb4d8]">
          Tri-county · 30 years
        </span>
        <span className="text-[1.15em] font-semibold leading-[1.08] tracking-[-0.015em]">
          Clear answers when it matters most.
        </span>
        <span className="mt-[0.3em] w-fit rounded-full bg-white px-[1em] py-[0.45em] text-[0.6em] font-semibold text-[#101623]">
          Book a consultation
        </span>
        <span className="border-t border-white/10 pt-[0.6em] text-[0.52em] text-white/50">
          No fee unless we win
        </span>
      </div>
    </div>
  );
}

function HvacDesktop() {
  return (
      <div className="flex flex-1 flex-col bg-[#f4f7fa] px-[1.6em] pb-[1.3em] pt-[1em] text-[#152230]">
        <div className="flex items-center justify-between text-[0.62em]">
          <span className="font-semibold">Northwind Air</span>
          <span className="flex items-center gap-[1.6em] text-[#152230]/60">
            <span>Repair</span><span>Install</span><span>Tune-ups</span>
            <span className="rounded-full bg-[#1d5f9e] px-[1.1em] py-[0.4em] font-semibold text-white">Book service</span>
          </span>
        </div>
        <div className="mt-auto flex flex-col gap-[0.55em] pb-[0.4em]">
          <span className="w-fit rounded-full bg-[#1d5f9e]/10 px-[0.9em] py-[0.3em] text-[0.56em] font-medium text-[#1d5f9e]">
            Same-day repair, most areas
          </span>
          <span className="max-w-[14ch] text-[1.7em] font-semibold leading-[1.05] tracking-[-0.015em]">
            Comfort on schedule, all year round.
          </span>
          <div className="mt-[0.35em] flex items-center gap-[1em] text-[0.62em]">
            <span className="rounded-full bg-[#1d5f9e] px-[1.2em] py-[0.5em] font-semibold text-white">Get a quote</span>
            <span className="text-[#152230]/60">Upfront pricing — no surprises</span>
          </div>
        </div>
        <div className="flex items-center justify-between border-t border-[#152230]/10 pt-[0.8em] text-[0.56em] text-[#152230]/55">
          <span>★★★★★ 480 local reviews</span>
          <span>Financing available</span>
        </div>
      </div>
  );
}

function HvacPhone() {
  return (
    <div className="flex h-full flex-col bg-[#f4f7fa] px-[1em] pb-[1em] pt-[0.9em] text-[#152230]">
      <div className="flex items-center justify-between text-[0.6em]">
        <span className="font-semibold">Northwind Air</span>
        <span className="flex flex-col gap-[0.3em]">
          <span className="h-px w-[1.6em] bg-[#152230]/50" />
          <span className="h-px w-[1.6em] bg-[#152230]/50" />
        </span>
      </div>
      <div className="mt-auto flex flex-col gap-[0.5em]">
        <span className="w-fit rounded-full bg-[#1d5f9e]/10 px-[0.8em] py-[0.3em] text-[0.52em] font-medium text-[#1d5f9e]">
          Same-day repair
        </span>
        <span className="text-[1.15em] font-semibold leading-[1.08] tracking-[-0.015em]">
          Comfort on schedule, all year round.
        </span>
        <span className="mt-[0.3em] w-fit rounded-full bg-[#1d5f9e] px-[1em] py-[0.45em] text-[0.6em] font-semibold text-white">
          Get a quote
        </span>
        <span className="border-t border-[#152230]/10 pt-[0.6em] text-[0.52em] text-[#152230]/55">
          ★★★★★ 480 local reviews
        </span>
      </div>
    </div>
  );
}

function RestoDesktop() {
  return (
      <div className="flex flex-1 flex-col bg-[#fbf7f0] px-[1.6em] pb-[1.3em] pt-[1em] text-[#2b201a]">
        <div className="flex items-center justify-between text-[0.62em]">
          <span className="font-serif text-[1.15em] tracking-tight">Osteria Lume</span>
          <span className="flex items-center gap-[1.6em] text-[#2b201a]/60">
            <span>Menu</span><span>Hours</span>
            <span className="rounded-full bg-[#7a2e1d] px-[1.1em] py-[0.4em] font-semibold text-white">Reserve</span>
          </span>
        </div>
        <div className="mt-auto flex flex-col gap-[0.55em] pb-[0.5em]">
          <span className="max-w-[16ch] font-serif text-[1.7em] leading-[1.08] tracking-[-0.01em]">
            Dinner from five. The menu changes weekly.
          </span>
          <div className="mt-[0.35em] flex items-center gap-[1em] text-[0.62em]">
            <span className="rounded-full bg-[#7a2e1d] px-[1.2em] py-[0.5em] font-semibold text-white">Book a table</span>
            <span className="text-[#2b201a]/60">Tonight’s menu — as a page, not a PDF</span>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-[0.6em] pt-[0.5em]">
          <span className="h-[2.6em] rounded-[0.3em] bg-[#d8c4ae]" />
          <span className="h-[2.6em] rounded-[0.3em] bg-[#b98d6f]" />
          <span className="h-[2.6em] rounded-[0.3em] bg-[#8f5b44]" />
        </div>
      </div>
  );
}

function RestoPhone() {
  return (
    <div className="flex h-full flex-col bg-[#fbf7f0] px-[1em] pb-[1em] pt-[0.9em] text-[#2b201a]">
      <div className="flex items-center justify-between text-[0.6em]">
        <span className="font-serif text-[1.1em] tracking-tight">Osteria Lume</span>
        <span className="flex flex-col gap-[0.3em]">
          <span className="h-px w-[1.6em] bg-[#2b201a]/50" />
          <span className="h-px w-[1.6em] bg-[#2b201a]/50" />
        </span>
      </div>
      <div className="mt-auto flex flex-col gap-[0.5em]">
        <span className="font-serif text-[1.2em] leading-[1.1] tracking-[-0.01em]">
          Dinner from five. The menu changes weekly.
        </span>
        <span className="mt-[0.3em] w-fit rounded-full bg-[#7a2e1d] px-[1em] py-[0.45em] text-[0.6em] font-semibold text-white">
          Book a table
        </span>
        <div className="grid grid-cols-2 gap-[0.4em] pt-[0.3em]">
          <span className="h-[2em] rounded-[0.25em] bg-[#d8c4ae]" />
          <span className="h-[2em] rounded-[0.25em] bg-[#8f5b44]" />
        </div>
      </div>
    </div>
  );
}

/* ---------- Data ---------- */

const CONCEPTS = [
  {
    name: "Harlan & Reyes Law",
    niche: "Law firm",
    stage: <Stage url="harlan-reyes.example" dark desktop={<LawDesktop />} phone={<LawPhone />} />,
    before: <LawBefore />,
    fixes: [
      "Consultation booking above the fold",
      "Practice-area pages people actually search for",
      "Authority without the legalese wall",
    ],
  },
  {
    name: "Northwind Air",
    niche: "HVAC",
    stage: <Stage url="northwindair.example" desktop={<HvacDesktop />} phone={<HvacPhone />} />,
    before: <HvacBefore />,
    fixes: [
      "One-tap call and booking on mobile",
      "Seasonal offers without the clutter",
      "Service-area pages for local search",
    ],
  },
  {
    name: "Osteria Lume",
    niche: "Restaurant",
    stage: <Stage url="osterialume.example" desktop={<RestoDesktop />} phone={<RestoPhone />} />,
    before: <RestoBefore />,
    fixes: [
      "Menu as real pages — no 14MB PDF",
      "Hours and reservations up front",
      "A site that looks like the food deserves",
    ],
  },
];

/* Rail geometry: panels snap to the container's left edge. The padding expression
   matches the Container edge exactly at ≥1200px and falls back to the page gutter. */
const RAIL_PAD = "max(1.5rem, calc(50vw - 568px))";

export function Projects() {
  const railRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);

  const measure = useCallback(() => {
    const rail = railRef.current;
    if (!rail) return;
    const pad = parseFloat(getComputedStyle(rail).paddingLeft);
    const railLeft = rail.getBoundingClientRect().left;
    const kids = Array.from(rail.querySelectorAll<HTMLElement>("[data-panel]"));
    let best = 0;
    let bestDist = Infinity;
    kids.forEach((k, i) => {
      const dist = Math.abs(k.getBoundingClientRect().left - railLeft - pad);
      if (dist < bestDist) {
        bestDist = dist;
        best = i;
      }
    });
    setIndex(best);
  }, []);

  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(measure);
    };
    rail.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      rail.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [measure]);

  const go = (dir: 1 | -1) => {
    const rail = railRef.current;
    if (!rail) return;
    const kids = Array.from(rail.querySelectorAll<HTMLElement>("[data-panel]"));
    const next = Math.min(Math.max(index + dir, 0), kids.length - 1);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    kids[next]?.scrollIntoView({ behavior: reduced ? "auto" : "smooth", inline: "start", block: "nearest" });
  };

  return (
    <Section id="industries" ariaLabel="Featured concept work" className="overflow-hidden">
      {/* Asymmetric lead: title left, honesty + controls right */}
      <Container className="flex flex-col gap-6">
        <Reveal>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="flex flex-col gap-6">
              <Eyebrow>Featured concepts</Eyebrow>
              <h2 className="font-display max-w-[14ch] text-[clamp(2.2rem,4.6vw,4.2rem)] leading-[1.02]">
                Your industry, done <span className="font-display-italic">properly</span>.
              </h2>
            </div>
            <div className="flex max-w-[38ch] flex-col gap-5 md:items-end md:text-right">
              <p className="text-[0.9375rem] leading-relaxed text-ink-2">
                Fictional names, honest craft — labeled concepts, not client work. Your project
                starts the same way: a free homepage concept, no obligation.
              </p>
              <div className="flex items-center gap-3">
                <span className="tnum label mr-2" aria-live="polite">
                  {String(index + 1).padStart(2, "0")} / {String(CONCEPTS.length).padStart(2, "0")}
                </span>
                <button
                  type="button"
                  aria-label="Previous concept"
                  onClick={() => go(-1)}
                  disabled={index === 0}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-line-2 text-ink transition-colors duration-150 hover:border-ink/35 hover:bg-surface-1 disabled:cursor-default disabled:opacity-35 disabled:hover:border-line-2 disabled:hover:bg-transparent"
                >
                  <svg aria-hidden viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M19 12H5m6-6-6 6 6 6" />
                  </svg>
                </button>
                <button
                  type="button"
                  aria-label="Next concept"
                  onClick={() => go(1)}
                  disabled={index === CONCEPTS.length - 1}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-line-2 text-ink transition-colors duration-150 hover:border-ink/35 hover:bg-surface-1 disabled:cursor-default disabled:opacity-35 disabled:hover:border-line-2 disabled:hover:bg-transparent"
                >
                  <svg aria-hidden viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14m-6-6 6 6-6 6" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>

      {/* The rail — full-bleed, native snap scroll, panels aligned to the Container edge */}
      <div
        ref={railRef}
        tabIndex={0}
        role="region"
        aria-label="Concept gallery — scroll horizontally"
        className="no-scrollbar mt-12 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent md:mt-14"
        style={{ paddingLeft: RAIL_PAD, paddingRight: RAIL_PAD, scrollPaddingLeft: RAIL_PAD }}
      >
        {CONCEPTS.map((c, i) => (
          <article
            key={c.name}
            data-panel
            aria-label={`${i + 1} of ${CONCEPTS.length} — ${c.name}, ${c.niche} concept`}
            className="w-[min(920px,88vw)] shrink-0 snap-start"
          >
            <div className="card overflow-hidden rounded-[var(--radius-frame)]">
              <div className="grid lg:grid-cols-[1.55fr_1fr]">
                {/* The concept — desktop + phone as one composed stage */}
                <div className="border-b border-line bg-surface-1 p-4 sm:p-6 lg:border-b-0 lg:border-r">
                  {c.stage}
                </div>
                {/* Matter — with the old site as a small evidence footnote */}
                <div className="flex flex-col gap-5 p-6 lg:p-8">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="label mb-2">{c.niche}</p>
                      <h3 className="font-display text-[1.75rem] leading-[1.05] tracking-[-0.01em]">{c.name}</h3>
                    </div>
                    <DemoTag>Concept</DemoTag>
                  </div>
                  <ul className="flex flex-col gap-2.5 border-t border-line pt-5">
                    {c.fixes.map((o) => (
                      <li key={o} className="flex items-start gap-2.5 text-[0.9375rem] leading-snug text-ink-2">
                        <span aria-hidden className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-accent" />
                        {o}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto flex items-end gap-4 pt-5">
                    <div className="w-[150px] shrink-0 overflow-hidden rounded-[5px] border border-line-2 opacity-90">
                      <div className="aspect-[4/3]">{c.before}</div>
                    </div>
                    <p className="pb-1 text-[0.8125rem] leading-relaxed text-ink-3">
                      <span className="label mb-1 block text-[0.6875rem]">Before</span>
                      What it replaced — and where the calls were being lost.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
