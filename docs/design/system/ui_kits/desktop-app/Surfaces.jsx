/* THE OTHER SCREENS: inbox, calendar, WTC table, fitness, press and settings. Statistics is its own file.

   None of these has a concept. They are drawn from the Hub concept's own patterns (the same cards, tables,
   tags and header band) and keep what the earlier versions of each screen contained. The data is Pakistan,
   October 2026, and matches the Hub, Match day and Squad selection wherever those already state a fact.
   What is not stated anywhere is marked "sample" in the README and nowhere on screen pretends otherwise. */

/* ================================================================ INBOX */
const IN_MAIL = [
  { day: "Sat 24 Oct" },
  { id: "over", ic: "ball", from: "Match day · Multan", t: "Over break. Who bowls the 73rd?", time: "13:40", unread: true, urgent: true, tag: ["warning", "Blocks"], decision: true,
    body: ["England are 231-6 after 72 overs, a lead of 175. Harry Brook is 71 not out and the ball is turning square from the Pavilion End.", "Sajid Khan has bowled 23 overs for three wickets. Decide who bowls the 73rd."],
    acts: [["Go to match day", "matchday"], ["Let the captain decide"]] },
  { id: "squad", ic: "users", from: "Selectors", t: "Name the squad for the 3rd Test by Tue 27 Oct", time: "09:10", unread: true, tag: ["warning", "Decision"], chat: true, decision: true,
    body: ["The 3rd Test is at the National Stadium, Karachi, on Saturday 31 October. The squad of fifteen is due on Tuesday.", "Naseem Shah is injured and is back on Monday 2 November, after the toss. The selectors would name the rest unchanged."],
    acts: [["Name the squad", "selection"], ["Let the selectors pick"], ["Remind me on Monday"]] },
  { id: "med", ic: "medic", from: "PCB medical · Dr Sohail Saleem", t: "Shaheen is at 84 of his 90 agreed overs", time: "08:30", unread: true, tag: ["warning", "Decision"], decision: true,
    body: ["Shaheen Shah Afridi has bowled 84 of the 90 overs agreed for this block. Six more overs reach the limit.", "The medical team asks whether he should be rested for the 3rd Test or carry on."],
    acts: [["Open fitness", "treatment"], ["Rest him for Karachi"], ["Leave it for now"]] },
  { day: "Fri 23 Oct" },
  { id: "analyst", ic: "scope", from: "Analyst · Talha Butt", t: "England v spin: where Brook scores", time: "21:15", unread: true, ack: true,
    body: ["Talha Butt's note covers where Harry Brook scores against spin, ready before play on day three."] },
  { id: "media", ic: "mic", from: "Media manager", t: "Day two press: Saud asked about his 134", time: "19:02", ack: true,
    body: ["The questions on day two were about Saud Shakeel's 134. Nothing needs an answer from you."] },
  { id: "shaheens", ic: "whistle", from: "Shaheens · Abdul Rehman", t: "Haseebullah 141 in Abbottabad", time: "16:40", ack: true,
    body: ["Abdul Rehman reports that Haseebullah made 141 in Abbottabad for the Shaheens."] },
  { day: "Mon 12 Oct" },
  { id: "result", ic: "trophy", from: "Result", t: "Pakistan won the 1st Test by 7 wickets", time: "15:55", ack: true,
    body: ["Pakistan won the 1st Test by 7 wickets and lead the series 1–0."] },
  { id: "pcb", ic: "clip", from: "PCB", t: "The board's target stands: reach the WTC final", time: "10:00", ack: true,
    body: ["The board's target for the cycle is unchanged: reach the World Test Championship final."] }
];

