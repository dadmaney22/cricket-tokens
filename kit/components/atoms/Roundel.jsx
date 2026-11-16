import React from "react";

/* A team's roundel: a circle in the team fill, the three-letter code, an inner 1.5px light ring.
   Never a crest. SA, NZ, SL, BAN, IRE, ZIM and AFG carry a coloured ring because their fill alone is too close to
   the page. At the small size the code is set solid (no tracking) at .36 of the roundel, so three letters
   (ENG, WIN) sit inside the ring rather than touching it. Four sizes, each a token: small
   (--roundel-size-small, a name line in a profile, the innings strip), regular
   (--roundel-size, table rows and tag lines), large (--roundel-size-large, score bands), and xlarge
   (--roundel-size-xlarge, 64: a side as the page's subject, the team detail's head; X-34, 2026-11-03).
   `large` and a pixel `size` are the earlier props, still read. */
const CODES = ["PAK", "ENG", "AUS", "IND", "SA", "NZ", "SL", "WI", "BAN", "IRE", "ZIM", "AFG"];

export function Roundel({ code = "PAK", size, large, style, ...rest }) {
  const h = React.createElement;
  const known = CODES.indexOf(code) >= 0;
  const named = large ? "large" : typeof size === "string" ? size : "regular";
  const px = typeof size === "number" ? { width: size, height: size, fontSize: Math.max(7, Math.round(size * 0.34)) } : null;
  const cls = "cm-rd" + (named === "large" ? " lg" : named === "small" ? " sm" : named === "xlarge" ? " xl" : "") + (known ? " " + code : "");
  return h("span", Object.assign({ className: cls, style: Object.assign({}, px, style) }, rest), code);
}
Roundel.codes = CODES;
Roundel.sizes = ["small", "regular", "large", "xlarge"];
