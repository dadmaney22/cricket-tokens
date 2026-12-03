# Total Cricket, design system

**Total Cricket: Management Simulator** is a deterministic, statistically calibrated cricket management game for the
desktop. The player manages a national side or a club through a career while a ball-by-ball engine resolves the cricket
itself from a full spatial and physical model: Football Manager's depth, applied properly to cricket.

The manager decides squad selection, the XI, bowling changes, field settings, batting order and declarations on match
day, and contracts, training, recruitment, the press and the dressing room off it. **The manager never plays a shot.**
That boundary is enforced in the game's code (`IMatchController`) and every screen must reinforce it.

This system is the game's interface: its tokens, its 117 components and the rules that hold them together. **It is the
source of truth** for every screen (the owner's decision, 2026-10-23); the game's repository mirrors it, file for file,
in `docs/design/system`, and changes are made here first.

- **Platform:** Windows desktop, keyboard and mouse. The interface is being rebuilt in React from this kit's own
  components, in a WebView2 window hosted by the .NET game (X-35), replacing the Avalonia views. No mobile, no touch.
- **Dark only** (decision 10, 2026-11-16). The light values still in `tokens.json` are not designed, not checked and not
  shipped; they leave in a later clean-up.
- **Design floor:** 1280 × 720 logical, a 1080p laptop at 150% Windows scaling. Above it, **extra space buys more data,
  not bigger data.**
- **Sessions run long.** Legibility under hours of dense numeric data outranks a strong first five minutes.
- **The name is Total Cricket** (2026-11-03), **TC** for short. The brand is **the seam**: a cricket ball is two halves
  of leather stitched together, and so is the wordmark.

## Brand

**The idea: the name in two halves, stitched like the ball.** The wordmark is Barlow Condensed 700
(`--font-display`), cut horizontally through the x-height, the halves parted, and the gap stitched in
`--accent`: a ridge line with a row of slanted stitches either side, the way a ball's quarter seam
reads. The mark is the ball itself: a disc in `--accent`, the seam drawn in `--text-on-accent`,
turned 24°.

- **The accent is spent on the seam and the ball, nowhere else in the brand.** No gradient, no glow,
  no second colour.
- **Sizes.** 64 px and up: ridge and stitches. 32 px and below: the ridge only, thickened, because
  stitches under a pixel wide read as noise. The 16 px icon is the ridge-only ball.
- **Never in a tile.** It is a ball, and it sits on the ground as one: no rounded square behind it.
- **Never retyped.** The wordmark is drawn, not typed: never set "Total Cricket" in another face as
  a logo, and never show it stitch-less above 32 px tall. In running text and the window title, the
  name is ordinary text.
- **The seam rule.** The same stitched line, at half opacity, kept for the splash and the store only.
  It was tried along the header band's foot and taken out the same day (the user: it was doing too
  much). It is never a divider; `Divider` stays plain.
- **Names.** *Total Cricket: Management Simulator* on the store, the installer and the splash;
  *Total Cricket* as the wordmark, the window title and in prose; *TC* in the icon and the save
  extension, never alone where a stranger meets the game first.
- **Assets** (group *Brand*): `total-cricket-mark.svg` (stitched, dark), `total-cricket-mark-small.svg`
  (ridge only, for 32 px and below), `total-cricket-mark-light.svg` (stitched, for a light ground outside the
  game). The kit draws the same geometry itself (BrandMark, the Wordmark card), so these are for the icon, the
  store and anything outside the interface.

## Where it came from

Built in October 2026 from the game's own repository (`DESIGN.md`, `PRODUCT.md`, the P1-04 visual language and its
HTML mockups, the voice framework in the Hub's copy), then moved to the **bold** concept: four screens drawn by the
owner (Hub, Match day, Player profile, Squad selection) with their own stylesheet and icon sprite. **Where this README
and the concept disagree, the concept wins.** Five Football Manager screenshots were used for data density and nothing
else: none of its chrome, colour or badge language was copied. Since then every screen has been designed on this
system, and every part it lacked was added here first.

What the bold direction changed:

| | Before | Now |
|---|---|---|
| **Accent** | Teal `#32BABE` | **Mint `#3DDC97`**, ink `#04140C` |
| **Dark surfaces** | Cool near-neutral ramp | Canvas `#080C10`; panels `#10171D` / `#162029` / `#1C2832`; lines `#1F2C36` / `#2B3B47` |
| **Display type** | Anton 400 | **Barlow Condensed 700**, mixed case. Inter for all data |
| **Radii** | 3 / 5 / 8 | **4 / 5 to 7 / 10, and circles.** Tags and pills are 4px, not capsules |
| **Team identity** | A solid 18% tint on the band and rail | **One directional gradient**, in seven places only (*Colour*, below) |
| **Imagery** | None | **Allowed**: cut-out player photos, 52px circular photos with a 2px team ring, roundels (never crests) |
| **Icons** | The drawn glyph marks only | The glyph marks **plus a 24px line icon set** (1.7px stroke, round caps) |
| **Attributes** | Bars with a certainty band | **Graded numbers** for technical and physical, **ranges** for mental and hidden, **stars** for potential |
| **Grades** | Tinted capsules | **Solid pills g1 to g4**, at most three encoded columns per table |