function Inbox({ onGo }) {
  const { Panel, Segmented, Tag, Icon, Button, Divider } = window.CricketManagerDesignSystem_9ca33b;
  const [filter, setFilter] = React.useState("all");
  const [msgs, setMsgs] = React.useState(IN_MAIL);
  const [sel, setSel] = React.useState("squad");
  const [done, setDone] = React.useState({});

  const real = msgs.filter(m => m.id);
  const nDec = real.filter(m => m.decision && !done[m.id]).length;
  const nUnread = real.filter(m => m.unread).length;
  const shown = msgs.filter(m => !m.id || filter === "all" || (filter === "decisions" ? m.decision && !done[m.id] : m.unread));
  const visible = shown.filter((m, i) => m.id || (shown[i + 1] && shown[i + 1].id));
  const open = id => { setSel(id); setMsgs(ms => ms.map(m => m.id === id ? Object.assign({}, m, { unread: false }) : m)); };
  const cur = real.find(m => m.id === sel) || real[0];

  return (
    <div className="k-ibox">
      <section className="cm-surface card k-inbox">
        <div className="cm-ch"><h2>Inbox</h2><span className="k-more" style={{ cursor: "default" }}>{nDec} decisions waiting</span></div>
        <div className="k-ibar">
          <Segmented label="Show" value={filter} onChange={setFilter} options={[{ value: "all", label: "All" }, { value: "decisions", label: "Decisions " + nDec }, { value: "unread", label: "Unread " + nUnread }]} />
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
                {m.tag && !done[m.id] ? <span className="st">{m.chat ? <Icon name="chat" size={13} /> : null}<Tag tone={m.tag[0]}>{m.tag[1]}</Tag></span> : null}
                {done[m.id] ? <Tag tone="accent">Done</Tag> : null}
                {m.ack ? <Icon name="dchk" size={13} className="k-ack" label="Read" /> : null}
              </div>
            </button>
          ) : <div className="k-day" key={m.day + i}>{m.day}</div>)}
        </div>
      </section>

      <Panel title={cur.from} aside={<span style={{ fontSize: "var(--font-note)", color: "var(--text-muted)" }}>{cur.time}</span>} flush>
        <div className="k-read">
          <div className="k-rhead">
            <span className="ic"><Icon name={cur.ic} size={20} /></span>
            <div><h2>{cur.t}</h2>
              <div className="k-chips" style={{ marginTop: 8 }}>
                {cur.tag && !done[cur.id] ? <Tag tone={cur.tag[0]}>{cur.tag[1]}</Tag> : null}
                {done[cur.id] ? <Tag tone="accent">Done</Tag> : null}
              </div>
            </div>
          </div>
          <div className="k-rbody">{cur.body.map((p, i) => <p key={i}>{p}</p>)}</div>
          {cur.acts && !done[cur.id] ? (
            <>
              <Divider />
              <div className="k-acts">
                {cur.acts.map(([label, route], i) => (
                  <Button key={label} variant={i === 0 ? "primary" : "default"} onClick={() => { if (route && onGo) onGo(route); else setDone(d => Object.assign({}, d, { [cur.id]: true })); }}>{label}</Button>
                ))}
              </div>
              <div className="k-rnote">Decisions that wait are counted in the header button and nowhere else.</div>
            </>
          ) : null}
        </div>
      </Panel>
    </div>
  );
}

/* ================================================================ CALENDAR */
/* Monday 28 Sep to Sunday 1 Nov 2026. Matches, press and the squad deadline come from the Hub and the
   Selection screen. The training and rest days between them are sample. */
