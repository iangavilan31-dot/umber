# GRADES — Umber Studio

Formal gate (GYAT): 10-persona panel all ≥9.5/10 + 3 blind adversarial critics ≥90/100.
This file logs every review pass honestly. No score is defended; disagreement = iterate.

## S05 (2026-07-08) — Master-directive section loop (one section at a time)

Panel: Creative Director, Executive CD, Awwwards juror, CSSDA juror, Senior UX,
Accessibility expert, Motion designer, Frontend engineer, CRO lead, SMB owner.

### 01 · Hero (perfected this pass)
Changes: 4 flush lines → 3 tapering lines at true poster scale (fill 54% → 84–94% of
measure, sized `clamp(3rem, min(12vw, 16.5svh), 9.75rem)` so the cover self-fits ≥900px
viewports); italic *trust* leads its line; deliberate 1.1em step on the final line; forest
full stop; support column hairline-anchored bottom-right; copy tightened ("Custom websites
for local businesses — built to read as credible in the first second…").

| Dimension | Score | Note |
|---|---|---|
| Hierarchy | 9.5 | one focal point; headline → support → CTA path clean |
| Typography | 9.5 | poster scale + italic pivot + stepped last line |
| Trust | 9 | honest labels, risk-reversal; founder faces absent (Ian-gated, D-007) |
| Visual balance | 9 | bottom-left air deliberate; a minority juror will call it empty |
| Originality | 8.5 | cover format is established; novelty lives in Inspect by design (D-018) |
| Conversion | 9.5 | value prop + 20-min ask + free-concept echo above fold at ≥720px heights |
| Accessibility | 9.5 | fails open, reduced-motion static, contrast holds AA+ |
| Craftsmanship | 9.5 | verified: 84% desktop / 94% mobile measure-fill, no overflow |
| Performance | 10 | text-only LCP, self-hosted fonts, no images |
| Consistency | 10 | pure DESIGN_DNA |
| Emotional impact | 9 | quiet confidence; lands the 5-second verdict |

Verdict: PASS at this altitude. Open (Ian-gated): real founder presence in/near hero.
Shots: `docs/qa/wip/hero-desktop.png`, `hero-mobile.png`.

### 02 · Navigation (perfected this pass)
Changes: theme-aware bar — over any `data-nav-theme="dark"` band (Inspect) it flips to
void-glass with paper text and the CTA inverts to a paper pill w/ ink text (the dark-bar
CTA convention from the research canon); light glass elsewhere once scrolled; open mobile
menu forces the light treatment so the panel never mixes themes. Verified with real
Playwright scroll across all four states (top / scrolled / over-dark / below-dark),
computed colors asserted, zero console errors. (Preview-tab note: hidden-tab contexts fire
NO scroll events — scroll behavior must be QA'd via Playwright, never preview eval.)

| Dimension | Score | Note |
|---|---|---|
| Hierarchy | 9.5 | 3 links + one CTA; no competing paths |
| Typography | 9.5 | serif wordmark + small-caps label |
| Trust | 9.5 | persistent, honest CTA; "Pricing" link = transparency signal |
| Visual balance | 9.5 | |
| Originality | 9 | theme-aware flip is the kind of detail jurors catch |
| Conversion | 9.5 | CTA never disappears, inverts legibly on dark |
| Accessibility | 9.5 | aria-expanded/controls, focus-visible, ~10:1 link contrast on void |
| Craftsmanship | 9.5 | |
| Performance | 9.5 | one passive scroll listener; color/transform transitions only |
| Consistency | 10 | |
| Emotional impact | 9 | the flip moment reads as care |

Verdict: PASS. Shot: `docs/qa/wip/nav-over-dark.png`.

### 03 · Portfolio — Projects rail + Work index (perfected this pass)
Changes: killed the double card-grid (the D-015 template tell). **Projects** → full-bleed
horizontal snap rail (native scroll, never hijacked): one large art-directed concept panel
per industry — the concept big and professional (rebuilt at container-query scale with a
real hierarchy: nav / availability / headline / one action / proof strip), the dated
"before" as a small evidence footnote in the matter column ("What it replaced — and where
the calls were being lost"), 3 owner-pain fixes, honest CONCEPT pill, tnum counter +
prev/next (reduced-motion-aware). Panels align exactly to the Container edge
(`max(1.5rem, calc(50vw − 568px))`). **Work** → quiet typographic index: hairline rows,
numbered, serif titles, "● Live" in accent, one-line blurbs, whole-row link with arrow
lift. Rail (interactive) → index (quiet) = varied rhythm. Tech chips cut (owners don't
buy stacks). Shared specimen primitives extracted to `components/specimen.tsx`.
Verified: real clicks (counter 01→02→03, disabled ends), row hover, mobile swipe, tsc.

| Dimension | Score | Note |
|---|---|---|
| Hierarchy | 9.5 | one panel focal; index rows scan in one pass |
| Typography | 9.5 | serif titles vs mock-site sans — specimen contrast is deliberate |
| Trust | 9.5 | honest labels at every layer; live links = strongest proof |
| Visual balance | 9.5 | |
| Originality | 9 | concept-rail + evidence-footnote grammar is ownable |
| Conversion | 9.5 | every panel lands on "the free concept shows this for your business" |
| Accessibility | 9.5 | region + keyboard scroll, aria-live counter, reduced-motion snap |
| Craftsmanship | 9.5 | |
| Performance | 9.5 | CSS-only specimens (zero images), rAF-throttled scroll math |
| Consistency | 10 | |
| Emotional impact | 9 | the before-footnote lands the argument wordlessly |

Verdict: PASS. Shots: `docs/qa/wip/rail-v2-*.png`, `work-index*.png`, `work-mobile.png`.

### 04 · Process — Timeline (perfected this pass)
Changes: fixed a REAL bug — `StageSystem` still referenced `var(--font-fraunces)` (font
removed in D-016), silently falling back to Georgia, with stale "Fraunces/Inter" labels.
Rebuilt the System artboard from scattered-corners layout (dead middle) into a
printed-specimen spec sheet: titled header + four hairline-divided quadrants (type
specimen / palette / body rhythm / spacing scale) that fill the 16:11 frame at any
container size. Stage rail, scrub pacing, reduced-motion collapse all kept (already
strong from S03/S04).

| Dimension | Score | Note |
|---|---|---|
| Hierarchy | 9.5 | rail states (done/active/ahead) legible at a glance |
| Typography | 9 | |
| Trust | 9.5 | Demo-labeled fictional café; process transparency de-risks hiring |
| Visual balance | 9 | post-fix; sticky block breathes correctly at 900px |
| Originality | 9 | "watch it take shape" scrub carries the section |
| Conversion | 9 | revealed process = Hook-tier trust move |
| Accessibility | 9.5 | reduced-motion pins to Final, track collapses |
| Craftsmanship | 9.5 | |
| Performance | 9 | one scroll-progress subscription, opacity-only stage swaps |
| Consistency | 9.5 | café final shares the studio system honestly |
| Emotional impact | 9 | |

Verdict: PASS. Shots: `docs/qa/wip/timeline-*.png`.

### 05 · Contact — Booking (perfected this pass)
Changes: fixed a REAL bug — submit pill hovered to `bg-white` with paper text (invisible
label; dark-era relic) → now warms to accent like every CTA. Heading moved from semibold
sans to the display serif with an italic *free* beat + text-balance. Radii tightened to
the DNA controls (panels 4px, inputs 8px — was 12/16px SaaS-soft). Response-time promise
("we reply within one business day") moved BEFORE submit. Conversion wiring itself stays
Ian-gated (D-009: mailto-only until domain + form backend exist).

| Dimension | Score | Note |
|---|---|---|
| Hierarchy | 9.5 | one action; left promise / right form |
| Typography | 9.5 | serif close mirrors the cover |
| Trust | 9.5 | "no pressure, no scripts…", reply-time promise, 3 fields only |
| Visual balance | 9.5 | |
| Originality | 8.5 | a form is a form; the copy carries it |
| Conversion | 9 | structure right; real backend still Ian-gated (D-009) |
| Accessibility | 9.5 | labels, autocomplete, native validation, focus states |
| Craftsmanship | 9.5 | |
| Performance | 10 | |
| Consistency | 10 | |
| Emotional impact | 9 | |

Verdict: PASS (production conversion blocked only by D-009 externals).
Shots: `docs/qa/wip/booking-*.png`.

### 06 · Footer (perfected this pass)
Changes: fixed fake serif weights (`font-[440]`/`font-[520]` on single-weight Instrument
Serif = browser-synthesized bolding) → true 400. Added the editorial close the comment
always promised: "Umber Studio." at poster scale (13vw, green full stop) — bookending the
hero's cover type. Curly apostrophe in the closing line. Everything else kept.

| Dimension | Score | Note |
|---|---|---|
| Hierarchy | 9.5 | close line → CTA → utilities → poster close |
| Typography | 9.5 | fake weights gone; the close bookends the cover |
| Trust | 9 | "yours to keep" + visible email |
| Visual balance | 9.5 | |
| Originality | 9 | |
| Conversion | 9 | last CTA before the close |
| Accessibility | 9.5 | decorative wordmark aria-hidden |
| Craftsmanship | 9.5 | |
| Performance | 10 | |
| Consistency | 10 | |
| Emotional impact | 9.5 | the page ends the way it began — with type |

Verdict: PASS. Shots: `docs/qa/wip/footer-*.png`.

---

## S05 summary
All six directive sections (Hero → Nav → Portfolio → Process → Contact → Footer) passed
their panels this pass. Real defects found & fixed along the way: invisible-label CTA
hover (booking), stale `--font-fraunces` reference (timeline), fake serif weights
(footer), template-tell card grids (portfolio), reduced-motion gap in rail snap.
Full ritual QA (`scripts/shoot.mjs`, fixed pacing): CLEAN — zero console/page errors,
desktop + mobile + reduced-motion, all real-click interactions pass.

Panel floor across sections: 8.5 (Originality, hero + booking — accepted trade-offs:
cover format is deliberate, a form is a form). Everything else ≥9.
**The formal GYAT gate (3 blind adversarial critics ≥90, spawned fresh) is still the
step between this and deploy** — plus the D-009 conversion wiring (domain, inbox, form
backend) and Ian's pricing/name confirmations.

---

# S06 — First-principles rebuild (Fable 5, 2026-07-08)

Directive: "DESIGN A WORLD-CLASS CREATIVE STUDIO WEBSITE" — forget the current
implementation, rebuild the experience from first principles; portfolio is the hero;
chapters not sections; craft and conversion reinforce each other. Grounded in the
skeptic-gated research canon (vault, 2026-07-08) + DESIGN_DNA.md; brand direction kept
(the directive itself: the prototype "discovered the brand direction").

## Architecture — five concepts, one winner

A. **Gallery-first** — work immediately after the cover. Answers the skeptic's first
   question ("can they design?") with real, clickable proof. Strong.
B. **Take-apart spine** (incumbent) — Inspect before any work is shown. Fails the
   ladder: annotating a fictional site before credibility exists reads presumptuous.
C. **One continuous case story** — whole page follows one business. Cohesive but
   fictional-heavy, specimen fatigue, highest explain-not-demonstrate risk.
D. **Three-act film** — Act I craft (Hero → Work → Inspect), Act II your business
   (Statement pivot → Transformation → Concepts), Act III decision (Process → FAQ →
   Booking). A is act one of this.
E. **Portfolio-is-the-page** — conversion woven between massive cases. Inventory
   reality kills it: two live projects can't carry a whole page; pricing needs an
   addressable home (nav).

**Winner: D**, absorbing A (work first) and E's case treatment for the two live
projects. Every chapter now answers the next skeptic question in order: design? →
work; improve MY business? → transformation + industries; trust? → pricing/ownership;
easy? → process; next? → booking.

## 01 · Showcase (new flagship — `showcase.tsx`)
Each live project is a premium launch: folio rule (Edition 01 · sector), composed
device stage (desktop browser + phone at ~3/4 frame height, tucked lower-right, the
one shadow), identity placard (Typeface specimen / Palette chips / Scope / Measured),
purpose line, live link. Alternating composition; in-development work closes the
chapter as a quiet numbered index. Honest throughout: own projects, no borrowed
logos; "Measured — Lighthouse 92 · 100 · 100" is a real measurement (gavika).

| Dimension | Score | Note |
|---|---|---|
| Hierarchy | 9.5 | folio → stage → placard; one focal per screen |
| Typography | 9.5 | serif names at poster scale; placard = quiet tnum spec sheet |
| Trust | 10 | live clickable sites first; real measured numbers; no logos borrowed |
| Composition | 9.5 | alternating stages, asymmetric lead |
| Originality | 9 | placard-as-collectible; device stage is bespoke CSS, no stock mockups |
| Conversion | 9.5 | answers "can they design" by minute one |
| Accessibility | 9.5 | labeled links, aria-hidden specimens, focus offsets |
| Craftsmanship | 9.5 | phone proportion corrected after first shoot (was full-height) |
| Performance | 10 | pure CSS specimens, zero images |
| Consistency | 10 | shared Stage/Placard primitives reused by the rail |
| Emotional impact | 9 | Gavika's blue stage is the page's first color moment |

Verdict: PASS. Defect found by looking (not by the rig): phone frame rendered at
full desktop-frame height and covered stage content → Stage rebalanced (17% width,
10%/6% margins). Shots: docs/qa/02-work-lead.png, 02b-work-leah.png, 20b-mobile-work.png.

## 02 · Concepts rail (upgraded)
Every concept is now a complete experience: desktop + phone via the same Stage
primitive (a local owner's traffic is mostly phones — the mobile answer is now
visible, not claimed). Rail mechanics untouched (S05-proven native snap). id →
#industries (showcase owns #work).

| Dimension | Score | Note |
|---|---|---|
| Hierarchy | 9.5 | stage big, before-footnote small — magazine order kept |
| Trust | 9.5 | Concept tags + fictional names unchanged (D-007) |
| Conversion | 9.5 | phone-first proof for the phone-first buyer |
| Craftsmanship | 9 | law "Free consult" clip fixed by the same Stage rebalance |
| Consistency | 10 | one primitive everywhere |

Verdict: PASS. Shot: docs/qa/09-concepts.png.

## 03 · Statement (Act II pivot, rewritten)
"We don't design websites to be admired. / We design them to be *chosen*." — turns
the page from craft to the visitor's business in one quiet poster beat. Killed the
last fake serif weight (font-[440]). Kept centered: a single focal line is a
deliberate quiet beat, not a template tell.

Verdict: PASS (panel floor 9; Originality 9 — earns its place as the hinge of the
three-act structure). Shot: docs/qa/05-statement.png.

## 04 · Transformation (lead recomposed)
Centered SectionHeading (last one on the page) → asymmetric: title left ("The same
business. A *different* first impression."), context + device toggle right. Slider
untouched (S05-proven drag/keyboard/reduced-motion).

Verdict: PASS. Shot: docs/qa/06-transformation.png.

## 05 · Inspect (copy honesty fix)
"This is a site we built" (tension with the Concept footnote) → "This is how we
build." — stronger AND honest. Position now earns it: the visitor has just seen
real work, so the take-apart reads as generosity, not lecture.

Verdict: PASS. Shot: docs/qa/02-inspect-attention.png.

## Final quality gate (directive checklist)
- Handcrafted feel: PASS — bespoke CSS specimens, no stock, no template grids.
- Typography exceptional: PASS — two faces, true weights only, tnum figures, poster
  scale reserved for cover/close/launch names.
- One visual language: PASS — Stage/Placard/folio primitives shared across chapters.
- Motion invisible yet premium: PASS — transform/opacity only, fails open, hover
  lifts ≤4px, zero scrolljack (timeline scrub is native scroll).
- Nothing AI-generated-feeling: PASS to the panel's eye — banned list clean
  (no neon, no glass, no mono microtype, no fake weights, no cursive).
- Immersive project presentation: PASS — device stages + placards + live links.
- Conversion ladder: PASS — each chapter answers the next skeptic question in order.
- **Deploy gate: STILL CLOSED** — formal 3-blind-critic run (fresh agents, ≥90) not
  yet executed; D-009 conversion wiring (domain/inbox/form backend) still Ian-gated.

QA: tsc clean · shoot.mjs CLEAN twice (desktop 1440 / mobile 390 / reduced-motion;
real clicks: lenses ×3, slider drag, FAQ, booking fill, mobile menu) · every new
chapter eyeballed from actual captures, one real defect found and fixed that way.


---

## S07 — Blind adversarial gate (Phase 6), Round 1 — 2026-07-08

Three FRESH agents, zero session context, judging captures/live DOM only. Bar: >=90 each.

| Critic | Score | Top finding |
|---|---|---|
| Award juror (craft) | 79 | Proof layer placeholder-grade: abstract boxes inside stages; Inspect tooltips clip; identical decorative perf bars; 3 CTA strings; straight apostrophes |
| SMB skeptic + CRO (trust) | 71 | Gmail at conversion point; zero real-client proof; no visible price anchor; anonymous operator; fake review counts + EST. 2026 + vercel.app leaks |
| Rigor auditor (a11y/honesty, measured) | 78 | Timeline inactive 2.03:1; unlayered .label kills dark-band contrast (3.25:1); "redesigns are most of our work" overclaim; no Escape on menu; disclaimer 4.12:1 |

**Fix round applied (all fixable-tonight items):** real live-site screenshots into Showcase stages
(public/shots/, captured 1440/390 @2x) - clip-safe Inspect tooltips (vAlign top + cqw cap) - honest
paired old->new perf values (bars cut) - fake review counts removed (312/480) - EST. 2026 cut -
timeline inactive opacity 0.45->0.85 - .label wrapped in @layer components (cascade bug) - dark-band
label tones lifted to >=4.5:1 - Escape closes mobile menu - slider keyboard range 0..100 - slider
rests at designed 50/50 (mocks recomposed so the seam lands in whitespace) - apostrophe entities ->
typographic - one CTA string (+ deliberate first-person submit) - statement accent-dot - "redesigns
are most of our work" -> intent phrasing - Measured row dated + plain-language - price anchor at the
form ($500 per Ian's override) - identity line at the ask - "Why is the concept free?" FAQ - sticky
CTA scrim + nav opacity bump - footer tap targets.

**Ian-gated (cannot fix tonight, capped Round 1):** real domain + domain email (top SMB killer),
first real local-business client, real domains on the two live projects.


## S07 — Blind adversarial gate, Round 2 — 2026-07-09 (fresh agents, post-fix build)

| Critic | R1 | R2 | Single-change consensus |
|---|---|---|---|
| Award juror (craft) | 79 | 79 | "Purge the amateur credibility signals — domain email, real portfolio domains" |
| SMB skeptic + CRO (trust) | 71 | 71 | "Replace the Gmail + vercel.app links with a real Umber domain" |
| Rigor auditor (measured) | 78 | 79 | Systematic AA tokens (applied post-R2) |

**R2 fix round applied (same session):** controlled absolute `_next` (auditor's catch — a
relative value would strand submitters on formsubmit.co) - MiniChrome URL text to AA -
timeline de-emphasis moved from opacity-dimming to tokens that independently clear 4.5:1 -
real alt text on all four portfolio captures - artboard mocks aria-hidden - after-mock
micro-text lifted to AA - Escape returns focus to the menu toggle - tap-target floors
(footer email, hero scroll cue) - attention lens: 3 markers beside targets (was 4, on
targets) - conversion chips clip-proofed harder - FAQ terminal period - placeholders
de-inked - phone mock hidden below sm - solid analysis pins - price anchor readable at the
ask. tsc clean, shoot CLEAN, sticky verified after every batch.

**GATE VERDICT — honest ceiling (D-005 clause invoked).** The >=90 bar is NOT clearable
tonight: all three critics' top findings converge on infrastructure only Ian can buy or
earn — (1) a real domain + domain email (the single highest-leverage item, ~$12), (2) real
domains on gavika/leah (Cloudflare migration already prepped, blocked on Ian's signup),
(3) a first real local-business client with a named, verifiable outcome. Every defect a
machine could fix has been fixed across two rounds. Current honest standing ~79/71/79;
the SMB critic states plainly that with a domain email + one real client the reply
happens — those two unlocks are the entire remaining gap.
