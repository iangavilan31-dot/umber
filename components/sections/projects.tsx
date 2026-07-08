import { Container, Section, SectionHeading, Chip, DemoTag } from "@/components/ui";
import { Reveal } from "@/components/motion";

function ArrowBadge() {
  return (
    <span
      aria-hidden
      className="absolute left-1/2 top-1/2 z-10 flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-line-2 bg-canvas text-ink"
    >
      <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M5 12h14m-6-6 6 6-6 6" />
      </svg>
    </span>
  );
}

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
function LawAfter() {
  return (
    <div aria-hidden className="flex h-full flex-col bg-[#101623] p-2.5 text-[#eef1f6]">
      <div className="flex items-center justify-between">
        <span className="text-[7.5px] font-semibold">Harlan &amp; Reyes</span>
        <span className="rounded-full bg-white px-1.5 py-0.5 text-[6px] font-semibold text-[#101623]">Free consult</span>
      </div>
      <span className="mt-2 max-w-[14ch] text-[10px] font-semibold leading-tight tracking-[-0.01em]">
        Clear answers when it matters most.
      </span>
      <div className="mt-auto flex gap-1">
        {["Injury", "Family", "Estates"].map((p) => (
          <span key={p} className="rounded-md bg-white/10 px-1.5 py-0.5 text-[6px]">{p}</span>
        ))}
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
function HvacAfter() {
  return (
    <div aria-hidden className="flex h-full flex-col bg-[#f4f7fa] p-2.5 text-[#152230]">
      <div className="flex items-center justify-between">
        <span className="text-[7.5px] font-semibold">Northwind Air</span>
        <span className="rounded-full bg-[#1d5f9e] px-1.5 py-0.5 text-[6px] font-semibold text-white">Book service</span>
      </div>
      <span className="mt-2 max-w-[15ch] text-[10px] font-semibold leading-tight tracking-[-0.01em]">
        Comfort on schedule, all year round.
      </span>
      <div className="mt-auto flex items-center gap-1.5 text-[6px] text-[#4b5c6c]">
        <span className="rounded-md bg-white px-1.5 py-0.5 shadow-sm">Same-day repair</span>
        <span className="rounded-md bg-white px-1.5 py-0.5 shadow-sm">Tune-ups</span>
      </div>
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
function RestoAfter() {
  return (
    <div aria-hidden className="flex h-full flex-col bg-[#fbf7f0] p-2.5 text-[#2b201a]">
      <div className="flex items-center justify-between">
        <span className="text-[7.5px] font-semibold tracking-tight">Osteria Lume</span>
        <span className="rounded-full bg-[#7a2e1d] px-1.5 py-0.5 text-[6px] font-semibold text-white">Reserve</span>
      </div>
      <span className="mt-2 max-w-[14ch] text-[10px] font-semibold leading-tight tracking-[-0.01em]">
        Dinner from 5pm. Menu changes weekly.
      </span>
      <div className="mt-auto grid grid-cols-3 gap-1">
        <span className="h-4 rounded-sm bg-[#d8c4ae]" />
        <span className="h-4 rounded-sm bg-[#b98d6f]" />
        <span className="h-4 rounded-sm bg-[#8f5b44]" />
      </div>
    </div>
  );
}

const PROJECTS = [
  {
    name: "Harlan & Reyes Law",
    niche: "Law firm",
    before: <LawBefore />,
    after: <LawAfter />,
    opportunities: [
      "Consultation booking above the fold",
      "Practice-area pages people actually search for",
      "Authority without the legalese wall",
    ],
    tech: ["Next.js", "Tailwind", "Vercel"],
  },
  {
    name: "Northwind Air",
    niche: "HVAC",
    before: <HvacBefore />,
    after: <HvacAfter />,
    opportunities: [
      "One-tap call and booking on mobile",
      "Seasonal offers without the clutter",
      "Service-area pages for local search",
    ],
    tech: ["Next.js", "TypeScript", "Vercel"],
  },
  {
    name: "Osteria Lume",
    niche: "Restaurant",
    before: <RestoBefore />,
    after: <RestoAfter />,
    opportunities: [
      "Menu as real pages — no 14MB PDF",
      "Hours and reservations up front",
      "A site that looks like the food deserves",
    ],
    tech: ["Next.js", "Tailwind", "Vercel"],
  },
];

export function Projects() {
  return (
    <Section id="work" ariaLabel="Featured concept work">
      <Container className="flex flex-col gap-6">
        <Reveal>
          <SectionHeading
            eyebrow="Featured concepts"
            title="The kind of work we do"
            tag="Fictional businesses, real craft — concept redesigns that show how we think about the industries we serve. Your project starts with a free homepage concept just like these."
          />
        </Reveal>
        <p className="text-[0.8125rem] text-ink-3">
          All three are labeled concepts, not client work — we'd rather show you honest examples than
          invented results.
        </p>
        <div className="mt-4 grid gap-5 lg:grid-cols-3">
          {PROJECTS.map((p, i) => (
            <Reveal key={p.name} delay={i * 0.08}>
              <article className="card-edge group flex h-full flex-col gap-5 rounded-2xl p-5 transition-[transform,border-color] duration-200 ease-out hover:-translate-y-1 hover:border-line-2">
                <div className="relative grid grid-cols-2 gap-2">
                  <ArrowBadge />
                  <div className="aspect-[4/3] overflow-hidden rounded-lg border border-line opacity-80">
                    {p.before}
                  </div>
                  <div className="aspect-[4/3] overflow-hidden rounded-lg border border-line">
                    {p.after}
                  </div>
                </div>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-[1.125rem] font-semibold tracking-[-0.01em]">{p.name}</h3>
                    <p className="text-[0.8438rem] text-ink-2">{p.niche}</p>
                  </div>
                  <DemoTag>Concept</DemoTag>
                </div>
                <ul className="flex flex-col gap-2">
                  {p.opportunities.map((o) => (
                    <li key={o} className="flex items-start gap-2.5 text-[0.9063rem] leading-snug text-ink-2">
                      <span aria-hidden className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-accent" />
                      {o}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto flex flex-wrap gap-2 border-t border-line pt-4">
                  {p.tech.map((t) => (
                    <Chip key={t}>{t}</Chip>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
