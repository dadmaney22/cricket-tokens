/* SQUAD SELECTION. Built from the Squad Selection concept: the 3rd Test squad, Karachi, due Tuesday.
   On the left the fixture and the six rules the selectors check; on the right the squad table with a
   checkbox for the fifteen, a switch for the eleven, and a footer that says whether Confirm is allowed.

   The rules are live: take a player out, add the injured one, or put Shaheen in the XI and the cards
   and the footer change. Confirm is refused until every rule that can be broken is met. Undo steps back
   through every change. */

/* name, role, left-handed, age, ability in stars, expectation, caps, last six (1 well above his average
   to 4 well below), bat average, bowl average, tag */
const SS_PLAYERS = [
  ["Abdullah Shafique", "bat", 0, 25, 3.5, "Certain", 29, [2, 1, 4, 3, 1, 4], "38.40", "–"],
  ["Saim Ayub", "bat", 1, 24, 3, "Waiting", 14, [4, 2, 4, 1, 3, 4], "31.20", "–"],
  ["Shan Masood", "bat", 1, 37, 3, "Certain", 44, [3, 2, 2, 4, 1, 2], "31.90", "–", "C"],
  ["Babar Azam", "bat", 0, 32, 4.5, "Certain", 61, [2, 3, 1, 4, 2, 3], "43.70", "–"],
  ["Saud Shakeel", "bat", 1, 31, 4, "Certain", 24, [3, 1, 2, 4, 1, 1], "48.10", "–"],
  ["Mohammad Rizwan", "wk", 0, 34, 4, "Certain", 38, [4, 1, 3, 2, 4, 2], "41.50", "–", "VC"],
  ["Salman Agha", "ar", 0, 32, 3.5, "Expectant", 25, [3, 2, 4, 1, 3, 4], "39.30", "44.80"],
  ["Aamer Jamal", "ar", 0, 30, 3, "Expectant", 9, [4, 3, 4, 2, 4, 3], "27.00", "28.30"],
  ["Sajid Khan", "bowl", 0, 33, 3.5, "Certain", 14, [3, 2, 4, 2, 3, 3], "14.20", "27.10"],
  ["Noman Ali", "bowl", 1, 40, 3.5, "Certain", 21, [3, 4, 2, 4, 2, 4], "13.80", "24.60"],
  ["Khurram Shahzad", "bowl", 0, 27, 3, "Expectant", 6, [4, 3, 2, 4, 4, 3], "9.40", "31.50"],
  ["Shaheen Shah Afridi", "bowl", 1, 26, 4, "Certain", 33, [4, 2, 4, 3, 1, 4], "14.90", "26.80", "Wkld"],
  ["Abrar Ahmed", "bowl", 0, 28, 3, "Waiting", 12, [4, 4, 4, 4, 3, 4], "6.30", "29.40"],
  ["Kamran Ghulam", "bat", 0, 31, 3, "Waiting", 8, [1, 4, 3, 4, 2, 3], "36.60", "–"],
  ["Imam-ul-Haq", "bat", 1, 30, 3, "Waiting", 26, [4, 4, 2, 3, 4, 3], "37.50", "–"],
  ["Naseem Shah", "bowl", 0, 23, 3.5, "Expectant", 21, [4, 3, 4, 3, 4, 4], "11.20", "34.10", "Inj"]
].map((p, i) => ({ id: i, name: p[0], kind: p[1], left: p[2], age: p[3], ab: p[4], exp: p[5], caps: p[6], form: p[7], bat: p[8], bowl: p[9], tag: p[10] }));

const SS_ICONS = { bat: ["bat"], wk: ["bat", "gloves"], ar: ["bat", "ball"], bowl: ["ball"] };
const SS_ROLE = { bat: "Batter", wk: "Wicketkeeper batter", ar: "All-rounder", bowl: "Bowler" };
const SS_FORM = ["Well above his average", "Above his average", "Below his average", "Well below his average"];
const SS_TAGS = { C: ["accent", "C"], VC: ["info", "VC"], Wkld: ["warning", "Wkld"], Inj: ["negative", "Inj"] };
const SS_EXP = { Certain: "var(--text-primary)", Expectant: "var(--text-secondary)", Waiting: "var(--text-muted)" };

function ssAvgGrade(v, bowl) {
  const n = +v;
  return bowl ? (n <= 26 ? 1 : n <= 30 ? 2 : n <= 34 ? 3 : 4) : (n >= 45 ? 1 : n >= 35 ? 2 : n >= 25 ? 3 : 4);
}

