# ViewBar

The views of a player table and its tools: a segmented choice of views on the left (Overview, Combined, Batting, Bowling), the table's own controls on the right (Columns, the format and period filters). Meant for every player table, so they all switch the same way.

```jsx
<ViewBar views={["Overview", "Combined", "Batting", "Bowling"]} value="Combined"><Button>Columns</Button></ViewBar>
```
