/// <reference types="vitest/config" />
import { fileURLToPath } from 'node:url';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

const kitRoot = fileURLToPath(new URL('../../docs/design/system/components', import.meta.url));

// The kit's bundle.css opens with an @import of Google Fonts. The shipped game makes no network
// request at run time (plan, F5), and the kit is never edited, so the import is removed from the
// stylesheet tree after Vite has inlined the kit's file, and the fonts come from src/fonts.css.
// (A plugin transform cannot do this: Vite reads @imported CSS from disk itself.) The smoke test
// fails on any external request, so a change in the kit that brings one back is caught.
const withoutNetworkFonts = {
  postcssPlugin: 'cricket-no-network-fonts',
  AtRule: {
    import(rule: { params: string; remove(): void }) {
      if (rule.params.includes('fonts.googleapis.com')) rule.remove();
    },
  },
};

// The dev server's port: CRICKET_WEB_PORT, else 5173. Worktrees running browser tests side by side set
// their own, so one never draws another's code; a port someone else holds fails (strictPort) and is never shared.
const port = Number(process.env.CRICKET_WEB_PORT ?? 5173);

export default defineConfig({
  plugins: [react()],
  css: { postcss: { plugins: [withoutNetworkFonts] } },
  // The kit sits outside this project, so its bare imports of react must resolve to our copy.
  resolve: { alias: { '@kit': kitRoot }, dedupe: ['react', 'react-dom'] },
  server: { port, strictPort: true, fs: { allow: ['../..'] } },
  // The timeout is three times Vitest's default. With forty-odd files each in its own jsdom, the first test of a
  // heavy screen (Tactics draws a whole fixture in 1.4 s alone) crossed five seconds about one run in three.
  test: { environment: 'jsdom', include: ['tests/**/*.test.{ts,tsx}', 'guards/**/*.test.{ts,tsx}'], testTimeout: 15_000 },
});
