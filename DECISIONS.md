# DECISIONS — umber

- **D-001 (2026-07-08)** Name = **Umber Studio**, folder `websites\umber`. Ian delegated
  naming ("do a better name"); "Gavkia" read as a Gavika typo and rejected — `gavika` (5115)
  is live at gavika.vercel.app as the art-film studio site and stays untouched. Umber = warm
  dark pigment: names the brief's palette, craft/human connotation, cold-email credible.
- **D-002 (2026-07-08)** New project on port **5129** (next free), not a rebuild of gavika.
- **D-003 (2026-07-08)** Visual identity = dark warm-charcoal + Inter (Linear/Stripe/Vercel
  restraint) per explicit master prompt — goal-locked exception to the baby-blue house
  default. House banned list still applies.
- **D-004 (2026-07-08)** Stack = Next.js 16.2.10 + React 19 + Tailwind v4 + TypeScript +
  Motion (brief-specified). Note: Next 16 APIs differ from training data — consult
  `node_modules/next/dist/docs/` before writing app code (per scaffold AGENTS.md).
- **D-005 (2026-07-08)** Review gate = brief's 10-persona panel (all ≥9.5/10) + Ian's
  standard 3 blind adversarial critics (≥90/100) → `docs/GRADES.md`. No deploy under the
  gate; honest ceiling reported if unreachable.
- **D-006 (2026-07-08)** Ian's funnel intel (see vault `entities/opportunity-agent.md`):
  the cold email offers a **free homepage concept, no obligation** — the site must echo and
  honor that exact offer (not just "book a call"); featured concept work drawn from the
  priority niches (roofing/dental/law/HVAC etc., clearly labeled as concepts); services
  mention optional ongoing maintenance. Visitor arrives mid-funnel: email → site → reply/
  book short call.
- **D-007 (2026-07-08)** No fabricated testimonials or fake client names/faces — new studio,
  no real clients yet. FTC rule (eff. 2024-10-21) bans fake/AI testimonials (up to
  $51,744/violation) and research shows AI-smelling praise is the top fake-tell. Social
  proof = labeled concept transformations, revealed process, honest guarantees ("you own
  everything, leave anytime" — direct attack on Scorpion-style lock-in), pricing ranges
  in FAQ.
- **D-008 (2026-07-08, S02)** Added a real-work section (`work.tsx`, id="portfolio")
  alongside the niche concept cards. New studio → no clients, but Ian's own shipped/in-progress
  sites are honest proof of craft (Gavika + Leah Gavilan live-linked; Off the Page + Blossom &
  Blade labeled "in development"). A clickable live site beats any claim for a skeptical owner.
  Framed "our own work, no borrowed client logos" to stay honest. Nav "#work" still points at
  the niche concepts (industry-relevant); real work sits right below it.
- **D-009 (2026-07-08, S02)** CONVERSION IS NOT WIRED FOR PRODUCTION. Contact address is the
  placeholder `hello@umberstudio.com` and the booking form only opens a `mailto:` draft. Before
  this hub can actually convert, Ian must: register umberstudio.com (or swap the address to a
  real inbox) AND replace the mailto with a real form backend (Formspree/Resend/etc.). Flagged
  as the #1 open item.
- **D-010 (2026-07-08, S02)** Kept Session 01's FAQ pricing ($1,500 one-pager / $3,000–$8,000
  typical / $99·mo care plan) as-authored — Ian to confirm these match his real pricing; they
  are the only hard numbers a prospect sees.
