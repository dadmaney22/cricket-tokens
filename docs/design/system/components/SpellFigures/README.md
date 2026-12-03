# SpellFigures

A bowler's figures as cricket writes them, overs–maidens–runs–wickets, with the economy straight after and each number labelled underneath (Overs, Mdns, Runs, Wkts, Econ). Used on a bowler's card while the match is live. It replaced a boxed five-cell grid that read as a form.

**Its own type, not Text roles.** The numbers are the display face at the band size (`--font-band`, 700, tabular) and the dashes the same face at 600 in the muted ink; the units are micro tracked capitals at 600. No role draws any of the three, and the figures read as one line only at one size, so they are the part's own, as a Pip's figure is the pip's.

```jsx
<SpellFigures label="Current spell" overs={2} maidens={0} runs={9} wickets={0} economy="4.50" />
```
