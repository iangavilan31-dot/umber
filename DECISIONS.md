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