const CA_DOW = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const CA_ICON = { test: "ball", dead: "alert", press: "mic", train: "dumb", rest: "bed", travel: "plane", won: "trophy" };
const CA_DAYS = [
  [28, 1, []], [29, 1, []], [30, 1, []],
  [1, 0, [["train", "Training"]]], [2, 0, [["train", "Training"]]], [3, 0, [["rest", "Rest day"]]], [4, 0, [["rest", "Rest day"]]],
  [5, 0, [["train", "Training"]]], [6, 0, [["train", "Training"]]], [7, 0, [["travel", "Travel"]]],
  [8, 0, [["test", "1st Test · D1"]]], [9, 0, [["test", "Test · D2"]]], [10, 0, [["test", "Test · D3"]]], [11, 0, [["test", "Test · D4"]]],
  [12, 0, [["test", "Test · D5"], ["won", "Won by 7 wkts"]]], [13, 0, [["rest", "Rest day"]]],
  [14, 0, [["train", "Training"]]], [15, 0, [["train", "Training"]]], [16, 0, [["train", "Training"]]], [17, 0, [["train", "Training"]]], [18, 0, [["rest", "Rest day"]]],
  [19, 0, [["train", "Training"]]], [20, 0, [["train", "Training"], ["press", "Board note"]]], [21, 0, [["travel", "Travel"]]],
  [22, 0, [["test", "2nd Test · D1"]]], [23, 0, [["test", "Test · D2"]]], [24, 0, [["test", "Test · D3"]], 1], [25, 0, [["test", "Test · D4"]]],
  [26, 0, [["test", "Test · D5"], ["press", "Press"]]], [27, 0, [["dead", "Squad due"]]], [28, 0, [["travel", "Travel"]]],
  [29, 0, [["train", "Training"]]], [30, 0, [["train", "Training"]]], [31, 0, [["test", "3rd Test · D1"]]], [1, 1, [["test", "Test · D2"]]]
];
const CA_FILTER = { all: null, fixtures: ["test", "won", "dead", "press"], training: ["train", "rest", "travel"] };

function Calendar() {
  const { Panel, Segmented, Button, Icon, Tag, Roundel } = window.CricketManagerDesignSystem_9ca33b;
  const [filter, setFilter] = React.useState("all");
  const kinds = CA_FILTER[filter];
  return (
    <div className="k-calpg">
      <Panel title="October 2026" aside={
        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <Segmented label="What the calendar shows" value={filter} onChange={setFilter} options={[{ value: "all", label: "Everything" }, { value: "fixtures", label: "Fixtures" }, { value: "training", label: "Training" }]} />
          <Button disabled icon={<Icon name="left" size={12} />}>Previous</Button>
          <Button disabled>Next<Icon name="right" size={12} /></Button>
        </div>
      } flush>
        <div className="k-cal big">
          {CA_DOW.map((d, i) => <div key={d} className={"dh" + (i === 5 ? " today" : "")}>{d}</div>)}
          {CA_DAYS.map(([n, dim, evs, today], i) => (
            <div key={i} className={"c" + (today ? " today" : "") + (dim ? " dim" : "")}>
              <span className="n">{(dim && n === 1) ? "Nov 1" : n}{today ? " · today" : ""}</span>
              {evs.filter(e => !kinds || kinds.includes(e[0])).map(([k, t]) => <span key={t} className={"k-ev " + k}><Icon name={CA_ICON[k]} size={12} />{t}</span>)}
            </div>
          ))}
        </div>
        <div className="k-keybar">
          {[["test", "Match"], ["dead", "Deadline"], ["press", "Press"], ["train", "Training"], ["rest", "Rest"], ["travel", "Travel"]].map(([k, t]) => <span key={k}><i className={"k-sw " + k} />{t}</span>)}
          <span className="push">Only October is drawn. Training, rest and travel days are sample.</span>
        </div>
      </Panel>

      <div className="k-col">
        <Panel title="Coming up" flush>
          <div className="k-fx">
            <div className="r" style={{ gridTemplateColumns: "max-content minmax(0,1fr) max-content" }}><span className="dt">Mon 26 Oct</span><span className="op">Press, after day five</span><span className="k-res up">Press</span></div>
            <div className="r" style={{ gridTemplateColumns: "max-content minmax(0,1fr) max-content" }}><span className="dt">Tue 27 Oct</span><span className="op">Squad due, 3rd Test</span><Tag tone="warning">Due</Tag></div>
            <div className="r" style={{ gridTemplateColumns: "max-content minmax(0,1fr) max-content" }}><span className="dt">Sat 31 Oct</span><span className="op"><Roundel code="ENG" />3rd Test</span><span className="k-res up">10:00</span></div>
          </div>
        </Panel>
        <Panel title="Today" aside={<span className="cm-live">Live · day 3</span>} padded>
          <div style={{ display: "grid", gap: 8 }}>
            <div className="k-vs"><Roundel code="ENG" large /><b>2nd Test</b></div>
            <span className="k-at">Multan · Sat 24 Oct</span>
            <div className="k-kv"><span>Score</span><b>England 231-6, lead 175</b></div>
          </div>
        </Panel>
      </div>
    </div>
  );
}