- **D-011 (2026-07-08, S02)** Reused the running :5129 dev server (owned by another chat) per
  the workspace port rule instead of starting a second copy; QA done by fetching it + headless
  screenshots (borrowed gavika's playwright-core, no dep added to umber).
- **D-012 (2026-07-08, S03) — IDENTITY PIVOT (supersedes D-003).** Ian issued a new master
  prompt explicitly overriding the dark warm-charcoal identity: *"Avoid the current dark brown /
  orange palette. Instead create a calm, timeless, editorial aesthetic."* Latest explicit
  instruction wins over the earlier goal-lock. New identity: **warm off-white paper** (`--canvas
  #f4f0e7`) + soft-stone bands (`--surface-1..3`) + **warm charcoal ink** (`#211d18`) + ONE
  restrained accent = **deep forest green** (`--accent #3a5a41`). Typography is now the primary
  element: **Fraunces** (warm high-contrast editorial serif, `.font-display`, incl. italic) for
  oversized poster headlines, **Inter** for body/UI. Minimal borders (hairlines), near-zero
  shadow, no glass, no glow — the Aesop/Kinfolk register the brief's reference list points to.
  Umber = an earth pigment, so warm-paper + earth-green still honours the name. Token *names*
  were kept (canvas/surface/ink/accent/line) so the recolor propagated; only values flipped +
  typography/rhythm reworked. `viewport.themeColor` → `#f4f0e7`.
- **D-013 (2026-07-08, S03)** Added three award-tier signature interactions the brief asked for:
  (1) **Hero "live rebuild"** — a persistent skeleton whose fidelity climbs through
  before→structure→type→system→live on a timer (pauses off-screen, pins to final under
  reduced-motion), landing on a *light* modern mock consistent with the new aesthetic;
  (2) **Blueprint Mode** (`components/blueprint.tsx`) — a global nav toggle (+ "B" key) that flips
  the whole page into an annotated technical view: a fixed 12-col grid overlay, spacing/hierarchy/
  contrast/CTA annotations, and a floating legend. Driven by `data-blueprint` on <html> so
  annotations sit inertly in the DOM (no layout shift) and only draw when on;
  (3) **Design Timeline** (`components/sections/timeline.tsx`) — a sticky scroll-scrubbed artboard
  moving a fictional café through Current→Analysis→Wireframe→System→Final. Also added an editorial
  **Statement** band (`statement.tsx`, "Trust is built in the first five seconds") and rebuilt the
  footer as an editorial close — both echo the hero's five-seconds motif.
- **D-014 (2026-07-08, S03)** Hydration guard: `useReducedMotion()` resolves synchronously on the
  first client render, so branching JSX on it directly mismatches the server. Timeline + Hero now
  gate it behind a `mounted` flag (the codebase's existing `motion.tsx` pattern). Caught by the
  reduced-motion pass in `scripts/shoot.mjs`. QA is CLEAN across desktop/tablet/mobile/reduced-
  motion + real-click tests; `tsc` clean. Did NOT run `next build` — the :5129 dev server is owned
  by another chat and shares `.next`.
- **D-015 (2026-07-08, S04) — "editorial engineering" direction (Ian: S03 was "a beautiful
  template").** Verdict accepted, not defended: same-weight card blocks, explain-not-demonstrate,
  safe type. Adopted a Creative-Director brief + `DESIGN_DNA.md` (immutable rules) as the standing
  constitution. Rules that now bind: type carries the design; compose asymmetrically (never centered
  heading over an even card grid); vary rhythm deliberately (air → immersive → quiet → interactive);
  one focal point per screen; demonstrate over explain; max two accents; one primary CTA per view.
- **D-016 (2026-07-08, S04) — type system swap.** Dropped Fraunces + Inter (both now read as
  AI-generated-site tells, per Ian). New pairing = **Instrument Serif** (display, high-contrast
  editorial, incl. italic — used huge/sparingly) + **Instrument Sans** (text/UI). Distinctive,
  proven, not an AI cliché. Labels are small-caps sans (Ian's mono-microtype ban still holds).
- **D-017 (2026-07-08, S04) — Blueprint → "Inspect" (rebuilt).** The old grid+coordinate overlay
  read as Figma dev-mode (for developers, not clients). Replaced with `components/sections/inspect.tsx`:
  a full-bleed dark "take the work apart" scene on a real specimen with three client-language lenses —
  **Attention** (animated eye-path), **Conversion** (labelled decision points + why), **Performance**
  (old-red → new-green targets). Every annotation answers "why this earns trust / converts," never
  "12-col grid." Removed the global `BlueprintProvider`/nav toggle. `blueprint.tsx` + `why.tsx` are now
  unused (kept on disk; not rendered).
- **D-018 (2026-07-08, S04) — cut the card blocks, leaner page.** Removed Why (6 cards), Proof (niche
  chips), Tech (6-cell grid), Process (8-step list, duplicated by the visual Timeline), and the fake
  ReviewDemo from `page.tsx`. New order: Hero(cover) → Inspect(dark) → Statement → Transformation →
  Timeline → Projects(concepts) → Work(real) → FAQ → Booking → Footer. Files kept for possible reuse.
  Hero rebuilt as an art-directed editorial cover (masthead labels + massive Instrument Serif headline +
  offset supporting matter + one CSS masked-reveal beat, fails open). Footer/nav anchors updated.
  QA CLEAN (tsc + shoot desktop/mobile/reduced-motion, real-click lens/slider/faq/booking). Still NOT
  art-directed this pass (inherit the new DNA, queued next): Projects→horizontal gallery, Transformation→
  cinematic dissolve, Timeline + Work polish, nav dark-awareness over the Inspect band.
- **D-019 (2026-07-08, S05) — master-directive section loop.** Ian issued the formalized master
  directive (multi-role agency, research-grounded, conversion-first, one-section-at-a-time with blind
  reviews — order Hero→Nav→Portfolio→Process→Contact→Footer). Executed as S05; per-section panels in
  `docs/GRADES.md`. Key changes: hero to true poster scale (fill 54%→84–94% of measure, dual-axis clamp
  `min(12vw,16.5svh)` so the cover self-fits ≥900px viewports); theme-aware nav (flips paper-on-void over
  `data-nav-theme="dark"` bands, CTA inverts); Projects→full-bleed horizontal snap rail (native scroll,
  concept big + "before" as evidence footnote, honest labels; shared primitives in
  `components/specimen.tsx`); Work→typographic index rows; Timeline System-stage rebuilt as a spec sheet;
  Booking editorialized; Footer poster-scale close. Bugs killed: booking CTA hover-to-white (invisible
  label), stale `--font-fraunces` var (Georgia fallback), fake serif weights `font-[440]/[520]`.
- **D-020 (2026-07-08, S05) — QA-environment lessons (bind future sessions).** (1) The hidden preview
  tab fires NO scroll events (and screenshot times out) — scroll-driven behavior MUST be verified via
  Playwright (`scripts/shoot.mjs` / `scripts/shot-section.mjs`), never preview-tab eval. (2) fullPage
  captures need human-paced priming: 90ms scroll steps race the IntersectionObserver and shoot blank
  reveals (false alarm this session — `Reveal` was always `once:true` and correct); shoot.mjs primePage
  now steps 0.6·viewport @400ms.
- **D-021 (2026-07-08, S06) — three-act architecture (supersedes D-018's order).** Ian's
  "world-class studio / first-principles" master directive executed as a structural rebuild,
  not polish. New arc: ACT I craft (Hero → **Showcase** → Inspect) · ACT II your business
  (Statement pivot → Transformation → Concepts `#industries`) · ACT III decision (Timeline →
  FAQ → Booking). Rationale: the conversion ladder's first question ("can they design?") must
  be answered by real, clickable work immediately — the old order held the portfolio until
  ~60% down and let Inspect lecture before credibility existed. Five architectures evaluated
  in docs/GRADES.md S06. `#work` now = showcase; work.tsx unrendered (kept on disk, D-017
  precedent); Inspect heading → "This is how we build." (honesty + position fix).
- **D-022 (2026-07-08, S06) — device-stage + placard presentation system.** Every project
  (real or concept) is presented as a complete experience via shared primitives in
  `components/specimen.tsx`: `PhoneFrame` (dark bezel, percentage radii, holds any width) and
  `Stage` (desktop browser + phone at ~3/4 frame height tucked lower-right; browser keeps the
  hairline, phone carries the single soft shadow). Live projects add the collectible identity
  placard (Typeface / Palette chips / Scope / Measured) + folio rule ("Edition 01 · sector").
  First shoot caught the phone at full frame height covering stage content — proportion is
  now a rule, not a taste call. Honest metrics only in "Measured" (gavika Lighthouse
  92·100·100 is a real measurement).
- **D-023 (2026-07-08, S07) — Creative Direction phase → `docs/CREATIVE_DIRECTION.md` is
  the master spec.** Ian ordered a from-zero creative-direction exercise (thinking only);
  five directions competed and the built warm-editorial identity won on merit. The doc's §8
  amendments are now APPLIED to `DESIGN_DNA.md`: accent-as-signal (≤5% viewport, roles
  enumerated), symmetry law (Act III stabilizes), phone-first pacing budget, the Colophon
  signature, outcome-register voice, typographic finishing as spec, refuse-list annex,
  Plate vocabulary + plain folio subtitles.
- **D-024 (2026-07-08, S07) — PRICING OVERRIDE (supersedes D-010's numbers).** Ian's /goal:
  "don't attach pricing at all; if you have to, starting $500." Executed as: nav/footer/FAQ
  de-priced ("Pricing" labels gone), the FAQ cost answer now carries the single line
  "projects start at $500" (flat quote in writing, free concept) — the minimal honest
  version. NOTE: this consciously trades against the research canon (visible ranges are
  the #1 SMB trust lever) because the owner decided; if reply rate underperforms, the
  first experiment should be restoring visible ranges.
- **D-025 (2026-07-08, S07) — Identity block (delegated to Claude).** Studio-voice,
  founder-named: footer states the studio is "led and built by Ian Gavilan" with the real
  reachable inbox; no photo, no age, no personal-brand push. Satisfies the trust
  research's "real reachable human" requirement without manufacturing a persona.
- **D-026 (2026-07-08, S07) — Form backend = FormSubmit NATIVE POST (not AJAX).** Verified
  2026-07-08: formsubmit.co sits behind a Cloudflare managed challenge — the AJAX
  endpoint's CORS preflight gets 403'd (browser fetch impossible; curl challenged too).
  Native form POST works (top-level navigation passes the challenge). Form posts to
  formsubmit.co/iangavilan31@gmail.com with `_next` → `/?sent=1#book` success state
  (runtime-set origin, works local + prod), `_honey` honeypot, `_captcha=false`.
  **Activation email TRIGGERED tonight via a headed real submit — Ian must click the
  'Activate Form' link in his Gmail; until then submitters see FormSubmit's activation
  page.** Contact email is the real Gmail everywhere (placeholder hello@umberstudio.com
  removed); swap to a domain inbox when D-009's domain exists. Also added: sticky mobile
  CTA from Act II (hides when an ask is on screen; `scripts/qa-sticky.mjs` regression).
