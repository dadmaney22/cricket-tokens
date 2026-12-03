import React from "react";

/* THE SERIES CHART: the drawing inside a chart panel. Bars, lines, horizontal bars and spans, from the
   picture the game's chart builders make (a ChartPicture): `shape`, `series`, `line`, `points`, `spans`,
   `labels`, `xMax`, `valueLabels`, `legend`, `muted`, `highlight`, `area`. It is given values and positions and
   computes no cricket; the only arithmetic is the drawing's own (a value's place on an axis, a tidy step for
   the grid).

   It draws in the pixels it has. The part measures its own width and lays the drawing out at that width, so an
   axis figure is 9px and an end label 10px at any width (a drawing scaled by a viewBox shrinks its figures with
   the column; that was the interim chart's fault). The type is the panel's marks (`tk`, `lb`, `rl`), set
   through tokens in the stylesheet, never here.

   Two series are told apart by more than colour: the second line is dashed (the board's 5 3) and its legend
   swatch is dashed; the second set of bars is outlined where the first is filled. Two series with the same
   values therefore still read as two. The ticks on both axes are whole values: a run rate of 1.5 is never a
   gridline. A series may carry `end`, a short label placed after its last point ("PAK 287"), as board PostMatch
   draws the worm.

   The legend is the part's own, an HTML row under the drawing with a swatch in each ink (a line, a dashed
   line, a square, a ring, a dot). Where the picture sends none and two series are drawn, one entry per series is
   made from their labels. `label` is the drawing's text alternative; the figures table under a chart is
   still the way to read the numbers.

   WICKETS (review item 31, 2026-11-23). On bars a point's numeric `label` is how many wickets fell in the bar: one
   dot each, stacked upward from the bar's top, never side by side. A point with `alt` is drawn as a ring (the negative
   stroke on the panel's fill) where the rest are filled dots, so the worm's second side's wickets read apart from the
   first's by shape as well as by line; a legend `dot` entry with `alt` is a ring too. */

const KNOWN = { Accent: "accent", Info: "info", Lime: "lime", Negative: "negative", PipRun: "pip-run", TextPrimary: "text-primary", TextSecondary: "text-secondary", TextMuted: "text-muted" };
const SERIES_INKS = ["var(--accent)", "var(--info)"];

/* A theme key from the record ("Accent", "PipRun") as its token ("var(--accent)", "var(--pip-run)"). */
function tokenOf(key) {
  const name = KNOWN[key] || String(key).replace(/[A-Z]/g, (c, at) => (at > 0 ? "-" : "") + c.toLowerCase());
  return "var(--" + name + ")";
}
/* A series' ink: a theme key, or an index that alternates the accent and the info blue. */
function inkOf(ink) {
  return typeof ink === "string" ? tokenOf(ink) : SERIES_INKS[Math.abs(Number(ink) || 0) % 2];
}

/* The top of the value axis, a tidy step above the peak, and the step; the step is never under 1, so every
   gridline's figure is a whole value. */
function scale(peak) {
  if (!(peak > 0)) return { top: 1, step: 1 };
  const rough = peak / 4;
  const magnitude = Math.pow(10, Math.floor(Math.log10(rough)));
  const step = Math.max(1, [1, 2, 5, 10].map((m) => m * magnitude).find((s) => s >= rough) || magnitude * 10);
  return { top: Math.ceil(peak / step) * step, step };
}
function whole(v) { return String(Math.round(v)); }

const PAD = { left: 40, right: 12, top: 10, bottom: 22 };
const LANE = { label: 96, value: 64, height: 22, bar: 14 };
const GLYPH = 6.2;

function useWidth(fixed) {
  const ref = React.useRef(null);
  const [measured, setMeasured] = React.useState(0);
  React.useLayoutEffect(() => {
    const el = ref.current;
    if (fixed || !el) return undefined;
    const read = () => { const w = Math.floor(el.clientWidth); if (w > 0) setMeasured(w); };
    read();
    if (typeof ResizeObserver === "undefined") return undefined;
    const ro = new ResizeObserver(read);
    ro.observe(el);
    return () => ro.disconnect();
  }, [fixed]);
  return [ref, fixed || measured || 640];
}

