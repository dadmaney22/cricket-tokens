import React from "react";

/* Where he bats, as the 11 slots of the order. Best slot is solid mint, comfortable slots are a mint
   tint, the rest are neutral. Every slot carries its number, so the highlight is never alone; the
   sentence beside it ("Best at 5. Comfortable at 4 and 6.") says it in words. */
export function BattingLadder({ best, comfortable = [], count = 11, style, ...rest }) {
  const cells = [];
  for (let n = 1; n <= count; n++) cells.push(<i key={n} className={n === best ? "p1" : comfortable.indexOf(n) >= 0 ? "p2" : ""}>{n}</i>);
  return <div className="cm-ladder" style={Object.assign({ gridTemplateColumns: "repeat(" + count + ", 1fr)" }, style)} role="img" aria-label={"Best at " + best} {...rest}>{cells}</div>;
}
