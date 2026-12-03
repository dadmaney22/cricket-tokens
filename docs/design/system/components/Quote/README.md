# Quote

Somebody else's words, attributed (P3-04, the press, U9, 2026-11-03): a journalist's question, a report's headline, a pundit's view, a player's post, the board's letter, the manager's own earlier answer quoted back. The game speaks in its own plain voice everywhere else (P2-07's copy rules), so other people's speech is one part, and can never be read as the game's statement of fact.

```jsx
<Quote by="Nadia Farooqi" source="The Daily Crease" says="asks">
  Abdullah Shafique was certain to play this series and he watched it from the balcony. Was that a cricket decision or a message?
</Quote>
<Quote by="You, to Asif Mirza" when="Mon 8 Jun" says="said" size="small">Shan is our captain for this series.</Quote>
```

**The words** are in quotation marks, which the part adds (callers pass the words alone), set as a `blockquote` in the Text `body` role and the primary ink at `--measure-narrative`. The opening mark hangs into the margin, so the words line up with the text around them. `size="small"` is the `small` role, for a line quoted inside a KeyValues, a table cell or a list; `size="lead"` the `name` role, for a report's headline leading a card (the hub's headline card, DP-31). Three sizes, closed.

**The attribution** is under the words: `by` · `source` · `when` (*Nadia Farooqi · The Daily Crease · Mon 8 Jun*) in the `note` role and the **secondary** ink. `by` is required: words nobody said are the game's own, and the game does not quote itself. The secondary ink because attribution is the rule this part exists for: the muted one falls under 4.5:1 on a raised or selected fill.

**No box, no stripe, no accent.** A quotation is told by its marks and its attribution, so it sits in a panel, a list or a table cell as plain type, and a screen with four of them does not turn into a stack of cards.

**Reader.** A `figure` (`role="group"`) named *who, where, verb* (`says`: "asks", "wrote", "said", "posted"), so who is speaking is heard before the words: "Nadia Farooqi, The Daily Crease, asks: Abdullah Shafique was certain…". The `figcaption` repeats the attribution with the date.

**Where.** The press conference's question and a journalist's follow-up, what you said before and what is on record (Office › Press), a report's headline on the hub's headline card (DP-31). JobOffer's letter is the same shape and may compose it when built. A post on News and a story's thread is a FeedRow (its sentence in quotation marks, its author named in it), because a feed line is a row, not a quotation set apart. In the app: `kit:Quote`, built with P3-04.
