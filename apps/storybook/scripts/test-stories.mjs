/* global window -- the page functions passed to Playwright run in the browser */
// Runs every Interaction story's play function headlessly, against the built Storybook
// (storybook-static, from `npm run build-storybook`), and exits 1 when any fails.
//
// No test-runner addon is needed: a play function runs in the page whatever opens it, so this loads each
// story's iframe in Chromium (the Playwright the project already has), waits for the story to finish
// playing, and reads the verdict from Storybook's own render phase and its play-failure event. The
// assertion count is the number of expect() calls the walk made (stories/interactions/_shared.jsx).
//
//   npm run test:stories         build the Storybook, then run the walks
//   npm run test:stories:run     run the walks against the last build
//   node scripts/test-stories.mjs --only Segmented,Select

import http from 'node:http';
import { readFileSync, existsSync, statSync } from 'node:fs';
import { join, dirname, extname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from '@playwright/test';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dir = join(root, 'storybook-static');
// --url runs against a Storybook that is already being served (`npm run storybook`), with no build.
const url = process.argv.includes('--url') ? process.argv[process.argv.indexOf('--url') + 1] : null;
if (!url && !existsSync(join(dir, 'index.json'))) {
  console.error('No built Storybook: run `npm run build-storybook` first.');
  process.exit(2);
}
const only = process.argv.includes('--only') ? process.argv[process.argv.indexOf('--only') + 1].split(',') : null;

const types = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.json': 'application/json', '.css': 'text/css', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.woff': 'font/woff', '.png': 'image/png', '.map': 'application/json' };
const server = http.createServer((req, res) => {
  let file = join(dir, decodeURIComponent(req.url.split('?')[0]));
  if (!existsSync(file) || statSync(file).isDirectory()) file = join(file, 'index.html');
  if (!existsSync(file)) { res.writeHead(404); res.end(); return; }
  res.writeHead(200, { 'content-type': types[extname(file)] ?? 'application/octet-stream' });
  res.end(readFileSync(file));
});
await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
const base = url ?? `http://127.0.0.1:${server.address().port}`;

const index = url ? await (await fetch(`${url}/index.json`)).json() : JSON.parse(readFileSync(join(dir, 'index.json'), 'utf8'));
const entries = Object.values(index.entries)
  .filter((e) => e.type === 'story' && e.name === 'Interaction' && (!only || only.includes(e.title.split('/').pop())));

const report = JSON.parse(existsSync(join(root, 'stories/kit/report.json')) ? readFileSync(join(root, 'stories/kit/report.json'), 'utf8') : '[]');
const started = Date.now();
const browser = await chromium.launch();
const results = [];

for (const entry of entries) {
  const page = await browser.newPage();
  const consoleErrors = [];
  page.on('pageerror', (e) => consoleErrors.push(e.message));
  page.on('console', (m) => { if (m.type() === 'error') consoleErrors.push(m.text().slice(0, 300)); });
  // Take the failure from the channel the moment it is created, before the story starts.
  await page.addInitScript(() => {
    let channel;
    Object.defineProperty(window, '__STORYBOOK_ADDONS_CHANNEL__', {
      configurable: true,
      get: () => channel,
      set: (value) => {
        channel = value;
        value.on('playFunctionThrewException', (error) => { window.__playFailure = error?.message ?? String(error); });
        value.on('storyThrewException', (error) => { window.__playFailure = error?.message ?? String(error); });
      },
    });
  });
  const part = entry.title.split('/').pop();
  const t0 = Date.now();
  let verdict = 'timeout';
  let message = '';
  try {
    await page.goto(`${base}/iframe.html?id=${entry.id}&viewMode=story`);
    await page.waitForFunction(() => {
      const phase = window.__STORYBOOK_PREVIEW__?.currentRender?.phase;
      return window.__playFailure || phase === 'completed' || phase === 'finished' || phase === 'errored' || phase === 'aborted';
    }, null, { timeout: 20000 });
    const outcome = await page.evaluate(() => ({ failure: window.__playFailure, phase: window.__STORYBOOK_PREVIEW__?.currentRender?.phase, assertions: window.__assertions ?? 0 }));
    verdict = outcome.failure || !['completed', 'finished'].includes(outcome.phase) ? 'FAIL' : 'pass';
    message = outcome.failure ?? (!['completed', 'finished'].includes(outcome.phase) ? `render ended ${outcome.phase}` : '');
    results.push({ part, verdict, assertions: outcome.assertions, ms: Date.now() - t0, message });
  } catch {
    results.push({ part, verdict: 'FAIL', assertions: 0, ms: Date.now() - t0, message: `no verdict in 20s, render phase ${await page.evaluate(() => window.__STORYBOOK_PREVIEW__?.currentRender?.phase).catch(() => 'unknown')}` });
  }
  if (consoleErrors.length) results.at(-1).message += ` [page errors: ${consoleErrors.join('; ')}]`;
  await page.close();
}

await browser.close();
server.close();

for (const r of results) {
  console.log(`${r.verdict === 'pass' ? 'ok  ' : 'FAIL'} ${r.part.padEnd(16)} ${String(r.assertions).padStart(3)} assertions  ${String(r.ms).padStart(5)} ms${r.message ? `\n       ${r.message.split('\n').join('\n       ')}` : ''}`);
}
const failed = results.filter((r) => r.verdict !== 'pass');
console.log(`\n${results.length - failed.length} of ${results.length} walks passed, ${results.reduce((n, r) => n + r.assertions, 0)} assertions, ${((Date.now() - started) / 1000).toFixed(1)}s`);
for (const r of report.filter((x) => x.gaps?.length)) for (const g of r.gaps) console.log(`README gap: ${g}`);
const without = report.filter((r) => r.callbacks > 0 && !r.interaction).map((r) => r.name);
if (without.length) console.log(`parts with an on... callback and no walk: ${without.join(', ')}`);
process.exit(failed.length || !results.length ? 1 : 0);