function SquadSelection({ onOpenPlayer }) {
  const { Panel, RuleCard, FooterBar, Button, Icon, Switch, Checkbox, Roundel, Tag, GradeMark, StarRating, PlayerAvatar, Segmented } = window.CricketManagerDesignSystem_9ca33b;
  const [squad, setSquad] = React.useState(() => new Set(SS_PLAYERS.filter(r => r.tag !== "Inj").map(r => r.id)));
  const [xi, setXi] = React.useState([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
  const [xiOnly, setXiOnly] = React.useState(false);
  const [hist, setHist] = React.useState([]);
  const save = () => setHist(h => h.concat([[new Set(squad), xi.slice()]]));

  const toggleSquad = id => { save(); const s = new Set(squad); if (s.has(id)) { s.delete(id); setXi(xi.filter(x => x !== id)); } else s.add(id); setSquad(s); };
  const toggleXi = id => {
    if (xi.includes(id)) { save(); setXi(xi.filter(x => x !== id)); }
    else if (xi.length < 11) { save(); setXi(xi.concat([id])); setSquad(new Set(squad).add(id)); }
  };
  const undo = () => { const h = hist[hist.length - 1]; if (h) { setSquad(h[0]); setXi(h[1]); setHist(hist.slice(0, -1)); } };
  const clear = () => { save(); setSquad(new Set()); setXi([]); };
  const panel = () => { save(); setSquad(new Set(SS_PLAYERS.filter(r => r.tag !== "Inj").map(r => r.id))); setXi([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10]); };

  const XI = xi.map(i => SS_PLAYERS[i]);
  const keepers = XI.filter(r => r.kind === "wk").length;
  const bowlers = XI.filter(r => r.kind === "bowl" || r.kind === "ar").length;
  const injNamed = squad.has(15), shaheenIn = xi.includes(11);
  /* name, count, met, description, objective (a rule the game warns about but does not forbid) */
  const rules = [
    ["Squad of fifteen", squad.size + " / 15", squad.size === 15, "Fifteen names, announced Tue 27 Oct."],
    ["Playing XI", xi.length + " / 11", xi.length === 11, "Eleven from the fifteen. Provisional until the toss."],
    ["Wicketkeeper", keepers + " / 1", keepers === 1, "Exactly one keeper in the XI."],
    ["Bowling options", bowlers + " / 5 min", bowlers >= 5, "At least five, all-rounders included."],
    ["Fitness", injNamed ? "Naseem named" : "All fit", !injNamed, "Naseem Shah is back Mon 2 Nov, after the toss."],
    ["Workload", shaheenIn ? "Shaheen over" : "Within limits", !shaheenIn, "Objective. Shaheen is at 84 of his 90 agreed overs.", true]
  ];
  const broken = rules.filter(r => !r[2] && !r[4]).length;
  const rows = SS_PLAYERS.filter(r => !xiOnly || xi.includes(r.id));

  return (
    <div className="k-sel">
      <div className="k-col">
        <section className="cm-surface card">
          <div className="k-fix">
            <div className="tt"><span className="ti"><Icon name="trophy" size={20} /></span><div><b>3rd Test · Karachi</b><div style={{ fontSize: "var(--font-caption)", color: "var(--text-secondary)" }}>National Stadium · Sat 31 Oct</div></div></div>
            <div className="vs"><Roundel code="ENG" />v England · series 1–0 up</div>
            <div className="k-open"><span className="cm-ring"><Icon name="check" /></span>Open <span className="w">· closes Tue 27 Oct</span></div>
          </div>
          <div className="k-rules">
            {rules.map(([n, c, ok, d, obj]) => <RuleCard key={n} name={n} count={c} state={ok ? "ok" : obj ? "warn" : "bad"} status={ok ? "Met" : obj ? "Objective" : "Not met"} description={d} />)}
          </div>
        </section>
        <div className="k-minis2">
          <div className="k-mini"><h3>Pitch report</h3><span className="big" style={{ fontSize: "14.5px" }}>Seam on day one</span><span className="sub">Turn from day three</span></div>
          <div className="k-mini"><h3>Shaheens</h3><span className="big">3 ready</span><span className="sub">Omair, Kamran, M Ali</span></div>
        </div>
      </div>

      <section className="cm-surface card k-tw">
        <div className="k-th">
          <h2>Test squad</h2>
          <Button icon={<Icon name="users" size={14} />}>Overview<Icon name="down" size={12} /></Button>
          <span className="push"><Switch label="XI only" checked={xiOnly} onChange={e => setXiOnly(e.target.checked)} /><Button>Filter<Icon name="down" size={12} /></Button></span>
        </div>
        <div className="k-sc">
          <table className="k-tbl">
            <thead><tr><th>Sq</th><th>XI</th><th>Bat</th><th>Status</th><th>Player</th><th>Role</th><th className="n">Age</th><th>Ability</th><th>Expectation</th><th className="n">Caps</th><th>Last 6</th><th className="n">Bat avg</th><th className="n">Bowl avg</th></tr></thead>
            <tbody>
              {rows.map(r => {
                const inSq = squad.has(r.id), pos = xi.indexOf(r.id), tag = r.tag && SS_TAGS[r.tag];
                return <tr key={r.id} className={(inSq ? "" : "out ") + (pos >= 0 ? "xi" : "")}>
                  <td><Checkbox aria-label={r.name + " in the squad"} checked={inSq} onChange={() => toggleSquad(r.id)} /></td>
                  <td><Switch aria-label={r.name + " in the XI"} checked={pos >= 0} disabled={r.tag === "Inj"} onChange={() => toggleXi(r.id)} /></td>
                  <td>{pos >= 0 ? <span className="k-ord" title={"Batting at " + (pos + 1)}>{pos + 1}</span> : <span className="gl">–</span>}</td>
                  <td>{tag ? <Tag tone={tag[0]}>{tag[1]}</Tag> : null}</td>
                  <td><span className="k-who"><PlayerAvatar name={r.name} size={26} />
                    {r.name === "Saud Shakeel" && onOpenPlayer ? <button type="button" className="k-name" title="Open profile" onClick={() => onOpenPlayer(r)}>{r.name}</button> : <b>{r.name}</b>}
                    {r.left ? <span className="gl" style={{ fontSize: "var(--font-micro)" }} title="Left-hand bat">LHB</span> : null}</span></td>
                  <td><span className="k-rc" title={SS_ROLE[r.kind]}>{["bat", "ball", "gloves"].map(x => <span key={x} className={SS_ICONS[r.kind].includes(x) ? "on" : ""}><Icon name={x} size={13} /></span>)}</span></td>
                  <td className="n">{r.age}</td>
                  <td><StarRating value={r.ab / 5} size={13} /></td>
                  <td style={{ color: SS_EXP[r.exp] }}>{r.exp}</td>
                  <td className="n">{r.caps}</td>
                  <td><span className="k-sq" role="img" aria-label={"Last six innings: " + r.form.map(g => SS_FORM[g - 1].toLowerCase()).join(", ")}>{r.form.map((g, i) => <i key={i} className={"g" + g} title={SS_FORM[g - 1]} />)}</span></td>
                  <td className="n">{r.bat === "–" ? <span className="gl">–</span> : <GradeMark grade={ssAvgGrade(r.bat)}>{r.bat}</GradeMark>}</td>
                  <td className="n">{r.bowl === "–" ? <span className="gl">–</span> : <GradeMark grade={ssAvgGrade(r.bowl, true)}>{r.bowl}</GradeMark>}</td>
                </tr>;
              })}
            </tbody>
          </table>
        </div>
        <div className="k-keybar">
          <span><Tag tone="accent">C</Tag>Captain</span><span><Tag tone="info">VC</Tag>Vice-captain</span>
          <span><Tag tone="warning">Wkld</Tag>Near workload limit</span><span><Tag tone="negative">Inj</Tag>Injured</span>
          <span className="push">Last 6: each square is an innings against his own average</span>
        </div>
        <FooterBar
          tone={broken ? "negative" : "positive"}
          state={broken ? broken + " rule" + (broken > 1 ? "s" : "") + " not met. Confirm is refused until they are." : "Squad selection meets every rule"}
        >
          <Button icon={<Icon name="undo" size={14} />} disabled={!hist.length} onClick={undo}>Undo</Button>
          <Button onClick={clear}>Clear all</Button>
          <Button onClick={panel}>Use the panel's side</Button>
          <Button>Ask the assistant</Button>
          <Button variant="primary" disabled={!!broken}>Confirm the squad</Button>
        </FooterBar>
      </section>
    </div>
  );
}

Object.assign(window, { SquadSelection, SS_PLAYERS });
