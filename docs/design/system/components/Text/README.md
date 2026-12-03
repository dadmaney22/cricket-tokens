# Text

Every piece of type, as one of fourteen roles in one of seven tones, so no part sets a size, a face or a grey by hand.

```jsx
<Text role="display">Select playing XI</Text>
<Text role="headline">Pakistan won the toss</Text>
<Text role="name">1st Test, Pakistan v England</Text>
<Text role="label">Against England's batters</Text>
<Text role="figure" tone="accent">231-6</Text>
<Text role="caption">LHB, Test avg 41.20</Text>
```

| Role | Face | Size / line | Usual tone |
|---|---|---|---|
| `display` | Barlow Condensed 700 | `--font-screen-title` / `--line-display` | primary |
| `headline` | Barlow Condensed 700 | `--font-headline` (38px) / `--line-display` | primary |
| `name` | Barlow Condensed 700 | `--font-name` (20px) / `--line-display` | primary |
| `title` | Inter 600 | `--font-title` / `--line-title` | primary |
| `heading` | Inter 600 | `--font-heading` / `--line-heading` | primary |
| `mini-title` | Barlow Condensed 700 | `--font-mini-title` / `--line-display` | primary |
| `body` | Inter 400 | `--font-body` / `--line-body` | primary |
| `small` | Inter 400 | `--font-small` / `--line-body` | secondary |
| `caption` | Inter 400 | `--font-caption` / `--line-caption` | secondary |
| `note` | Inter 400 | `--font-note` / `--line-caption` | muted |
| `label` | Inter 600, uppercase, tracked | `--font-label` / `--line-micro` | muted |
| `micro` | Inter 400 | `--font-micro` / `--line-micro` | muted |
| `figure` | Barlow Condensed 700, tabular | `--font-figure` / `--line-display` | primary |
| `score` | Barlow Condensed 700, tabular | `--font-score` / `--line-display` | primary |

Tones: `primary`, `secondary`, `muted`, `accent`, `positive`, `warning`, `negative`. A tone never carries meaning alone; the words say it too.

`headline` is the one story a screen leads with (the Hub's lead story, the toss's headline); `name` is a title set in the name face (the Hub's next match and open message, the fixture a squad is named for). Both were added on 2026-10-30, the user's decision, where the app had drawn them as `Headline` and `Name` classes that no role named.

The display-face roles take `--line-display` (1.15), not a line equal to their size, so Barlow Condensed's descenders are not clipped. `kind` is the earlier API (`eyebrow`, `caption`, `note`, `secondary`, `muted`), still read until phase C moves its callers onto roles. In the app this is the TextBlock role classes.
