# TableToolbar

The strip above a table: its scope, its count, its filter.

```jsx
<TableToolbar count={47} countLabel="available" onFilter={open} filters={2}>
  <Segmented label="View" options={["Overview","Fitness","Contracts"]} value={v} onChange={set} />
</TableToolbar>
```

A dense table with no visible scope is a table you cannot trust: '47 available' and 'sorted by ability' are what make the rows below mean something.
