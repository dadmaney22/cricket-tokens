/* THE REMAINING SURFACES — start, calendar, competitions, inbox, treatment room,
   press and settings. Each is a real screen rather than a stub, but they are grouped
   into one file because none of them introduces a new pattern: they are the primitives
   already built, arranged for a different job.

   Where the source has nothing to recreate, the screen says so rather than inventing a
   design. The press conference is the clearest case: PRODUCT.md records that there is
   no manager character, no board and no event log yet, so what is drawn here is the
   copy deck's own structure and nothing more. */

const {
  Panel, Surface, Button, ContinueButton, Tag, Segmented,
  Switch, Checkbox, TextField, Select, Divider, KeyValues, DataTable, TableToolbar,
  FooterBar, GradeMark, StarRating, RoleGlyph, FormStrip, FitnessBar,
  WorkloadGauge, PlayerAvatar, Meter, RuleCheck,
} = window.CricketManagerDesignSystem_9ca33b;

/* ══════════════════════════════════════════════════════ START / NEW CAREER ══ */
/* The way in. ONE DECISION PER SCREEN: a home screen, then the country, the manager's
   name, and the cricket he wants to play. Choosing a country is what the whole save
   hangs on and it deserves a screen to itself rather than a combo box beside a seed
   field.

   "Play a single match" is SECOND, not third: it is the shortest way to a ball being
   bowled, and the one route that answers "is the cricket any good" without a career in
   front of it. */
