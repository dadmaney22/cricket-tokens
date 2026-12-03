# FeedRow

One line of the feed: an inbox item on the Hub's Overview and Inbox, and a line of the world's record in News (P2-02, the hub, U2, 2026-11-03). One part, so a result reads the same wherever it is met, and every later sender (the squad due, the board, an NOC request, the analyst, the press) arrives in the same shape.

```jsx
<div role="listbox" aria-label="Inbox">
  <FeedRow option selected icon="ball" sender="Match day" title="Name the XI for the 1st Test" when="Now" state="blocks" />
  <FeedRow option icon="medic" sender="Medical" title="Naseem Shah is out until Mon 22 Jun" when="Sat" state="unread" />
  <FeedRow option icon="users" sender="Selectors" title="Name the squad for the 1st Test" when="2 Jun" state="done" line="Named on Tue 2 Jun." />
</div>
<FeedRow compact icon="trophy" sender="Result" title="England drew with Pakistan at Lord's" when="Sun 7 Jun" state="unread" />
```

**Built from** the Button atom's ledger row (`variant="row"`, `ruled`; `option` in a listbox; `tone="warm"` when it blocks), Dot (`unread`), Icon, Text and Tag. Its rules in `bundle.css` lay the row out and draw the icon's disc (`--feed-icon-size`, 28); they add no look of their own.

**The words** lead with the title (Text `small`, 600 and the primary ink while new) and put the sender under it (`note`, muted): the icon already says who, and the title is what is read first. A third line (`line`, `caption`) says what an answered decision decided, or why an item closed. Titles wrap rather than truncate, so two men of one surname are never cut to the same word. On the warm wash and on the selection fill the sender and the date take the secondary ink, because the muted one falls below 4.5:1 on either.

**States, closed.** Each is in words as well as in look, so none rests on colour:

| `state` | Means | Looks like |
|---|---|---|
| `blocks` | A decision on its deadline day; Continue will not pass it | The row's warm wash, the icon's disc warm, Tag **Blocks** (warning, triangle) |
| `decision` | A decision waiting | Tag **Decision** (warning, dot) |
| `unread` | A notice or a report not yet opened | The unread Dot, the title at 600 |
| `read` | Opened | The Dot keeps its place and draws nothing; a double tick (`dchk`) |
| `done` | A decision answered | Tag **Done** (accent); `line` says what and when |
| `closed` | Its subject has gone (he retired, the match was cancelled) | Tag **Closed** (neutral); `line` says why |

**Compact** is News's form: one line, the Dot, the date in a fixed column (`--feed-date-width`, 76), the icon, the sentence, and the kind in words at the end. A month of the world's record reads at twice the density, and the inbox's two-line rows stay the place where something is asked.

**A post** (P3-05, U9, 2026-11-03) is the compact form in News's *Posts* and in a story's thread: `state="read"` always (a post is never unread and never counted: nothing in the feed rewards being read), the author's kind as the icon (`news` a journalist, `mic` a pundit, `user` a player, `users` the supporters, `chat` you), the sentence with its author named and his words in quotation marks (*Nadia Farooqi: “Shafique's omission still unexplained”*), and **the story's name in the kind's place**, since every post belongs to one. Its `label` adds the story: "Nadia Farooqi, The Daily Crease: Shafique's omission still unexplained. Story: Left out, Abdullah Shafique. Mon 8 Jun". The supporters' line is the game's own sentence, so it carries no quotation marks.

**Keyboard and reader.** In a list the rows are options of one listbox (one tab stop, the arrows move, Enter opens). The name is the sender, the title, when, then the state in words: "Medical: Naseem Shah is out until Mon 22 Jun. Sat, unread". In the app: `kit:FeedRow`, built with P2-02.
