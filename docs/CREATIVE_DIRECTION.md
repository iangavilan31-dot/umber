# UMBER STUDIO — CREATIVE DIRECTION
## Second Edition · 2026-07-08 · Thinking phase only — no code, no layouts, no files touched

This is the blueprint, not the building. It is written so a designer who has never seen
this project could build the site exactly as intended. It draws on three bodies of
evidence: (1) close study of the studios and brands named in the brief (Pentagram,
Instrument, Collins, Porto Rocha, Studio Freight/Darkroom, Dogstudio, Basic/Dept, Buck,
Fantasy, Resn, Locomotive, Obys, Koto — and the commerce/editorial canon: Apple, Aesop,
Rimowa, COS, Monocle, Kinfolk, AD, Aman-class hotels, museum sites), (2) this project's
skeptic-gated research canon (`ObsidianPKM/research/umber-agency-site-2026-07-08.md`,
5 researchers + adversarial verifier), and (3) fresh July-2026 research on trend
saturation, AI-slop tells, and SMB trust (sources at the end).

**Honesty note on method.** No one can literally catalogue 400 award sites in one
sitting. What follows is reverse-engineering of the recurring mechanics across that
canon — the patterns that survive when you strip each site's surface — cross-checked
against current-2026 sources. Every claim that came from a single source is labeled.

**Standing context this document respects.** Umber already has a constitution
(`DESIGN_DNA.md`), a decision log (D-001…D-022), and a built S06 site. This phase was
ordered to think from zero anyway. So it does: the current identity enters the ring as
one of five candidates and has to win on merit or die. (Spoiler: it survives, but not
unchanged — see §8 amendments.)

---

# 1. THE BRIEF BENEATH THE BRIEF

The target sentence is:

> "If they care this much about their own website, imagine what they'll build for mine."

Decompose it and the whole strategy falls out. The sentence requires three things at once:

1. **Evidence of care** — craft density a visitor can *feel*: optical spacing, authored
   line breaks, consistent hairlines, numbers that align. Claims don't produce this
   feeling; details do.
2. **Care legible to a civilian** — the reader is a dentist, a contractor, a managing
   partner. They cannot name kerning. But they feel order, weight, calm, and expense
   through exactly the same cues luxury print, hotels, and packaging use. The craft must
   land pre-verbally. (Design look is the single largest credibility input — 46.1% of
   credibility comments in Fogg's study — and the aesthetic verdict forms in ~50ms,
   Lindgaard 2006. Both starred in the research canon.)
3. **Transferability** — "imagine what they'll build for *mine*." The visitor must see
   their own world on the page: a dental practice, a firm, a restaurant — transformed.
   A site that only proves we can design *our* site fails this clause.

**The reader, precisely.** A 40–60-year-old owner, on a phone, mid-task, arriving from a
cold email whose exact offer was *a free homepage concept, no obligation*. Skeptical of
agencies (the industry trained them to be: lock-in contracts, hostage CMSs, hidden
pricing). They give the page one aesthetic verdict in 50ms and roughly two screenfuls of
attention (57% of viewing time above the fold, 74% in the first two screenfuls — NN/g)
before deciding whether this is worth a reply.

**The double audience problem.** The site must impress a civilian *while withstanding
designer scrutiny* — because "premium" is only credible if actual taste-holders wouldn't
laugh at it. Awwwards winners optimize for the second audience only; local-agency sites
(Hook, Wonderist) optimize for the first only. The open lane — confirmed by the
competitor audit — is both at once: **Locomotive-tier craft on a Hook-tier trust
architecture.** Nobody in the must-beat set does both. That is the position.

