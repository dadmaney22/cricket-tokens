/* Sample data. Real England players in a fictional 2027 series, because the source's
   own mockups do exactly that and it cross-checks cleanly against them.

   Every figure here stands in for something the engine actually resolves. Nothing is
   an invented statistic dressed as a real one — where a number would be an opinion it
   is carried as a range or as stars, never as a point. */

const SQUAD = [
  { id: "crawley", name: "Z Crawley", arch: "Opener", age: 29, ability: 0.66, know: 4, avg: "33.1", band: "mid", sr: "72.9", innings: [22, 41, 8, 76, 13, 30], caps: 71, chip: { kind: "deal", text: "Contract" } },
  { id: "duckett", name: "B Duckett", arch: "Opener", part: true, left: true, age: 32, ability: 0.78, know: 4, avg: "39.6", band: "high", sr: "72.4", innings: [12, 68, 4, 0, 91, 34], caps: 61 },
  { id: "pope", name: "O Pope", arch: "TopOrderBatter", age: 29, ability: 0.68, know: 4, avg: "34.8", band: "mid", sr: "68.1", innings: [3, 51, 19, 27, 62, 11], caps: 66 },
  { id: "root", name: "J Root", arch: "MiddleOrderBatter", part: true, age: 36, ability: 0.94, know: 4, avg: "50.9", band: "high", sr: "58.2", innings: [40, 80, 30, 143, 45, 12], caps: 168 },
  { id: "brook", name: "H Brook", arch: "MiddleOrderBatter", age: 28, ability: 0.88, know: 4, avg: "45.2", band: "high", sr: "88.1", innings: [70, 35, 95, 25, 60, 42], caps: 44 },
  { id: "stokes", name: "B Stokes", arch: "PaceAllRounder", left: true, age: 36, ability: 0.84, know: 4, avg: "35.4", band: "mid", sr: "70.6", innings: [38, 22, 76, 30, 4, 48], caps: 121, chip: { kind: "good", text: "Captain" } },
  { id: "smith", name: "J Smith", arch: "WicketKeeperBatter", age: 27, ability: 0.74, know: 3, avg: "31.7", band: "mid", sr: "96.3", innings: [88, 30, 18, 64, 44, 26], caps: 29 },
  { id: "woakes", name: "C Woakes", arch: "PaceAllRounder", age: 38, ability: 0.72, know: 4, avg: "27.3", band: "mid", sr: "54.9", innings: [12, 33, 8, 41, 19, 25], caps: 98 },
  { id: "bashir", name: "S Bashir", arch: "OffSpinner", age: 23, ability: 0.62, potential: 0.8, know: 3, avg: "9.4", band: "poor", sr: "40.2", innings: [4, 12, 0, 8, 2, 15], caps: 31 },
  { id: "tongue", name: "J Tongue", arch: "FastBowler", age: 29, ability: 0.64, know: 4, avg: "8.1", band: "poor", sr: "44.1", innings: [6, 2, 14, 0, 9, 3], caps: 22 },
  { id: "potts", name: "M Potts", arch: "FastBowler", age: 28, ability: 0.6, know: 4, avg: "7.6", band: "poor", sr: "41.0", innings: [1, 8, 4, 12, 0, 6], caps: 18 },
];

/* The wider pool, for selection. Haines is the point of the screen: scoring heavily
   and barely known, so his star span is wide because that is genuinely the state of
   the evidence. */
const POOL = [
  ...SQUAD,
  { id: "wood", name: "M Wood", arch: "FastBowler", age: 37, ability: 0.8, know: 4, avg: "7.9", band: "poor", sr: "52.0", innings: [60, 44, 82, 20, 36, 30], caps: 54, chip: { kind: "doubt", text: "Workload" } },
  { id: "atkinson", name: "G Atkinson", arch: "PaceAllRounder", age: 29, ability: 0.7, know: 3, avg: "22.4", band: "low", sr: "77.3", innings: [30, 24, 40, 8, 22, 18], caps: 27, chip: { kind: "injured", text: "Side · 5 wks" } },
  { id: "haines", name: "T Haines", arch: "Opener", left: true, age: 26, ability: 0.44, potential: 0.76, know: 1, avg: "41.2", band: "high", sr: "61.4", innings: [74, 96, 36, 58, 26, 68], caps: 0, chip: { kind: "deal", text: "Uncapped" } },
  { id: "bethell", name: "J Bethell", arch: "SpinAllRounder", left: true, age: 24, ability: 0.52, potential: 0.72, know: 2, avg: "28.9", band: "low", sr: "84.2", innings: [18, 44, 12, 51, 30, 22], caps: 9, chip: { kind: "duty", text: "On duty" } },
  { id: "carse", name: "B Carse", arch: "FastMediumBowler", age: 32, ability: 0.66, know: 3, avg: "16.2", band: "poor", sr: "63.8", innings: [12, 28, 4, 33, 8, 16], caps: 24 },
  { id: "rehan", name: "R Ahmed", arch: "LegSpinner", age: 24, ability: 0.58, potential: 0.78, know: 2, avg: "14.8", band: "poor", sr: "72.1", innings: [8, 19, 2, 24, 6, 11], caps: 14 },
];

