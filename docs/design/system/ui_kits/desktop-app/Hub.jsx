/* THE HUB. Three columns: the inbox (the thing the game wants a decision on), the news and the next
   fixtures in the middle, the fixture list and the competition table on the right. Built from the Hub
   concept: Pakistan v England, day 3 of the 2nd Test in Multan, Saturday 24 October 2026.

   The inbox is the only column that scrolls inside itself. A message that blocks play is orange and says
   "Blocks"; a decision says "Decision"; nothing here is told by colour alone. */

const HUB_MSGS = [
  { day: "Sat 24 Oct" },
  { id: "over", ic: "ball", from: "Match day · Multan", t: "Over break. Who bowls the 73rd?", time: "13:40", unread: true, urgent: true, tag: ["warning", "Blocks"], decision: true },
  { id: "squad", ic: "users", from: "Selectors", t: "Name the squad for the 3rd Test by Tue 27 Oct", time: "09:10", unread: true, tag: ["warning", "Decision"], chat: true, decision: true },
  { id: "med", ic: "medic", from: "PCB medical · Dr Sohail Saleem", t: "Shaheen is at 84 of his 90 agreed overs", time: "08:30", unread: true, tag: ["warning", "Decision"], decision: true },
  { day: "Fri 23 Oct" },
  { id: "analyst", ic: "scope", from: "Analyst · Talha Butt", t: "England v spin: where Brook scores", time: "21:15", unread: true, ack: true },
  { id: "media", ic: "mic", from: "Media manager", t: "Day two press: Saud asked about his 134", time: "19:02", ack: true },
  { id: "shaheens", ic: "whistle", from: "Shaheens · Abdul Rehman", t: "Haseebullah 141 in Abbottabad", time: "16:40", ack: true },
  { day: "Mon 12 Oct" },
  { id: "result", ic: "trophy", from: "Result", t: "Pakistan won the 1st Test by 7 wickets", time: "15:55", ack: true },
  { id: "pcb", ic: "clip", from: "PCB", t: "The board's target stands: reach the WTC final", time: "10:00", ack: true }
];

const HUB_FIXTURES = [
  ["Thu 8 Oct", "ENG", "H", "won", "W · 7 wkts"],
  ["Thu 22 Oct", "ENG", "H", "live", "Live"],
  ["Sat 31 Oct", "ENG", "H", "up", "10:00"],
  ["Sat 26 Dec", "SA", "A", "up", "13:00"],
  ["Sun 3 Jan", "SA", "A", "up", "10:30"],
  ["Thu 4 Mar", "BAN", "H", "up", "09:30"],
  ["Thu 20 May", "WI", "A", "up", "14:00"]
];
const HUB_NAMES = { ENG: "England", SA: "South Africa", BAN: "Bangladesh", WI: "West Indies" };

/* code, name, matches, wins, percentage, movement, is-us */
const HUB_WTC = [
  ["AUS", "Australia", 12, 8, "72.22", ""], ["SA", "South Africa", 9, 5, "62.96", "up"], ["PAK", "Pakistan", 10, 6, "60.00", "up", 1],
  ["IND", "India", 14, 7, "54.76", "down"], ["ENG", "England", 15, 7, "48.89", "down"], ["NZ", "New Zealand", 8, 3, "41.67", ""],
  ["SL", "Sri Lanka", 9, 3, "38.89", ""], ["WI", "West Indies", 9, 2, "22.22", ""], ["BAN", "Bangladesh", 8, 1, "16.67", ""]
];

/* day number, events [kind, text], icons, is-today. Mon 19 Oct to Sun 1 Nov. */
const HUB_DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const HUB_CAL = [
  [19, [], ["dumb"]], [20, [], ["dumb", "clip"]], [21, [], ["plane"]], [22, [["test", "Test · D1"]], []], [23, [["test", "Test · D2"]], []],
  [24, [["test", "Test · D3"]], [], 1], [25, [["test", "Test · D4"]], []], [26, [["test", "Test · D5"], ["press", "Press"]], []],
  [27, [["dead", "Squad due"]], ["bed"]], [28, [], ["plane"]], [29, [], ["dumb", "bat", "ball"]], [30, [], ["dumb"]],
  [31, [["test", "3rd Test · D1"]], []], [1, [["test", "Test · D2"]], []]
];
const HUB_EVICON = { test: "ball", dead: "alert", press: "mic" };

