import React from "react";

/* The strip above a table: which view of it you are looking at, and what has been
   filtered out of it. Every table in the product gets one, because a dense table with
   no visible scope is a table you cannot trust — "47 available" and "sorted by
   ability" are the two facts that make the rows below mean something.

   Left: the view selector and any scoping controls. Right: the count and the filter.
   The count is plain text (the Text atom, micro) rather than a chip: it is a fact about
   the table, not a state that needs attention. The filter is a small bordered Button;
   with filters on it carries the shared selection, and says how many. */

export function TableToolbar({ children, count, countLabel, onFilter, filters = 0, style, ...rest }) {
  const { Button, Text } = window.CricketManagerDesignSystem_9ca33b;
  return (
    <div className="cm-ttb" style={style} {...rest}>
      {children}
      <div className="end">
        {count != null ? (
          <Text role="micro" tone="muted" className="cnt"><b>{count}</b>{countLabel ? ` ${countLabel}` : null}</Text>
        ) : null}
        {onFilter ? (
          <Button size="small" icon="lines" selected={filters > 0} onClick={onFilter}>
            Filter{filters ? ` · ${filters}` : ""}
          </Button>
        ) : null}
      </div>
    </div>
  );
}