function Start() {
  const [step, setStep] = React.useState("home");
  const [nation, setNation] = React.useState(null);
  const [name, setName] = React.useState("");
  const [formats, setFormats] = React.useState(["Test cricket", "One-day internationals"]);

  const nations = [
    ["AUS", "Australia", "The strongest side in the world. A hard job to keep, not to get."],
    ["IND", "India", "Endless depth, and a public that notices everything."],
    ["ENG", "England", "Five Tests a summer and a press box that has opinions."],
    ["SA", "South Africa", "Strong, and rebuilding at the same time."],
    ["NZ", "New Zealand", "Fewer players than anybody, and it rarely shows."],
    ["PAK", "Pakistan", "Capable of anything, in both directions."],
  ];

  if (step === "home") return (
    <div style={{ maxWidth: 720, margin: "0 auto", display: "grid", gap: "var(--space-6)", paddingTop: "var(--space-6)" }}>
      <div style={{ display: "grid", gap: "var(--space-3)" }}>
        <h1 style={{
          margin: 0, fontFamily: "var(--font-display)", fontWeight: 400,
          fontSize: 64, lineHeight: 0.95, color: "var(--text-primary)",
        }}>Cricket<br />Manager</h1>
        <p style={{ margin: 0, fontSize: "var(--font-body)", color: "var(--text-secondary)", maxWidth: "56ch", textWrap: "pretty" }}>
          Twelve international sides, a full calendar, and a world that keeps playing whether you
          are watching or not.
        </p>
      </div>
      <Surface>
        <div style={{ display: "grid", gap: "var(--space-3)" }}>
          <Button variant="emphasis" align="left" block caption="Take charge of a country." onClick={() => setStep("nation")}>New game</Button>
          <Button align="left" block caption="Two sides, one game. No career, no season.">Play a single match</Button>
          <Button align="left" block caption="Carry on a career.">Load game</Button>
          <Button align="left" block caption="Build a world and let it run without you.">Just watch the world</Button>
        </div>
      </Surface>
      <p style={{ margin: 0, fontSize: "var(--font-micro)", color: "var(--text-faint)", textWrap: "pretty" }}>
        "Cricket Manager" is a placeholder, not a settled name — and there is no logo in the
        codebase, so the name is set in plain display type wherever a mark would go.
      </p>
    </div>
  );

  if (step === "nation") return (
    <div style={{ maxWidth: 720, margin: "0 auto", display: "grid", gap: "var(--space-5)", paddingTop: "var(--space-6)" }}>
      <div style={{ display: "grid", gap: "var(--space-2)" }}>
        <h1 style={{ margin: 0, fontFamily: "var(--font-display)", fontWeight: 400, fontSize: "var(--font-screen-title)", lineHeight: 1.1 }}>Choose your side</h1>
        <p style={{ margin: 0, fontSize: "var(--font-caption)", color: "var(--text-muted)" }}>
          Strongest first. A weaker side is a harder job, not a worse game.
        </p>
      </div>
      <Surface>
        <div style={{ display: "grid" }}>
          {nations.map(([code, n, d]) => (
            <button key={code} type="button" onClick={() => { setNation(n); setStep("name"); }} style={{
              display: "grid", gridTemplateColumns: "60px 1fr", gap: "var(--space-4)",
              alignItems: "center", textAlign: "left", cursor: "pointer",
              padding: "13px 16px", background: nation === n ? "var(--accent-subtle)" : "transparent",
              border: 0, borderBottom: "var(--border-width) solid var(--divider)",
              fontFamily: "var(--font-sans)",
            }}>
              <Tag shape="pill" tone="accent">{code}</Tag>
              <span style={{ display: "grid", gap: "var(--space-1)" }}>
                <b style={{ fontSize: "var(--font-body)", color: "var(--text-primary)", fontWeight: "var(--weight-semibold)" }}>{n}</b>
                <span style={{ fontSize: "var(--font-caption)", color: "var(--text-faint)" }}>{d}</span>
              </span>
            </button>
          ))}
        </div>
      </Surface>
      <Button variant="ghost" style={{ justifySelf: "start" }} onClick={() => setStep("home")}>&larr;&nbsp; Back</Button>
    </div>
  );

  if (step === "name") return (
    <div style={{ maxWidth: 560, margin: "0 auto", display: "grid", gap: "var(--space-5)", paddingTop: "var(--space-6)" }}>
      <div style={{ display: "grid", gap: "var(--space-2)" }}>
        <h1 style={{ margin: 0, fontFamily: "var(--font-display)", fontWeight: 400, fontSize: "var(--font-screen-title)", lineHeight: 1.1 }}>Enter your name</h1>
        <p style={{ margin: 0, fontSize: "var(--font-caption)", color: "var(--text-muted)" }}>You are taking charge of {nation}.</p>
      </div>
      <Surface>
        <div style={{ display: "grid", gap: "var(--space-5)" }}>
          <TextField label="Manager" placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} />
          <div style={{ display: "flex", gap: "var(--space-4)" }}>
            <Button variant="primary" onClick={() => setStep("formats")}>Continue</Button>
            <Button variant="ghost" onClick={() => setStep("nation")}>Back</Button>
          </div>
        </div>
      </Surface>
    </div>
  );

  return (
    <div style={{ maxWidth: 720, margin: "0 auto", display: "grid", gap: "var(--space-5)", paddingTop: "var(--space-6)" }}>
      <div style={{ display: "grid", gap: "var(--space-2)" }}>
        <h1 style={{ margin: 0, fontFamily: "var(--font-display)", fontWeight: 400, fontSize: "var(--font-screen-title)", lineHeight: 1.1 }}>Which cricket will you play?</h1>
        <p style={{ margin: 0, fontSize: "var(--font-caption)", color: "var(--text-muted)", textWrap: "pretty" }}>
          Anything you leave out still gets played — the results count and the records stand. You
          simply are not asked to sit through it.
        </p>
      </div>
      <Surface>
        <div style={{ display: "grid", gap: "var(--space-4)" }}>
          {[["Test cricket", "Five days. The long game, and where a career is judged."],
            ["One-day internationals", "Fifty overs. The format the calendar is built around."],
            ["Twenty20", "Twenty overs. Two and a half hours, and no time to think."],
            ["The county game", "Your players' domestic season. Form here earns a cap."]].map(([l, d]) => (
            <Checkbox key={l} label={l} detail={d} checked={formats.includes(l)}
              onChange={() => setFormats((f) => f.includes(l) ? f.filter((x) => x !== l) : [...f, l])} />
          ))}
        </div>
      </Surface>
      <Surface>
        <div style={{ display: "grid", gap: "var(--space-4)" }}>
          <h3 style={{ margin: 0, fontFamily: "var(--font-display)", fontWeight: 400, fontSize: "var(--font-panel-title)" }}>The world</h3>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "var(--space-4)" }}>
            <TextField label="Seed" value="4417" />
            <TextField label="Starting year" value="2027" />
          </div>
          <p style={{ margin: 0, fontSize: "var(--font-caption)", color: "var(--text-faint)", textWrap: "pretty" }}>
            A world is a pure function of its seed. The same number always builds the same players,
            the same fixtures and the same cricket.
          </p>
          <Select label="Fixtures" options={["Invent a season", "England 2027 (real)"]} />
          <Select label="Players" options={["Invent every squad", "Cricsheet 2027 rosters"]} />
        </div>
      </Surface>
      <div style={{ display: "flex", gap: "var(--space-4)" }}>
        <Button variant="primary">Start the career</Button>
        <Button variant="ghost" onClick={() => setStep("name")}>Back</Button>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════ CALENDAR ══ */