function Hub({ onGo }) {
  const { Panel, Segmented, Tag, Roundel, Icon, Button, GradeMark } = window.CricketManagerDesignSystem_9ca33b;
  const [filter, setFilter] = React.useState("all");
  const [msgs, setMsgs] = React.useState(HUB_MSGS);
  const [sel, setSel] = React.useState("squad");

  const real = msgs.filter(m => m.id);
  const nDecisions = real.filter(m => m.decision).length;
  const nUnread = real.filter(m => m.unread).length;
  const shown = msgs.filter(m => !m.id || filter === "all" || (filter === "decisions" ? m.decision : m.unread));
  /* A day heading is only worth showing if a message sits under it. */
  const visible = shown.filter((m, i) => m.id || (shown[i + 1] && shown[i + 1].id));
  const open = id => { setSel(id); setMsgs(ms => ms.map(m => m.id === id ? Object.assign({}, m, { unread: false }) : m)); };

  return (
    <div className="k-hub">
      <section className="cm-surface card k-inbox">
        <div className="cm-ch"><h2>Inbox</h2><button type="button" className="k-more" onClick={() => onGo && onGo("inbox")}>Open inbox<Icon name="right" size={12} /></button></div>
        <div className="k-ibar">
          <Segmented label="Show" value={filter} onChange={setFilter} options={[{ value: "all", label: "All" }, { value: "decisions", label: "Decisions " + nDecisions }, { value: "unread", label: "Unread " + nUnread }]} />
          <div className="k-iacts"><Icon name="search" /><Icon name="dchk" /><Icon name="dots" /></div>
        </div>
        <div className="k-list">
          {visible.map((m, i) => m.id ? (
            <button type="button" key={m.id} className={"k-msg" + (m.unread ? " unread" : "") + (m.urgent ? " urgent" : "") + (sel === m.id ? " sel" : "")} onClick={() => open(m.id)}>
              <i className="dot" aria-hidden="true" />
              <span className="ic"><Icon name={m.ic} size={17} /></span>
              <div><div className="from">{m.from}</div><div className="t">{m.t}</div></div>
              <div className="meta">
                <span>{m.time}</span>
                {m.tag ? <span className="st">{m.chat ? <Icon name="chat" size={13} /> : null}<Tag tone={m.tag[0]}>{m.tag[1]}</Tag></span> : null}
                {m.ack ? <Icon name="dchk" size={13} className="k-ack" label="Read" /> : null}
              </div>
            </button>
          ) : <div className="k-day" key={m.day + i}>{m.day}</div>)}
        </div>
      </section>

      <div className="k-col">
        <section className="cm-surface card k-hero">
          <div className="bg" aria-hidden="true">Wide match photo</div>
          <div className="txt">
            <button type="button" className="k-more" style={{ color: "var(--accent)", fontWeight: 600 }}><Icon name="news" size={14} />All news<Icon name="right" size={12} /></button>
            <div style={{ display: "grid", gap: 10 }}>
              <h1>Sajid spins Pakistan into control in Multan</h1>
              <p>Three wickets after lunch left England 231-6, a lead of 175. Brook is 71 not out and the ball is turning square from the Pavilion End.</p>
            </div>
            <div className="src"><span>Dawn</span><span>·</span><span>12 minutes ago</span></div>
          </div>
          <div className="k-potd">
            <span className="cm-mlab">Player of the day</span>
            <div className="cm-ph" style={{ width: 92, height: 92, fontSize: "var(--font-name)", borderColor: "var(--accent)" }}>SK</div>
            <div className="name">Sajid Khan</div>
            <div className="stats"><div><span>Overs</span><b>23</b></div><div><span>Wkts</span><b>3</b></div><div><span>Econ</span><b>3.09</b></div></div>
            <GradeMark grade={1}>3-71</GradeMark>
          </div>
          <div className="k-dots" aria-hidden="true"><i /><i /><i className="on" /><i /><i /></div>
        </section>

        <div className="k-row3">
          <Panel title="2nd Test" aside={<span className="cm-live">Live · day 3</span>} padded={false} style={{ gridColumn: "1 / -1" }}>
            <div className="k-score"><Roundel code="ENG" large /><span style={{ color: "var(--text-secondary)" }}>England</span><span><b>356 &amp; 231-6</b><small>72 ov</small></span></div>
            <div className="k-score"><Roundel code="PAK" large /><span style={{ fontWeight: 600 }}>Pakistan</span><span><b>412</b></span></div>
            <div className="k-foot"><span>England lead by <b>175</b></span><Button variant="primary" onClick={() => onGo && onGo("matchday")}>Match day<Icon name="right" size={12} strokeWidth={2.2} /></Button></div>
          </Panel>
          <Panel title="Form" aside={<Tag tone="accent">Series 1–0</Tag>}>
            <div className="k-pad-body" style={{ padding: 0 }}>
              <div className="k-bars" role="img" aria-label="Last five Tests: won, lost, won, won, won">
                {[["w", 30, "W"], ["l", 14, "L"], ["w", 24, "W"], ["w", 34, "W"], ["w", 28, "W"]].map((b, i) => <div className={b[0]} key={i}><i style={{ height: b[1] }} /><span>{b[2]}</span></div>)}
              </div>
              <div className="k-kv"><span>Last five Tests</span><b>4 won · 1 lost</b></div>
            </div>
          </Panel>
          <Panel title="Next up" aside={<span style={{ fontSize: "var(--font-note)", color: "var(--text-muted)" }}>in 7 days</span>}>
            <div style={{ display: "grid", gap: 10 }}>
              <div className="k-vs"><Roundel code="ENG" large /><b>3rd Test</b></div>
              <span className="k-at">National Stadium, Karachi · Sat 31 Oct</span>
              <div className="k-chips"><Tag tone="warning">Squad due Tue</Tag><Tag tone="info">Seam on day one</Tag></div>
            </div>
          </Panel>
        </div>

        <Panel title="October – November" aside={<button type="button" className="k-more" onClick={() => onGo && onGo("calendar")}>Calendar<Icon name="right" size={12} /></button>} flush>
          <div className="k-cal">
            {HUB_DAYS.map((d, i) => <div key={d} className={"dh" + (i === 5 ? " today" : "")}>{d}</div>)}
            {HUB_CAL.map(([n, evs, ics, today], i) => (
              <div key={i} className={"c" + (today ? " today" : "") + (i < 5 ? " past" : "")}>
                <span className="n">{n === 1 ? "Nov 1" : n}{today ? " · today" : ""}</span>
                {ics.length ? <span className="ics">{ics.map(x => <Icon key={x} name={x} size={14} />)}</span> : null}
                {evs.map(([k, t]) => <span key={t} className={"k-ev " + k}><Icon name={HUB_EVICON[k]} size={12} />{t}</span>)}
              </div>
            ))}
          </div>
        </Panel>
      </div>

      <div className="k-col">
        <Panel title="Fixtures" aside={<button type="button" className="k-more">All<Icon name="right" size={12} /></button>} flush>
          <div className="k-fx">
            {HUB_FIXTURES.map(([d, t, ha, k, r]) => (
              <div className="r" key={d}><span className="dt">{d}</span><span className="op"><Roundel code={t} />{HUB_NAMES[t]}</span><span className="ha" title={ha === "H" ? "Home" : "Away"}>{ha}</span><span className={"k-res " + k}>{r}</span></div>
            ))}
          </div>
        </Panel>
        <Panel title="WTC 2025–27" aside={<button type="button" className="k-more">Full table<Icon name="right" size={12} /></button>} flush>
          <table className="k-tbl k-wtc">
            <thead><tr><th>Pos</th><th /><th>Team</th><th>M</th><th>W</th><th>PCT</th></tr></thead>
            <tbody>
              {HUB_WTC.map(([c, n, m, w, p, mv, you], i) => (
                <tr key={c} className={(i === 1 ? "cut " : "") + (you ? "you" : "")}>
                  <td style={{ width: 52 }}><Tag shape="pill" tone={i < 2 ? "accent" : "neutral"}>{i + 1}{mv ? <span aria-label={mv === "up" ? "up" : "down"}>{mv === "up" ? "▲" : "▼"}</span> : null}</Tag></td>
                  <td style={{ width: 22, paddingRight: 0 }}><Roundel code={c} /></td>
                  <td><span className="team">{n}</span></td><td>{m}</td><td>{w}</td><td><b>{p}</b></td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="k-legend"><i />Final at Lord's, June 2027</div>
        </Panel>
      </div>
    </div>
  );
}

Object.assign(window, { Hub });
