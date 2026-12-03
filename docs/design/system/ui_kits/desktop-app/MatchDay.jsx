/* MATCH DAY. Built from the Match Day concept: Pakistan v England, 2nd Test, Multan, day 3, England
   231-6 in the second innings, leading by 175. The score band across the top, the scorecard and the
   drawn surfaces on the left, the decision column on the right, and the play bar pinned under all of it.

   The scorecard still leads, as the original kit decided; the drawn surfaces sit beside it and the
   decision column holds the controls. The right column is 384px (--decision-column-width). */

const MD_BAT = [
  ["Z Crawley", "c Rizwan b Khurram", 14, 31, 2, 0], ["B Duckett", "lbw b Noman", 38, 52, 6, 0], ["O Pope", "c Shafique b Sajid", 22, 49, 3, 0],
  ["J Root", "st Rizwan b Noman", 41, 88, 4, 0], ["H Brook", "not out", 71, 104, 8, 2, 1], ["B Stokes", "c Saim b Sajid", 9, 21, 1, 0],
  ["J Smith", "b Sajid", 18, 33, 2, 0], ["C Woakes", "not out", 5, 17, 1, 0, 0], ["B Carse"], ["G Atkinson"], ["S Bashir"]
];
/* name, overs, maidens, runs, wickets, stamina 0 to 1, is-bowling */
const MD_BOWL = [
  ["Khurram Shahzad", "12", 2, 41, 1, 0.62], ["Aamer Jamal", "9", 1, 33, 0, 0.7], ["Sajid Khan", "22.4", 4, 70, 3, 0.34, 1],
  ["Noman Ali", "20", 5, 48, 2, 0.46], ["Salman Agha", "6", 0, 22, 0, 0.88], ["Saim Ayub", "2", 0, 4, 0, 0.95]
];
const MD_FEED = [
  ["71.4", "dot", "·", "Sajid to Brook, defended back down the pitch."],
  ["71.3", "boundary", "4", "Sajid to Brook, swept fine and hard. Four."],
  ["71.2", "run", "1", "Sajid to Woakes, pushed into the covers for one."],
  ["71.1", "dot", "·", "Sajid to Woakes, turns past the bat. Appeal for stumping, not out."],
  ["70.6", "dot", "·", "Noman to Woakes, arm ball, played back to the bowler."],
  ["70.5", "wicket", "W", "Noman to Smith, bowled. Through the gate on the drive. Smith 18 (33)."],
  ["70.4", "run", "1", "Noman to Brook, worked to deep midwicket."]
];
const MD_FIELD = [[0.57, 0.68, "slip"], [0.41, 0.6, "sh leg"], [0.59, 0.58, "silly pt"], [0.27, 0.5, "mw"], [0.34, 0.26, "mid-on"], [0.66, 0.26, "mid-off"], [0.8, 0.5, "cover"], [0.12, 0.7, "deep sq"], [0.3, 0.1, "long-on"]];

/* Scoring shots are drawn from a seed, so the wagon wheel is the same on every load. They stand in for
   the shots the match engine records; none of them is a real innings. */
function mdRng(s) { return () => (s = (s * 9301 + 49297) % 233280) / 233280; }
function mdShots(seed, n4, n1, prefs) {
  const r = mdRng(seed), out = [], pick = () => prefs[Math.floor(r() * prefs.length)];
  for (let i = 0; i < n4; i++) out.push({ a: pick() + (r() - 0.5) * 34, runs: i % 5 === 4 ? 6 : 4 });
  for (let i = 0; i < n1; i++) out.push({ a: pick() + (r() - 0.5) * 50, runs: r() > 0.7 ? 2 : 1, d: r() });
  return out;
}
const MD_BROOK = mdShots(7, 10, 22, [70, 105, 290, 250, 15, 340]);
const MD_WOAKES = mdShots(21, 1, 2, [75, 300]);
const MD_WORDS = ["Contain", "Dry up", "Balanced", "Attack", "All out"];
const MD_BALLS = [
  { outcome: "dot" }, { outcome: "run", label: "1" }, { outcome: "boundary", label: "4" }, { outcome: "dot" }, { outcome: "pending" }, { outcome: "pending" }
];

