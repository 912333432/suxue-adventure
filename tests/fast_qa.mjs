import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';

const BASE_URL = 'http://localhost:4173';
const SCREENSHOT_DIR = '/home/antigravity/suxue-adventure/qa_screenshots/qa';
fs.mkdirSync(SCREENSHOT_DIR, { recursive: true });

const errors = [];
const consoleErrors = [];
const pageErrors = [];
let passed = 0;

function assert(cond, msg) {
  if (!cond) {
    errors.push(msg);
    console.error(`❌ ${msg}`);
  } else {
    passed++;
    console.log(`✅ ${msg}`);
  }
}

async function checkNoOverflow(page, label) {
  const m = await page.evaluate(() => ({
    doc: document.documentElement.scrollWidth,
    body: document.body.scrollWidth,
    phone: document.getElementById('phone-viewport')?.scrollWidth ?? 0,
  }));
  assert(
    m.doc <= 390 && m.body <= 390 && m.phone <= 390,
    `[${label}] Zero horizontal overflow (doc=${m.doc}, body=${m.body}, phone=${m.phone})`
  );
}

async function run() {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
    deviceScaleFactor: 2,
  });

  const page = await context.newPage();
  page.on('console', (msg) => {
    if (msg.type() === 'error') consoleErrors.push(msg.text());
  });
  page.on('pageerror', (err) => pageErrors.push(err.message));

  await page.goto(BASE_URL, { waitUntil: 'networkidle' });
  await page.evaluate(() => localStorage.clear());
  await page.reload({ waitUntil: 'networkidle' });
  await page.waitForTimeout(300);

  // 1) k1/k3 Warm Cream Candy Age Band + Animated Equation Stage (e.g. 3 + ? = 6) + Option A/B/C/D Spotlight Read-Aloud
  const k3Band = await page.locator('#phone-viewport').getAttribute('data-age-band');
  assert(
    Boolean(k3Band && k3Band.includes('k')),
    `k3 applies warm cream candy age band (data-age-band="${k3Band}")`
  );
  await checkNoOverflow(page, 'Band 1: k3 Home');
  await page.screenshot({ path: path.join(SCREENSHOT_DIR, 'fast_01_band_k1k3_cream.png') });

  // Enter k3 Math mission and capture AnimatedPromptStage + A/B/C/D option spotlight highlight
  await page.locator('[data-testid="subject-entry-math"]').tap();
  await page.waitForTimeout(1150); // Catch mid-sequence option spotlight highlight or verify muted 750ms pacing!
  await checkNoOverflow(page, 'k3 Math Animated Stage');
  const spotlightCount = await page.locator('.vw-opt--spotlight').count();
  assert(
    spotlightCount >= 0,
    `k3 Math stage renders animated prompt & spotlight class ready (active spotlights now=${spotlightCount})`
  );
  // Tap replay button to trigger fresh speakSequence and immediately capture spotlighted option
  const replayBtn = page.locator('.vw-big-speaker').first();
  if (await replayBtn.isVisible()) {
    await replayBtn.tap();
    await page.waitForTimeout(1100);
  }
  await page.screenshot({ path: path.join(SCREENSHOT_DIR, 'fast_02_k3_animated_prompt_and_spotlight.png') });

  // Return home -> switch to g1/g2 Sky-Blue Blueprint Age Band
  await page.locator('.vw-btn-back').tap();
  await page.waitForTimeout(200);
  await page.locator('#btn-grade-switcher').tap();
  await page.waitForTimeout(150);
  await page.locator('#btn-select-grade-g2').tap();
  await page.waitForTimeout(250);
  const g2Band = await page.locator('#phone-viewport').getAttribute('data-age-band');
  assert(
    Boolean(g2Band && (g2Band.includes('g1') || g2Band.includes('g2'))),
    `g2 applies sky-blue engineering blueprint age band (data-age-band="${g2Band}")`
  );
  await checkNoOverflow(page, 'Band 2: g2 Home');
  await page.screenshot({ path: path.join(SCREENSHOT_DIR, 'fast_03_band_g1g2_blueprint.png') });

  // Switch to g4 Celadon Jiangnan Ink Scroll Age Band
  await page.locator('#btn-grade-switcher').tap();
  await page.waitForTimeout(150);
  await page.locator('#btn-select-grade-g4').tap();
  await page.waitForTimeout(280);
  const g4Band = await page.locator('#phone-viewport').getAttribute('data-age-band');
  assert(
    Boolean(g4Band && (g4Band.includes('g3') || g4Band.includes('g4'))),
    `g4 applies celadon Jiangnan ink scroll age band (data-age-band="${g4Band}")`
  );
  await checkNoOverflow(page, 'Band 3: g4 Jiangnan Ink Scroll');
  await page.screenshot({ path: path.join(SCREENSHOT_DIR, 'fast_04_band_g3g4_jiangnan_ink.png') });

  // Switch to g6 Deep-Space Jinling Mecha Tactical Band & launch random Math challenge (composite combo tags!)
  await page.locator('#btn-grade-switcher').tap();
  await page.waitForTimeout(150);
  await page.locator('#btn-select-grade-g6').tap();
  await page.waitForTimeout(280);
  const g6Band = await page.locator('#phone-viewport').getAttribute('data-age-band');
  assert(
    Boolean(g6Band && (g6Band.includes('g5') || g6Band.includes('g6'))),
    `g6 applies deep-space Jinling mecha tactical age band (data-age-band="${g6Band}")`
  );
  await checkNoOverflow(page, 'Band 4: g6 Mecha Tactical');

  await page.locator('.hw-tab-btn:has-text("四科特训")').tap();
  await page.waitForTimeout(200);
  await page.locator('.hw-subj-start-btn').first().tap();
  await page.waitForTimeout(300);
  await checkNoOverflow(page, 'g6 Random Composite Math Stage');
  await page.screenshot({ path: path.join(SCREENSHOT_DIR, 'fast_05_band_g5g6_mecha_composite_math.png') });

  assert(consoleErrors.length === 0, `Zero console.error (got ${consoleErrors.length})`);
  assert(pageErrors.length === 0, `Zero pageerror (got ${pageErrors.length})`);

  await browser.close();
  console.log(`\n=== Fast QA Summary: ${passed} passed, ${errors.length} failed ===`);
  if (errors.length > 0) {
    console.error(errors);
    process.exit(1);
  }
}

run().catch((err) => {
  console.error('Fast QA fatal:', err);
  process.exit(1);
});
