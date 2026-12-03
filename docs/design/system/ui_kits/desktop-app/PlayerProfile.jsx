/* PLAYER PROFILE. Built from the Player Profile concept: Saud Shakeel, Pakistan's number five.
   A hero block with the cut-out photo, then one wide card in six columns (where he bats and the roles he
   suits, four groups of attributes, and a narrow info column), then a row of small cards.

   Technical and physical attributes are graded numbers; the mental ones are ranges, because the scouts
   only know them to a band. A role the player leans on lights the attributes it needs with a mint edge.
   The photo is a silhouette: no image assets ship with the design system, so the slot says so. */

const PP_ROLES = [{ name: "Middle-order anchor", suits: 4 }, { name: "Counter-attacker", suits: 3 }, { name: "Number 3", suits: 3.5 }, { name: "Spin specialist", suits: 4.5 }, { name: "Part-time spinner", suits: 2 }];
const PP_TABS = ["Overview", "Batting", "Bowling", "Record", "Scouting"];
const PP_INNINGS = [19, 134, 47, 2, 88, 61];

function PpDash({ cells, tone }) {
  return <div className={"k-dash " + tone} role="img" aria-label={cells + " of 5"}>{[0, 1, 2, 3, 4].map(k => <i key={k} className={k < cells ? "on" : ""} />)}</div>;
}

