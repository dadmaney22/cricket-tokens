import { withThemeByDataAttribute } from '@storybook/addon-themes';

// The generated stylesheets, exactly as a product would load them: primitives once, then one
// file per theme, each scoped to [data-theme]. Nothing in src/ defines a colour of its own.
import '../build/css/primitives.css';
import '../build/css/dark.css';
import '../build/css/light.css';
import '../src/styles/base.css';
// The component kit's own stylesheet, loaded in place of its tokens.css: every var() it reads
// must now come from the generated files above. npm run coverage lists any that do not.
import '../kit/bundle.css';

/** @type { import('@storybook/react-vite').Preview } */
export default {
  decorators: [
    // Switching theme in the toolbar changes one attribute on <html>; every component follows
    // because it reads component tokens, which read semantic tokens, which the attribute swaps.
    withThemeByDataAttribute({
      themes: { Dark: 'dark', Light: 'light' },
      defaultTheme: 'Dark',
      attributeName: 'data-theme',
    }),
  ],
  parameters: {
    layout: 'padded',
    controls: { expanded: true },
    options: {
      storySort: {
        order: ['Introduction', 'Tokens', ['Primitives', 'Semantic colour', 'Typography', 'Component tokens'], 'Components', 'Kit', ['About the kit', 'Atoms', 'Molecules', 'Organisms', 'Templates', 'Brand'], 'Pipeline', ['How it builds', 'Drift report', 'Kit coverage']],
      },
    },
  },
};
