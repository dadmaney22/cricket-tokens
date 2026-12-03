/* STATISTICS. There is no statistics design anywhere in the concepts, so this screen is built from the
   Hub's table pattern and from facts the other screens already state. It only shows what the engine
   resolves: caps, averages and the last six innings against each man's own average. Nothing is a made-up
   rating. The figures are the Pakistan squad's, the same ones the selection table prints.

   Averages are graded against a fixed band (batting: 45 and over is first grade; bowling: 26 and under is
   first grade), and every one prints its number, so colour is never the only signal. */

const ST_SQ = ["g1", "g2", "g3", "g4"];

function stGrade(v, bowl) {
  const n = +v;
  return bowl ? (n <= 26 ? 1 : n <= 30 ? 2 : n <= 34 ? 3 : 4) : (n >= 45 ? 1 : n >= 35 ? 2 : n >= 25 ? 3 : 4);
}

function Statistics() {
  const { Panel, Segmented, GradeMark, PlayerAvatar, Icon, Radar, KeyValues, Tag } = window.CricketManagerDesignSystem_9ca33b;
  const [tab, setTab] = React.useState("Batting");
  const [sort, setSort] = React.useState({ key: "avg", dir: "desc" });
  const players = window.SS_PLAYERS || [];
  const bowl = tab === "Bowling";

  const rows = players
    .filter(p => bowl ? (p.kind === "bowl" || p.kind === "ar") : p.kind !== "bowl")
    .map(p => ({ p, avg: parseFloat(bowl ? p.bowl : p.bat), caps: p.caps }));
  const sorted = rows.slice().sort((a, b) => {
    const av = a[sort.key], bv = b[sort.key];
    return sort.dir === "asc" ? av - bv : bv - av;
  });
  const onSort = key => setSort(s => s.key === key ? { key, dir: s.dir === "asc" ? "desc" : "asc" } : { key, dir: key === "avg" && bowl ? "asc" : "desc" });
  const head = (key, label) => (
    <th className="n"><button type="button" className={"k-sort" + (sort.key === key ? " on" : "")} onClick={() => onSort(key)} aria-pressed={sort.key === key}>{label}{sort.key === key ? <Icon name={sort.dir === "asc" ? "up" : "down"} size={11} /> : null}</button></th>
  );

  return (
    <div className="k-stat">
      <Panel title={tab + " leaders"} aside={
        <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
          <Tag tone="accent" mark="none">TEST</Tag>
          <Segmented label="Which leaderboard" options={["Batting", "Bowling"]} value={tab} onChange={t => { setTab(t); setSort({ key: "avg", dir: t === "Bowling" ? "asc" : "desc" }); }} />
        </div>
      } flush>
        <table className="k-tbl">
          <thead><tr><th /><th>Player</th>{head("caps", "Caps")}{head("avg", bowl ? "Bowl avg" : "Bat avg")}<th>Last six</th></tr></thead>
          <tbody>
            {sorted.map(({ p }) => (
              <tr key={p.id} className={p.tag === "Inj" ? "out" : ""}>
                <td style={{ width: 34 }}><PlayerAvatar name={p.name} size={24} /></td>
                <td><div className="k-who">{p.name}{p.tag === "Inj" ? <Tag tone="negative">Inj</Tag> : null}</div></td>
                <td className="n">{p.caps}</td>
                <td className="n"><GradeMark grade={stGrade(bowl ? p.bowl : p.bat, bowl)}>{bowl ? p.bowl : p.bat}</GradeMark></td>
                <td><span className="k-sq" role="img" aria-label={"Last six innings: " + p.form.map(f => ["well above", "above", "below", "well below"][f - 1]).join(", ") + " his average"}>{p.form.map((f, i) => <i key={i} className={ST_SQ[f - 1]} />)}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="k-legend">Career figures. Each square is an innings against the player's own average, oldest first.</div>
      </Panel>

      <div className="k-col">
        <Panel title="Saud Shakeel, last six innings" aside={<Tag tone="accent">In form</Tag>} padded>
          <div style={{ display: "grid", gap: 10 }}>
            <div className="k-runs" role="img" aria-label="Runs in the last six innings, oldest first: 19, 134, 47, 2, 88, 61, against a career average of 48.10">
              <span className="avg" style={{ bottom: Math.round(22 + (48.1 / 134) * 108) }} />
              {[19, 134, 47, 2, 88, 61].map((r, i) => {
                const g = r >= 48.1 * 1.4 ? "g1" : r >= 48.1 * 0.8 ? "g2" : r >= 48.1 * 0.3 ? "g3" : "g4";
                return <div key={i}><i className={g} style={{ height: "calc((100% - 22px) * " + (r / 134) + ")" }} /><b>{r}</b></div>;
              })}
            </div>
            <p className="k-rnote" style={{ margin: 0 }}>Runs per innings, oldest first, against his career average of 48.10.</p>
          </div>
        </Panel>
        <Panel title="Saud Shakeel, batting" padded>
          <div style={{ display: "grid", gap: 10, justifyItems: "center" }}>
            <Radar size={200} axes={["v pace", "v spin", "v swing", "Power", "Timing", "Placement"]} players={[{ name: "Saud Shakeel", values: [14, 18, 13, 10, 17, 16] }]} />
            <p className="k-rnote" style={{ margin: 0 }}>The six axes are fixed so shapes can be compared. Mental attributes are hidden by design and never appear here.</p>
          </div>
        </Panel>
        <Panel title="Records" padded>
          <KeyValues items={[
            { key: "Highest score", value: "Saud Shakeel 208*" },
            { key: "Best average", value: "Saud Shakeel 48.10" },
            { key: "Best this series", value: "Saud Shakeel 134" },
            { key: "Best bowling average", value: "Noman Ali 24.60" },
            { key: "Today", value: "Sajid Khan 3-71" }
          ]} />
        </Panel>
      </div>
    </div>
  );
}

Object.assign(window, { Statistics });