function PlayerProfile({ name = "Saud Shakeel" }) {
  const { Roundel, Tag, StarRating, FactRow, Button, IconButton, Icon, BattingLadder, RoleSuitability, AttributeRow, FormStrip, GradeMark, Panel } = window.CricketManagerDesignSystem_9ca33b;
  const [tab, setTab] = React.useState("Overview");
  const [role, setRole] = React.useState("Middle-order anchor");
  const compare = <Button icon={<Icon name="compare" size={14} />}>Compare</Button>;
  const at = (label, value, isKey, up) => <AttributeRow key={label} label={label} value={value} isKey={!!isKey} up={!!up} />;
  const rg = (label, lo, hi, isKey) => <AttributeRow key={label} label={label} range={[lo, hi]} isKey={!!isKey} />;

  return (
    <div className="k-pp">
      <section className="cm-hero k-head" style={{ "--team-color": "var(--team-pak)" }}>
        <div className="k-photo" aria-hidden="true">
          <svg className="sil" viewBox="0 0 120 168"><circle cx="60" cy="48" r="26" fill="currentColor" /><path d="M8 168c0-38 24-62 52-62s52 24 52 62z" fill="currentColor" /></svg>
        </div>
        <div className="body">
          <div className="k-hrow">
            <div className="k-cyc"><IconButton label="Previous player"><Icon name="up" /></IconButton><IconButton label="Next player"><Icon name="down" /></IconButton></div>
            <div>
              <div className="k-nm"><h1>{name}</h1><span className="k-num" title="Shirt number">55</span><Tag tone="accent">Fit</Tag><Tag tone="accent">In form</Tag></div>
              <div className="k-hrole"><Roundel code="PAK" size={18} />Middle-order batter · left-hand bat · part-time left-arm spin</div>
              <FactRow facts={[
                { label: "Age", value: "31", sub: "5 Sep 1995" },
                { label: "Status", value: "First-choice", sub: "Bats at 5" },
                { label: "Tests", value: "24", sub: "1,684 runs at 48.10" },
                { label: "Contract", value: "Category B", sub: "To Jun 2027" },
                { label: "Domestic", value: "Karachi Whites", sub: "52.40 first-class" }
              ]} />
            </div>
            <div className="k-ab">
              <span className="cm-mlab">Ability</span><span className="cm-mlab">Potential</span>
              <StarRating value={0.8} size={17} /><StarRating value={0.9} size={17} />
            </div>
          </div>
          <div className="k-htabs">
            <Button variant="primary" icon={<Icon name="user" size={14} />}>Actions<Icon name="down" size={12} /></Button>
            <nav aria-label="Profile sections">{PP_TABS.map(t => <button type="button" key={t} className={"k-htab" + (t === tab ? " on" : "")} aria-current={t === tab ? "page" : undefined} onClick={() => setTab(t)}>{t}</button>)}</nav>
            {compare}
          </div>
        </div>
      </section>

      <section className="cm-surface card k-main7">
        <section>
          <div className="k-ladderrow"><span className="cm-mlab">Bats at</span>{compare}</div>
          <BattingLadder best={5} comfortable={[4, 6]} />
          <div className="k-note">Best at 5. Comfortable at 4 and 6.</div>
          <RoleSuitability roles={PP_ROLES} value={role} onChange={setRole} />
        </section>
        <section>
          <div className="k-grp"><h3>Batting</h3>
            {[at("Technique v pace", 14), at("Technique v spin", 18, 1), at("Technique v swing", 13), at("Defence", 17, 1), at("Leaving", 15), at("Timing", 17, 1, 1), at("Placement", 16, 1), at("Power", 10), at("Sweep", 17), at("Rotation", 15), at("Running", 12)]}
          </div>
        </section>
        <section>
          <div className="k-grp"><h3>Fielding</h3>{[at("Catching", 14), at("Close catching", 15), at("Ground fielding", 12), at("Throwing", 11)]}</div>
          <div className="k-grp"><h3>Bowling<span>Part-time</span></h3>{[at("Turn", 9), at("Drift", 8), at("Control", 10), at("Flight", 9), at("Stamina", 11)]}</div>
        </section>
        <section>
          <div className="k-grp"><h3>Mental<span>Scouts' opinion</span></h3>
            {[rg("Concentration", 16, 18, 1), rg("Composure", 16, 19, 1), rg("Patience", 15, 18, 1), rg("Decisions", 13, 16), rg("Determination", 14, 17), rg("Leadership", 9, 12), rg("Aggression", 6, 9), rg("Teamwork", 13, 16), rg("Big-match temperament", 15, 18)]}
          </div>
        </section>
        <section>
          <div className="k-grp"><h3>Physical</h3>{[at("Fitness", 13), at("Stamina", 15), at("Speed between wickets", 11), at("Agility", 12), at("Strength", 9), at("Recovery", 13)]}</div>
        </section>
        <section className="k-info">
          <span style={{ fontWeight: 600 }}>Info</span>
          <div className="kv"><span>Height</span><b>5 ft 9 in</b></div>
          <div className="kv"><span>Reputation</span><b>Continental</b></div>
          <div className="kv"><span>Temperament</span><b>Unflappable</b></div>
          <div className="kv"><span>Known to the staff</span><b>Inside out</b></div>
          <div className="k-side">
            <div><span className="cm-mlab">Off side</span><b>Very strong</b><PpDash cells={5} tone="g" /></div>
            <div><span className="cm-mlab">Leg side</span><b>Reasonable</b><PpDash cells={3} tone="y" /></div>
          </div>
          <div className="k-side">
            <div><span className="cm-mlab">V pace</span><b>Good</b><PpDash cells={4} tone="y" /></div>
            <div><span className="cm-mlab">V spin</span><b>Excellent</b><PpDash cells={5} tone="g" /></div>
          </div>
        </section>
      </section>

      <div className="k-minis">
        <div className="k-mini"><h3>Morale</h3><span className="k-icn"><Icon name="smile" size={16} /></span><span className="big">Happy</span><div className="k-kvl"><span>Positives</span><b>4</b></div><div className="k-kvl last"><span>Concerns</span><b>1</b></div></div>
        <div className="k-mini"><h3>Fitness</h3><span className="k-icn"><Icon name="heart" size={16} /></span><span className="big">Fit</span><span className="sub">No niggles</span></div>
        <div className="k-mini"><h3>Form</h3><FormStrip innings={PP_INNINGS} standard={48.1} figures={false} height={52} /><span><GradeMark grade={1}>Hot</GradeMark></span><span className="sub">Last 6 Test innings</span></div>
        <div className="k-mini"><h3>Contract</h3><span className="k-icn w"><Icon name="clip" size={16} /></span><span className="big" style={{ fontSize: "14.5px" }}>Wants Category A</span><span className="sub">After this series</span></div>
        <div className="k-mini"><h3>Training</h3><span className="big" style={{ fontSize: 14 }}>Against seam</span><span className="sub">Training rating</span><span><GradeMark grade={2}>Good</GradeMark></span></div>
        <div className="k-mini flush"><h3>Test record</h3>
          <table className="k-tbl" style={{ fontSize: "var(--font-caption)" }}>
            <thead><tr><th>Span</th><th className="n">M</th><th className="n">Inns</th><th className="n">Runs</th><th className="n">HS</th><th className="n">100</th><th className="n">50</th><th className="n">Avg</th></tr></thead>
            <tbody>
              <tr><td>This series</td><td className="n">2</td><td className="n">3</td><td className="n">309</td><td className="n">134</td><td className="n">2</td><td className="n">0</td><td className="n"><GradeMark grade={1}>154.50</GradeMark></td></tr>
              <tr><td>WTC 2025–27</td><td className="n">10</td><td className="n">18</td><td className="n">921</td><td className="n">134</td><td className="n">3</td><td className="n">4</td><td className="n"><GradeMark grade={1}>54.17</GradeMark></td></tr>
              <tr><td style={{ fontWeight: 600 }}>Career</td><td className="n">24</td><td className="n">41</td><td className="n">1,684</td><td className="n">208*</td><td className="n">5</td><td className="n">9</td><td className="n"><GradeMark grade={2}>48.10</GradeMark></td></tr>
            </tbody>
          </table>
        </div>
        <div className="k-mini"><h3>First-class</h3><span className="big">Karachi Whites</span><div className="k-kvl"><span>Matches</span><b>78</b></div><div className="k-kvl last"><span>Average</span><b>52.40</b></div></div>
      </div>
    </div>
  );
}

Object.assign(window, { PlayerProfile });
