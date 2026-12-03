/* THE SHELL. The bold direction has no side rail: the whole of the chrome is one header band, the two-row
   navigation inside it, and a breadcrumb on detail screens. Every screen in the kit mounts inside this,
   because in the real application every screen does.

   NAV is the six areas and the links under each, as the game frame placed them (X-33, ia.md,
   2026-11-03). A link is [label, route, planned]. A route opens that kit screen; a link with null has
   no screen in this kit. `planned` marks a screen the game will have and does not yet: in the game it
   opens a placeholder screen (EmptyState's README), and the band draws it exactly as a built link.
   The kit's old Opposition (Hub), Shaheens (Squad), WTC (Hub) and the views inside Live (Scorecard,
   Commentary, Partnerships, Analysis) are gone: one home each. WHERE is the reverse map, so the header
   always says where the manager is. */

const NAV = {
  "Hub": [["Overview", "hub"], ["Inbox", "inbox"], ["Calendar", "calendar"], ["News", null, true]],
  "Squad": [["Players", "players"], ["Selection", "selection"], ["Fitness", "treatment"], ["Contracts", null, true], ["Training", null, true], ["Dressing room", null, true], ["Team plan", null, true]],
  "Match day": [["Opposition", null, true], ["Team sheet", null], ["Tactics", null], ["Toss", null], ["Live", "matchday"], ["Match summary", null]],
  "Series": [["Fixtures", null], ["Tables", "competitions"], ["Statistics", "statistics"], ["Records", null, true], ["Rankings", null, true]],
  "Pathway": [["A team", null, true], ["Academy", null, true], ["Scouting", null, true]],
  "Office": [["Board", null, true], ["Manager", null, true], ["Press", "press", true], ["Staff", null, true], ["Settings", "settings"]]
};
/* Decisions outstanding, by link: the kit's squad is due, so Selection carries Continue's two. */
const COUNTS = { "Selection": 2 };
const MAIN = Object.keys(NAV);
const WHERE = {};
MAIN.forEach(m => NAV[m].forEach(([s, r]) => { if (r) WHERE[r] = [m, s]; }));

/* What the Continue button says on each screen. It always says what is waiting, so the colour is never
   the only signal, and it is orange with a count while a decision is. */
function continueFor(route) {
  if (route === "matchday") return { label: "Continue", sub: "Play is on", detail: "Day 3 · 13:38" };
  if (route === "selection") return { label: "Response required", sub: "Squad due Tue 27 Oct", alert: true, count: 2, detail: "Day 3 · 13:40" };
  return { label: "Over break", sub: "Who bowls the 73rd?", alert: true, count: 3, detail: "Day 3 · 13:40" };
}

function Shell({ route, onRoute, trail, bare, density = "comfortable", children }) {
  const { HeaderBand, Breadcrumb } = window.CricketManagerDesignSystem_9ca33b;
  const [main, sub] = WHERE[route] || ["Hub", "Overview"];
  const first = m => { const hit = NAV[m].find(x => x[1]); return hit ? hit[1] : null; };
  const c = continueFor(route);
  return (
    <div className="k-app" data-density={density === "compact" ? "compact" : undefined}>
      <HeaderBand
        team="PAK"
        main={MAIN.map(m => { const n = NAV[m].reduce((t, x) => t + (COUNTS[x[0]] || 0), 0); return n ? { label: m, count: n } : m; })} active={main}
        onMain={m => { if (m !== main && first(m)) onRoute(first(m)); }}
        subs={NAV[main].map(x => ({ label: x[0], planned: !!x[2], count: COUNTS[x[0]] }))} sub={sub}
        onSub={s => { const hit = NAV[main].find(x => x[0] === s); if (hit && hit[1]) onRoute(hit[1]); }}
        clock={{ date: "Sat 24 Oct 2026", detail: c.detail }}
        cont={{ label: c.label, sub: c.sub, alert: c.alert, count: c.count, onClick: route === "matchday" || route === "selection" ? undefined : () => onRoute("matchday") }}
      />
      {trail ? <Breadcrumb trail={trail} /> : null}
      {bare ? children : <div className="k-scroll"><div className="k-pad">{children}</div></div>}
    </div>
  );
}

Object.assign(window, { Shell, NAV, WHERE });
