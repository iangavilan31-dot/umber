# BRIEF — Umber Studio (the standing build contract)

Compiled 2026-07-08 from: Ian's master prompt (goal-locked), the skeptic-gated research canon
(`ObsidianPKM/research/umber-agency-site-2026-07-08.md`), the MUST-BEAT bar (`GYAT.md`), and
Ian's funnel intel (D-006). **GOAL wins over any conflicting instruction, including this file.**

## Contract
- GOAL: cold-email SMB visitor thinks in 5s "these people clearly build exceptional websites —
  I want them to redesign mine," then books/replies. The site IS the portfolio.
- Never idle: if blocked, mock/scaffold/QA/polish/continue. No questions to Ian.
- Commit at every working state. Log decisions → DECISIONS.md, bugs → BUGS.md, as they happen.
- Honesty is load-bearing: no AI marketing, no fake testimonials/logos/audits, every concept
  labeled Concept/Demo/Sample, every number either real or visibly illustrative. (FTC + trust
  research + Ian's lock all agree.)

## Design system (build these as tokens first — nothing hard-coded per-section)

Palette (warm charcoal — umber-tinted near-black; elevation = ladder + hairlines, no shadows):
- `--bg` #0B0908 canvas · `--surface-1` #141110 cards · `--surface-2` #1B1715 hover/elevated ·
  `--surface-3` #232019 active
- Hairlines: rgba(255,255,255,.08) default · .14 hover · Framer light-edge trick on key cards:
  inset top 1px rgba(255,255,255,.10)
- Ink: `--ink` #EDEAE6 (primary) · `--ink-2` #A8A29B (secondary, ≥7:1 floor — NEVER dimmer for
  running text; #6E6862 only for decorative/disabled)
- Accent (ONE): `--accent` #E09E5C warm umber-amber, hover #ECB37C — links, focus, key numbers,
  small highlights ONLY. Primary CTA = white pill (#FFF bg, #0B0908 text). All other chroma
  quarantined inside hero/mockup art.
- Focus ring: 2px offset ring in accent on :focus-visible, everywhere.

Type (Inter variable via next/font, self-hosted; weights 400/500/600 only):
- Display: clamp(2.75rem,6vw,4.5rem) / 600 / lh 1.05 / tracking -0.03em
- H2 section: clamp(1.9rem,3.5vw,2.75rem) / 600 / lh 1.1 / -0.02em
- H3 card: 1.25rem / 600 / -0.01em · Eyebrow: 0.8125rem / 500 / uppercase / +0.08em / --ink-2
- Body: 1rem–1.125rem / 400 / lh 1.6 / tracking ~0 · tabular-nums on all figures
- Section brevity law (X1 + Ian's text rule): headline + one short tag + visual. No paragraphs
  over ~2 lines except FAQ answers.

Grid: 4/8px scale; section padding py-24 (~96px), hero/footer 128px+; max-w ~1200px; card
padding 24–32px; radius 10px controls / 16px cards / 20px mockup frames / pill CTAs.

## Motion budget (the ruling: "everything may animate once, on entry, within budget")
- LazyMotion + `m` (domAnimation) — never full `motion` import. transform/opacity only.
- Interactions 150–200ms ease-out; entrances ≤300ms (opacity + y 24→0, once:true, stagger 80ms,
  ≤3/group, containers & headings only — never body text); exits faster.
- ONE spectacle: the hero browser-window transformation loop (old site → scan → redesign →
  metrics), self-contained, ≤600ms per beat, pauses offscreen.
- Hover: scale ≤1.02 / border+color shifts; press scale .97. No scrolljack, no content parallax.
- `useReducedMotion`: everything collapses to simple fades; the hero loop becomes a static
  after-state. Test this mode explicitly.

## Page structure & per-section spec (single page, app/page.tsx, sections as components)

1. **Nav** (sticky, blur + hairline on scroll): wordmark UMBER®, links (Work, Process, Pricing→FAQ,
   FAQ), white-pill "Book a call". Mobile: same bar, sheet menu.
2. **Hero**: eyebrow "Web design & development studio" · H1 "A website that works as hard as
   you do." · tag: modern site = more calls, more trust, more booked jobs (client units!) ·
   CTAs: white pill "See the demo review" (→ §7) + ghost "Book a 20-minute call" (→ §11) ·
   RIGHT: animated browser window — the spectacle: dated local-biz site → review pass (issue
   chips) → modern redesign → metric ticks. Labeled "Concept demonstration".
3. **Proof strip** (honest — no fake logos): "Built for local businesses" + niche chips
   (Dentists · Roofing · HVAC · Law · Restaurants · …) + three honest commitments w/ tabular
   figures: 100% custom, you own everything, free homepage concept.
4. **Why most business websites underperform**: educate-don't-pressure. 4–6 cards (mobile
   experience, load speed, unclear next step, dated trust signals, invisible on Google,
   accessibility) — each: icon, plain-English line, "what good looks like" micro-line.
5. **Transformation** (signature): split-screen before/after with draggable divider (real drag +
   keyboard arrows + ARIA slider role), device toggle desktop/tablet/phone. Both sides are
   CSS-drawn concept mocks ("Concept: Summit Roofing Co." style), labeled Concept.
6. **Featured concept work**: 3 large cards (roofing, dental, law — Ian's priority niches):
   before/after thumbs, 2–3 illustrative improvement areas (labeled "typical opportunity", no
   invented client dollar results), tech chips, device mockups, hover lift.
7. **Website review demo**: URL input + "Run demo review" → animated scan (progress steps) →
   sample review card (Performance/Mobile/CTA/Trust/SEO/A11y opportunity meters, effort ×
   impact labels, "estimates" disclaimer). Big "DEMO — sample output, not a real audit" label.
   Input never leaves the page (say so).
8. **How we work**: 8-step timeline (Discovery→Review→Strategy→Design→Development→Testing→
   Launch→Support) w/ scroll-progress line; each step one sentence; "Support" mentions optional
   monthly care plan (D-006 maintenance).
9. **Technology**: quiet row — Next.js/React/TypeScript/Tailwind/Motion/Vercel + plain-English
   why-it-matters line (fast, secure, found on Google, yours). No jargon dump.
10. **FAQ** (accordion, real answers): cost (HONEST RANGES — e.g. one-page from $1.5k, full site
    $3–8k, care plan from $99/mo — visible pricing is the #1 trust fix), timeline, "do I own
    it?" (yes — everything, leave anytime; the anti-lock-in answer), what happens on the call,
    "we already have a site", "do you use AI?" (honest: automation speeds research; every
    design decision, line of code, and recommendation is a person — nothing is auto-generated).
11. **Book a consultation**: calm closer. Left: what the 20 minutes is (look together, honest
    read, free homepage concept if it fits — no obligation, echoes the email offer). Right:
    3-field form (name, email, website URL) + "or email hello@…" fallback. Instant-feel
    confirmation state. No fake calendar widget.
12. **Footer**: wordmark, contact, small nav, honest one-liner, © 2026.

## Copy voice
Premium consulting firm: plain English, client units (calls, bookings, jobs — never
"interfaces"), confident and unhurried, zero hype/urgency/clichés/buzzwords, no "AI". Every
claim survivable by a skeptic who Googles us. Write like the email that brought them here:
concrete observations, no pressure.

## Performance & a11y budgets (hard gates)
- LCP < 2.5s mobile (target far under), CLS ≈ 0, no layout-shifting fonts (next/font), no
  runtime font/img fetches, all art CSS/SVG (no stock photos — research: ignored + trust cost).
- Semantic landmarks, keyboard-complete (slider, accordion, menu, form), :focus-visible rings,
  ARIA on interactive widgets, contrast ≥7:1 running text / ≥4.5:1 everything, reduced-motion
  pass, `npm run build` clean.

## QA gate (Phase 6)
/lookit real clicks on :5129 (visible page — never dispatchEvent), all 3 breakpoints + reduced
motion + keyboard-only run. Then 10-persona panel (master prompt list) iterate to all ≥9.5/10,
then 3 blind adversarial critics ≥90/100 → docs/GRADES.md. Under the gate = not deployed.

## Deliberate scope calls
- Dark-only (master prompt mandate; 60–90s evaluative visit; mitigations = contrast floor +
  brevity law). Light variant = future insurance, logged not built.
- No backend; form is client-side w/ mailto/fallback messaging (wiring a real endpoint is
  post-gate work with Ian's accounts).
- Placeholder identity (hello@umberstudio…, no street address yet) — flagged to Ian at wrap;
  research says the email footer's real address should eventually match the site.
