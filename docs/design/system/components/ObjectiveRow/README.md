# ObjectiveRow

One of the board's objectives: its importance as a Tag, what is asked and where it is judged, and, once the board holds it, its status as an icon shape, a word and the one fact it turns on.

```jsx
<ul className="cm-objectives" aria-label="Objectives, 2026">
  <ObjectiveRow importance="Required" text="Win the home series" where="v England, 3 Tests" status="In doubt" fact="1–1 with one Test to play" />
  <ObjectiveRow importance="Hoped for" text="Give two uncapped players a debut" where="Any format" status="On course" fact="1 of 2: Hasan Nawaz, 2nd Test" />
</ul>
```

A molecule (Tag, Icon, Text), added for the job (P2-04, U6, 2026-11-03). Office › Board lists the season's five; the Overview's Board panel shows the nearest; the Season review lists them with their verdicts; **JobOffer** draws its expectations as the same rows with no status, because an offer is not judged yet. One row, so an objective reads the same from the appointment to the verdict.

**Importance** is U1's Tag, word and shape: *Required* warning with a triangle, *Expected* info with a diamond, *Hoped for* neutral. `tone` and `mark` override them, as JobOffer's objectives already could.

**Status** is a closed set of six, each an icon shape and a word, the tone only repeating them: *To come* (clock, muted), *On course* (trend, positive), *In doubt* (alert triangle, warning), *Met* (check, positive), *Missed* (cross, **warning**), *Void* (minus, muted). A missed objective is the warning tone, never the negative: failing an objective is allowed, which is RuleCheck's own rule. *Void* is an objective whose series left the season, counted neither way; its fact says why ("The series was cancelled on 2 Aug"). `fact` is one line, never a sentence about the status.

Rows are list items in a `ul.cm-objectives`, ruled by the divider as RuleCheck's are; the list is one tab stop and each row is read whole: "Required. Win the home series, v England, 3 Tests. In doubt, 1–1 with one Test to play." The status's icon is hidden from the reader; its word is not.