export function SeriesChart({ shape, series = [], line, points = [], spans = [], labels = [], xMax = 0, valueLabels = [], legend, muted = false, highlight = -1, area = false, xUnit, label, width, height = 150, style, ...rest }) {
  const h = React.createElement;
  /* MOTION ("Charts drawing in"): the first time the chart has marks, its bars rise from the baseline in turn, left to
     right (--duration-enter, --duration-stagger apart) and its lines draw left to right in the same time. Once drawn,
     only a new over's bar grows. Times run by --motion-scale. Reduced motion: drawn complete. */
  const drawn = React.useRef(false);
  const first = !drawn.current;
  React.useEffect(() => { if (series.some((s) => s.values && s.values.length)) drawn.current = true; });
  const { Text } = window.CricketManagerDesignSystem_9ca33b;
  const [ref, W] = useWidth(width);
  const kind = String(shape || "").toLowerCase();
  if (["lines", "bars", "horizontalbars", "spans"].indexOf(kind) < 0) return null;

  const rows = kind === "horizontalbars" ? series.length : 0;
  const lanes = kind === "spans" ? Math.max(labels.length, ...spans.map((s) => s.lane + 1), 0) : 0;
  const H = kind === "horizontalbars" ? PAD.top + rows * LANE.height : kind === "spans" ? PAD.top + lanes * LANE.height : height;
  if ((kind === "horizontalbars" && !rows) || (kind === "spans" && !lanes)) return null;

  let marks = null;
  if (kind === "lines" || kind === "bars") {
    const ends = kind === "lines" ? series.map((s) => (s.end ? String(s.end) : "")) : [];
    const endRoom = Math.max(0, ...ends.map((e) => (e ? e.length * GLYPH + 10 : 0)));
    const plot = { left: PAD.left, right: W - Math.max(PAD.right, endRoom), top: PAD.top, bottom: H - PAD.bottom };
    const peak = Math.max(0, ...series.flatMap((s) => s.values), ...(kind === "bars" && line ? line.values : []));
    const { top, step } = scale(peak);
    const y = (v) => plot.bottom - (v / top) * (plot.bottom - plot.top);
    const grid = [];
    for (let v = 0; v <= top + step / 1000; v += step) {
      grid.push(h("g", { key: "g" + v },
        h("line", { x1: plot.left, x2: plot.right, y1: y(v), y2: y(v), className: v === 0 ? "ax" : "ax faint" }),
        h("text", { x: plot.left - 6, y: y(v) + 3, textAnchor: "end", className: "tk" }, whole(v))));
    }
    if (kind === "lines") {
      const across = Math.max(1, xMax || Math.max(0, ...series.map((s) => s.values.length - 1)));
      const x = (i) => plot.left + (i / across) * (plot.right - plot.left);
      const path = (vals) => vals.map((v, i) => x(i) + "," + y(v)).join(" ");
      const ticks = [];
      // A whole-number step (1, 2, 5, 10, 20, 50 ...) leaving a figure about every 56px.
      const room = Math.max(1, Math.floor((plot.right - plot.left) / 56));
      const want = across / room;
      const decade = Math.pow(10, Math.floor(Math.log10(Math.max(1, want))));
      const stride = Math.max(1, [1, 2, 5, 10].map((m) => m * decade).find((m) => m >= want) || decade * 10);
      for (let t = stride; t <= across + 0.001; t += stride) ticks.push(t);
      const only = series.length === 1 ? series[0] : null;
      const placed = ends.map((e, i) => ({ i, e, y: series[i].values.length ? y(series[i].values[series[i].values.length - 1]) + 3 : 0 })).filter((p) => p.e).sort((a, b) => a.y - b.y);
      for (let k = 1; k < placed.length; k++) if (placed[k].y - placed[k - 1].y < 11) placed[k].y = placed[k - 1].y + 11;
      marks = [
        grid,
        area && only && only.values.length > 1 ? h("polygon", { key: "area", className: "area", points: x(0) + "," + y(0) + " " + path(only.values) + " " + x(only.values.length - 1) + "," + y(0) }) : null,
        h("g", { key: "lines", className: "cm-drawn" }, series.map((s, i) => h("polyline", { key: "l" + i, points: path(s.values), className: "ln" + (i % 2 ? " alt" : ""), style: { "--ink": inkOf(s.ink != null ? s.ink : i) } }))),
        points.map((p, i) => h("circle", { key: "w" + i, cx: x(p.x), cy: y(p.y), r: 3.5, className: "wkt" + (p.alt ? " alt" : "") })),
        placed.map((p) => h("text", { key: "e" + p.i, x: x(series[p.i].values.length - 1) + 6, y: p.y, className: "lb" }, p.e)),
        ticks.map((t, k) => h("text", { key: "x" + t, x: x(t), y: plot.bottom + 15, textAnchor: "middle", className: "tk" }, whole(t) + (xUnit && k === ticks.length - 1 ? " " + xUnit : ""))),
      ];
    } else {
      const count = Math.max(1, ...series.map((s) => s.values.length));
      const slot = (plot.right - plot.left) / count;
      const bar = Math.max(1, (slot - 4) / Math.max(1, series.length));
      const every = Math.max(1, Math.ceil(count / ((plot.right - plot.left) / 44)));
      marks = [
        grid,
        series.map((s, k) => s.values.map((v, i) => {
          const ink = muted ? (i === highlight ? "var(--accent)" : "var(--pip-run)") : inkOf(s.ink != null ? s.ink : k);
          const alt = k % 2 === 1;
          return h("rect", { key: k + "-" + i, x: plot.left + i * slot + 2 + k * bar + (alt ? 0.75 : 0), y: y(v) + (alt ? 0.75 : 0), width: Math.max(0, bar - 1 - (alt ? 1.5 : 0)), height: Math.max(0, plot.bottom - y(v) - (alt ? 1.5 : 0)), rx: 2, className: "bar" + (alt ? " alt" : ""), style: { "--ink": ink, "--cm-i": first ? i : 0 } });
        })),
        points.map((p, i) => {
          const dots = Math.min(10, Math.max(1, parseInt(p.label, 10) || 1));
          const cx = plot.left + p.x * slot + slot / 2;
          return Array.from({ length: dots }, (_, d) => h("circle", { key: "w" + i + "-" + d, cx, cy: y(p.y) - 8 - d * 9, r: 3.5, className: "wkt" + (p.alt ? " alt" : "") }));
        }),
        line && line.values.length > 1 ? h("polyline", { key: "ln", points: line.values.map((v, i) => plot.left + i * slot + slot / 2 + "," + y(v)).join(" "), className: "ln over" }) : null,
        labels.map((t, i) => (i % every === 0 ? h("text", { key: "x" + i, x: plot.left + i * slot + slot / 2, y: plot.bottom + 15, textAnchor: "middle", className: "tk" }, t) : null)),
      ];
    }
  } else if (kind === "horizontalbars") {
    // A bar's length is its parts laid end to end, against the longest bar's: drawing, not counting. The figure
    // after a bar is the record's (valueLabels), never a sum made here.
    const lengths = series.map((s) => s.values.reduce((a, b) => a + b, 0));
    const longest = Math.max(1, ...lengths);
    const room = Math.max(10, W - LANE.label - LANE.value);
    const partInk = (p) => (legend && legend[p] ? tokenOf(legend[p].ink) : p === 2 ? "var(--pip-run)" : inkOf(p));
    marks = series.map((s, r) => {
      const top = PAD.top + r * LANE.height;
      let x = LANE.label;
      const segs = s.values.map((v, p) => {
        const w = (v / longest) * room;
        const rect = w > 0 ? h("rect", { key: p, x, y: top, width: w, height: LANE.bar, rx: 2, className: "seg", style: { "--ink": partInk(p) } }) : null;
        x += w;
        return rect;
      });
      return h("g", { key: r },
        h("text", { x: LANE.label - 8, y: top + LANE.bar - 3, textAnchor: "end", className: "rl" }, labels[r] != null ? labels[r] : s.label),
        segs,
        h("text", { x: x + 6, y: top + LANE.bar - 3, className: "lb" }, valueLabels[r] != null ? valueLabels[r] : whole(lengths[r])));
    });
  } else {
    const across = Math.max(1, xMax);
    const sx = (v) => LANE.label + (v / across) * (W - LANE.label - PAD.right);
    marks = [
      Array.from({ length: lanes }, (_, l) => h("text", { key: "l" + l, x: LANE.label - 8, y: PAD.top + l * LANE.height + LANE.bar - 3, textAnchor: "end", className: "rl" }, labels[l] || "")),
      spans.map((s, i) => {
        const x0 = sx(s.from), w = Math.max(2, sx(s.to) - x0), top = PAD.top + s.lane * LANE.height;
        return h("g", { key: "s" + i },
          h("rect", { x: x0, y: top, width: w, height: LANE.bar, rx: 2, className: "seg", style: { "--ink": "var(--pip-run)" } }),
          s.label && w > String(s.label).length * GLYPH + 12 + (s.wickets || 0) * 8 ? h("text", { x: x0 + 5, y: top + LANE.bar - 3, className: "lb" }, s.label) : null,
          Array.from({ length: s.wickets || 0 }, (_, k) => h("circle", { key: k, cx: x0 + w - 6 - k * 8, cy: top + LANE.bar / 2, r: 3, className: "wkt" })));
      }),
    ];
  }

  // The key: the picture's own entries, else one per series when two are drawn (a line, a dashed line, a
  // square, a ring), so a second series is never told only by its ink.
  let key = legend === false ? [] : legend && legend.length ? legend : [];
  if (legend !== false && !key.length && series.length > 1 && (kind === "lines" || kind === "bars")) {
    key = series.map((s, i) => ({ label: s.label, ink: s.ink != null ? s.ink : i, stroke: kind === "lines", alt: i % 2 === 1 }));
  }
  const spoken = label || (kind + " chart" + (series.length ? ": " + series.map((s) => s.label).filter(Boolean).join(", ") : ""));

  return h("div", Object.assign({ ref, className: "cm-series", style }, rest),
    h("svg", { width: W, height: H, viewBox: "0 0 " + W + " " + H, role: "img", "aria-label": spoken }, marks),
    key.length ? h("div", { className: "key" }, key.map((e, i) => h(Text, { key: i, role: "micro", as: "span" },
      h("i", { className: (e.dot ? "dot" : e.stroke ? "line" : "sq") + (e.alt ? " alt" : ""), style: { "--ink": inkOf(e.ink) }, "aria-hidden": "true" }), e.label))) : null);
}
