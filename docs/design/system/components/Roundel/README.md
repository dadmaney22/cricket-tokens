# Roundel

A team's roundel: a circle in the team fill with the three-letter code and a 1.5px inner light ring. Never a crest of a real club.

```jsx
<Roundel code="PAK" size="small" />
<Roundel code="ENG" />
<Roundel code="AUS" size="large" />
<Roundel code="ENG" size="xlarge" />
```

Four sizes, each a token: `small` (`--roundel-size-small`, 18px, a profile's name line), `regular` (`--roundel-size`, 22px, table rows and tag lines), `large` (`--roundel-size-large`, 30px, score bands), `xlarge` (`--roundel-size-xlarge`, 64px, a side as the page's subject: the team detail's head beside its name in display type, X-34, 2026-11-03; the code at .28 of the roundel with a little tracking). At the small size the code is set solid (no letter spacing) at .36 of the roundel (6.5px at 18), so a three-letter code (ENG, WIN, RSA) sits inside the ring; at .4 with the regular tracking it ran to the ring's edge, and a renderer that keeps the ring inside the box clipped it. SA, NZ, SL and BAN carry a coloured ring because the fill alone sits too close to the page; IRE (orange), ZIM (gold) and AFG (red) carry one so they are told from PAK, WI and IND. All twelve nations the game models have a roundel (U1, 2026-11-03). A code not in the team list uses the accent.