function MdManhattan() {
  const r = mdRng(17), n = 72, W = 420, H = 170, bw = (W - 30) / n;
  const bars = [];
  for (let i = 0; i < n; i++) {
    const v = Math.round(r() * 7), h = v / 10 * (H - 24), x = 22 + i * bw;
    bars.push(<rect key={"b" + i} x={x.toFixed(1)} y={H - 18 - h} width={(bw - 1.2).toFixed(1)} height={h} rx="1" style={{ fill: i === n - 1 ? "var(--accent)" : "var(--pip-run)" }} />);
    if ([9, 20, 33, 51, 58, 70].includes(i)) bars.push(<circle key={"w" + i} cx={x + 2} cy={H - 24 - h} r="3" style={{ fill: "var(--negative)" }} />);
  }
  return <div>
    <svg viewBox={"0 0 " + W + " " + H} width="100%" role="img" aria-label="Runs in each of the 72 overs, wickets marked">
      {[0, 4, 8].map(v => <g key={v}><line x1="22" x2={W - 8} y1={H - 18 - v / 10 * (H - 24)} y2={H - 18 - v / 10 * (H - 24)} style={{ stroke: "var(--border)" }} />
        <text x="16" y={H - 15 - v / 10 * (H - 24)} textAnchor="end" fontSize="9" style={{ fill: "var(--text-muted)" }}>{v}</text></g>)}
      {bars}
      {[10, 20, 30, 40, 50, 60, 70].map(o => <text key={o} x={22 + o * bw} y={H - 4} textAnchor="middle" fontSize="9" style={{ fill: "var(--text-muted)" }}>{o}</text>)}
    </svg>
    <div className="k-keyline">
      <span><i style={{ width: 9, height: 9, borderRadius: "50%", background: "var(--negative)", display: "inline-block" }} />Wicket in the over</span>
      <span><i style={{ width: 9, height: 9, borderRadius: 2, background: "var(--accent)", display: "inline-block" }} />This over</span>
    </div>
  </div>;
}

function MdPitch() {
  const { PitchMap } = window.CricketManagerDesignSystem_9ca33b;
  /* [across 0 to 1, metres from the batter's end 0 to 10]; drawn three times wider than it was bowled. */
  const marks = [[0.5, 5.4], [0.42, 6.2], [0.55, 4.8], [0.47, 5.8]].map((m, i) => ({ x: 0.5 + (m[0] - 0.5) * 3, y: m[1] / 10, ballInOver: i + 1 }));
  return <div className="k-pitchrow">
    <PitchMap marks={marks} width={200} />
    <div style={{ display: "grid", gap: 14, alignContent: "center" }}>
      <div style={{ display: "grid", gap: 6 }}>
        <span className="cm-mlab">Line · this over</span>
        <div className="k-linebar"><span>1</span><span>3</span></div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 3fr", fontSize: "var(--font-label)", color: "var(--text-muted)" }}><span>Off</span><span>Stumps</span></div>
      </div>
      <div className="k-three">{[["On a length", "3 of 4"], ["Beaten", "1"], ["Spell econ", "2.83"]].map(([k, v]) => <div key={k}><span className="cm-mlab">{k}</span><b>{v}</b></div>)}</div>
      <span style={{ fontSize: "var(--font-note)", color: "var(--text-muted)" }}>Sajid, over 72 so far. Line drawn three times wider.</span>
    </div>
  </div>;
}