/* Ball-by-ball, day four of the fourth Test. Real spatial data in the source comes
   from BallEvent; here each line carries the same shape — over, symbol, outcome, shot
   angle, and the pitch coordinate its dot shares with the dial. */
const FEED = [
  { over: "61.2", ball: 2, symbol: "1", outcome: "run", angle: 152, x: 0.46, y: 0.42, text: "Maharaj to Root, worked off the hip to deep square, they take one." },
  { over: "61.1", ball: 1, symbol: "·", outcome: "dot", angle: 20, x: 0.5, y: 0.33, text: "Maharaj to Root, defended into the covers off the front foot." },
  { over: "60.6", ball: 6, symbol: "4", outcome: "boundary", angle: 58, x: 0.62, y: 0.58, text: "Rabada to Brook, short and wide, cut hard through point for four." },
  { over: "60.5", ball: 5, symbol: "·", outcome: "dot", angle: -8, x: 0.44, y: 0.3, text: "Rabada to Brook, beaten outside off, no shot offered." },
  { over: "60.4", ball: 4, symbol: "2", outcome: "run", angle: 118, x: 0.52, y: 0.48, text: "Rabada to Brook, clipped off the pads, two to deep midwicket." },
  { over: "60.3", ball: 3, symbol: "W", outcome: "wicket", angle: 36, x: 0.48, y: 0.34, wicket: true, text: "Rabada to Stokes, edged behind — caught Verreynne. Stokes goes for 48, and the chase is suddenly real work." },
  { over: "60.2", ball: 2, symbol: "1", outcome: "run", angle: 200, x: 0.4, y: 0.44, text: "Rabada to Stokes, pushed to mid-on for a single." },
  { over: "60.1", ball: 1, symbol: "·", outcome: "dot", angle: 12, x: 0.46, y: 0.28, text: "Rabada to Stokes, back of a length, dropped into the pitch." },
];

const BATTING = [
  { id: "crawley", name: "Z Crawley", how: "b Rabada", r: 12, b: 28, f4: 1, f6: 0, sr: "42.9" },
  { id: "duckett", name: "B Duckett", how: "c Verreynne b Jansen", r: 71, b: 96, f4: 9, f6: 1, sr: "73.9" },
  { id: "pope", name: "O Pope", how: "lbw Maharaj", r: 22, b: 41, f4: 3, f6: 0, sr: "53.6" },
  { id: "stokes", name: "B Stokes", how: "c Verreynne b Rabada", r: 48, b: 77, f4: 5, f6: 1, sr: "62.3" },
  { id: "root", name: "J Root", how: "not out", r: 63, b: 94, f4: 6, f6: 0, sr: "67.0", striker: true },
  { id: "brook", name: "H Brook", how: "not out", r: 24, b: 31, f4: 3, f6: 0, sr: "77.4" },
  { id: "smith", name: "J Smith", how: "", r: 0, b: 0, f4: 0, f6: 0, sr: "–", yet: true },
  { id: "woakes", name: "C Woakes", how: "", r: 0, b: 0, f4: 0, f6: 0, sr: "–", yet: true },
];

const BOWLING = [
  { id: "rabada", name: "K Rabada", o: "18.2", m: 4, r: 61, w: 3, econ: "3.33", stamina: 0.42 },
  { id: "jansen", name: "M Jansen", o: "15.0", m: 3, r: 54, w: 1, econ: "3.60", stamina: 0.58 },
  { id: "maharaj", name: "K Maharaj", o: "21.0", m: 6, r: 72, w: 0, econ: "3.43", stamina: 0.71 },
  { id: "ngidi", name: "L Ngidi", o: "7.0", m: 1, r: 34, w: 0, econ: "4.86", stamina: 0.35 },
];

const FIELDERS = [
  { x: 0.5, y: 0.34, label: "B" },
  { x: 0.5, y: 0.66, label: "WK", below: true },
  { x: 0.59, y: 0.65, label: "1sl", below: true },
  { x: 0.64, y: 0.59, label: "2sl", below: true },
  { x: 0.7, y: 0.52, label: "gly" },
  { x: 0.78, y: 0.73, label: "pt", below: true },
  { x: 0.28, y: 0.56, label: "cov" },
  { x: 0.33, y: 0.29, label: "mid-off" },
  { x: 0.66, y: 0.26, label: "mid-on" },
  { x: 0.86, y: 0.42, label: "f/l" },
  { x: 0.16, y: 0.72, label: "3rd", below: true },
];

const PITCH_MARKS = FEED.filter((f) => f.x != null).map((f) => ({ x: f.x, y: f.y, ballInOver: f.ball, wicket: f.wicket }));

Object.assign(window, { SQUAD, POOL, FEED, BATTING, BOWLING, FIELDERS, PITCH_MARKS });
