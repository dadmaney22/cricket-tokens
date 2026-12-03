// What the hand-written interaction stories share. A file here is named <Part>.interaction.jsx and
// default-exports { args?, render?, play, gaps? }; scripts/gen-stories.mjs finds it by name and adds an
// `Interaction` story to that part's generated file, so this folder is the only list there is.
//
//   args    over the Playground's args (a callback given as fn() can be asserted on)
//   render  over the Playground's render, for a part that needs an opener, state of its own or a neighbour
//   play    the walk, asserting with roles and accessible names (never class names), so it also proves
//           that the part can be operated by name
//   gaps    what the part's README says and the part does not do. Reported by the headless run; the part
//           is not changed here.
import React, { useState } from 'react';
import { expect as storybookExpect, within, userEvent, fn, waitFor, fireEvent } from 'storybook/test';

export { within, userEvent, fn, waitFor, fireEvent };
export const h = React.createElement;
export const kit = () => window.CricketManagerDesignSystem_9ca33b;

/** expect(), counted: the headless run reports how many assertions each walk made. */
export const expect = (...given) => {
  window.__assertions = (window.__assertions ?? 0) + 1;
  return storybookExpect(...given);
};

/** A part that floats outside the story's root (a list, a dialog) is found from the document. */
export const page = () => within(document.body);

export const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/** Holds a value the way a screen would, for a part that only reports a choice. */
export function Held({ initial, children }) {
  const [value, set] = useState(initial);
  return children(value, set);
}