function MatchDay() {
  const ns = window.CricketManagerDesignSystem_9ca33b;
  const { ScoreBand, Panel, Segmented, Tag, Pip, PlayerAvatar, SegmentGauge, GradeMark, PlayerCard, WagonWheel, AimPitch, ApproachStepper, Switch, Surface, Button, Icon, PlayFooter } = ns;
  const [card, setCard] = React.useState("Detailed");
  const [mid, setMid] = React.useState("Wagon");
  const [playing, setPlaying] = React.useState(true);
  const [speed, setSpeed] = React.useState("Ball");
  const [newBall, setNewBall] = React.useState(true);
  const [bats, setBats] = React.useState([
    { id: "brook", name: "Harry Brook", r: 71, b: 104, hand: "RHB", strike: true, avg: "56.10", status: "Well set", agg: 4, aim: [1, 1], side: "round", sh: MD_BROOK },
    { id: "woakes", name: "Chris Woakes", r: 5, b: 17, hand: "LHB", avg: "27.30", status: "New", agg: 4, aim: [0, 0], side: "over", sh: MD_WOAKES }
  ]);
  const upd = (i, patch) => setBats(bs => bs.map((b, k) => k === i ? Object.assign({}, b, patch) : b));
  const compact = card === "Compact";

  const batRows = compact ? MD_BAT.filter(r => r[1] === "not out") : MD_BAT;
  const bowlRows = compact ? MD_BOWL.filter(r => r[6]) : MD_BOWL;

  return (
    <>
      <ScoreBand
        team={{ code: "ENG" }} score="231-6" overs="72 ov" line="England · 2nd innings · lead by 175"
        versus={{ code: "PAK", name: "Pakistan", score: "412" }}
        stats={[{ label: "Partnership", value: "16 (24)" }, { label: "Run rate", value: "3.20" }, { label: "Last 10 ov", value: "29-2" }, { label: "New ball", value: "In 8 ov" }, { label: "Session", value: "Day 3 · afternoon" }]}
        over={{ label: "This over · Sajid", balls: MD_BALLS }}
      />
      <div className="k-scroll">
        <div className="k-md">
          <div className="k-lcol">
            <Panel title="England · 2nd innings" aside={<Segmented label="Scorecard" options={["Detailed", "Compact"]} value={card} onChange={setCard} />} flush>
              <table className="k-tbl">
                <thead><tr><th>Batter</th><th>How out</th><th className="n">R</th><th className="n">B</th><th className="n">4s</th><th className="n">6s</th><th className="n">SR</th></tr></thead>
                <tbody>
                  {batRows.map(r => r.length < 2
                    ? <tr key={r[0]} className="yet"><td>{r[0]}</td><td colSpan="6">Yet to bat</td></tr>
                    : <tr key={r[0]} className={r[6] ? "strk" : ""}>
                        <td><span className="k-who"><PlayerAvatar name={r[0]} size={26} /><b>{r[0]}</b>{r[6] ? <Tag tone="accent">On strike</Tag> : null}</span></td>
                        <td className="how">{r[1]}</td>
                        <td className={"n" + (r[2] >= 50 ? " r50" : "")} style={{ fontWeight: 700 }}>{r[2]}{r[1] === "not out" ? "*" : ""}</td>
                        <td className="n">{r[3]}</td><td className="n">{r[4]}</td><td className="n">{r[5]}</td><td className="n">{(r[2] / r[3] * 100).toFixed(2)}</td>
                      </tr>)}
                </tbody>
              </table>
              <div className="k-tot"><span>Extras <b>12</b> (b 7, lb 5)</span><span>Total <b>230-6</b> (71.4 ov) · Fall: 22, 61, 109, 141, 169, 214</span></div>
              <table className="k-tbl">
                <thead><tr><th>Bowler</th><th className="n">O</th><th className="n">M</th><th className="n">R</th><th className="n">W</th><th className="n">Econ</th><th>Stamina</th></tr></thead>
                <tbody>
                  {bowlRows.map(r => {
                    const o = r[1].split("."), balls = +o[0] * 6 + (+o[1] || 0), e = r[3] / (balls / 6), tired = r[5] < 0.4;
                    return <tr key={r[0]} className={r[6] ? "strk" : ""}>
                      <td><span className="k-who"><PlayerAvatar name={r[0]} size={26} /><b>{r[0]}</b>{r[6] ? <Tag>Bowling</Tag> : null}</span></td>
                      <td className="n">{r[1]}</td><td className="n">{r[2]}</td><td className="n">{r[3]}</td>
                      <td className="n" style={{ fontWeight: 700, color: r[4] >= 3 ? "var(--accent)" : undefined }}>{r[4]}</td>
                      <td className="n"><GradeMark grade={e < 2.8 ? 1 : e < 3.5 ? 2 : 3}>{e.toFixed(2)}</GradeMark></td>
                      <td><SegmentGauge value={Math.max(1, Math.round(r[5] * 5))} tone={tired ? "warn" : "ok"} word={tired ? "Tiring" : r[5] < 0.7 ? "Good" : "Fresh"} label="" /></td>
                    </tr>;
                  })}
                </tbody>
              </table>
            </Panel>

            <div className="k-two">
              <Panel title="The middle" aside={<Segmented label="View" options={["Wagon", "Pitch", "Manhattan"]} value={mid} onChange={setMid} />} padded={false}>
                <div className="k-mid">
                  {mid === "Wagon" ? <>
                    <WagonWheel shots={MD_BROOK} field={MD_FIELD} width={380} height={300} />
                    <div className="k-cap"><span>Brook's scoring shots · field set for Sajid</span><span><b>8</b> fours · <b>2</b> sixes</span></div>
                  </> : mid === "Pitch" ? <MdPitch /> : <MdManhattan />}
                </div>
              </Panel>
              <Panel title="Ball by ball" aside={<button type="button" className="k-more">Commentary<Icon name="right" size={12} /></button>} padded={false}>
                <div className="k-feed">
                  {MD_FEED.map((f, i) => <div key={i} className={"b" + (f[1] === "wicket" ? " wk" : "")}><span className="o">{f[0]}</span><Pip outcome={f[1]} style={{ width: 24, height: 24, fontSize: "var(--font-micro)" }}>{f[2]}</Pip><span>{f[3]}</span></div>)}
                </div>
              </Panel>
            </div>
          </div>

          <div className="k-rail">
            <PlayerCard
              yours team="PAK" name="Sajid Khan" initials="SK"
              tags={[{ label: "Your bowler", tone: "accent" }, { label: "Off-spin" }, { label: "Spell 6-1-17-1" }]}
              figure={{ value: "3-70", caption: "22.4 overs" }}
            >
              <div className="cm-figs">{[["O", "22.4"], ["M", "4"], ["R", "70"], ["W", "3"], ["Econ", "3.09"]].map(([k, v]) => <div key={k}><span className="cm-mlab">{k}</span><b>{v}</b></div>)}</div>
              <div className="cm-meters">
                <SegmentGauge label="Stamina" value={2} tone="warn" word="Tiring" />
                <SegmentGauge label="Rhythm" value={4} tone="ok" word="Grooved" />
              </div>
              <div className="cm-obtns">
                <Button icon={<Icon name="plan" size={14} />}>Team plan</Button>
                <Button icon={<Icon name="swap" size={14} />}>Change bowler</Button>
              </div>
            </PlayerCard>

            {bats.map((p, i) => (
              <PlayerCard
                key={p.id} team="ENG" name={p.name} initials={p.name.split(" ").map(w => w[0]).join("")}
                tags={[].concat(p.strike ? [{ label: "On strike", tone: "accent" }] : [], [{ label: p.hand }, { label: p.status, tone: p.status === "Well set" ? "warning" : "neutral" }])}
                figure={{ value: p.r + "*", caption: p.b + " balls" }}
                footer={<div className="cm-ofoot"><span className="l">Field <b>{p.agg >= 4 ? "Attacking" : p.agg >= 3 ? "Balanced" : "Saving runs"}</b></span><Button icon={<Icon name="field" size={14} />}>Change field</Button></div>}
              >
                <div className="cm-meters" style={{ padding: "0 14px 8px" }}>
                  <SegmentGauge label="Settled" value={p.strike ? 5 : 1} tone="ok" />
                  <SegmentGauge label="Confidence" value={p.strike ? 4 : 2} tone="info" />
                  <span className="cm-gauge" style={{ marginLeft: "auto" }}>Avg<b style={{ color: "var(--text-primary)" }}>{p.avg}</b></span>
                </div>
                <div className="cm-obody">
                  <div className="colh"><span className="cm-mlab">Scoring</span><WagonWheel shots={p.sh} width={150} height={124} /></div>
                  <div className="colh"><span className="cm-mlab">Aim</span><AimPitch selected={p.aim} side={p.side} hand={p.hand} onSelect={a => upd(i, { aim: a })} onSide={s => upd(i, { side: s })} /></div>
                  <ApproachStepper value={p.agg} words={MD_WORDS} onChange={v => upd(i, { agg: v })} />
                </div>
              </PlayerCard>
            ))}

            <Surface style={{ padding: "10px 14px" }}><Switch block label="Take the new ball when due" checked={newBall} onChange={e => setNewBall(e.target.checked)} /></Surface>
          </div>
        </div>
      </div>
      <PlayFooter
        state={playing ? "Play is on." : "Play is held."} next="Over break"
        step={speed === "Ball" ? "Ball" : "Over"} onStep={setSpeed}
        primary={playing ? "Hold play" : "Play on"} onPrimary={() => setPlaying(p => !p)}
      />
    </>
  );
}

Object.assign(window, { MatchDay });