/* ================================================================ WTC */
/* Matches, wins and PCT are the Hub's. Draws, losses and points are worked back from them: PCT is points
   over twelve a match, a win is twelve points, a draw four, a tie six. Every row balances. */
const WT_ROWS = [
  ["AUS", "Australia", 12, 8, 2, 2, 104, "72.22", ""], ["SA", "South Africa", 9, 5, 2, 2, 68, "62.96", "up"],
  ["PAK", "Pakistan", 10, 6, 0, 4, 72, "60.00", "up", 1], ["IND", "India", 14, 7, 2, 5, 92, "54.76", "down"],
  ["ENG", "England", 15, 7, 1, 7, 88, "48.89", "down"], ["NZ", "New Zealand", 8, 3, 1, 4, 40, "41.67", ""],
  ["SL", "Sri Lanka", 9, 3, 0, 5, 42, "38.89", ""], ["WI", "West Indies", 9, 2, 0, 7, 24, "22.22", ""],
  ["BAN", "Bangladesh", 8, 1, 1, 6, 16, "16.67", ""]
];
const WT_NEXT = [["Sat 31 Oct", "ENG", "H", "3rd Test"], ["Sat 26 Dec", "SA", "A", "Test series"], ["Sun 3 Jan", "SA", "A", "Test series"], ["Thu 4 Mar", "BAN", "H", "Test series"], ["Thu 20 May", "WI", "A", "Test series"]];
const WT_NAME = { ENG: "England", SA: "South Africa", BAN: "Bangladesh", WI: "West Indies" };