What did not change: the voice and content rules, sentence case, no emoji, no exclamation marks, the Okabe-Ito ball
key, the gold focus ring `#E3B341`, linear 80 / 140 / 220ms colour-only motion, shadow and blur only as tokens (see Elevation), semantic
colour never alone, the 4px spacing scale and the 1280 × 720 floor.

---

# CONTENT FUNDAMENTALS

The voice already exists in the codebase and is largely correct. It is worth defending,
because the risk is not that it is bad — it is that thirty-one features written at
different times drift apart.

> "Keep the old ball and the reverse swing."
> "Make them bat again now."
> "Five days. The long game, and where a career is judged."
> "Declaration signalled. It takes effect at the end of the over."
> "No bowling in the last thirty days."

### It speaks cricket, and assumes you do

Follow-on, declaration, nightwatchman, reverse swing, a bunsen, off the mark, a five-for.
**No glossary, no explanatory parenthesis, no tooltip defining "maiden".**

But not jargon from *this codebase*. "Standing", "evidence weight", "confidence layer"
and `FastMediumBowler` are the model's words, not the sport's. **If a supporter would not
say it in a pub, it does not go on screen.**

- ✓ "No bowling in the last thirty days."
- ✗ "Workload metric: 0.00 rolling overs."

### It states; it does not sell

Flat declaratives. **No exclamation marks anywhere in the product.** No "Great!", no
"Oops!", no "Success!". The facts of a cricket match are interesting on their own.

- ✓ "England won by four wickets."
- ✗ "Brilliant win! 🏏 England take the series lead!"

### It reports like a scorer, advises like an assistant

Two registers, and the product must know which it is in.

- **Scorer** — what happened. No adjectives, no opinion. "Surrey 412 all out. Pope 147."
- **Assistant** — what it means for you, offered when you must decide. "Your XI for
  Thursday has a gap in the attack."

**Never a third register.** The product does not have feelings about your cricket, does
not congratulate you on your own decisions, and does not commiserate.

### It never speaks for the manager

- ✓ "The panel would pick an unchanged side."
- ✗ "You'll want to reconsider your attack."

### It is honest about what it does not know

- ✓ "Pace 14–17" *(an opinion)*
- ✓ "412 runs at 47.8" *(a record)*
- ✗ "Pace 15.5" *(false precision — the manager cannot know this)*

### Casing, person, emoji

- **Sentence case** for everything a person reads. `UPPER CASE` only for the letter-spaced
  micro label above a figure, and for column heads.
- **"You" and "your"** — the manager is a character, so "your XI", "nothing needs you".
- **No emoji, ever.** Not in the product, not in this system.
- Buttons are **verb-first**, and name the consequence: "Leave and lose the match",
  never "OK". Match the button's gravity to the action's.

### Numbers keep one convention

Scores `247-4`, `412 all out` · overs `61.2` · averages, strike rates and economies to
two decimals · dates `Thu 21 May` in flowing text, `21 May 2026` where the year matters ·
ranges for an opinion `14–17`, **with an en dash**.

### Tone moves with the context, voice does not

| Context | Tone | The test |
|---|---|---|
| Advancing time | Neutral, brief | Would a scoreboard say it? |
| A stop that blocks | Serious, precise, offers a default | Does it say what happens if I do nothing? |
| Empty state | Calm, never apologetic | Does it treat empty as normal, not as failure? |
| Destructive confirmation | Blunt. Name the loss | Would I understand the cost without reading twice? |
| A result | Scorer's register, flat | Do the facts carry it without help? |

### Two standing rules

**A badge counts decisions outstanding, never events that occurred.** A rail group
heading sums its children. Tier-3 notices never badge.

**No completion meters, ever.** No "season readiness", no "squad completeness", no
profile-completion percentage.

---

# VISUAL FOUNDATIONS

### The world

**An instrument, at a ground, at night, with the lights up.** Still the row of screens behind a commentary
box. The bold direction adds broadcast colour (a mint accent, a team wash, photographs) without turning it
into a sports website. Two failure modes still hold:

| Must not read as | The tell |
|---|---|
| A phone app | Large radii, oversized rows, padding as the main gesture |
| A spreadsheet | Every figure the same weight, gridlines everywhere, nothing leading the eye |

The gradient is allowed in exactly seven places (below). A hero section with a gradient, or a gradient on a
button, would be the marketing-website failure.

### Colour

