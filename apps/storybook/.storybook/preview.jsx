// The game's stylesheet entry, so every story sees what the game sees: the built tokens
// (primitives, then tokens), the bundled fonts and the kit's own stylesheet. Dark is the only
// theme, so there is no theme switch.
import '../src/styles.css';

// The game's Motion setting (Full or Reduced) is read by the kit from the root's data-motion
// (bundle.css), as the shell sets it. The toolbar sets the same attribute, so a part's still form
// can be looked at without leaving Storybook. There is no theme switch: the tokens are dark only.
const setMotion = (motion) => {
  if (motion === 'reduced') document.documentElement.dataset.motion = 'reduced';
  else delete document.documentElement.dataset.motion;
};

/** @type { import('@storybook/react-vite').Preview } */
export default {
  globalTypes: {
    motion: {
      description: 'The game’s Motion setting',
      toolbar: {
        title: 'Motion',
        icon: 'play',
        dynamicTitle: true,
        items: [
          { value: 'full', title: 'Motion: Full' },
          { value: 'reduced', title: 'Motion: Reduced' },
        ],
      },
    },
  },
  initialGlobals: { motion: 'full' },
  decorators: [
    (Story, context) => {
      setMotion(context.globals.motion);
      return Story();
    },
  ],
  parameters: {
    layout: 'padded',
    backgrounds: { disable: true },
    controls: { expanded: true },
    options: {
      storySort: {
        order: ['Introduction', 'Tokens', ['Primitives', 'Semantic', 'Component'], 'Kit', ['Atoms', 'Molecules', 'Organisms', 'Templates', 'Brand'], 'Pipeline', ['How it builds', 'Kit coverage']],
      },
    },
  },
};