function Competitions() {
  const { Panel, Roundel, Meter, Tag } = window.CricketManagerDesignSystem_9ca33b;
  const [sort, setSort] = React.useState("pct");
  const rows = WT_ROWS.map((r, i) => ({ r, pos: i + 1 }));
  const shown = sort === "pct" ? rows : rows.slice().sort((a, b) => b.r[sort === "w" ? 3 : 6] - a.r[sort === "w" ? 3 : 6]);
  const th = (key, label) => <th className="n"><button type="button" className={"k-sort" + (sort === key ? " on" : "")} onClick={() => setSort(key)} aria-pressed={sort === key}>{label}</button></th>;
  return (
    <div className="k-cmp">
      <Panel title="World Test Championship 2025–27" aside={<Tag tone="accent" mark="none">TEST</Tag>} flush>
        <table className="k-tbl k-wtc">
          <thead><tr><th>Pos</th><th /><th>Team</th><th className="n">M</th>{th("w", "W")}<th className="n">D</th><th className="n">L</th>{th("pts", "Pts")}{th("pct", "PCT")}</tr></thead>
          <tbody>
            {shown.map(({ r, pos }) => (
              <tr key={r[0]} className={(pos === 2 && sort === "pct" ? "cut " : "") + (r[9] ? "you" : "")}>
                <td style={{ width: 52 }}><Tag shape="pill" tone={pos < 3 ? "accent" : "neutral"}>{pos}{r[8] ? <span aria-label={r[8] === "up" ? "up" : "down"}>{r[8] === "up" ? "▲" : "▼"}</span> : null}</Tag></td>
                <td style={{ width: 22, paddingRight: 0 }}><Roundel code={r[0]} /></td>
                <td><span className="team">{r[1]}{r[9] ? <Tag tone="accent">You</Tag> : null}</span></td>
                <td>{r[2]}</td><td>{r[3]}</td><td>{r[4]}</td><td>{r[5]}</td><td>{r[6]}</td><td><b>{r[7]}</b></td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="k-legend"><i />The top two reach the final at Lord's, June 2027. Draws, losses and points are worked back from the PCT.</div>
      </Panel>

      <div className="k-col">
        <Panel title="Your series" aside={<Tag tone="accent">1–0</Tag>} padded>
          <div style={{ display: "grid", gap: 10 }}>
            <div className="k-kv"><span>England (H)</span><b>1–0, one to play after today</b></div>
            <div className="k-kv"><span>Next</span><b>3rd Test, Karachi</b></div>
            <div className="k-kv"><span>Board target</span><b>Reach the final</b></div>
          </div>
        </Panel>
        <Panel title="Pakistan's place" padded>
          <div style={{ display: "grid", gap: 10 }}>
            <Meter label="PCT" figure="60.00" value={0.6} band="accent" />
            <div className="k-kv"><span>Third, behind South Africa by</span><b>2.96 points of PCT</b></div>
            <div className="k-kv"><span>Second place</span><b>62.96, South Africa</b></div>
          </div>
        </Panel>
        <Panel title="Pakistan's remaining Tests" flush>
          <div className="k-fx">
            {WT_NEXT.map(([d, t, ha, label]) => (
              <div className="r" key={d} style={{ gridTemplateColumns: "max-content minmax(0,1fr) 18px max-content" }}>
                <span className="dt">{d}</span><span className="op"><Roundel code={t} />{WT_NAME[t]}</span><span className="ha" title={ha === "H" ? "Home" : "Away"}>{ha}</span><span className="k-res up">{label}</span>
              </div>
            ))}
          </div>
        </Panel>
      </div>
    </div>
  );
}

/* ================================================================ FITNESS */
/* Naseem Shah's injury is the Selection screen's. The workload figures, bar Shaheen's 84 of 90, are sample. */
const FT_SQUAD = [
  ["Abdullah Shafique", "bat", "Fit"], ["Saim Ayub", "bat", "Fit"], ["Shan Masood", "bat", "Fit"], ["Babar Azam", "bat", "Fit"],
  ["Saud Shakeel", "bat", "Fit"], ["Mohammad Rizwan", "wk", "Fit"], ["Salman Agha", "ar", "Fit"], ["Aamer Jamal", "ar", "Fit"],
  ["Sajid Khan", "bowl", "Fit"], ["Noman Ali", "bowl", "Fit"], ["Khurram Shahzad", "bowl", "Fit"], ["Shaheen Shah Afridi", "bowl", "Workload"],
  ["Abrar Ahmed", "bowl", "Fit"], ["Kamran Ghulam", "bat", "Fit"], ["Imam-ul-Haq", "bat", "Fit"], ["Naseem Shah", "bowl", "Injured"]
];
const FT_WORK = [["Shaheen Shah Afridi", 84], ["Noman Ali", 49], ["Sajid Khan", 58], ["Aamer Jamal", 40], ["Abrar Ahmed", 37], ["Salman Agha", 31], ["Khurram Shahzad", 22]];

function Treatment() {
  const { Panel, PlayerAvatar, FitnessBar, Tag, WorkloadGauge, Icon } = window.CricketManagerDesignSystem_9ca33b;
  const ico = { bat: ["bat"], wk: ["bat", "gloves"], ar: ["bat", "ball"], bowl: ["ball"] };
  const nFit = FT_SQUAD.filter(r => r[2] === "Fit").length;
  return (
    <div className="k-trt">
      <div className="k-col">
        <Panel title="Injured" aside={<Tag shape="pill" tone="negative">1</Tag>} flush>
          <table className="k-tbl">
            <thead><tr><th /><th>Player</th><th>Fitness</th><th className="n">Days</th><th /></tr></thead>
            <tbody>
              <tr>
                <td style={{ width: 34 }}><PlayerAvatar name="Naseem Shah" size={24} /></td>
                <td><b>Naseem Shah</b></td>
                <td style={{ width: 280 }}><FitnessBar daysOut={16} daysRemaining={9} detail="Injured" dueBack="Mon 2 Nov" /></td>
                <td className="n">9</td>
                <td style={{ width: 110 }}><Tag tone="negative">Back 2 Nov</Tag></td>
              </tr>
            </tbody>
          </table>
          <div className="k-legend" style={{ color: "var(--text-secondary)" }}>Back after the toss of the 3rd Test, so out of the squad. The injury itself is not described.</div>
        </Panel>

        <Panel title="Squad availability" aside={<span style={{ fontSize: "var(--font-note)", color: "var(--text-muted)" }}>{nFit} of 16 fit</span>} flush>
          <table className="k-tbl">
            <thead><tr><th /><th>Player</th><th>Role</th><th>Status</th></tr></thead>
            <tbody>
              {FT_SQUAD.map(([n, k, s]) => (
                <tr key={n} className={s === "Injured" ? "out" : ""}>
                  <td style={{ width: 34 }}><PlayerAvatar name={n} size={22} /></td>
                  <td><b>{n}</b></td>
                  <td style={{ width: 90 }}><span className="k-rc">{ico[k].map(x => <span key={x} className="on"><Icon name={x} size={12} /></span>)}</span></td>
                  <td style={{ width: 150 }}>{s === "Fit" ? <Tag tone="accent" mark="star">Fit</Tag> : s === "Injured" ? <Tag tone="negative">Injured</Tag> : <Tag tone="warning" mark="triangle">Near limit</Tag>}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Panel>
      </div>

      <div className="k-col">
        <Panel title="Workload" padded>
          <div style={{ display: "grid", gap: 16 }}>
            {FT_WORK.map(([n, o]) => (
              <div key={n} style={{ display: "grid", gap: 6 }}>
                <span style={{ fontSize: "var(--font-caption)", color: "var(--text-secondary)" }}>{n}</span>
                <WorkloadGauge overs={o} safe={90} />
              </div>
            ))}
            <p className="k-rnote" style={{ margin: 0 }}>Shaheen's 84 of 90 agreed overs is the medical team's figure. The other workloads are sample.</p>
          </div>
        </Panel>
      </div>
    </div>
  );
}

/* ================================================================ PRESS */
/* The game has no press system behind this yet, so the screen shows the structure of one question and says so. */
function Press() {
  const { Panel, Surface, Button, Icon, PlayerAvatar, Divider } = window.CricketManagerDesignSystem_9ca33b;
  const [answered, setAnswered] = React.useState(null);
  const [sent, setSent] = React.useState(false);
  const answers = [
    "We have won one Test and we are in control of the second. That is the answer.",
    "England have played well. Sajid and the spinners have done the job today.",
    "I would rather talk about Saud's 134.",
    "No comment."
  ];
  return (
    <div className="k-prs">
      <Panel title="Day three press" aside={<span style={{ fontSize: "var(--font-note)", color: "var(--text-muted)" }}>Multan · Saturday 24 October</span>} flush>
        <div className="k-pq">
          <div className="k-pwho"><PlayerAvatar name="Reporter" initials="R" size={40} /><div><b>Reporter, Dawn</b><span>Press room, Multan</span></div></div>
          <p className="k-quote">"England lead by 175 with four wickets in hand. Is Pakistan in trouble here, or is this where Sajid Khan wins the Test?"</p>
          <Divider />
          <div className="k-answers" role="radiogroup" aria-label="Your answer">
            {answers.map(a => (
              <button key={a} type="button" role="radio" aria-checked={answered === a} className={"k-ans" + (answered === a ? " on" : "")} onClick={() => { setAnswered(a); setSent(false); }}>
                <span className="mk">{answered === a ? <Icon name="check" size={13} strokeWidth={2.4} /> : null}</span>{a}
              </button>
            ))}
          </div>
          <div className="k-acts">
            <Button variant="primary" disabled={!answered} onClick={() => setSent(true)}>Give that answer</Button>
            <Button onClick={() => { setAnswered(null); setSent(true); }}>Let the media manager handle it</Button>
          </div>
          {sent ? <div className="k-rnote" role="status">{answered ? "Answer given." : "The media manager takes the question."} Nothing follows from it yet, because there is no press system behind this screen.</div> : null}
        </div>
      </Panel>
      <Surface tone="warning">
        <div style={{ display: "grid", gap: 10, padding: 14 }}>
          <b style={{ fontSize: "var(--font-heading)" }}>Not built yet</b>
          <p style={{ margin: 0, fontSize: "var(--font-caption)", color: "var(--text-secondary)", textWrap: "pretty" }}>The product notes record no manager character, no board, no press system and no event log. This screen shows the structure of one question and four answers, nothing more.</p>
          <p style={{ margin: 0, fontSize: "var(--font-note)", color: "var(--text-muted)", textWrap: "pretty" }}>The journalists who remember what was said, and the dressing room's reaction, do not exist behind it. The reporter and the question are written for this kit.</p>
        </div>
      </Surface>
    </div>
  );
}

/* ================================================================ SETTINGS */
function SetRow({ title, desc, children }) {
  return <div className="k-setrow"><div><b>{title}</b>{desc ? <span>{desc}</span> : null}</div><div className="ctl">{children}</div></div>;
}

function Settings({ theme, onTheme, density, onDensity }) {
  const { Panel, Segmented, Switch, Select, Button, KeyValues } = window.CricketManagerDesignSystem_9ca33b;
  const [ask, setAsk] = React.useState(true);
  const [inj, setInj] = React.useState(true);
  const [live, setLive] = React.useState(false);
  const [auto, setAuto] = React.useState(true);
  const [speed, setSpeed] = React.useState("Ball by ball");
  const [saved, setSaved] = React.useState(false);
  return (
    <div className="k-set">
      <div className="k-col">
        <Panel title="Interface" flush>
          <SetRow title="Theme" desc="Light is for a bright room. It has been checked on Squad selection only.">
            <Segmented label="Theme" options={["Dark", "Light"]} value={theme} onChange={onTheme} />
          </SetRow>
          <SetRow title="Table density" desc="Comfortable for a list you read, compact for one you scan.">
            <Segmented label="Table density" options={["Comfortable", "Compact"]} value={density} onChange={onDensity} />
          </SetRow>
        </Panel>
        <Panel title="Match day" flush>
          <SetRow title="Ask me at every over break" desc="Off means your standing plan is followed until it runs out."><Switch aria-label="Ask me at every over break" checked={ask} onChange={e => setAsk(e.target.checked)} /></SetRow>
          <SetRow title="Stop for injuries" desc="Off sends them to the inbox instead."><Switch aria-label="Stop for injuries" checked={inj} onChange={e => setInj(e.target.checked)} /></SetRow>
          <SetRow title="Watch the ball live by default" desc="The ground animates each delivery as it is bowled."><Switch aria-label="Watch the ball live by default" checked={live} onChange={e => setLive(e.target.checked)} /></SetRow>
          <SetRow title="Default speed"><Select label="Default speed" inline options={["Ball by ball", "Brisk", "Fast", "As fast as it goes"]} value={speed} onChange={e => setSpeed(e.target.value)} /></SetRow>
        </Panel>
      </div>
      <div className="k-col">
        <Panel title="Saves" flush>
          <SetRow title="Save at every innings break"><Switch aria-label="Save at every innings break" checked={auto} onChange={e => setAuto(e.target.checked)} /></SetRow>
          <div className="k-setrow" style={{ display: "block" }}>
            <KeyValues items={[{ key: "Saves folder", value: "~/Documents/Cricket Manager/Saves" }, { key: "This career", value: "Pakistan 2026 · 4.2 MB" }]} />
            <div className="k-acts" style={{ marginTop: 14 }}>
              <Button onClick={() => setSaved(true)}>Save now</Button>
              <Button variant="ghost">Open the folder</Button>
            </div>
            {saved ? <div className="k-rnote" role="status" style={{ marginTop: 10 }}>Saved. This is a kit, so nothing was written to disk.</div> : null}
          </div>
        </Panel>
      </div>
    </div>
  );
}

Object.assign(window, { Inbox, Calendar, Competitions, Treatment, Press, Settings });