**The accent is mint, `#3DDC97`**, with dark ink `#04140C` on it (**10.7:1**, re-measured; the figure is written
beside the token). It is the current selection and the primary action, and it is judged at the largest area it
will ever cover, which is the Continue button. Hover is `#6BE8B2`, the subtle fill is mint at 13%, the accent
border is mint at 45%.

**The focus ring is warm gold** (`#E3B341`), kept deliberately the accent's opposite in temperature. Focused and
selected regularly occur together, so a ring in the accent would make "where am I" unanswerable exactly when a
keyboard user needs it.

**Semantic colour is reserved, and never alone.** Warning `#FF8A3D`, negative `#FF5D6C`, info `#6AB0FF`, positive
(the mint). Every use pairs the colour with a word, a glyph or a sign. Gold `#E3B341` is the rating star and the
focus ring only.

**Dark surfaces:** canvas `#080C10`, panel `#10171D`, raised `#162029`, overlay `#1C2832`. Lines `#1F2C36` and
`#2B3B47`. Text `#EAF0F4`, `#AAB7C1`, `#74838F`. **Sunken equals canvas** in the concept, so it no longer steps.

**Grades** are solid fills with the number inside: g1 mint, g2 lime `#C9E265`, g3 olive `#6E7B57`, g4 the overlay
neutral with secondary text. The form-strip squares are a separate scale (g3 `#7F8A5E`, and the bottom step is red).

**Team colours are fills for roundels and washes**, never a second accent. PAK `#0E7A45`, ENG `#1E3D8F`, and
the others in the colour tokens. A roundel carries a coloured ring for SA, NZ, SL, BAN, IRE, ZIM and AFG.

