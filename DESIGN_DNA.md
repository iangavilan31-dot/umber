# UMBER — DESIGN DNA (immutable rules)

The permanent constitution. Nothing on the site may violate these. When a choice is
unclear, resolve it toward *editorial, warm, quietly confident, expensive, human* — and
away from *startup, dashboard, template, gimmick*. Steal principles, never aesthetics.

## Personality
Premium · editorial · warm · timeless · craft-focused · quietly confident.
The register of Aesop, Koto, Porto Rocha, Locomotive, Studio Freight, Obys, Pentagram digital —
NOT a SaaS marketing page. The site is the portfolio: every screen must make a stranger think
"these people understand branding," not "nice React site."

## Reference principles (why they work — extracted, not copied)
- **Aesop / Koto** — restraint + vast whitespace reads as confidence; the product (here, the work)
  is the hero, chrome disappears.
- **Locomotive / Studio Freight / Obys** — oversized type IS the imagery; rhythm changes constantly
  (air → dense → immersive → quiet); motion is scroll-linked and meaningful, never decorative.
- **Pentagram / Porto Rocha** — asymmetry + a strict grid used expressively; tiny labels against
  huge headlines create tension and hierarchy.
- **Apple product pages** — explain the engineering by *showing it taken apart*, in the customer's
  language ("why it's better"), never in implementation terms.

## Palette (max two accents)
- Neutrals: `--canvas #f4f0e7` (warm paper) · stone bands `--surface-1/2/3` · ink `--ink #211d18`.
- Accent 1 (primary): forest green `--accent #3a5a41` (+ `--accent-bright #4a7052`).
- Accent 2 (structural): the charcoal ink itself (buttons, rules).
- **Accent discipline (CD §8.1): green is a SIGNAL, never a theme.** Allowed roles only:
  live-dots, links, focus rings, selection, the single CTA's hover state, thin progress
  hairlines. Never washes, backgrounds, fills, or illustration color. ≤5% of any
  viewport's pixels. The CTA's resting state is charcoal; green is the *response*.
- One immersive **near-black warm** band (`#17140f`) is a *neutral*, used once for rhythm contrast
  (the Inspect scene — officially the **Plate section**, the magazine's dark gravure insert;
  nothing else on the site is dark). Status red/green appear ONLY inside the Performance lens.
- Banned: neon/cyan, glassmorphism, glow gradients, mono microtype, scanlines, fake urgency.
  Full refuse-list annex: `docs/CREATIVE_DIRECTION.md` §3 (adopted verbatim).

## Typography (carries the design)
- **Display = Instrument Serif** (`.font-display`), high-contrast editorial serif, incl. italic.
  Used HUGE and sparingly — cover/section headlines, poster line breaks, deliberate hang.
- **Text/UI = Instrument Sans** — clean neutral grotesk. Body, labels, buttons.
- **Labels/eyebrows** — Instrument Sans, small-caps, 0.16em tracking, `--ink-3`. Never mono.
- Scale (clamped): hero 3.2–7rem · section 2.2–4.2rem · body 1.0625–1.25rem · label 0.75rem.
- Reading width ≤ 66ch for prose. Leading: display 0.98–1.05, body 1.6.
- **Finishing layer (CD §8.6 — spec, not taste):** tabular figures (`tnum`) on every
  stacked/aligned number; hanging punctuation on pull quotes; authored line breaks at
  poster scale (widows are bugs); display italic never below 24px; self-hosted fonts with
  size-adjusted fallback metrics (next/font default — keep it on); serif appears ≤6
  times per page.

## Grid & composition
- Max width 1200px (editorial can go to 1320 full-bleed). 12-col mental grid, gutter 24–32px.
- **Compose asymmetrically** — offset headlines, uneven columns, intentional negative space.
  Never a centered heading over an even 3-up card grid (that's the template tell).
- Full-bleed is allowed and encouraged for immersive moments.

## Rhythm (the anti-template rule)
Sections must NOT be equal-weight stacked blocks. Alternate deliberately:
`air (cover) → immersive (dark) → quiet statement → interactive → editorial → minimal`.
Vertical space between sections varies (some 96px, some 200px+). One clear focal point per screen.
- **Symmetry law (CD §8.2): asymmetry excites, symmetry reassures.** Asymmetric composition
  is the default (Acts I–II); the decision act (Act III) gradually stabilizes toward
  centered, symmetric, unhurried layouts. Never the reverse.
- **Phone-first pacing budget (CD §8.3):** the offer is visible pre-scroll at 375px;
  real clickable work lands within ~3 phone screens of the top; every act's key beat
  within its first 2 phone screens; a sticky mobile CTA runs from Act II onward and
  hides while the booking section is on screen (one primary CTA per viewport).
- **Voice (CD §8.5): outcome register.** Headline matter promises the visitor's status
  transformation (their business looking like the obvious choice); craft is the evidence
  layer, never the promise. Client units (patients, calls, booked work) — never
  "experiences." Zero self-adjectives a metric could replace.

## Components (one system)
- **CTA:** one primary per viewport. Charcoal pill → warms to forest on hover. Ghost = hairline.
- **Radius:** near-square editorial — cards 4px, frames 10px; pills only for buttons.
- **Borders:** hairlines `--line` (rgba ink 0.10). Minimal.
- **Shadow:** effectively none; one soft `--shadow-soft` for a single floating element max.
- **Motion:** ease `[0.21,0.47,0.32,0.98]`, 300–600ms. Soft fades, masked reveals, scroll-scrub,
  micro-hover. Fails open (content visible statically + under reduced-motion). Never spins for decoration.

## Project presentation (the launch grammar)
Every project — real or concept — is shown as a complete experience, never a flat screenshot:
- **Stage**: bespoke CSS desktop specimen in a quiet browser frame (hairline, no shadow) +
  phone at ~3/4 of the frame's height tucked into its lower-right corner (dark bezel,
  percentage radii; the phone carries the stage's single soft shadow). Shared primitives in
  `components/specimen.tsx` — never rebuild these per section.
- **Placard** (live work only): a hairline spec sheet — Typeface specimen / Palette chips /
  Scope / Measured. "Measured" holds real numbers only; no invented metrics, ever.
- **Folio rule**: editions are numbered ("Edition 01 · sector") — the catalogue line that
  makes work collectible. In-development work appears as a quiet numbered index, not cards.
  **Folio vocabulary always carries a plain-language companion** (CD §8.8) — a civilian
  must never meet a term like "Edition" without an adjacent plain word ("live project",
  "in development") telling them what it is.
- **The Colophon (CD §8.4 — signature):** the footer documents the site itself — what
  it is set in, how it was built, by whom. Real facts only; performance numbers appear
  ONLY when actually measured (CI/dated) — otherwise omitted. The site is the portfolio,
  so the site publishes its own spec sheet.

## Inspect (the signature — NOT a dev overlay)
An invited, museum-style "take the work apart" experience on a real specimen, in client language:
- **Attention** — animated eye-path showing where a visitor looks, in order, and why.
- **Conversion** — decision points labelled (primary action / trust anchor / proof / one path).
- **Performance** — old vs new as red→green targets (LCP/CLS/INP/contrast/mobile), illustrative.
Every annotation answers "why this makes it better / more trusted / more likely to convert" —
never "12-column grid." It should be fun to explore.

## Quality gate
Every section must plausibly survive review by a creative director, an award juror, a conversion
lead, and a skeptical small-business owner at once. If any would call a section "templatey,"
"explain-y," or "same-weight," it fails — redesign, don't defend.
