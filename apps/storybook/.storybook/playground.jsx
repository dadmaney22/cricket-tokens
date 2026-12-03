// What every generated Playground story renders with (scripts/gen-stories.mjs writes the story,
// this draws it). The part is looked up on the kit's global, where src/kit.gen registers it, so a
// Playground runs the code the game runs.
//
// The Controls panel supplies `args`; anything the preview composed rather than set (an icon, child
// parts) arrives as `fixedProps` / `fixedChildren`, written as code by the generator. A callback is
// logged to the Actions panel, and a controlled part (value + onChange) also writes the answer back
// to its own arg, so clicking a Segmented moves the control in the panel and the other way round.
import React, { useState } from 'react';
import { useArgs } from 'storybook/preview-api';

const h = React.createElement;

const plain = (v) => ['string', 'number', 'boolean'].includes(typeof v) || (Array.isArray(v) && v.every(plain));

export function playground({ name, fixedProps = () => ({}), fixedChildren = () => [], callbacks = [], controlled }) {
  return function Playground(args, context) {
    const [, updateArgs] = useArgs();
    // An Interaction story keeps the answer in the story itself: updating args re-renders the story, and
    // Storybook clears the spies when it does, so the walk would find its calls gone.
    const [held, hold] = useState({});
    const local = context?.parameters?.localState === true;
    const Part = window.CricketManagerDesignSystem_9ca33b?.[name];
    if (!Part) return h('p', null, `${name} is not registered in the kit.`);

    const { children, ...rest } = args;
    const props = { ...fixedProps(), ...rest, ...(local ? held : {}) };
    for (const callback of callbacks) {
      const logged = args[callback];
      props[callback] = (...given) => {
        logged?.(...given);
        if (callback === 'onChange' && controlled) {
          // A part answers with its value, or (a checkbox, a switch) with the change event.
          const answer = plain(given[0]) ? given[0] : given[0]?.target?.[controlled === 'checked' ? 'checked' : 'value'];
          if (plain(answer)) (local ? hold({ [controlled]: answer }) : updateArgs({ [controlled]: answer }));
        }
      };
    }
    return h(Part, props, ...(children !== undefined ? [children] : fixedChildren()));
  };
}