**What the site is NOT.** Not an AI-agency site (zero AI marketing — automation stays
invisible). Not a template. Not the gavika art-film experience. No fabricated anything:
concepts labeled concepts, estimates labeled estimates, no invented clients (FTC rule
eff. 2024-10-21 bans fake/AI testimonials; beyond legality, "sounds AI-written" is the
#1 fake-review tell at 46%, BrightLocal 2025).

---

# 2. RESEARCH ANALYSIS

## 2.1 TYPOGRAPHY — studied deeper than anything else

**Why do the best studios feel expensive?**
Strip Pentagram, Aesop, COS, Monocle, and the better SOTD winners to their mechanics and
"expensive" reduces to four moves:

1. **Violent scale contrast, nothing in between.** A 12px small-caps label sits against
   a 120px display line — a 10:1 jump with almost no intermediate sizes on screen at
   once. The *jump ratio* is the luxury signal. Corporate and template design use a full
   type ramp evenly (16, 20, 24, 32, 48…), which reads as bureaucracy. Editorial design
   uses two extremes and silence between them.
2. **One display voice, used sparingly.** Expensive sites have exactly one typographic
   "voice" allowed to speak loudly, and it speaks maybe five times on the whole page.
   Everything else whispers. Cheap sites let every section shout.
3. **Optical care at the detail layer.** Negative tracking that tightens as size grows
   (roughly −1% at 32px to −4% at 120px of em); display leading under 1.05; hanging
   punctuation on quotes; tabular figures wherever numbers stack; true alignment to a
   baseline the eye can't name but registers. This layer is invisible as a feature and
   unmistakable as a feeling — it is most of what "they care this much" *means*.
4. **Space treated as material.** Aesop's product photography is mostly the space around
   the bottle. The best studios buy whitespace deliberately and *asymmetrically* — space
   that clearly obeys an unseen grid reads as intent; equal padding everywhere reads as
   a default. "Huge fake whitespace" (empty because nothing was designed) is the
   counterfeit version and civilians can tell.

**How do they use hierarchy?**
Position, weight, and case before size. The recurring Pentagram/Porto Rocha device: a
tiny tracked-out caps label *above or beside* a huge headline — micro against macro —
creating tension that a mid-size subhead never achieves. Hierarchy on elite sites is
also *spatial*: the most important thing gets the most emptiness around it, not the
biggest font.

**How do they compose headlines?**
Line breaks are authored, never flowed. Breaks fall on phrase boundaries (sense breaks),
producing lines of unequal length that stack like a poster. Widows are treated as bugs.
An italic word appears only where it marks a real semantic pivot — a change of voice or
an emphasis a speaker would actually make — never as decoration (the random italic word
is now a recognized tell; see §3). Headlines run 8–14 words, two to three lines at
poster scale. One headline per screen: two competing headlines in one viewport is the
most common amateur tell in the study set.

**How do they balance serif and sans?**
A stable division of labor: **serif = voice and opinion** (display lines, pull quotes,
the moments where the studio speaks); **sans = machine and fact** (labels, specs,
captions, UI, numbers). The two never compete at the same optical size in the same
block — when they do, the page reads indecisive. The serif earns its keep by being rare;
sites that set body text in the display serif dilute both.

**What line lengths recur?** Prose at 45–66ch (never wider). Captions and placard text
at 25–40ch. Display lines measured in words, not characters (see above). Umber's
existing ≤66ch rule matches the canon.

**What spacing systems recur?** A 4/8px micro-grid for components; a *varying* macro
rhythm for sections (96px → 200px+), because equal section spacing is the single
strongest "template" tell. Modular but deliberately broken at emphasis moments.

**Which typography trends have become clichés — and must be avoided?**
- **Inter for everything** — now literally the fingerprint of AI-generated sites
  (multiple 2026 sources; also D-016). Same for Fraunces.
- **Playfair Display as "luxury"** — the default serif of every template and, notably,
  the top recommendation of off-the-shelf design-recommendation databases (we checked
  one: it proposed Playfair + Inter + "trust navy + premium gold." That is the exact
  kit every AI produces. Useful as a map of what to flee.)
- Gradient text; variable-font sliders as spectacle; text that scrambles/decodes;
  mono microtype labels (banned in this house independently); single words in italics
  scattered "for rhythm"; cursive/script accents; em dashes sprinkled as tone rather
  than punctuation doing work.
- The 2026-specific warning: **editorial-serif-beige itself is saturating.** Creative
  Boom's 2026 trend-fatigue list and the font-trend literature both describe the
  reaction already underway (expressive revival, "quirk," anti-design). §6 Challenge
  Round 1 addresses why Umber's direction survives this and what it must do to stay
  ahead of the AI convergence toward tasteful-editorial.

## 2.2 COMPOSITION

**How do elite studios compose pages?**
The grid is a promise made in the first viewport and kept everywhere — *felt*, not
shown. Columns, a consistent gutter, hairline rules that always land on the same lines.
Against that promise, deviation becomes a currency.

**How often do they break grids?** Rarely — two or three times per page, each break
marking the page's most important moments. A break without an established grid is just
noise; this is the difference between Obys (breaks read as authored) and the thousands
of imitators (breaks read as chaos).

**When asymmetry, when symmetry?** Asymmetry is the default energy state of editorial
design — offset headlines, uneven columns, content pushed against one rail. It creates
interest and forward motion. Symmetry is reserved for moments of *authority and
stability*: the pricing statement, the booking moment, the guarantee. This maps to a
finding worth encoding as law: **asymmetry excites, symmetry reassures — assign them by
funnel stage.** Acts that build interest compose asymmetrically; the decision act
gradually stabilizes toward center.

**How do they guide the eye?** Four devices recur: scale gradient (the eye enters at the
largest element and walks down); reading gravity (F/Z patterns respected, never fought);
directional artifacts (a rule line, an index number, a folio mark that points); and
whitespace corridors that leave the eye exactly one path. Elite pages have one focal
point per screen — always.

**How do they create rhythm and avoid repetition?** By rotating layout *archetypes* so
no skeleton repeats consecutively. The archetypes in the study set reduce to about
eight: cover, split, statement band, full-bleed plate, rail/carousel, index/table,
spec-sheet, and closing colophon. Two adjacent sections may not share an archetype, a
density, or a temperature. (Umber's DNA already encodes this as the anti-template rule;
the archetype vocabulary in §7.3 makes it operational.)

## 2.3 PACING — scrolling as filmmaking

**How often does the emotional tone change?** In the best long-scroll sites, roughly
every 1.5–2.5 viewports — the cadence of scenes, not shots. Faster feels frantic;
slower feels dead. Tone changes ride on temperature (light/dark), density (air/dense),
and voice (studio speaking / evidence speaking / client speaking).

**How often does density change?** Every section. The reliable filmic pattern:
establish wide (air) → move close (dense detail) → punctuate (a quiet band, one line) →
repeat. A dense interactive moment is always followed by a rest.

**How often does scale change?** Continuously — it is the cheapest fatigue-killer.
Poster type → specimen at device scale → small index rows → full-bleed plate. When
scale flatlines, scrolling starts to feel like reading a report.

**How do they prevent fatigue?** Besides the rotation above: front-loading (the verdict
forms in two screenfuls — everything after deepens, nothing after rescues); page-length
discipline (each additional act must earn its scroll); and *rest stops* — single-line
statement bands that let the reader breathe and re-anchor.

**The mobile clause.** The cold-email click is more likely a phone than a desktop
(mobile email-open share ~55–60% is the proxy in canon). Pacing must therefore be
budgeted in *phone viewports*: the act-one verdict (real work, clickable) within ~3
phone screens of the top; the offer visible without any scroll; every act's key beat
within its first two phone screens. Desktop poster grandeur is the amplification of a
composition that already works at 375px — never the other way around.

## 2.4 MOTION

**What makes motion feel premium?** Studying Apple, Instrument, Dogstudio, Resn, and
Active Theory side by side, the split is clean: premium motion is **narrative** — it
answers a question ("what is this made of," "how do these parts fit," "where am I
now") — while gimmick motion is **ornamental** — it answers nothing. Apple's product
pages animate *disassembly*: motion is the explanation. Instrument's motion is mostly
*state*: things respond instantly to you and settle fast. The physics layer everyone
shares: 150–300ms, ease-out custom curves, exits faster than entrances,
transform/opacity only, interruptible, input-driven. (Full motion constitution already
in canon; it stands unamended.)

**What makes it feel gimmicky?** Motion that loops for attention, moves body text,
plays on a timer the user didn't cause, or cannot be interrupted. Anything where the
user waits for the site to finish performing.

**Which animations have become clichés?** Scroll-jacking (NN/g: consistently
disorienting; also the fastest way to enrage a 50-year-old on a trackpad), text
scramble/decode, magnetic buttons, custom cursors and cursor blobs, preloader
percentage counters, infinite logo marquees, parallax on content, 3D-tilt cards,
particle fields, page-transition wipes that add 800ms to every click.

**Which interactions genuinely improve UX?** The short honest list: sticky context
(nav that knows where you are and adapts to the band beneath it); before/after sliders
(*evidence*, not decoration — and the open ground nobody in the competitor set fills);
hover/focus previews on work indexes; scroll-scrub only where scroll position maps to a
real dimension (a process timeline — position = stage); micro-acknowledgment on press
(~0.97 scale); and reduced-motion behavior that collapses to fades rather than nothing.
One spectacle allowance per page, spent in the hero, once, ≤600ms.

## 2.5 PROJECT PRESENTATION

**What separates an ordinary portfolio from an unforgettable one?** Ordinary
portfolios are inventory: a grid of flat screenshots with hover zooms, titles, and
"View project →". They prove the studio has *done things*. Unforgettable presentation
(Instrument's case pages, Collins' work stories, the best Locomotive cases) proves the
work *did something*: it opens on the client's problem in the client's language, shows
the work at generous scale in believable context (devices, environments), reveals a
glimpse of process (the human hands), and lands one hard outcome.

**How the elite actually do it, mechanically:** work shown as objects, not images —
device frames, physical mockups, in-situ photography; one project given an order of
magnitude more space than the rest (curation as confidence); numbers that are real and
dated; live links (for a skeptical audience, one click into a real shipped site
out-argues any case study).

**How should Umber present projects?** The existing grammar — **Stage** (desktop
specimen + tucked phone), **Placard** (Typeface / Palette / Scope / Measured),
**Edition numbering** (folio rule) — is validated by this study and is genuinely
uncommon; keep it as law. The analysis adds four requirements: (1) every concept shows
its *before* as an evidence footnote — the transformation is the product; (2) "Measured"
holds only real, dated numbers (gavika's Lighthouse 92·100·100 qualifies; nothing
invented, ever); (3) live work must be clickable from the stage; (4) each presented
project answers a civilian's question — "what would this look like for a business like
mine?" — which is why the concept rail is organized by *industry*, not by aesthetic.

## 2.6 CONVERSION — high-ticket local services, not SaaS

**What builds trust fastest?** In order of force, per canon + 2026 sources:
1. **Visible pricing ranges.** Hiding price reads evasive (NN/g); 65% of SMEs rate
   pricing transparency as highly impactful on trust (2025 SME study — directional,
   don't quote the number in copy). Elite-craft agencies almost never do this
   (Locomotive hides $30–50k engagements); local-trust agencies always do (Hook posts
   theirs). Doing both is the position.
2. **Real identity.** A name, a place, a reachable human, an address that matches the
   email footer. Anonymous studios read as burner operations to owners who've been
   burned.
3. **Specific, dated, verifiable proof.** One hard metric per case. Links that resolve.
   Labels on everything conceptual.
4. **Revealed process.** Fear of the unknown is the silent objection; showing the
   stages (and what the client does at each) collapses it. Educating beats pitching
   (Edelman: 73% trust thought-leadership over marketing).
5. **No lock-in, stated flat.** "You own everything. Leave anytime." — a direct attack
   on the Scorpion-class reputation that poisoned this market.

**What reduces perceived risk?** The cold email already made the offer: *a free
homepage concept, no obligation.* That is the risk-reversal centerpiece and the site
must stage it as such — repeated verbatim (message match: the visitor must smell the
same scent they clicked), with a three-step "what happens next" so the unknown is zero:
you reply → we build a free concept for your business → a 20-minute call if you like
it. Short form (≤3 fields), a response-time promise beside it (contacting a lead within
an hour ≈ 7× qualification lift, HBR — use the behavior, not the stat, in copy).

**What increases perceived expertise?** Teach one real thing on the page. The Inspect
band — taking a real specimen apart in client language (attention, conversion,
performance) — is precisely this, and it is the site's most defensible signature: it
performs expertise instead of claiming it.

**How should CTAs appear?** One per viewport. Verb + outcome, in the visitor's units:
"Get your free homepage concept" — never "Get started," never "Learn more." Quiet
confidence at the decision moments (after first proof, after process, at the close),
sticky-reachable on mobile. The final act earns symmetry and stillness: the ask sits
centered, stable, unhurried.

**What should never appear?** Countdown timers, "2 slots left," exit-intent modals,
chat widgets that pop uninvited, stock handshakes, borrowed logo walls, awards badges,
testimonial carousels with stock faces, "passionate about pixels" copy, any AI mention.
Each one converts a high-trust ask into a late-night-infomercial ask.

---

# 3. THINGS WE REFUSE TO DO

Consolidated from: the house banned list (thrice-earned), this brief's list, the
2026 AI-slop literature, award-circuit fatigue, and legal/honesty constraints. Each with
its why. This section is proposed as a permanent annex to `DESIGN_DNA.md`.

**Identity & surface**
- **Neon-cyan holo, scanlines, HUD chrome, mono microtype** — house-banned three times;
  reads sci-fi dashboard, the opposite register of trust. (Standing law.)
- **Glassmorphism, glow gradients, AI-looking blue-purple gradients** — the literal
  fingerprint of machine-generated design in 2026; fatal for a studio whose pitch is
  human craftsmanship.
- **Inter/Fraunces/Playfair as identity fonts** — the three most common template/AI
  tells. Typography is the fastest way *out* of slop and the fastest way *into* it.
- **Oversized grain overlays, decorative cursive, random italic words** — costume
  jewelry; each is a "premium" shortcut that now signals its opposite.
- **Meaningless em dashes and adjective copy** — punctuation as vibe and "exceptional
  solutions that drive meaningful results" both read as committee/AI writing. Every
  sentence must survive the question: could a metric or a noun replace this?

**Structure**
- **Centered hero + three feature cards + testimonial row + pricing table** — the
  template skeleton. Any section that could be swapped into a SaaS site unchanged is
  wrong.
- **Feature grids and startup cards** — they present a studio as software. Even-weight
  card grids under a centered heading are the single strongest template tell.
- **Framer-template layouts, "huge fake whitespace"** — emptiness without composition.
  Whitespace must be shaped (asymmetric, grid-obedient), not budgeted.

**Motion & interaction**
- **Scroll-jacking, cursor blobs/custom cursors, magnetic buttons, text
  scramble/decode, preloader counters, particles, 3D-tilt** — the Awwwards cliché
  shelf; each says "we optimized for judges, not for you," and several actively harm a
  40–60-year-old visitor's control of the page.
- **WebGL for no reason** — this audience is on phones, mid-task; GPU spectacle spends
  their battery to impress a jury they aren't on. (WebGL exists in the family — gavika
  is the art-film site; Umber is the trust site.)
- **Meaningless animation of any kind** — 2026 fatigue literature is explicit: motion
  that moves a lot while communicating nothing is read as *dishonesty*.

**Trust & honesty**
- **Fabricated testimonials, invented metrics, fake client names/faces** — FTC-illegal
  (rule eff. 2024-10-21, ~$52k/violation) and the top trust-killer even when legal.
  New studio ⇒ concepts labeled as concepts, honest "Measured" numbers only.
- **Hidden pricing** — reads evasive; the entire positioning depends on breaking this
  industry norm.
- **Borrowed logo walls / award badges** — MetaLab's logo wall tells an SMB "you can't
  afford us"; badges tell them "we perform for juries." Both repel the actual buyer.
- **Any AI mention, any "powered by" footer** — automation stays invisible; the product
  is human care.

---

# 4. FIVE DIRECTIONS

Five genuinely different answers, each built to its own logic before any ranking.
Constraints they all share: no real client photography exists yet (D-007 honesty), no
photography budget — so directions that *require* photography must say so; typography
and CSS craft are the free materials.

## Direction A — THE LEDGER (warm editorial press)
*The studio as a small fine press: paper, ink, one pigment, numbered editions.*
- **Mood:** a beautifully set book about your business. Monocle meets a letterpress
  studio.
- **Emotional feeling:** calm, warm, cared-for; "these people are meticulous and human."
- **Typography:** high-contrast editorial display serif used at poster scale, 5–6
  appearances total; neutral grotesk for all fact/label/UI matter; violent scale jumps;
  small-caps tracked labels; tabular figures in placards.
- **Composition:** asymmetric editorial grid, hairline rules as ledger lines, folio
  marks and running labels as page furniture; one dark "plate section" for rhythm.
- **Motion:** masked reveals along the grid, scroll-scrub only in the process timeline,
  one hero beat; everything else state-response.
- **Photography:** none required — specimens (CSS-built site mockups in device stages)
  ARE the imagery. Survives the zero-photo constraint natively.
- **Color:** warm paper `#f4f0e7`, warm charcoal ink `#211d18`, forest green `#3a5a41`
  as the single accent, one near-black warm band as a neutral.
- **Audience reaction:** dentist: "this feels like a nice office." Lawyer: "orderly."
  Designer: "they can set type."
- **Conversion strengths:** warmth + order = trust; placards/editions frame work as
  collectible craft; print metaphor naturally hosts spec sheets, pricing tables, and a
  colophon (self-documentation).
- **Weaknesses:** editorial-beige is saturating among *designers* (2026 fatigue lists);
  green+paper can drift "organic food co-op"; needs detail-density to avoid becoming
  the tasteful template AI is converging on.
- **References:** Aesop, Kinfolk, Monocle, Koto's quieter work, Pentagram case pages.

## Direction B — THE PRACTICE (Swiss civic modernism)
*The studio as an institution: the design consultancy that does city identity systems.*
- **Mood:** cool paper white, near-monochrome, one civic accent (cobalt or signal red).
  Vignelli/Unimark energy through a 2026 lens.
- **Emotional feeling:** authority, permanence, competence. A firm, not a boutique.
- **Typography:** a single characterful grotesk family carrying everything through
  weight and size alone; no serif; flush-left rag everywhere; brutal information
  hierarchy.
- **Composition:** strict visible 12-column logic, tables and indexes as aesthetic,
  symmetric authority moments; almost no full-bleed.
- **Motion:** nearly none — instant state changes, one fade discipline. Stillness as
  the flex.
- **Photography:** none needed.
- **Color:** white, near-black, one saturated civic accent.
- **Audience reaction:** law firms and consultants: "serious." Restaurants and dentists:
  "cold." Designers: "correct, but whose is it?"
- **Conversion strengths:** reads instantly credible to professional-services buyers;
  ages slowest of all five.
- **Weaknesses:** interchangeable — fifty studios look like this; warmth deficit for
  half the target industries; "care" reads as rigor, not love, weakening the target
  sentence; hardest to differentiate from a good template.
- **References:** Pentagram (site, not cases), Norm, Experimental Jetset lineage,
  Massimo-era institutional design.

## Direction C — THE ATELIER (dark materials / evening showroom)
*The studio as a luxury showroom after hours: dark, cinematic, hushed.*
- **Mood:** warm near-black, work glowing on dark walls, museum lighting.
- **Emotional feeling:** exclusivity, desire, gravity.
- **Typography:** elegant display serif on dark, generous tracking, thin hairlines in
  low-alpha white.
- **Composition:** full-bleed plates, centered reveals, slow rhythm, few words.
- **Motion:** slow cinematic fades (400–600ms), deliberate; the one direction where
  slower motion is on-register.
- **Photography:** REQUIRED — dark luxury runs on photographic/film texture; CSS
  specimens alone on dark read like a portfolio template. Fails the zero-photo
  constraint today.
- **Color:** warm charcoal ladder, off-white text, no gold (the gold-on-black "premium"
  kit is its own cliché).
- **Audience reaction:** architects/real-estate: "gorgeous." Dentist on a phone at
  noon: squinting, "is this a fashion label?" — and "too expensive for me" (the one
  documented risk of elite polish, answerable only by pricing on page, which fights
  the register).
- **Conversion strengths:** highest desire-per-pixel; unbeatable for a photographed
  portfolio.
- **Weaknesses:** photography-dependent (fatal now); daytime-phone legibility; the
  house already pivoted away from dark deliberately (D-012) after seeing it built;
  "imagine mine" clause suffers — a plumber cannot see their business in a fashion
  showroom.
- **References:** Aman, Rimowa's darker campaigns, Dogstudio, Active Theory (register
  only, not effects).

## Direction D — THE DRAFTING TABLE (working drawings / process as spectacle)
*The site as a live working document: measurements, annotations, layers assembling.*
- **Mood:** trace paper, construction lines, crop marks; the thrill of seeing behind
  the curtain.
- **Emotional feeling:** competence you can watch; "they'll show me exactly what I'm
  paying for."
- **Typography:** grotesk-led with drafting annotations; display moments where the
  "drawing" resolves into the finished element.
- **Composition:** the grid IS the graphic — visible, measured, annotated; sections
  assemble as the visitor scrolls.
- **Motion:** draw-in lines, dimension callouts, layer assembly — scroll-mapped
  (position = construction progress), which passes the narrative-motion test.
- **Photography:** none needed.
- **Color:** cool trace-white, graphite, one marker accent.
- **Audience reaction:** contractors/architects: instant kinship. Lawyers/dentists:
  "clever… busy." Designers: "fun, if disciplined."
- **Conversion strengths:** literalizes revealed-process (the #4 trust builder);
  inherently honest — you're showing how the sausage is made.
- **Weaknesses:** this house already built and killed its naive form — the Blueprint
  overlay read as Figma dev-mode, for developers not clients (D-017); annotation
  density fights Ian's minimal-text law and the phone budget; gimmick ceiling: the
  metaphor exhausts in one viewport and then must be maintained everywhere.
- **References:** Apple's exploded-view product pages (the honest ancestor), IDEO
  process pages, architecture-firm drawing sets.

## Direction E — MAIN STREET MODERN (the civic storefront)
*The best local-business site anyone has ever seen — played completely straight.*
- **Mood:** daylight, human, generous; a great neighborhood storefront.
- **Emotional feeling:** "these are my people, and they're good."
- **Typography:** big friendly humanist type, plainspoken headlines in the customer's
  units ("More booked appointments. That's the website's job.")
- **Composition:** simple, wide, honest blocks; comfortable symmetry; nothing tricky.
- **Motion:** minimal, functional.
- **Photography:** REQUIRED — real faces, real storefronts, real hands. The direction
  IS the photography. Fails the constraint today (and the founder-photo question is an
  open owner decision).
- **Color:** warm white + one confident hue + real-photo color.
- **Audience reaction:** highest immediate comfort for dentists/restaurants ("finally,
  someone normal"). Designers: "nice, not special." The target sentence collapses —
  nothing here makes anyone *imagine* what Umber would build, because the bar shown is
  reachable by good templates.
- **Conversion strengths:** lowest friction, best message-match with cold email
  plainness; Wonderist/Hook proven.
- **Weaknesses:** prestige ceiling — it wins trust but never awe; the "craft halo" that
  justifies premium pricing never forms; most dependent on assets that don't exist.
- **References:** Hook Agency (structure), Wonderist (client-unit framing), the best
  regional credit-union rebrands.

## Ranking

Scored against the three clauses of the target sentence + conversion architecture fit +
the honesty/asset constraints + longevity:

| | Care visible to civilians | Survives designer scrutiny | "Imagine mine" | Conversion fit | Buildable honestly today | Ages well |
|---|---|---|---|---|---|---|
| **A Ledger** | ★★★★★ | ★★★★ | ★★★★ | ★★★★★ | ★★★★★ | ★★★★ |
| **B Practice** | ★★★ | ★★★★ | ★★ | ★★★ | ★★★★★ | ★★★★★ |
| **C Atelier** | ★★★★ | ★★★★★ | ★★ | ★★ | ★ | ★★★ |
| **D Drafting** | ★★★★ | ★★★ | ★★★ | ★★★★ | ★★★ | ★★ |
| **E Main Street** | ★★★ | ★★ | ★★★★★ | ★★★★★ | ★ | ★★★ |

**1st — A, The Ledger.** The only direction that is simultaneously photography-
independent, honesty-compatible, warm enough for main street, and craft-dense enough to
generate the "care" verdict in both audiences. **2nd — E** on conversion truth, killed
by assets and ceiling. **3rd — B**, credible but anonymous. **4th — D**, a flavor, not
an identity (proven by this project's own history). **5th — C**, the right direction
for a different studio with a photographer.

**The synthesis rule (what the losers donate):** E donates its copy voice — plainspoken,
client-unit, zero adjectives. B donates civic symmetry for the decision act. D donates
its annotation energy, *quarantined* in exactly two places (the Inspect plate and the
process spec-sheet — which is where the current build already keeps it). C donates one
dark band as a rhythm neutral (already law). A absorbs all four without losing itself —
the final test of a right answer.

---

# 5. CHALLENGE ROUNDS — arguing against the winner

**Round 1 — "You are rebuilding the beige internet."**
*The hostile CD says:* warm paper + editorial serif is the 2025–26 designer default;
worse, AI generators are converging on exactly this tasteful-editorial register next.
In 18 months The Ledger looks like every Framer template with a serif.
*The honest answer:* half right. The palette and the serif are NOT the identity and
were never defensible as one. Two things are defensible: (1) **the audience** — trend
fatigue lives on design Twitter, not in dental practices; a 50-year-old owner has
fatigue for corporate-blue templates, not for print warmth; (2) **specificity** —
sameness is a detail-density problem, not a palette problem. No template has folio
editions, identity placards with real measured numbers, a before-footnote evidence
system, or an Inspect plate. AI slop is recognizable precisely because its detail layer
is generic; the counter-strategy is a detail layer that could only belong to this
studio.
*The improvement extracted:* push the print-object metaphor from "aesthetic" to
**artifact**. Add true page furniture: running labels, folio marks, and — the new
signature — a **colophon**: the footer documents the site itself (what it's set in, its
own measured Lighthouse/CWV numbers, dated). "The site is the portfolio" becomes
literal: the studio publishes its own spec sheet. Self-referential proof no template
ships and AI wouldn't dare (it would have to print real numbers).

**Round 2 — "Green + paper reads farm-to-table, not law firm."**
*The hostile CD says:* the pigment story is cute; the register risk is granola.
*The honest answer:* the risk is real if green is used as a theme. It must be used as a
**signal**: live-site dots, link states, the single CTA hover — never washes, never
backgrounds, never illustration fills. Ink carries authority; green means "alive/go."
Measured: ~5% of any viewport's pixels, maximum.
*The improvement extracted:* accent discipline written as a hard rule (§7.2), plus the
charcoal-first CTA staying law (charcoal pill, warms to green on hover — the accent is
the *response*, not the resting state).

**Round 3 — "A dentist on a phone doesn't scroll your three acts."**
*The hostile CD says:* poster heroes are desktop vanity; the 5-second verdict happens
on a 375px screen with the thumb hovering over "back."
*The honest answer:* the 50ms verdict is aesthetic and survives any viewport — but
comprehension and the offer must land without a scroll. The poster hero must carry, in
plain words, who this is for and what the deal is.
*The improvement extracted:* a **phone-first pacing budget** (§7.4): offer visible
pre-scroll; real clickable work within ~3 phone screens; every act's key beat inside
its first two phone screens; sticky mobile CTA from Act II onward. Desktop grandeur is
an amplification, never a precondition.

**Round 4 — "The dark Inspect plate breaks your print metaphor."**
*The hostile CD says:* paper-paper-paper-BLACK is incoherent.
*The honest answer:* wrong — it's the *plate section*. Fine print books and magazines
have always carried a dark photographic signature (the gravure section, the gallery
insert). Naming it that way resolves the metaphor and disciplines the design: the dark
band is where work is examined under museum light, once, and nothing else on the site
is dark.
*No change; vocabulary sharpened.*

**Round 5 — final pass: "What still worries you?"**
That craft delays the offer. The Ledger loves itself; every additional beautiful
section is a tax on a busy visitor. Standing rule from this round: **every section must
either prove care or advance the decision — any section doing neither dies**, no matter
how well-set. (This re-ratifies D-018's cuts and guards the future.)

---

# 6. BLIND REVIEW — twelve independent verdicts

Each reviewer saw §7's direction alone, no other reviews. Substantive criticism was
required.

**Executive Creative Director.** Direction is right and the synthesis rule is the best
thinking in the doc. Warning: the studio conceit (editions, colophon, plates) must
never outrank the offer. If a stranger can't say "free homepage concept, no obligation"
after 10 seconds, the conceit has won and the site has lost. Enforce Round 5's law.

**Pentagram partner.** Type-led is correct and the two-voice division is disciplined.
Two flags: (1) the display serif is a free Google font — at 7rem its limited optical
range will show; compensate with hand-authored line breaks, per-headline tracking, and
restraint in count, or the poster moments read "template doing its best." (2) The grid
must be *felt* everywhere and *shown* once (the Inspect plate is the natural reveal).

**Apple design lead.** Motion constitution is sound. Non-negotiables: the process
timeline must never hold scroll hostage — scrub must map 1:1 to scroll position with
zero hijack, and every animated state must settle instantly on input. Reduced-motion
must be a first-class composition, not a disabled one.

**Awwwards judge.** Quiet-luxury editorial is a crowded lane; execution alone gets a
nominee, not SOTD. The jury-fresh element here is **Inspect** — an annotated, honest
teardown of real work in client language is genuinely uncommon. Push it to
signature-grade and lead with it in the submission. The finishing layer (hanging
punctuation, optical alignment, tabular figures) is what separates winners; it's
specified, now it must actually ship.

**CSSDA judge.** Technical excellence risks: font-loading CLS at poster scale
(self-host, `size-adjust` fallback metrics, preload the display face); before/after
slider needs full keyboard + touch parity; the horizontal rail must degrade to native
scroll with visible affordance; print stylesheet would be a thematically perfect flex.

**Brand strategist.** The pigment story (umber = earth, paper + ink + one green) is
coherent and ownable. The gap is positioning voice: the site currently sells *craft*
(our input); the buyer buys *status transformation* (their outcome — "my business will
look like the best one on the block"). Reframe headline matter to the outcome register;
keep craft as the evidence layer, not the promise.

**Typography expert.** Specific checks: display leading below 1.0 will collide
ascenders/descenders in mixed case at multi-line poster scale — floor at 0.98 and test
with real headlines; the sans has no true small caps, so tracked uppercase at 0.14–0.18em
is the honest substitute (consistent, never letter-spaced lowercase); tabular figures
(`tnum`) in every placard and price; hanging punctuation on pull quotes; check the
serif's italic at small sizes — it's a display italic, don't run it under ~24px.

**Small business owner (dentist, 52).** "It's handsome. But: I don't know what an
'Edition' is. I want to see a dental office site, what it costs, how long it takes, and
who I'm dealing with — a name and a way to reach a person. If I can't find a price I
assume I can't afford you. If there's no person I assume offshore." Verdict: keep the
industry-labeled concepts front and center, price ranges findable in one scroll
gesture, a human identity block, and translate folio language ("Edition 01") with a
plain subtitle.

**Marketing director.** Message match is everything for cold traffic: the email's exact
promise must be the hero's exact words. Per-industry landing variants (same site, one
swapped hero line + concept order) are the highest-ROI future move — architecture
should not preclude them. Footer needs the real business identity CAN-SPAM expects;
the email and site must share a from-domain story.

**Conversion specialist.** Form ≤3 fields, response-time promise adjacent, "what
happens next" in three steps at the ask. Pricing ranges must appear *before* the final
ask, not only in FAQ. Sticky mobile CTA from mid-page. The free-concept offer is
strong enough to be the only CTA — don't dilute with "or just say hi" secondary asks in
the same viewport.

**Accessibility expert.** Ink on paper ≈ 14:1 — excellent. Green `#3a5a41` on paper
≈ 6.8:1 — passes AA for all text, short of AAA; fine for UI/large, verify it on the
stone bands where it will dip. Muted label ink must clear 4.5:1 on every surface it
touches, including stone. Focus rings must flip color on the dark plate. The slider and
rail need keyboard operation and visible focus; `prefers-reduced-motion` collapses
scrub to stepped states. (Low contrast is the #1 failure on 83.9% of the top million
pages — WebAIM 2026; being the studio that measurably doesn't fail is on-brand proof.)

**Frontend architect.** Type-led means the LCP element is text — protect it: self-hosted
fonts, preloaded display face, no render-blocking spectacle. Budgets: JS ≤150KB gz,
LCP <1.8s on 4G, CLS ~0. Scroll-scrub on transform/opacity only; test one low-end
Android. The site must remain statically exportable (the household is mid-migration to
static hosting — no server-dependent features in the direction). The colophon's "own
numbers" must be *measured in CI*, or it will drift into a lie, which would be the most
ironic possible failure.

## Review synthesis → binding revisions

Recurring across independent reviews: **(1)** outcome-first positioning voice (strategist,
owner, marketing) — craft is evidence, status transformation is the promise; **(2)**
message-match hero with the offer verbatim + audience named + price findable in one
gesture (owner, marketing, conversion); **(3)** a real human identity block — name,
place, reachable person (owner, a11y-of-trust; *how* founder-forward to go is an owner
decision, flagged §8); **(4)** typographic finishing as shippable spec, not vibes
(Pentagram, typography, Awwwards, CSSDA); **(5)** Inspect elevated to THE signature and
submission lead (Awwwards, EDC); **(6)** measured-in-CI colophon or no colophon
(architect); **(7)** plain-language subtitles wherever folio vocabulary appears (owner).
All seven are incorporated below.

---

# 7. THE DIRECTION — "EDITORIAL ENGINEERING, SECOND EDITION"

*(The name honors D-015, where this house first coined the register. This section is
the buildable blueprint; a designer with only this document should reach the same
site.)*

## 7.0 Positioning & voice
- **Promise (outcome register):** your business, looking like the best one in town.
  The site's own perfection is the proof, never the point.
- **Offer, verbatim, everywhere it matters:** *a free homepage concept for your
  business — no obligation.* Identical wording to the cold email.
- **Voice:** plainspoken confidence in the client's units (patients, cases, tables,
  calls — not "experiences"). Zero self-adjectives a metric could replace. Short
  sentences. No em-dash garnish. Serif speaks (few words, large); sans informs.
- **Honesty laws (unchanged, absolute):** concepts labeled, estimates labeled, real
  numbers only, no invented humans, no AI mentions.

## 7.1 Identity system
- **Palette & roles:** paper `#f4f0e7` (canvas) · stone surface ladder ×3 · ink
  `#211d18` (authority, text, primary CTA resting state) · forest `#3a5a41` +
  `#4a7052` (SIGNAL ONLY: live-dots, links, focus, CTA hover — ≤5% of any viewport;
  never washes/backgrounds/fills) · one warm near-black `#17140f` band, used once
  (the Plate) · status red/green only inside the Performance lens.
- **Type:** Instrument Serif = voice (display only, ≥2.2rem, ≤6 appearances/page,
  authored line breaks, leading 0.98–1.05, tracking −1%…−4% scaling with size, italic
  never below 24px). Instrument Sans = fact (body 1.0625–1.25rem/1.6, labels tracked
  uppercase 0.14–0.18em, `tnum` on all figures). Prose ≤66ch. Finishing layer is
  SPEC: hanging punctuation on quotes, optical alignment at poster scale, self-hosted
  + preloaded display face + `size-adjust` fallback.
- **Page furniture (the artifact layer):** running section labels, folio marks,
  edition numbering *with plain-language subtitles*, and the **Colophon** footer — the
  site's own spec sheet: typefaces, measured Lighthouse/CWV numbers (CI-measured,
  dated, or omitted), "designed and built by Umber Studio" with real identity.
- **Surfaces:** hairlines at ink-10%; radius 4px cards / 10px frames / pills only for
  buttons; one soft shadow page-wide (the phone in a Stage carries it).

## 7.2 Layout archetypes (rotation law: no archetype, density, or temperature repeats consecutively)
**Cover** (poster hero) · **Plate** (the one dark band — museum examination) ·
**Statement** (one-line rest) · **Stage** (device specimen + placard) · **Rail**
(native-scroll industry concepts) · **Index** (typographic rows) · **Spec sheet**
(process/pricing tables, tabular figures) · **Ledger close** (symmetric booking +
colophon). Asymmetric composition is the default; symmetry is *earned* by the decision
act (Act III stabilizes toward center — excitement first, reassurance last).

## 7.3 The pacing score (three acts, unchanged from D-021, now with budgets)
- **ACT I — CRAFT (verdict):** Cover → Showcase (real, clickable work with placards) →
  Plate (Inspect). Phone budget: offer visible pre-scroll; clickable real work within
  3 phone screens.
- **ACT II — YOUR BUSINESS (transfer):** Statement pivot → Transformation
  (before/after slider = evidence interaction) → industry concept Rail. Every element
  answers "imagine mine."
- **ACT III — DECISION (reassurance):** Process spec-sheet → pricing ranges (before
  the ask, not only FAQ) → Booking (3 fields max, response promise, what-happens-next
  ×3) → Colophon. Sticky mobile CTA from Act II. Emotional cadence target: tone or
  temperature changes every ~2 viewports; a rest after every dense/interactive beat.

## 7.4 Motion constitution (inherited from canon, binding)
150–300ms ease-out; exits faster; transform/opacity only; reveals on containers only,
once, ≤3 per stagger group; zero scroll-jacking; scrub only where position = a real
dimension (Timeline), interruptible, settles instantly; one hero spectacle ≤600ms,
once; reduced-motion is a designed composition (stepped states + fades); frequency
kills motion — nothing animates twice.

## 7.5 Project presentation grammar (law)
Stage (desktop + phone at ¾ height, lower-right) + Placard (Typeface / Palette / Scope /
Measured — real dated numbers only) + Edition folio line + *before-footnote* on every
concept + live links on real work. Concepts organized by industry, presented desktop +
phone. One project gets an order of magnitude more room than the rest.

## 7.6 Conversion architecture
Hero: audience named + offer verbatim + booking reachable without scroll. Trust ladder
in page order: real work → revealed teardown (Inspect) → transformation evidence →
process → **visible pricing ranges** → no-lock-in guarantee ("you own everything,
leave anytime") → tiny ask. Identity block with a real name, place, and reachable
human. One CTA per viewport: "Get your free homepage concept." Never: urgency
theater, chat popups, logo walls, badges, secondary asks diluting the primary.

## 7.7 Signature moves, ranked
1. **Inspect — the Plate.** The teardown of real work in client language (attention,
   conversion, performance). The award submission leads with it; the buyer learns from
   it. Push: it examines a *real Umber build*, annotations answer "why this converts."
2. **The Colophon.** The site publishes its own measured spec sheet — self-referential
   proof of the entire premise. CI-measured or cut.
3. **The Edition system.** Folio-numbered work with placards — collectible presentation
   no template ships (always with plain subtitles).
4. **Before-footnotes.** Every concept carries its "before" as quiet evidence — the
   transformation is the product.

## 7.8 Acceptance criteria (how a different designer knows they hit it)
Craft: passes the §2.1 finishing checklist; no two adjacent sections share archetype/
density/temperature; one focal point per screen; ≤6 serif appearances. A11y: every
text/surface pair ≥4.5:1 (labels included, on stone too), focus visible on Plate,
keyboard-complete slider/rail, reduced-motion designed. Performance: LCP <1.8s/4G,
CLS ≈0, JS ≤150KB gz, static-exportable. Conversion: offer verbatim pre-scroll; price
findable in one gesture from anywhere; 3-field form + response promise + next-steps.
Honesty: zero unlabeled concepts, zero invented numbers, colophon numbers CI-dated.
Gate: survives the standing four-person panel (CD / juror / conversion lead / skeptical
owner) at ≥9.5, then the 3 blind adversarial critics ≥90 — unchanged.

---

# 8. AMENDMENTS PROPOSED TO `DESIGN_DNA.md` (not applied — implementation phase decides)

1. **Accent discipline law** — green is a signal, never a theme (≤5% viewport, roles
   enumerated). *(Round 2)*
2. **Symmetry law** — asymmetry default, symmetry earned by Act III decision moments.
   *(§2.2 finding)*
3. **Phone-first pacing budget** — offer pre-scroll, real work ≤3 phone screens, act
   beats ≤2 phone screens, sticky CTA from Act II. *(Round 3)*
4. **The Colophon** — new signature; CI-measured numbers or omit. *(Round 1 + architect)*
5. **Positioning voice** — outcome register (status transformation) in headline matter;
   craft as evidence layer. *(Blind review synthesis)*
6. **Typographic finishing layer** — hanging punctuation, tabular figures, authored
   breaks, size-adjust fallbacks, italic floor: now spec, not taste. *(Four reviewers)*
7. **Refuse-list annex** — §3 of this document, adopted verbatim.
8. **Vocabulary** — the dark band is officially the *Plate section* (print metaphor
   resolved); folio terms always carry plain subtitles.

**Open owner decisions (Ian):** (a) how founder-forward the identity block goes —
studio-voice with real name/contact vs. personal-brand-forward; the trust research
demands a reachable human either way; (b) pricing range confirmation (D-010 stands);
(c) domain/inbox/form backend (D-009 stands — still the #1 blocker to live).

## Reality check vs. the built S06 site (one paragraph, so this document stays honest)
The exercise re-ratifies the built direction: three-act arc (D-021), Stage/Placard
system (D-022), Inspect (D-017), the palette and type system (D-012/D-016) all survived
five-direction competition and hostile review on merit. What implementation must add,
in rough priority: message-match hero wording + pre-scroll offer, pricing before the
ask, the identity block, accent audit against the new ≤5% law, the finishing layer
(hanging punctuation/tnum/size-adjust), the Colophon (CI-measured), plain subtitles on
folio vocabulary, and the phone pacing audit. Nothing built needs demolition. The next
build session should treat §7 as the master spec and §8 as the DNA patch list.

---

# SOURCES

**Project canon:** `ObsidianPKM/research/umber-agency-site-2026-07-08.md` (skeptic-gated;
Fogg 2003, Lindgaard 2006, NN/g corpus, HBR 2011, FTC 2024 rule, BrightLocal 2025/26,
Klaviyo 2025, WebAIM Million 2026, Emil Kowalski, Rauno Freiberg, Vercel/Resend/Linear
first-party design docs) · `DESIGN_DNA.md` · `DECISIONS.md` D-001…D-022.

**Fresh (2026-07-08):**
[Creative Boom — 10 trends creatives are so over in 2026](https://www.creativeboom.com/insight/10-trends-creatives-are-so-over-in-2026/) ·
[Wix — Web design trends 2026](https://www.wix.com/blog/web-design-trends) ·
[Figma — Top web design trends 2026](https://www.figma.com/resource-library/web-design-trends/) ·
[Envato — Font trends 2026](https://elements.envato.com/learn/font-trends) ·
[Creative Bloq — Typography trends 2026](https://www.creativebloq.com/design/fonts-typography/breaking-rules-and-bringing-joy-top-typography-trends-for-2026) ·
[925 Studios — AI slop web design guide 2026](https://www.925studios.co/blog/ai-slop-web-design-guide) ·
[aiproductivity.ai — How to spot an AI slop website](https://aiproductivity.ai/news/how-to-spot-ai-slop-websites/) ·
[PricingLink — Pricing transparency & client trust 2025](https://pricinglink.com/blog/2025-post/transparency-in-pricing-building-client-trust-2025/) ·
[RankTruth — Agency Transparency Index 2025](https://www.rank-truth.com/transparency-index) ·
[Awwwards — Typography-heavy design](https://www.awwwards.com/typography-heavy-design.html).

*Single-source or vendor figures are marked directional in-text and must not appear in site copy.*
