# ScoreBand

The band across the top of match day. The batting side's colour washes in from the left as one gradient (32% to 6% to clear), and the band is the only thing that takes it besides the header and the card heads.

```jsx
<ScoreBand team={{code:"ENG"}} score="231-6" overs="72 ov" line="England, 2nd innings, lead by 175"
  versus={{code:"PAK",name:"Pakistan",score:"412"}} stats={[{label:"Run rate",value:"3.20"}]}
  over={{label:"This over, Sajid",balls:[{outcome:"dot"},{outcome:"run",label:"1"},{outcome:"boundary",label:"4"}]}} />
```

**On Live, leave `stats` empty.** Match day moved run rate, partnership and the new ball into the footer of *At the crease*, beside the conditions, so the band holds only the score, the other side and the over (P2-07). With no stats the band draws no stat row.

**Match day (P2-07):** everything after the score sits on its baseline; on Live `stats` stays empty (the figures moved to At the crease); a finished match passes `figures` and a `tag` ("Play concluded").

**P2-08 (2026-11-02): situation alerts are the tag.** While play is live, `tag` is the one situation alert, in the warning tone: *Hat-trick ball*, *On 94*, *On a pair*, *One for five*, *Required rate 10.4*, *New ball due*. One at a time, the newest replacing the last, cleared at the over's end; the same alert is an event in the BallFeed. Nothing floats over the screen: the first round's banners were withdrawn as machine-made.

## Motion

Match day's register. The score snaps to its new figure the moment the record has it, set in the accent (runs) or the negative (a wicket), fading back over `--duration-linger`; it never counts up or rolls. A boundary or a wicket also sends a wash of its colour across the band, left to right. What happened is the over's last pip, the engine's own outcome. The other band figures flash when they change, and a new ball's pip arrives in the over. Times run by `--motion-scale`; while the match is simulated quickly there is no sweep. Reduced motion: the new figures in place.
