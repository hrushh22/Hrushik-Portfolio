// Browser test harness: command palette, device-emulated screenshots, overflow audit.
// Usage: npm run build && node scripts/e2e.mjs
// Env: CHROME (browser path), SHOTS (output dir), PORT (preview port), E2E_MODULES (node_modules holding puppeteer-core)
import { spawn } from 'node:child_process';
import { createRequire } from 'node:module';
import { mkdirSync, readdirSync, existsSync } from 'node:fs';
import path from 'node:path';

const require = createRequire(import.meta.url);
let puppeteer;
try { puppeteer = require('puppeteer-core'); }
catch {
  const alt = process.env.E2E_MODULES;
  if (!alt) throw new Error('puppeteer-core not found. Run npm install or set E2E_MODULES.');
  puppeteer = createRequire(path.join(alt, 'x.js'))('puppeteer-core');
}

const CHROME = process.env.CHROME ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const SHOTS = process.env.SHOTS ?? '/private/tmp/claude-502/s/091284461212/shots';
const PORT = process.env.PORT ?? '4330';
const BASE = `http://localhost:${PORT}/Hrushik-Portfolio`;
mkdirSync(SHOTS, { recursive: true });

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const results = [];
const check = (name, ok, info = '') => {
  results.push({ name, ok });
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${info ? '  ' + info : ''}`);
};

const slugs = readdirSync(new URL('../src/content/projects', import.meta.url))
  .filter((f) => /\.mdx?$/.test(f)).map((f) => f.replace(/\.mdx?$/, ''));
const pages = ['/', '/projects/', ...slugs.map((s) => `/projects/${s}/`)];

const server = spawn('npx', ['astro', 'preview', '--port', PORT], { stdio: 'ignore' });
const stop = () => { try { server.kill(); } catch {} };
process.on('exit', stop);

async function waitUp() {
  for (let i = 0; i < 60; i++) {
    try { if ((await fetch(BASE + '/')).ok) return; } catch {}
    await sleep(500);
  }
  throw new Error('preview server did not start (did you run astro build?)');
}

async function setTheme(page, theme) {
  await page.evaluate((t) => {
    document.documentElement.setAttribute('data-theme', t);
    localStorage.setItem('theme', t);
  }, theme);
}

async function scrollThrough(page) {
  await page.evaluate(async () => {
    const h = document.documentElement.scrollHeight;
    for (let y = 0; y < h; y += Math.max(300, innerHeight * 0.6)) {
      scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 150));
    }
    scrollTo(0, document.documentElement.scrollHeight);
    await new Promise((r) => setTimeout(r, 300));
    scrollTo(0, 0);
  });
  await sleep(1200);
}

const dialogOpen = (page) => page.$('[role="dialog"]').then(Boolean);

async function paletteTest(browser) {
  for (const mod of ['Meta', 'Control']) {
    const page = await browser.newPage();
    await page.setViewport({ width: 1280, height: 800 });
    await page.goto(BASE + '/', { waitUntil: 'networkidle0' });
    await page.mouse.click(5, 5);
    await sleep(800); // client:idle hydration
    await page.keyboard.down(mod); await page.keyboard.press('k'); await page.keyboard.up(mod);
    await sleep(300);
    check(`palette opens with ${mod}+K`, await dialogOpen(page));
    if (mod === 'Meta') {
      await page.keyboard.type('nextplay', { delay: 30 });
      await sleep(300);
      const n = (await page.$$('[role="option"]')).length;
      check('palette shows options for "nextplay"', n > 0, `${n} options`);
      await Promise.all([
        page.waitForNavigation({ waitUntil: 'load', timeout: 8000 }).catch(() => {}),
        page.keyboard.press('Enter'),
      ]);
      await page.waitForNetworkIdle({ idleTime: 500, timeout: 8000 }).catch(() => {});
      await sleep(1200); // hydration of the new page
      check('Enter navigates to /projects/nextplay/', page.url().endsWith('/projects/nextplay/'), page.url());

      await page.keyboard.down('Meta'); await page.keyboard.press('k'); await page.keyboard.up('Meta');
      await sleep(300);
      const open2 = await dialogOpen(page);
      const inputFocused = await page.evaluate(() => document.activeElement?.getAttribute('role') === 'combobox');
      check('palette reopens and focuses input', open2 && inputFocused);
      await page.keyboard.press('Escape');
      await sleep(300);
      check('Escape closes palette', !(await dialogOpen(page)));
      const back = await page.evaluate(() => {
        const a = document.activeElement;
        return !!a && a !== document.body && !a.closest('[role="dialog"]');
      });
      const bodyFocus = await page.evaluate(() => document.activeElement === document.body);
      check('focus leaves the dialog after close', back || bodyFocus, back ? 'on trigger element' : 'on body');

      await page.mouse.click(5, 5);
      await page.keyboard.press('/');
      await sleep(300);
      check('"/" opens palette outside an input', await dialogOpen(page));
    }
    await page.close();
  }
}

async function shots(browser) {
  const targets = [['home', '/'], ['projects', '/projects/'], ['nextplay', '/projects/nextplay/'], ['clearcase', '/projects/clearcase/']];
  for (const theme of ['dark', 'light']) {
    for (const [name, p] of targets) {
      const page = await browser.newPage();
      await page.setViewport({ width: 390, height: 844, isMobile: true, hasTouch: true, deviceScaleFactor: 2 });
      await page.emulateMediaFeatures([{ name: 'prefers-color-scheme', value: theme }]);
      await page.evaluateOnNewDocument((t) => localStorage.setItem('theme', t), theme);
      await page.goto(BASE + p, { waitUntil: 'networkidle0' });
      await setTheme(page, theme);
      await scrollThrough(page);
      // long pages: capture in slices so the PNG stays readable
      const h = await page.evaluate(() => document.documentElement.scrollHeight);
      const slice = 2400;
      for (let y = 0, i = 0; y < h; y += slice, i++) {
        const file = path.join(SHOTS, `${name}-${theme}-${String(i).padStart(2, '0')}.png`);
        await page.screenshot({ path: file, clip: { x: 0, y, width: 390, height: Math.min(slice, h - y) }, captureBeyondViewport: true });
      }
      await page.close();
    }
  }
  console.log(`screenshots saved in ${SHOTS}`);
}

async function overflow(browser) {
  for (const w of [390, 768, 1600]) {
    const page = await browser.newPage();
    await page.setViewport({ width: w, height: 900, isMobile: w < 500, deviceScaleFactor: 1 });
    for (const p of pages) {
      await page.goto(BASE + p, { waitUntil: 'networkidle0' });
      await scrollThrough(page);
      const r = await page.evaluate(() => {
        const vw = document.documentElement.clientWidth;
        const bad = [];
        for (const el of document.body.querySelectorAll('*')) {
          const b = el.getBoundingClientRect();
          if (!b.width || !b.height) continue;
          if (b.right > vw + 1) {
            // ignore elements clipped by an overflow-hiding ancestor or inside a scroll container
            let a = el.parentElement, clipped = false;
            while (a && a !== document.body) {
              const o = getComputedStyle(a);
              if (/(hidden|auto|scroll|clip)/.test(o.overflowX) && a.getBoundingClientRect().right <= vw + 1) { clipped = true; break; }
              a = a.parentElement;
            }
            const cs = getComputedStyle(el);
            if (!clipped && cs.position !== 'fixed' && cs.visibility !== 'hidden' && cs.display !== 'none') {
              bad.push(`${el.tagName.toLowerCase()}${el.className && typeof el.className === 'string' ? '.' + el.className.trim().split(/\s+/).join('.') : ''} right=${Math.round(b.right)}`);
            }
          }
        }
        return { sw: document.documentElement.scrollWidth, vw, bad: bad.slice(0, 8) };
      });
      const ok = r.sw <= r.vw && r.bad.length === 0;
      check(`overflow ${w}px ${p}`, ok, ok ? '' : `scrollWidth=${r.sw} vw=${r.vw} ${r.bad.join(' | ')}`);
    }
    await page.close();
  }
}

try {
  await waitUp();
  const browser = await puppeteer.launch({ executablePath: CHROME, headless: true, args: ['--no-sandbox'] });
  const only = process.argv[2];
  if (!only || only === 'palette') await paletteTest(browser);
  if (!only || only === 'shots') await shots(browser);
  if (!only || only === 'overflow') await overflow(browser);
  await browser.close();
} finally { stop(); }
const failed = results.filter((r) => !r.ok).length;
console.log(`\n${results.length - failed}/${results.length} checks passed`);
process.exit(failed ? 1 : 0);