/* A five-day Test occupies five cells, because it occupies five days. The cell a
   manager needs to find is not the match — it is the day the squad is due. */
function Calendar() {
  const [filter, setFilter] = React.useState("Everything");
  const dow = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const ev = (kind, label, bold) => ({ kind, label, bold });
  const days = [
    [31, true, [ev("rest", "Rest day")]], [1, true, [ev("train", "Batting · nets")]],
    [2, true, [ev("train", "Bowling · long spells")]], [3, true, [ev("train", "Fielding · close catching")]],
    [4, true, [ev("press", "Press call")]], [5, true, [ev("match", "3rd Test South Africa · H", true)]],
    [6, true, [ev("match", "3rd Test · day 2")]],
    [7, true, [ev("match", "3rd Test · day 3")]], [8, true, [ev("match", "3rd Test · day 4")]],
    [9, true, [ev("match", "3rd Test · day 5"), ev("result", "Won by 74")]],
    [10, true, [ev("rest", "Rest day")]], [11, true, [ev("train", "Recovery")]],
    [12, true, [ev("train", "Batting · v spin")]], [13, true, [ev("rest", "Rest day")]],
    [14, false, [ev("train", "Batting · v spin"), ev("press", "Board note")]],
    [15, false, [ev("train", "Bowling · death overs")]],
    [16, false, [ev("press", "Squad due 4th Test", true), ev("train", "Fielding")]],
    [17, false, [ev("match", "4th Test South Africa · Lord's", true)]],
    [18, false, [ev("match", "4th Test · day 2")]], [19, false, [ev("match", "4th Test · day 3")]],
    [20, false, [ev("match", "4th Test · day 4")], true],
    [21, false, [ev("match", "4th Test · day 5")]], [22, false, [ev("rest", "Rest day")]],
    [23, false, [ev("train", "Recovery")]], [24, false, [ev("train", "Batting · nets")]],
    [25, false, [ev("press", "Press call")]], [26, false, [ev("match", "5th Test South Africa · A", true)]],
    [27, false, [ev("match", "5th Test · day 2")]],
  ];
  const styles = {
    train: { bg: "var(--surface-raised)", edge: "var(--border-strong)", fg: "var(--text-secondary)" },
    match: { bg: "var(--accent-subtle)", edge: "var(--accent)", fg: "var(--text-primary)" },
    rest: { bg: "transparent", edge: "var(--divider)", fg: "var(--text-faint)" },
    press: { bg: "var(--info-subtle)", edge: "var(--info)", fg: "var(--text-secondary)" },
    result: { bg: "var(--positive-subtle)", edge: "var(--positive)", fg: "var(--positive)" },
  };

  return (
    <div style={{ display: "grid", gap: "var(--space-4)" }}>
      <div style={{ display: "flex", alignItems: "center", gap: "var(--space-4)", flexWrap: "wrap" }}>
        <Segmented label="What the calendar shows" options={["Everything", "Training", "Fixtures"]} value={filter} onChange={setFilter} />
        <strong style={{ fontFamily: "var(--font-display)", fontWeight: 400, fontSize: "var(--font-heading)" }}>June 2027</strong>
        <div style={{ marginLeft: "auto", display: "flex", gap: "var(--space-2)" }}>
          <Button>&larr;</Button><Button>Today</Button><Button>&rarr;</Button>
        </div>
      </div>
      <div style={{
        display: "grid", gridTemplateColumns: "repeat(7,1fr)", gap: 1,
        background: "var(--divider)", border: "var(--border-width) solid var(--border)",
        borderRadius: "var(--radius-medium)", overflow: "hidden",
      }}>
        {dow.map((d) => (
          <div key={d} style={{
            background: "var(--section-header)", padding: "var(--space-3)",
            fontFamily: "var(--font-display)", fontWeight: 400,
            fontSize: "var(--font-caption)", color: "var(--text-muted)",
          }}>{d}</div>
        ))}
        {days.map(([n, dim, events, today], i) => (
          <div key={i} style={{
            background: today ? "var(--accent-subtle)" : dim ? "var(--surface-sunken)" : "var(--surface-panel)",
            boxShadow: today ? "inset 0 0 0 1px var(--accent-border)" : undefined,
            minHeight: 92, padding: "var(--space-3)",
            display: "grid", gap: 4, alignContent: "start",
          }}>
            <span style={{
              fontSize: "var(--font-micro)", fontWeight: "var(--weight-semibold)",
              fontVariantNumeric: "tabular-nums",
              color: today ? "var(--accent)" : "var(--text-muted)",
            }}>{n}</span>
            {events.filter((e) => filter === "Everything" || (filter === "Training" ? e.kind === "train" : e.kind === "match")).map((e, j) => {
              const s = styles[e.kind];
              return (
                <div key={j} style={{
                  background: s.bg, borderLeft: `2px solid ${s.edge}`, color: s.fg,
                  borderRadius: "var(--radius-small)", padding: "3px 5px",
                  fontSize: 10, lineHeight: 1.35,
                  fontWeight: e.bold ? "var(--weight-semibold)" : "var(--weight-regular)",
                }}>{e.label}</div>
              );
            })}
          </div>
        ))}
      </div>
      <p style={{ margin: 0, fontSize: "var(--font-micro)", color: "var(--text-faint)", textWrap: "pretty" }}>
        A five-day Test occupies five cells, because it occupies five days. The cell a manager needs
        to find is not the match — it is the <strong style={{ color: "var(--text-secondary)" }}>16th</strong>, when the squad is due.
      </p>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════ COMPETITIONS ══ */
function Competitions() {
  const [comp, setComp] = React.useState("World Test Championship");
  const wtc = [
    { id: 1, pos: 1, side: "Australia", p: 12, w: 8, l: 3, d: 1, pts: 104, pct: "64.6", band: "high" },
    { id: 2, pos: 2, side: "India", p: 14, w: 8, l: 4, d: 2, pts: 116, pct: "61.9", band: "high" },
    { id: 3, pos: 3, side: "England", p: 15, w: 8, l: 5, d: 2, pts: 104, pct: "57.8", band: "mid" },
    { id: 4, pos: 4, side: "South Africa", p: 11, w: 6, l: 4, d: 1, pts: 72, pct: "54.5", band: "mid" },
    { id: 5, pos: 5, side: "New Zealand", p: 12, w: 5, l: 6, d: 1, pts: 64, pct: "44.4", band: "low" },
    { id: 6, pos: 6, side: "Sri Lanka", p: 10, w: 4, l: 5, d: 1, pts: 52, pct: "43.3", band: "low" },
    { id: 7, pos: 7, side: "Pakistan", p: 12, w: 4, l: 7, d: 1, pts: 52, pct: "36.1", band: "poor" },
    { id: 8, pos: 8, side: "West Indies", p: 11, w: 3, l: 7, d: 1, pts: 40, pct: "30.3", band: "poor" },
  ];
  return (
    <div style={{ display: "grid", gap: "var(--space-4)", gridTemplateColumns: "1fr 340px", alignItems: "start" }}>
      <Panel title={comp} aside={<Tag tone="accent" mark="none">TEST</Tag>}>
        <TableToolbar count={8} countLabel="sides">
          <Segmented label="Competition" options={["World Test Championship", "County Championship"]} value={comp} onChange={setComp} />
        </TableToolbar>
        <DataTable
          selected="eng-row"
          columns={[
            { key: "pos", label: "Pos", numeric: true, width: 44 },
            { key: "side", label: "Side", render: (r) => (
              <b style={{ color: "var(--text-primary)", fontWeight: "var(--weight-medium)" }}>{r.side}</b>
            ) },
            { key: "p", label: "P", numeric: true, width: 38, sortable: true },
            { key: "w", label: "W", numeric: true, width: 38, sortable: true },
            { key: "l", label: "L", numeric: true, width: 38 },
            { key: "d", label: "D", numeric: true, width: 38 },
            { key: "pts", label: "Pts", numeric: true, width: 48, sortable: true },
            { key: "pct", label: "PCT", numeric: true, width: 56, sortable: true, render: (r) => (
              <GradeMark value={r.pct} grade={r.band} width={44} />
            ) },
          ]}
          rows={wtc.map((r) => r.side === "England" ? { ...r, id: "eng-row" } : r)}
        />
      </Panel>
      <div style={{ display: "grid", gap: "var(--space-4)" }}>
        <Panel title="Your series" padded>
          <KeyValues items={[
            { key: "South Africa (H)", value: "2–1, two to play" },
            { key: "Next", value: "5th Test, Old Trafford" },
            { key: "Objective", value: "Win the series" },
          ]} />
        </Panel>
        <Panel title="Qualification" padded>
          <div style={{ display: "grid", gap: "var(--space-3)" }}>
            <Meter label="POINTS AVAILABLE" figure="57.8%" value={0.578} band="accent" />
            <p style={{ margin: 0, fontSize: "var(--font-micro)", color: "var(--text-faint)", textWrap: "pretty" }}>
              Two Tests left. Winning both takes England to 63.5% and second — enough for the final
              unless Australia lose in Colombo.
            </p>
          </div>
        </Panel>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════ INBOX ══ */
/* A badge counts DECISIONS OUTSTANDING, never events that occurred. */
function Inbox() {
  const [open, setOpen] = React.useState(0);
  const [scope, setScope] = React.useState("All");
  const mail = [
    { from: "Selection panel", role: "SE", sub: "Squad due for the 5th Test, Old Trafford", time: "07:40", kind: "Decisions", decision: true,
      body: "Your squad for Old Trafford is due on Wednesday. The panel would name an unchanged sixteen, with Carse replacing Atkinson, who is five weeks from fit.\n\nIf you would rather they picked it, say so and it is done." },
    { from: "Medical", role: "MD", sub: "Mark Wood is out for three weeks", time: "07:12", kind: "Decisions", decision: true,
      body: "Side strain, picked up in the nets. Back on 11 July.\n\nYour attack for Thursday now has one frontline seamer under thirty-five." },
    { from: "Media officer", role: "PR", sub: "Pre-match press call, Wednesday", time: "Sat", kind: "Press",
      body: "Nine journalists confirmed. Two have written about the Crawley contract this week." },
    { from: "Chairman", role: "BD", sub: "Board note: series objective", time: "Sat", kind: "Decisions", decision: true,
      body: "The objective for the summer remains to win the series. You are 2–1 up with two to play. The board would also like to see two uncapped players given a chance before September — an objective, not an instruction." },
    { from: "Scouting", role: "SC", sub: "Sussex v Surrey — Haines 96", time: "Fri", kind: "Results",
      body: "Tom Haines, 96 from 141. His fourth fifty in five innings.\n\nWe have seen him four times. The figures on him are still an opinion." },
    { from: "Contracts", role: "CN", sub: "Contract expiring: Z Crawley", time: "Thu", kind: "Decisions", decision: true,
      body: "Zak Crawley's central contract runs to September. His agent has asked where he stands." },
  ];
  const shown = mail.filter((m) => scope === "All" || m.kind === scope);
  const m = shown[open] || shown[0];

  return (
    <div style={{ display: "grid", gap: "var(--space-4)", gridTemplateColumns: "420px 1fr", alignItems: "start" }}>
      <Panel title="Inbox" aside={<Tag shape="pill" tone="accent">4</Tag>}>
        <TableToolbar count={shown.length} countLabel="messages">
          <Segmented label="Which messages" options={["All", "Decisions", "Results", "Press"]} value={scope} onChange={(v) => { setScope(v); setOpen(0); }} />
        </TableToolbar>
        <div style={{ display: "grid" }}>
          {shown.map((x, i) => (
            <button key={x.sub} type="button" onClick={() => setOpen(i)} style={{
              display: "grid", gridTemplateColumns: "26px 1fr auto", gap: "var(--space-3)",
              alignItems: "center", textAlign: "left", cursor: "pointer",
              padding: "var(--space-3) var(--space-4)", border: 0,
              background: i === open ? "var(--accent-subtle)" : "transparent",
              borderBottom: "var(--border-width) solid var(--divider)",
              boxShadow: x.decision ? "inset 2px 0 0 var(--accent)" : undefined,
              fontFamily: "var(--font-sans)",
            }}>
              <span style={{
                width: 26, height: 26, borderRadius: "50%", display: "grid", placeItems: "center",
                background: "var(--surface-raised)", border: "var(--border-width) solid var(--border)",
                fontSize: 10, fontWeight: "var(--weight-semibold)", color: "var(--text-muted)",
              }}>{x.role}</span>
              <span style={{ display: "grid", gap: 1, minWidth: 0 }}>
                <span style={{
                  fontSize: "var(--font-caption)", color: "var(--text-primary)",
                  overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap",
                }}>{x.sub}</span>
                <span style={{ fontSize: "var(--font-micro)", color: "var(--text-muted)" }}>{x.from}</span>
              </span>
              <span style={{ fontSize: "var(--font-micro)", color: "var(--text-faint)" }}>{x.time}</span>
            </button>
          ))}
        </div>
      </Panel>
      <Panel title={m.from} aside={<span style={{ fontSize: "var(--font-micro)", color: "var(--text-faint)" }}>{m.time}</span>} padded>
        <div style={{ display: "grid", gap: "var(--space-4)" }}>
          <h3 style={{
            margin: 0, fontFamily: "var(--font-display)", fontWeight: 400,
            fontSize: "var(--font-title)", lineHeight: 1.2, color: "var(--text-primary)", textWrap: "balance",
          }}>{m.sub}</h3>
          <div className="cm-narrative">
            {m.body.split("\n\n").map((para, i) => <p key={i}>{para}</p>)}
          </div>
          {m.decision ? (
            <>
              <Divider />
              <div style={{ display: "flex", gap: "var(--space-3)", flexWrap: "wrap" }}>
                <Button variant="primary">Name the XI</Button>
                <Button>Let the panel pick</Button>
                <Button variant="ghost">Remind me Wednesday</Button>
              </div>
              <p style={{ margin: 0, fontSize: "var(--font-micro)", color: "var(--text-faint)" }}>
                Don't stop for selection again — it'll go in the feed
              </p>
            </>
          ) : null}
        </div>
      </Panel>
    </div>
  );
}

/* ══════════════════════════════════════════════════════ TREATMENT ROOM ══ */
function Treatment() {
  const injured = [
    { id: "wood", name: "M Wood", arch: "FastBowler", detail: "Side strain", out: 21, rem: 21, back: "11 Jul", overs: 112, safe: 90 },
    { id: "atkinson", name: "G Atkinson", arch: "PaceAllRounder", detail: "Side strain", out: 35, rem: 24, back: "14 Jul", overs: 8, safe: 90 },
    { id: "bethell", name: "J Bethell", arch: "SpinAllRounder", detail: "Bruised finger", out: 7, rem: 2, back: "22 Jun", overs: 41, safe: 90 },
  ];
  return (
    <div style={{ display: "grid", gap: "var(--space-4)", gridTemplateColumns: "1fr 340px", alignItems: "start" }}>
      <Panel title="Injured" aside={<Tag shape="pill" tone="negative">3</Tag>}>
        <DataTable
          columns={[
            { key: "face", label: "", width: 30, render: (r) => <PlayerAvatar name={r.name} size={22} /> },
            { key: "name", label: "Player", render: (r) => (
              <b style={{ color: "var(--text-primary)", fontWeight: "var(--weight-medium)" }}>{r.name}</b>
            ) },
            { key: "role", label: "Role", width: 56, render: (r) => <RoleGlyph archetype={r.arch} size={16} /> },
            { key: "fit", label: "Fitness", width: 190, render: (r) => (
              <FitnessBar daysOut={r.out} daysRemaining={r.rem} detail={r.detail} dueBack={r.back} />
            ) },
            { key: "days", label: "Days", numeric: true, width: 52, render: (r) => r.rem },
            { key: "status", label: "", width: 110, render: (r) => (
              r.rem > 14 ? <Tag tone="negative">{`${Math.round(r.rem / 7)} wks`}</Tag> : <Tag tone="warning" mark="triangle">Close</Tag>
            ) },
          ]}
          rows={injured}
        />
      </Panel>
      <div style={{ display: "grid", gap: "var(--space-4)" }}>
        <Panel title="Workload" padded>
          <div style={{ display: "grid", gap: "var(--space-5)" }}>
            {injured.map((r) => (
              <div key={r.id} style={{ display: "grid", gap: "var(--space-2)" }}>
                <span style={{ fontSize: "var(--font-caption)", color: "var(--text-secondary)" }}>{r.name}</span>
                <WorkloadGauge overs={r.overs} safe={r.safe} />
              </div>
            ))}
            <p style={{ margin: 0, fontSize: "var(--font-micro)", color: "var(--text-faint)", textWrap: "pretty" }}>
              The safe line is InjuryModel.HeavyWorkloadOvers itself, not a display constant.
            </p>
          </div>
        </Panel>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════ PRESS ══ */
/* PRODUCT.md: there is NO manager character, NO board and NO event log yet. So this
   screen carries the copy deck's structure and says plainly what does not exist
   behind it, rather than inventing a press system and letting a reader assume it. */
function Press() {
  const [answered, setAnswered] = React.useState(null);
  return (
    <div style={{ display: "grid", gap: "var(--space-4)", gridTemplateColumns: "1fr 320px", alignItems: "start" }}>
      <Panel title="Pre-match press call" aside={<span style={{ fontSize: "var(--font-micro)", color: "var(--text-faint)" }}>Old Trafford · Wednesday</span>} padded>
        <div style={{ display: "grid", gap: "var(--space-5)" }}>
          <div style={{ display: "flex", gap: "var(--space-4)", alignItems: "flex-start" }}>
            <PlayerAvatar name="Rob Emerson" size={34} />
            <div className="cm-narrative">
              <p style={{ color: "var(--text-primary)" }}>
                "You're 2–1 up with two to play, and you've just watched Rabada run through your
                middle order. Is this side good enough to close a series out?"
              </p>
              <p style={{ fontSize: "var(--font-micro)", color: "var(--text-faint)", margin: 0 }}>
                Rob Emerson · The Cricketer
              </p>
            </div>
          </div>
          <Divider />
          <div style={{ display: "grid", gap: "var(--space-3)" }}>
            {["We've won two Tests. That's the answer.",
              "Rabada bowled well. It happens, and we'll be better for it.",
              "I'd rather talk about Bashir's sixty-one wickets.",
              "No."].map((a) => (
              <button key={a} type="button" onClick={() => setAnswered(a)} style={{
                textAlign: "left", cursor: "pointer", padding: "11px 14px",
                background: answered === a ? "var(--accent-subtle)" : "var(--surface-raised)",
                border: `var(--border-width) solid ${answered === a ? "var(--accent)" : "var(--border)"}`,
                borderRadius: "var(--radius-medium)",
                fontFamily: "var(--font-sans)", fontSize: "var(--font-body)",
                color: answered === a ? "var(--accent)" : "var(--text-secondary)",
              }}>{a}</button>
            ))}
          </div>
          <div style={{ display: "flex", gap: "var(--space-3)" }}>
            <Button variant="primary" disabled={!answered}>Give that answer</Button>
            <Button variant="ghost">Let the media officer handle it</Button>
          </div>
        </div>
      </Panel>
      <Surface tone="warning">
        <div style={{ display: "grid", gap: "var(--space-3)" }}>
          <b style={{ fontSize: "var(--font-caption)", color: "var(--text-primary)" }}>Not built yet</b>
          <p style={{ margin: 0, fontSize: "var(--font-caption)", color: "var(--text-secondary)", textWrap: "pretty" }}>
            PRODUCT.md records that there is no manager character, no board, no press system and no
            event log in the codebase. This screen is the copy deck's structure only — the
            journalists who remember what was said, and the dressing-room reaction to an answer, do
            not exist behind it.
          </p>
          <p style={{ margin: 0, fontSize: "var(--font-micro)", color: "var(--text-faint)", textWrap: "pretty" }}>
            Kept in the kit because design work here will routinely run ahead of the simulation that
            will feed it — but nothing above should be read as a recreation.
          </p>
        </div>
      </Surface>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════ SETTINGS ══ */
/* The surface the light theme has been waiting for. DESIGN.md §6: "the light theme is
   parked... what is missing is a way for the manager to choose it: App.axaml pins
   RequestedThemeVariant='Dark', and that is a settings surface nobody has designed."
   Here it is. Density lives here too. */
function Settings({ theme, onTheme, density, onDensity }) {
  return (
    <div style={{ maxWidth: 720, display: "grid", gap: "var(--space-4)" }}>
      <Panel title="Interface" padded>
        <div style={{ display: "grid", gap: "var(--space-5)" }}>
          <div style={{ display: "grid", gap: "var(--space-2)" }}>
            <span style={{ fontSize: "var(--font-caption)", color: "var(--text-secondary)", fontWeight: "var(--weight-semibold)" }}>Theme</span>
            <Segmented label="Theme" options={["Dark", "Light"]} value={theme} onChange={onTheme} />
            <p style={{ margin: 0, fontSize: "var(--font-micro)", color: "var(--text-faint)", textWrap: "pretty" }}>
              Light exists because light sensitivity runs in both directions, and a manager playing
              in a bright room should not be forced into a dark interface. Its tokens are complete
              and measured; the screens in this kit are drawn for dark.
            </p>
          </div>
          <div style={{ display: "grid", gap: "var(--space-2)" }}>
            <span style={{ fontSize: "var(--font-caption)", color: "var(--text-secondary)", fontWeight: "var(--weight-semibold)" }}>Table density</span>
            <Segmented label="Table density" options={["Comfortable", "Compact"]} value={density} onChange={onDensity} />
            <p style={{ margin: 0, fontSize: "var(--font-micro)", color: "var(--text-faint)", textWrap: "pretty" }}>
              Comfortable for a list you read — a squad, a shortlist, an inbox. Compact for one you
              scan — a scorecard, a league table, ball-by-ball. Above the 1280×720 floor, extra
              height buys more rows, never taller ones.
            </p>
          </div>
        </div>
      </Panel>
      <Panel title="Match day" padded>
        <div style={{ display: "grid", gap: "var(--space-4)" }}>
          <Checkbox label="Ask me at every over break" detail="Off means your standing plan is followed until it runs out." checked onChange={() => {}} />
          <Checkbox label="Stop for injuries" detail="Off sends them to the feed instead." checked onChange={() => {}} />
          <Checkbox label="Watch the ball live by default" detail="The ground animates each delivery as it is bowled." checked={false} onChange={() => {}} />
          <Select label="Default speed" options={["Ball by ball", "Brisk", "Fast", "As fast as it goes"]} />
        </div>
      </Panel>
      <Panel title="Saves" padded>
        <div style={{ display: "grid", gap: "var(--space-4)" }}>
          <Checkbox label="Save automatically at every innings break" checked onChange={() => {}} />
          <KeyValues items={[
            { key: "Saves folder", value: "~/Documents/Cricket Manager/Saves" },
            { key: "This career", value: "England 2027 · 4.2 MB" },
          ]} />
          <div style={{ display: "flex", gap: "var(--space-3)" }}>
            <Button>Save now</Button>
            <Button variant="ghost">Open the folder</Button>
          </div>
        </div>
      </Panel>
    </div>
  );
}

Object.assign(window, { Start, Calendar, Competitions, Inbox, Treatment, Press, Settings });
