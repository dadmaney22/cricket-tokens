// Storybook for the kit and the tokens. The Vite settings (the @kit alias, the removal of the
// kit's Google Fonts import, the React plugin) come from vite.config.ts, which Storybook merges,
// so a story is built exactly as the game is.
/** @type { import('@storybook/react-vite').StorybookConfig } */
export default {
  stories: ['../stories/**/*.mdx', '../stories/**/*.stories.@(js|jsx)'],
  addons: ['@storybook/addon-docs'],
  framework: '@storybook/react-vite',
};