**The team tint is a gradient, in seven places only:** the header band, the profile hero, the score band, a
player-card head, and three that carry the profile hero's wash for a side rather than a player: the CareerCard and
the JobOffer's hero (the user, U1, 2026-11-03), and a side's own page, the head of the team detail screen (the
user, U5's B2, 2026-11-03). Each is one direction (left to right), the team colour at 28 to 42% fading to clear or to the
panel. Nothing else takes it.

**The ball key is Okabe-Ito**, six colours, one per ball of an over. They carry no meaning in themselves.

**The length bands changed.** They are drawn over the pitch surface as white 45% (yorker), white 30% (full), mint
50% (good) and dark 18% (short), as in the concept. They are **no longer ordered by lightness**, so the band name
is written on the drawing and its count is printed as a number.

**Contrast is measured, not estimated**, and the ratio is written beside every colour token. **Four source pairs
miss 4.5:1 and are flagged in their token notes, not changed:** text-muted and text-faint on the raised and
overlay surfaces, and grade-low-text on g3 (4.1:1). They are the concept's own colours.

### Type

**Barlow Condensed 700** for display: screen titles (34), names (20), scores (40 and 24), figures (30), nav (22),
panel titles (19), mini titles (17). **Mixed case, never tracked, never below 17px**, and always on a line of
1.15 (`--line-display`): a line equal to the size clips the face's descenders, the g of *Bowling*.

**Inter** for every figure and every word of data. Tabular and lining numerals are set explicitly. The data scale
is 21, 16, 14, 13, 12.5, 12, 11.5, 11, 10.5. **Fractional sizes are used** because the concept uses them; they render
slightly softer than whole pixels, and that is a known cost.

**The micro label** is 10.5px, 600, upper case, tracked 0.7px, muted. It is the one place tracking is used.

**Narration** is Inter at a 62ch measure.

### Space, shape and depth

A **4px scale**, with `--space-1` at 2px as the one optical nudge.

**Radii: 4 for tags and pills, 5 to 7 for boxes and controls, 10 for cards, and circles** for photos, roundels,
pips and the crest. Tags and grade pills are not capsules.

**Elevation: shadow is allowed, as a token, never a literal.** Depth is the surface ramp and a 1px border first; a shadow is for a thing that lies over another (glass over the scene, a portrait over its wash). The user's ruling of 2026-11-24 ("we can have shadows and blurs in the game and change that design system rule") replaced the old "no drop shadows" for the whole game, not only for glass. The rule that replaces it: a shadow is a token (today `--glass-shadow`, read through `--surface-glass-shadow`) or a rule of a kit part that reads one; no part, screen or stylesheet writes a shadow colour or an offset of its own; the guards that forbid `box-shadow` in a screen's own CSS stand, so a shadow lives in a kit part. The office screens are not restyled by this ruling: using elevation anywhere else is a design decision, screen by screen, now permitted where it was not.

**Cards and panels:** `--surface-panel` fill, 1px `--border`, radius 10. A card head can take the team wash.

### Imagery

**Imagery is allowed.** Player photos are cut-outs. In a list or on a card a photo is a 52px circle with a 2px ring in
his team colour; the profile hero holds a cut-out on a 150px photo block. **Teams are shown as roundels (a circle, a
three-letter code), never as a real crest or flag.** No photographs exist yet, so every face is PlayerAvatar's
initials, which say they are a placeholder.

### Transparency and blur

**Blur is allowed, as a token, and always has a fallback.** A glass card blurs the ground behind it (`--surface-glass-blur`). The user's ruling of 2026-11-24 replaced "no blur anywhere" for the whole game. The rule that replaces it: a blur is a size token (`--blur-glass`) read by a kit part, never a literal in a part or a screen, and every blurred surface is drawn **solid at its panel colour with no blur under `prefers-reduced-transparency`**, so nothing depends on the blur to be readable (text on glass is primary or secondary ink only, never muted: R2 of the Sit back review). Otherwise transparency is used for the subtle tints (13 to 14%), the accent border (45%), the length
bands, track fills, and the translucent white rows (2.5%, 4%, 8%, 12%) lifted from the concept.

### Motion

**Crisp with accents** (the user's direction of 2026-11-23; it replaces "colour only, no movement"). The office
moves quickly and plainly: things arrive in 180ms, leave in 120ms, a screen slides 24px in 200ms, things moving to a
new place take 220ms. Match day is livelier: a figure snaps to its value and flashes back over 900ms, a sweep
crosses the band, a moment card follows the sweep by 320ms. A few rare moments take a 1.5s ceremony, always
skippable. Motion only says that something arrived, left, moved or changed; it never blocks input or holds back a
result. Hover, focus and press stay colour only. Easings: linear for colour and opacity, ease-out arriving, ease-in
leaving, settle for the few things that land. Every duration, easing and distance is a token (the duration family),
match-day parts multiply by `--motion-scale` (halved under `[data-pace="fast"]`), and the moves live in the parts:
a page names no time. `prefers-reduced-motion`, or the root's `data-motion="reduced"` (the game's Motion setting),
zeroes every duration and distance so everything is drawn where it ends; the hover delay, the hold-to-confirm
wait and a passing status's hold are kept.

### Interaction states

| State | What changes |
|---|---|
| **Hover** | Background steps up the surface ramp; muted text to primary. On mint, to `#6BE8B2` |
| **Press** | Steps back down. Nothing shrinks or moves |
| **Focus** | 2px gold ring, offset 2px, outside the control. Never the accent |
| **Selected** | A fill, never an edge bar. Every interactive atom draws it as `accent-selected-fill` with an accent edge (the `cm-st` states): a mint fill with dark ink and heavier weight (a segment), `attr-key-fill` for a row or list item, `accent-selected-fill` for a chosen span or card. The 3px mint left edge is kept only for a key attribute row (it marks *key*, not *selected*); the striker's row is a gradient with no edge. Warnings keep their own edge |
| **Disabled** | Opacity 0.45 |

### Layout rules

**The top bar** is two rows: the 22px nav over 12.5px sub-links, with the 62px crest overlapping the bottom edge.
**Match day's fixed widths:** decision column 384, pitch map 200. The first structural breakpoint is 1600. The
floor is 1280 x 720.

---

# ICONOGRAPHY

Two sets, and a rule for choosing.

**The role glyphs** (bat, ball, gloves, composing eleven roles) are permanent facts and are never coloured. They
are copied from the project's own definitions, in `assets/glyphs.svg` and inline in `RoleGlyph`.

**The line icon set** is the concept's own, copied verbatim from `chrome.js`, and extended for match day: 78 icons on a 24px grid, 1.7px
stroke, round caps and joins, no fill, `currentColor`. They are drawn at four sizes, each a token: caret 12px (carets
and nav arrows), small 13px (a status mark, a button's icon), default 16px, tile 20px; never below 11px. Use the `Icon` component: `left right down up search check x plus minus bell gear users user
heart smile ball bat gloves dumb trophy clip compare alert undo play pause skip field plan swap dchk dots chat whistle medic mic scope plane bed news cal`, and for match day `sun part-cloud cloud rain bad-light swing seam turn bounce cracks thermometer wind clock medal`, with the role set `role-opener role-batter role-keeper role-spin-allrounder role-pace-allrounder role-left-arm-spin role-swing-bowler role-fast-bowler role-off-spin role-leg-spin role-seam-bowler`, and the ten the match-day boards drew that the set lacked: `conditions reset list grid trend fall edit link lines target`. **`conditions`** is conditions as a whole (the popover's title, the toss row, the team sheet's panel); a button showing the conditions now keeps the sky icon of the moment.

**An icon sits beside a word and never carries a meaning alone.** If it stands alone it takes a `label`.

### What the match-day boards settled for every screen

The fifty P2-07 boards (`docs/features/P2-07-match-day-flow/design/`) were the first screens designed end to end in
this direction, and four of their rules hold everywhere, not only on match day:

- **Selected and current are fills, never an edge bar** (the interaction-states table above). The striker's row is
  its fading accent alone.
- **Grey means "follows".** A value the manager set is in text colour; one that follows the team plan or the captain
  is grey with its source (PlanSource). A table can then be read at a glance for its exceptions.
- **A table is drawn the boards' way**: no stripes, label-style heads over a rule, every row ruled in the border
  colour, a dense form for a side at 720, totals in a bar under it (DataTable).
- **The play controls are a footer bar across the screen** (PlayFooter), not the foot of a column; a screen's
  primary action sits in its footer or its title, never twice.

### Unicode, and what is banned

`·` between facts, `›` in a breadcrumb, `–` in a range, `—` in prose, `▲` and `▼` for movement. **Emoji are
banned.** **Never draw a national flag or a crest**: a side is a roundel.

### If you need an icon that does not exist

Do not bring a CDN set. Use a word, or extend this one.

---

# THE REPRESENTATION LAYER

The most distinctive thing in this product, and the rule that generates every other rule:

> **Precision is a claim about knowledge. Only make the claim where the game can back it.**

| Kind of fact | Examples | How it is drawn |
|---|---|---|
| **Record**: happened, exact | Runs, wickets, overs, catches, caps, age, results | **Print the number.** Tabular, right-aligned, no decoration |
| **Opinion**: an estimate with deterministic error | Every `Rating` through `ScoutingModel.Observe` | **Never a bare number.** A bar with a certainty band; the aggregate as stars |
| **Hidden**: the game knows, the manager cannot | `Potential`, all of `MentalAttributes` | **A range or a word, never a point.** A star *span*; a scout's phrase |
| **Derived**: computed for display | Star ratings, workload bands, form strips | **Drawn, and labelled as an assessment** |

**Update for the bold direction.** A *record* or *derived* number may be a **graded number** (technical and physical
attributes, 1 to 20, in a dark box with a grade colour; the key attributes for a role get a mint tint and a 3px left
edge). A *hidden* or scouted value stays a **range** (`16–19`), and **potential stays as stars**. The certainty-band
bar (`AttributeBar`) is the earlier form of the opinion layer and is kept for existing screens.

**Where this beats the reference.** Football Manager shows a player's Dribbling as `18`
*and* his ability as four stars on the same screen. If you know it is 18 the stars add
nothing; if the stars are the honest summary the 18 is a fiction. FM carries both because
its uncertainty model is weaker than its display. Ours runs the other way: `ScoutingModel`
gives every attribute up to ±3 displayed points of deterministic error, narrowing across
four knowledge levels, so the *same control* is honest at every level. **The uncertainty
is the design**, and it is the one thing here a neighbouring product cannot copy without
building the model underneath it.

**Glyph for what he is, chip for what is happening to him.** A glyph is permanent and
uncoloured. A chip is transient, earns colour, and is **rationed**: a chip means
something is true right now that changes whether you pick him. If every row has a chip, no
chip means anything.

**Three laws that fail silently if broken.**

1. **Redundancy.** Every encoding carries at least two channels, one of which is not
   colour. A form bar has height *and* colour *and* its figure. A touch arc has fill *and*
   a word.
2. **No invented figures.** If the engine did not resolve it, it is not drawn. A wagon
   wheel comes from `BallEvent` spatial data, not a plausible-looking scatter.
3. **The table is the primary surface and must not become a spreadsheet.** **At most
   three columns per table carry a visual encoding**; the rest are figures.

---

# INDEX

## Files

| File | What it is |
|---|---|
| `tokens.css`, then `components/bundle.css` | The stylesheet: the compiled tokens, then the components' rules. Link both, in that order |
| `components/bundle.js` | The 117 components, one script, `window.CricketManagerDesignSystem_9ca33b` |
| `components/index.d.ts`, `components/<Name>/` | The types; and per part its `preview.html`, `<Name>.d.ts` and `README.md` |
| `components/<level>/<Name>.jsx` | Each part's source, by level (atoms, molecules, organisms, templates) |
| `tokens.json` | Every token, the one source of `tokens.css` |
| `guidelines/` | Foundation cards that show what a token list cannot |
| `ui_kits/desktop-app/` | Reference screens from an earlier stage (below) |
| `assets/` | The role-glyph sprite and the notes; the Brand group holds the marks |

## Tokens, `tokens.json`

`tokens.json` holds the colours, the type styles and families, the type scale (`fontSize`, `lineHeight`, `fontWeight`,
`letterSpacing`), spacing, radii, paddings, margins, sizes, layout dimensions, the durations and the disabled opacity.
`tokens.css` is compiled from it, **and whoever publishes `tokens.json` publishes `tokens.css` with it**, compiled as
the type's `format.md` lays it out under the line `/* Total Cricket Design System — generated from tokens.json */`.
The page compiles it only when someone saves a token on it; this system is published from the repository, so nobody
does. Three rules (K2, 2026-11-17):

- **The type scale is tokens and nowhere else.** `--font-*`, `--line-*`, `--weight-*`, `--tracking-*` and
  `--duration-*` come from `tokens.json`; `bundle.css` declares none. The type styles and the `fontSize` family hold
  each style's size twice, because the format compiles styles to classes, not variables: keep them equal.
- **`tokens.css` carries no type classes.** The format would compile an unprefixed class per type style (`.body`,
  `.small`, `.note`), and the kit uses those words as modifiers, so they landed on parts never meant for them. Leave
  them out when compiling. The kit's modifiers are prefixed now (`is-small`, `is-note`, `view`, `remark`).
- **No rule sets type with a number.** Every size, line, weight and tracking in `bundle.css` reads a token. The only
  numbers left are named exceptions, listed in `bundle.css`'s type comment: a size calculated from its disc (roundels,
  avatars) and the tracking of glyphs and crests. A new number in a type rule is a new token or a new exception.

What the format cannot declare (the team tint and grade fills, the density scopes, the reduced-motion override) and
the base rules stay in `components/bundle.css`.

## Assets, `assets/`

`glyphs.svg`, the role-glyph sprite, copied from the game's own definitions (its README says how to draw it). The
**Brand** group holds the three marks (`total-cricket-mark.svg`, `-small.svg`, `-light.svg`). The concept's reference
screenshots under `uploads/` are kept for the record, never drawn from.

## Foundation cards

The accent, grade, display type and radii cards are **generated by the page from `tokens.json`**, so they follow the
new values with no file of their own. These cards hold literal values that are not tokens, and are in `guidelines/`:

- `colors-team-tint` and `colors-length` (rewritten for the gradient and the new bands)
- `colors-accent-bold`, `colors-grade-pills`, `type-display-bold` and `shape-radii-bold` (new, to show the
  usage the token list cannot: ink pairs, solid pills with attribute rows, the Barlow sizes, the radius steps)

The older cards under `archived/guidelines/` show the **previous** direction (teal, Anton, 3/5/8) and are kept only
as history.

## Components

117 components in four levels (counted 2026-11-18, after SeriesChart, PartnershipRow and Wordmark were added; before it, 2026-11-17, Card was merged into Surface and Chip into Tag). **A level may only be built from the
levels below it**; *The levels* below says what each one is. A component's source is in
`components/<level>/<Name>.jsx` and its card is in that level's group. The paragraphs after the list say when
and why each set came.

**Atoms** (20): Button · IconButton · Icon · Text · Link · Tag · Pip · Roundel · PlayerAvatar · Divider · Surface · Switch · Checkbox · SegmentItem · Select · TextField · GradeMark · Dot · BrandMark · Wordmark

**Molecules** (47): MomentWord · Panel · ContinueButton · Segmented · Stepper · ApproachStepper · ApproachSlider · PickList · PictureChoice · RowMenu · Breadcrumb · KeyValues · FactRow · FactList · FigureLine · StatusLine · EmptyState · SpellFigures · SegmentGauge · Meter · PartnershipRow · FitnessBar · KnowledgeMeter · StarRating · FormStrip · AttributeBar · AttributeRow · RoleGlyph · PlayerName · PlanSource · AimGrid · MoraleDial · BarList · Banner · RuleSentence · PhaseRow · OptionRow · ObjectiveRow · RuleCheck · ScreenTitle · TableToolbar · Coin · TouchArc · WorkloadGauge · FeedRow · Quote · RankMove

**Organisms** (50): AerialGround · CreaseCard · Dock · GlassRail · HeaderBand · ViewBar · TabBar · ScoreBand · ScoreBar · PlayFooter · FooterBar · PlayerCard · PlayerPreview · DataTable · MatchupGrid · HeatGrid · OverTimeline · InningsStrip · BallFeed · ChartPanel · SeriesChart · ColumnsPanel · ConditionsRow · CheckStrip · IssueList · XIList · DecisionCard · PerformerList · MomentTimeline · Tile · RuleCard · EditStrip · PlanLayers · Modal · Popover · HawkEye · AimPitch · WagonWheel · PitchMap · Ground · ShotDial · BattingLadder · RoleSuitability · Radar · CareerCard · JobOffer · CalendarGrid · Bracket · SearchResults · PitchReport

**Templates** (6): SceneFrame · ScreenFrame · MainRail · Columns · ListDetail · ActionRow

### The levels

| Level | What it is | Built from | Where |
|---|---|---|---|
| **Tokens** | Colour, type, space, size, radius, motion | – | `tokens.json`, compiled to `tokens.css` |
| **Atoms** | The smallest parts with a look of their own: a button, an icon, a text role, a tag | tokens only (and Icon, the one atom other atoms draw: an icon is a glyph, as a letter is) | `components/atoms/` |
| **Molecules** | A few atoms doing one job: a stepper, a stat line, a player's name | atoms | `components/molecules/` |
| **Organisms** | A distinct section of a screen: the header band, the score band, a table, a player card | molecules and atoms | `components/organisms/` |
| **Templates** | How a screen is laid out, with no content: the frame, main and rail, list and detail | everything below | `components/templates/` |
| **Screens** | A template filled with organisms and real data | everything below | the P2-07 boards, and the app |

**The rule, permanent (phase H, 2026-10-29).** It holds for this system and for the app built from it, which
has the same five levels under the same names:

1. **A level is built only from the levels below it.** An atom from tokens (and Icon); a molecule from atoms;
   an organism from molecules and atoms; a template from everything below; a screen from everything below.
2. **A screen is built only from design-system parts.** Its buttons are Button, IconButton or Link variants,
   its words Text roles and tones, and anything more is a part's. A screen never draws a look of its own.
3. **Every atom has a closed set of variants.** A part picks one; it never adds a style of its own.
4. **A part that is missing goes into this system first**: its level, its variants, its card and its README,
   then the app by the same name, then the screen that needed it. Never drawn in a screen and adopted later.
5. **What is left is named, with its reason**, never counted against a budget: the ten drawings and
   OverTimeline's marks here, the molecules' own type in their READMEs, and in the app a short list of
   exemptions (a decision waiting on the user, a size no Text role draws). The app's guard tests fail the
   build on anything else.

**Every atom has a closed set of variants.** A part picks one; it never adds a look of its own. It may name a
class on an atom to place it and lay out what it holds (a row's columns, a close at the end of a line), and the
part's rules in `bundle.css` ("Parts on atoms") do only that. If no variant fits, the atom gains one here first,
then the app follows by the same name.

| Atom | Variants |
|---|---|
| Text | `role`: display, headline, name, title, heading, mini-title, body, small, caption, note, label, micro, figure, score · `tone`: primary, secondary, muted, accent, positive, warning, negative · a `<b>` inside is the role's emphasis (600, tabular figures) |
| Icon | the 78 names · `size`: caret 12, small 13, default 16, tile 20 |
| Button | `variant`: primary, emphasis, default, quiet, danger, alert, row · `size`: small, regular, large · optional `icon` · `selected` |
| IconButton | `variant`: quiet, bordered · `size`: small, regular · always `label`led · `active` |
| Link | `variant`: default, on-name |
| Tag | `tone`: neutral, accent, positive, negative, warning, info · `shape`: box, pill · `mark`: dot, none, square, triangle, diamond, star · the action form (`onClick`, `pressed`, always a pill) |
| Pip | `outcome`: dot, run, boundary, wicket, extra, pending · `small` |
| Roundel | `size`: small, regular, large |
| PlayerAvatar (the Avatar atom) | `kind`: initials, photo · `size`: row, card, profile |
| Divider | `variant`: rule, section, marker (with its `label`) |
| Surface | `variant`: card, panel, raised, overlay, outline · `tone`: default, negative, warning (the state-coloured edge Card had) · `padded` |
| Switch | `size`: regular, small |
| Checkbox | – |
| SegmentItem | `kind`: text, icon (given `icon`), tab, page, area · `selected` · `reason` (greyed with its reason, still focusable) |
| Select | `variant`: regular, inline |
| TextField | – |
| GradeMark | `variant`: pill, figure · `grade`: 1–4 or high, mid, low, poor |
| Dot | `kind`: on-strike, unread · `read` |

**The shared states.** Hover, focus, selection and disabled are not atoms: every interactive atom carries the
`cm-st` class and draws them the same way from tokens (*Interaction states* above; `components/bundle.css`,
"The shared states"). A selected Button `row` is the one exception beside the text segment: the key fill and
600 with no edge, so a list of chosen rows still reads as a list.

**The rules the parts settled.** Each came from a screen, and each now holds for every screen:

- **No part draws its own button, icon or type.** Buttons are Button, IconButton, SegmentItem, Checkbox or Tag (its action form); icons
  are Icon; words are Text. The ten drawings (AimPitch, Ground, HawkEye, PitchMap, WagonWheel, Radar, ShotDial,
  MoraleDial, StarRating, RoleGlyph) keep their own SVG, and OverTimeline's spans stay drawn marks; the game's guard
  tests name each with its reason.
- **A stepper's − and + are the quiet small IconButton** (the owner, 2026-10-30).
- **Composition before a new part.** An organism of organisms is not a level: the player table is ViewBar, DataTable,
  RowMenu and ColumnsPanel, side by side.
- **Words on the overlay are the secondary ink.** The muted ink is 3.85:1 there (SearchResults, RowMenu, Popover).
- **Greyed with its reason.** An option that cannot be taken stays focusable at the disabled opacity, its reason in its
  name and tooltip (SegmentItem `reason`).
- **Never "TBD".** A side not yet known is named by the rule that fills it: *Winner of Group A*.
- **A Popover always has its titled head.** No head-less Popover goes into the system.
- **Dragging is never required.** An ordered list moves by buttons and Alt+arrows as well, and says each move aloud.
- **A ranking's move has no colour**, and **a missed objective is the warning tone, never the negative**: a fall in a
  table is a fact, and failing an objective is allowed.
- **A gauge is one man's.** A side's morale is a sentence and a count, never a dial.
- **A shape as well as a hue** wherever a scale's steps sit close in lightness (the form squares' ring, Tag's marks).
- **Quoted speech is always marked and attributed** (Quote), never mistaken for the game's own statement.
- **Retired forms still read:** Text's `kind`, Button's `ghost` and `link`, a pixel `size` on Icon, Roundel and
  PlayerAvatar. New screens use the variants; AttributeBar is superseded by AttributeRow.

**How the kit grew.** Each line is a batch of parts and the screens that asked for it; the part's own README has the
detail, and the repository's `docs/features/<item>/ui.md` the record.

| When | What came |
|---|---|
| 2026-10-23 | The bold direction: the concept's own parts (Tag, Roundel, Icon, SegmentGauge, ApproachStepper, AimPitch, WagonWheel, PlayerCard, FactRow, BattingLadder, RoleSuitability, AttributeRow, RuleCard, ScoreBand) and the restyle of the rest |
| 2026-10-26 | Match day (P2-07): 25 parts from its design canvas, from SpellFigures to Stepper, and nine colour tokens for the canvas's mixes |
| 2026-10-28 | P2-07's sixth and seventh passes: the templates, Modal, Popover, HawkEye and the parts the boards repeated; DataTable drawn the boards' way; NavRail, PlayBar and GradeBox removed |
| 2026-10-29 | The atomic restructure: four levels, closed variants, the shared states; StatusChip, FormatBadge and PositionPill became variants, GradePill and GradedFigure became GradeMark; PlanLayers and the parts the boards needed first |
| 2026-11-03 | The UX programme's twelve units: CareerCard, JobOffer, BrandMark (career setup); FeedRow, CalendarGrid (the hub); Bracket (series); SearchResults (world search); ObjectiveRow (the job); PitchReport (match week); Quote (the press); RankMove (records); and changes to existing parts for squad, the dressing room, training and the pathway |
| 2026-11-17 | K2: the type scale moved into the tokens, the global type classes removed, every type number a token or a named exception |

## UI kit, `ui_kits/desktop-app/`

**Reference drawings of an earlier stage** (decision 3, 2026-10-28): eleven screens in the header-band shell with
Pakistan 2026 data. The P2-07 boards and the game are the reference now; where the kit disagrees with them, the kit
is out of date. It is kept compiling against the system, not redrawn.

---

# CAVEATS

**The name is not yet cleared.** *Total Cricket* was chosen on 2026-11-03 after a store and web screen, not a
trademark search. An old freeware one-day simulator also called *Total Cricket* exists; the full title's descriptor
keeps them apart, but the search has to look for it specifically.

**The fonts load from Google Fonts** in these previews. The game bundles Inter and Barlow Condensed and makes no
network request. Cascadia Mono has no font file; `--font-mono` falls back to Consolas.

**Four colour pairs from the concept miss 4.5:1**, flagged in their token notes: text-muted and text-faint on raised
and overlay, and grade-low-text on g3 (4.1:1). Words on the overlay use the secondary ink for that reason.

**No photographs exist.** Every face is initials until the game has portraits.

**Fractional type sizes** (10.5, 11.5, 12.5) are used because the concept uses them; they render a little softer than
whole pixels.

**The ball key and the concept's pitch drawing differ.** The concept's pitch discs use four of the Okabe-Ito colours in
a different order; the system keeps `ball-1` to `ball-6` as they were.

**Statistics and the press conference have no source design**; they were drawn from the system's own parts.

---

# OPEN

What is decided and not yet done, from the review of 2026-11-16 (the repository's `docs/pm/react-migration-plan.md`,
phase 1a):

1. **Keyboard and selection** (K3): the composite widgets and dialogs get their keyboard behaviour, and every
   selection is exposed (`aria-selected`, `aria-pressed`, `aria-current`) with a second signal beside its colour.
2. **One part where there are two** (K4): done. Card is merged into Surface (`tone`, and the `outline` variant) and Chip into Tag
   (one tone list, a `box` or `pill` shape); Panel and Tile draw through Surface. The component token tier is wired into
   the atoms with variants (K4 part 3, decision 12): done. Button, Surface, Tag, GradeMark, Pip, SegmentItem, IconButton, Link
   and Divider read their component tokens in their variant rules; Checkbox, Switch and Dot, with one look, have none.
3. **The tokens' source moves** (K6, decision 11): hand-authored DTCG files in the repository become the source, and
   this `tokens.json` is generated from them.
4. **The light values leave** (decision 10): the light theme in `tokens.json` and the light mark go.
5. **The rest of the review** (K5): the near-duplicate tokens, the dead rules, the pixel literals.

Still the owner's to answer: **the trademark search** for *Total Cricket*, and **whether AttributeBar is retired**
outright now that AttributeRow draws every attribute.
