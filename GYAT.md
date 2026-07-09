# UMBER STUDIO — GYAT front door

One place for everything. Never repeated elsewhere. GYAT run started 2026-07-08.

## Goal-lock (confirmed by Ian, 2026-07-08 — GOAL wins over any conflicting instruction)

- **GOAL** — A business owner clicking through from a cold email thinks within 5 seconds:
  *"these people clearly build exceptional websites — I want them to redesign mine."*
  The site itself is the portfolio; it sells human craftsmanship and converts to a booked
  consultation. Automation stays invisible.
- **NON-GOALS** — Not an AI-agency site (zero AI marketing). Not a template/generic agency
  site. No fabricated claims (review demo clearly labeled Demo/Sample, opportunity insights
  labeled estimates, no invented dollar losses). Not the gavika art-film experience.
- **DONE-BAR** — Full structure: sticky nav → hero (animated browser-window transformation) →
  social proof → why-sites-underperform → interactive before/after slider → featured projects →
  how we work (timeline) → tech stack → FAQ → book consultation → footer. Plus demo-labeled
  website-review interaction. Responsive (desktop/tablet/mobile), keyboard/ARIA/contrast/
  reduced-motion accessible, Lighthouse-optimized.
  **Gate:** 10-persona review panel iterated until all ≥9.5/10, backed by 3 blind adversarial
  critics ≥90/100 → `docs/GRADES.md`. No deploy under the gate.
- **DESIGN NOTE (updated S03 — see DECISIONS D-012)** — Identity PIVOTED from the original
  dark warm-charcoal to a **light warm-editorial** aesthetic per Ian's new master prompt:
  warm off-white paper (`#f4f0e7`) + soft-stone bands + warm charcoal ink (`#211d18`) + ONE
  restrained accent = deep **forest green** (`#3a5a41`); **Fraunces** display serif for poster
  headlines + Inter for body; minimal borders, near-zero shadow, no glass/glow (Aesop/Kinfolk
  register). Banned list still applies (no neon-cyan holo, no scanlines, no fake urgency, no
  template feel). Signatures: Blueprint Mode, hero live-rebuild, Design Timeline (D-013).

## Identity

- **Name:** Umber Studio (umber = warm dark pigment — names the palette, reads craft/human).
  Ian delegated naming 2026-07-08; chosen over "Gavkia". `websites\gavika` (5115) stays the
  live art-film studio site, untouched.
- **Port:** 5129 (pinned `-p 5129`). **Stack:** Next.js 16.2.10 + React 19 + Tailwind v4 + TS + Motion.
- **Pairs with:** `business\opportunity-agent` — the cold-email machine that sends the traffic.

## Index

- Research report (skeptic-gated canon): `ObsidianPKM/research/umber-agency-site-2026-07-08.md`
- Competitor MUST-BEAT bar: below
- Build brief: `BRIEF.md` (the standing contract)
- Boot file: `SESSION_START.md` · Log trio: `DECISIONS.md` / `BUGS.md` / `SESSION_LOG.md`
- Grades: `docs/GRADES.md` *(pending — Phase 6)*

## MUST-BEAT bar (skeptic-gated 2026-07-08; scores = inference, facts sourced in vault report)

| Competitor | Craft | SMB-trust | Steal / beat |
|---|---|---|---|
| MetaLab | 9.5 | 2 | Beat: brevity without brand gravity fails cold traffic |
| Locomotive | 10 | 2 | Steal the finish bar (site = portfolio); beat hidden pricing |
| Tonik | 9 | 4 | Steal niche discipline + productized entry (free concept) |
| Hook Agency | 5 | 9 | Steal the trust formula: visible ranges, 1 metric/case, 20-min ask, revealed process |
| Scorpion | 7 | 4 | Steal the outcome headline energy; attack lock-in: "you own everything" |
| Wonderist | 6 | 8 | Steal client-unit ROI framing (leads/calls/bookings) |

**The line to clear:** Locomotive-tier craft × Hook-tier trust structure × Wonderist client-unit
framing × Tonik niche focus — plus the open ground nobody fills: before/after slider,
self-serve review demo (Demo-labeled), booking near the hero. All proof honest (D-007).

## Next

> ⚠️ CONCURRENCY (2026-07-08): a second session (Opus 4.8) ran Phase 5 in parallel — see
> SESSION_LOG S02 + DECISIONS D-008..D-011. Coordinate before rebuilding sections.

1. ~~Phase 5 build~~ **DONE (S02)**: all sections wired in `app/page.tsx` and rendering
   (:5129, desktop + mobile, zero console errors). Added `work.tsx` (real live-work proof).
2. ~~S05 master-directive section loop~~ **DONE (2026-07-08)**: all six sections (Hero/Nav/
   Portfolio/Process/Contact/Footer) perfected + per-section review panels in `docs/GRADES.md`.
   See DECISIONS D-019/D-020.
3. ~~S06 first-principles rebuild~~ **DONE (2026-07-08, Fable 5)**: three-act arc (portfolio
   is the hero — new Showcase chapter with device stages + identity placards; concepts rail
   upgraded to desktop+phone; Statement pivot; asymmetric Transformation lead). D-021/D-022,
   panels + final-gate checklist in `docs/GRADES.md` S06.
4. Phase 6 gate — 3 blind adversarial critics ≥90 (fresh agents) → `docs/GRADES.md` (NOT run yet;
   the S05/S06 panels were in-session, not blind).
5. Before deploy / real traffic: wire conversion (domain + inbox + form backend; the booking
   form is `mailto:`-only), confirm FAQ pricing, confirm name/domain. See DECISIONS D-009/D-010.
