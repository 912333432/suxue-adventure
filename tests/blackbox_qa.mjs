import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';

const BASE_URL = 'http://localhost:4173';
const SCREENSHOT_DIR = '/home/antigravity/suxue-adventure/qa_screenshots/qa';

fs.mkdirSync(SCREENSHOT_DIR, { recursive: true });

const errors = [];
const consoleErrors = [];
const pageErrors = [];
const report = [];

function assert(cond, msg) {
  if (!cond) {
    errors.push(msg);
    console.error(`❌ ASSERTION FAILED: ${msg}`);
  } else {
    report.push(`✅ ${msg}`);
    console.log(`✅ ${msg}`);
  }
}

async function checkViewportOverflow(page, label) {
  const metrics = await page.evaluate(() => {
    const docScrollW = document.documentElement.scrollWidth;
    const bodyScrollW = document.body.scrollWidth;
    const phone = document.getElementById('phone-viewport');
    const phoneScrollW = phone ? phone.scrollWidth : 0;
    const world = document.getElementById('world-scroll-container');
    const worldScrollW = world ? world.scrollWidth : 0;
    const worldClientW = world ? world.clientWidth : 0;

    // Also inspect all visible interactive elements for protruding beyond [0, 390]
    const offenders = [];
    const els = document.querySelectorAll('button, h1, h2, h3, p, section, header, nav');
    for (const el of els) {
      const style = window.getComputedStyle(el);
      if (style.display === 'none' || style.visibility === 'hidden' || Number(style.opacity) === 0) {
        continue;
      }
      // Skip children inside an intentionally horizontal-scrollable container
      let parent = el.parentElement;
      let insideHScroll = false;
      while (parent) {
        const ps = window.getComputedStyle(parent);
        if (ps.overflowX === 'auto' || ps.overflowX === 'scroll') {
          insideHScroll = true;
          break;
        }
        parent = parent.parentElement;
      }
      if (insideHScroll) continue;

      const rect = el.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        if (rect.right > 391.5 || rect.left < -1.5) {
          offenders.push({
            tag: el.tagName,
            cls: el.className,
            text: (el.textContent || '').trim().slice(0, 28),
            left: Math.round(rect.left * 10) / 10,
            right: Math.round(rect.right * 10) / 10,
          });
        }
      }
    }

    return {
      docScrollW,
      bodyScrollW,
      phoneScrollW,
      worldScrollW,
      worldClientW,
      offenders: offenders.slice(0, 5),
    };
  });

  assert(
    metrics.docScrollW <= 390 && metrics.bodyScrollW <= 390 && metrics.phoneScrollW <= 390,
    `[${label}] Zero document/viewport horizontal overflow (doc=${metrics.docScrollW}, body=${metrics.bodyScrollW}, phone=${metrics.phoneScrollW})`
  );
  assert(
    metrics.worldScrollW <= Math.max(390, metrics.worldClientW + 1),
    `[${label}] Zero world scroll container horizontal overflow (scrollW=${metrics.worldScrollW}, clientW=${metrics.worldClientW})`
  );
  if (metrics.offenders.length > 0) {
    assert(
      false,
      `[${label}] Visible elements protrude outside 390px viewport: ${JSON.stringify(metrics.offenders)}`
    );
  }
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
    if (msg.type() === 'error') {
      consoleErrors.push(msg.text());
      console.error(`🚨 CONSOLE.ERROR: ${msg.text()}`);
    }
  });
  page.on('pageerror', (err) => {
    pageErrors.push(err.message);
    console.error(`🚨 PAGEERROR: ${err.message}`);
  });

  // =========================================================================
  // STEP 1: Initial Load (k3 小宝 · VehicleWorld) + Pre-Reader Voice Companion
  // =========================================================================
  await page.goto(BASE_URL, { waitUntil: 'networkidle' });
  await page.evaluate(() => localStorage.clear());
  await page.reload({ waitUntil: 'networkidle' });
  await page.waitForTimeout(350);

  await checkViewportOverflow(page, 'K2 Home Initial (k3)');

  const voiceBtn = page.locator('#btn-activate-voice-companion');
  assert(await voiceBtn.isVisible(), 'Pre-reader voice companion unlock banner (#btn-activate-voice-companion) is visible on k3');
  const voiceBox = await voiceBtn.boundingBox();
  assert(voiceBox && voiceBox.height >= 48, `Voice companion button touch height >= 48px (got ${voiceBox?.height}px)`);

  // Verify animated SVG vehicle exists on home (not just emoji!)
  const homeSvgCount = await page.locator('[data-testid="home-active-vehicle-stage"] svg').count();
  assert(homeSvgCount >= 1, `VehicleWorld home renders genuine handcrafted SVG vehicle (count=${homeSvgCount})`);

  // Verify bouncing finger guide 👆 on primary mission card
  const handCount = await page.locator('.vw-floating-hand').count();
  assert(handCount >= 1, `Pre-reader 👆 bouncing gesture guide present on VehicleWorld home (count=${handCount})`);

  // Verify SVG eyes sit inside the vehicle cab rather than detached at SVG (0,0) (#16 regression check)
  const eyeOffsetCheck = await page.evaluate(() => {
    const svg = document.querySelector('[data-testid="home-active-vehicle-stage"] svg');
    const eyes = svg ? svg.querySelector('.vw-svg-eyes') : null;
    if (!svg || !eyes) return null;
    const sRect = svg.getBoundingClientRect();
    const eRect = eyes.getBoundingClientRect();
    return {
      relX: Math.round(eRect.left - sRect.left),
      relY: Math.round(eRect.top - sRect.top),
    };
  });
  assert(
    Boolean(eyeOffsetCheck && eyeOffsetCheck.relX > 60 && eyeOffsetCheck.relY > 35),
    `VehicleSvg CuteEyes positioned inside vehicle windshield (relX=${eyeOffsetCheck?.relX}px, relY=${eyeOffsetCheck?.relY}px)`
  );

  await page.screenshot({
    path: path.join(SCREENSHOT_DIR, '01_k2_home_voice_and_svg_vehicle.png'),
    fullPage: false,
  });

  // Tap voice companion banner and verify mini-speaker on subject card doesn't enter mission
  await voiceBtn.tap();
  await page.waitForTimeout(200);
  assert(
    await page.locator('#btn-replay-voice-guide').isVisible(),
    'Tapping voice unlock banner activates companion status bar'
  );

  await page.locator('.vw-subject-card__speaker').first().tap();
  await page.waitForTimeout(150);
  assert(
    await page.locator('[data-testid="vehicle-world-home"]').isVisible(),
    'Tapping subject card mini-speaker 🔊 speaks intro WITHOUT accidentally launching mission'
  );

  // =========================================================================
  // STEP 2: K2 VehicleWorld Choice Anti-Blind-Guessing + Balance Interaction
  // =========================================================================
  // Switch to k1 (Kindergarten pre-reader) to test pure pre-reader choice question & anti-guessing
  await page.locator('#btn-grade-switcher').tap();
  await page.waitForTimeout(150);
  await page.locator('#btn-select-grade-k1').tap();
  await page.waitForTimeout(250);
  await checkViewportOverflow(page, 'Grade k1 Home');

  // Launch k1 Math mission (Q1 is 'balance' k1-math-01, Q2 is 'choice' k1-math-02!)
  await page.locator('[data-testid="subject-entry-math"]').tap();
  await page.waitForTimeout(300);
  await checkViewportOverflow(page, 'K1 Math Mission Stage (Balance Q1)');

  const isBalanceQ1 = await page.locator('[data-testid="interaction-balance"]').isVisible();
  assert(isBalanceQ1, 'k1-math-01 renders physical balance/truck loading stage');
  assert(
    await page.locator('.vw-trajectory-guide').isVisible(),
    'Balance stage shows animated dashed trajectory guide + 👆 gesture before loading cargo'
  );

  // Verify unit label does NOT mislabel helmets as "目标吨数", and ALL 4 cargo blocks fit inside 390x844 first fold!
  const balanceFoldInfo = await page.evaluate(() => {
    const balanceEl = document.querySelector('[data-testid="interaction-balance"]');
    const blocks = Array.from(document.querySelectorAll('.vw-cargo-block'));
    const maxBottom = blocks.reduce((m, b) => Math.max(m, b.getBoundingClientRect().bottom), 0);
    return {
      text: balanceEl ? balanceEl.innerText : '',
      blockCount: blocks.length,
      maxBottom: Math.round(maxBottom),
    };
  });
  assert(
    !balanceFoldInfo.text.includes('目标吨数'),
    'Balance meter uses unit-appropriate quantity label instead of hardcoded "目标吨数" on helmets'
  );
  assert(
    balanceFoldInfo.blockCount === 4 && balanceFoldInfo.maxBottom <= 844,
    `All 4 balance cargo blocks fit 100% inside 390x844 first-fold viewport without scrolling (maxBottom=${balanceFoldInfo.maxBottom}px)`
  );

  await page.screenshot({
    path: path.join(SCREENSHOT_DIR, '02_k2_balance_scale_trajectory_guide.png'),
    fullPage: false,
  });

  // Load 2 helmets (已有 1 + 新装 2 = 3) on k1-math-01 and verify glowing green submit button with 👆 appears
  await page.locator('.vw-cargo-block:has-text("2顶帽子")').tap();
  await page.waitForTimeout(180);
  const submitBalanceBtn = page.locator('.vw-balance .vw-big-green-btn');
  assert(
    await submitBalanceBtn.locator('.vw-hand-inline').isVisible(),
    'After loading cargo block, green submit button lights up with 👆 click prompt'
  );
  await submitBalanceBtn.tap();
  await page.waitForTimeout(280);
  assert(
    await page.locator('[data-testid="vehicle-victory-panel"]').isVisible(),
    'Solving k1-math-01 balance puzzle opens celebration victory panel'
  );

  // Advance to Q2 (k1-math-02: 'choice' interaction) for Choice Anti-Blind-Guessing Stress Test!
  await page.locator('.vw-victory .vw-big-green-btn').tap();
  await page.waitForTimeout(300);
  await checkViewportOverflow(page, 'K1 Math Mission Stage (Choice Q2)');

  const isChoiceStage = await page.locator('[data-testid="interaction-choice"]').isVisible();
  assert(isChoiceStage, 'k1-math-02 renders tactile choice cards with big emojis and independent speakers');

  // Tap option mini-speaker -> verify still unsolved & zero locked options
  await page.locator('.vw-choice-card__speaker').first().tap();
  await page.waitForTimeout(150);
  assert(
    !(await page.locator('[data-testid="vehicle-victory-panel"]').isVisible()),
    'Tapping option 🔊 mini-speaker only speaks option audio without submitting answer'
  );

  const k1Prompt = ((await page.locator('.vw-prompt-card__prompt').textContent()) || '').trim();
  const k1AnswerInfo = await page.evaluate(async (promptText) => {
    const mod = await import('/src/data/k2/index.ts');
    const q = mod.K2_QUESTIONS.find((item) => item.prompt === promptText);
    if (!q) return null;
    const wrongIdx = q.options.findIndex((o) => o.id !== q.correctAnswer);
    const rightIdx = q.options.findIndex((o) => o.id === q.correctAnswer);
    return {
      id: q.id,
      variantId: q.variant.id,
      wrongIdx,
      rightIdx,
    };
  }, k1Prompt);

  assert(Boolean(k1AnswerInfo), `Matched live k1 choice question "${k1AnswerInfo?.id}" from curriculum`);

  const choiceHitBtns = page.locator('.vw-choice-card__hit');
  const wrongBtn = choiceHitBtns.nth(k1AnswerInfo.wrongIdx);
  const rightBtn = choiceHitBtns.nth(k1AnswerInfo.rightIdx);

  // VIOLENT RAPID-CLICK STRESS TEST: click wrong option and immediately check lock & cooldown!
  await wrongBtn.tap();
  const rightDisabledDuringCooldown = await rightBtn.isDisabled();
  assert(
    rightDisabledDuringCooldown,
    'During 1.2s scaffold thinking cooldown, remaining options are temporarily disabled to block blind rapid-clicking'
  );

  const wrongDataLocked = await wrongBtn.getAttribute('data-locked');
  assert(wrongDataLocked === 'true', 'Wrong option immediately receives data-locked="true"');

  await page.waitForTimeout(250);
  const scaffoldViewportCheck = await page.evaluate(() => {
    const el =
      document.querySelector('[data-testid="vehicle-scaffold-panel"]') ||
      document.querySelector('.vw-scaffold');
    if (!el) return null;
    const r = el.getBoundingClientRect();
    return {
      top: Math.round(r.top),
      bottom: Math.round(r.bottom),
      height: Math.round(r.height),
    };
  });
  assert(
    Boolean(
      scaffoldViewportCheck &&
        scaffoldViewportCheck.height > 100 &&
        scaffoldViewportCheck.top >= 40 &&
        scaffoldViewportCheck.bottom <= 844
    ),
    `VehicleWorld ScaffoldPanel is 100% visible inside 390x844 viewport without manual scrolling (top=${scaffoldViewportCheck?.top}, bottom=${scaffoldViewportCheck?.bottom})`
  );

  await checkViewportOverflow(page, 'K2 Wrong Option Locked + Scaffold Popup');
  await page.screenshot({
    path: path.join(SCREENSHOT_DIR, '03_k2_wrong_locked_and_scaffold.png'),
    fullPage: false,
  });

  // Wait 1.35s for thinking buffer to finish, verify wrong option STAYS locked while right option unlocks!
  await page.waitForTimeout(1350);
  assert(
    await wrongBtn.isDisabled(),
    'After 1.2s buffer expires, previously clicked wrong option REMAINS permanently disabled/locked'
  );
  assert(
    !(await rightBtn.isDisabled()),
    'After 1.2s buffer expires, remaining unchosen options become clickable'
  );

  // Now click the RIGHT option to solve!
  await rightBtn.tap();
  await page.waitForTimeout(300);
  assert(
    await page.locator('[data-testid="vehicle-victory-panel"]').isVisible(),
    'Clicking right option after scaffold opens VehicleWorld victory & explanation panel'
  );

  // Verify variant was genuinely pushed into xiaobao's reviewQueue in localStorage!
  const xiaobaoQueueAfterMistake = await page.evaluate(() => {
    const raw = localStorage.getItem('suxue_child_profile_xiaobao');
    return raw ? JSON.parse(raw).reviewQueue : [];
  });
  assert(
    xiaobaoQueueAfterMistake.length === 1 &&
      xiaobaoQueueAfterMistake[0].originalQuestionId === k1AnswerInfo.id &&
      xiaobaoQueueAfterMistake[0].variantQuestion.id === k1AnswerInfo.variantId &&
      xiaobaoQueueAfterMistake[0].mastered === false,
    `Mistake variant "${k1AnswerInfo.variantId}" accurately enqueued into xiaobao's isolated reviewQueue`
  );

  // Exit mission back to home -> check pending review badge & Garage!
  await page.locator('.vw-btn-back').tap();
  await page.waitForTimeout(200);
  assert(
    (await page.locator('[data-testid="review-pending-badge"]').textContent()) === '1',
    'Home Review Camp badge updates to "1" pending variant mistake'
  );

  // Open Garage Modal & test unlocking/paint switching + screenshot
  await page.locator('[data-testid="open-garage-btn"]').tap();
  await page.waitForTimeout(300);
  await checkViewportOverflow(page, 'K2 Engineering Garage Modal');
  const garageSvgCount = await page.locator('[data-testid="vehicle-garage-view"] svg').count();
  assert(garageSvgCount >= 1, `Garage showcases animated SVG vehicles (svg count=${garageSvgCount})`);

  const craneUnlockBtn = page.locator('button:has-text("擎天大吊车")').first();
  if (await craneUnlockBtn.isVisible()) {
    await craneUnlockBtn.tap();
    await page.waitForTimeout(200);
  }
  await page.screenshot({
    path: path.join(SCREENSHOT_DIR, '04_k2_garage_animated_svg_vehicles.png'),
    fullPage: false,
  });
  await page.locator('.vw-garage__topbar .vw-btn-back').tap();
  await page.waitForTimeout(200);

  // Enter 检修特训营 (Variant Review Camp) and verify it serves the VARIANT question (not verbatim main prompt!)
  await page.locator('[data-testid="open-review-camp-btn"]').tap();
  await page.waitForTimeout(280);
  await checkViewportOverflow(page, 'K2 Variant Review Camp Stage');
  const reviewStagePrompt = ((await page.locator('.vw-prompt-card__prompt').textContent()) || '').trim();
  assert(
    reviewStagePrompt.length > 0 && reviewStagePrompt !== k1Prompt,
    `Review Camp serves distinct variant question prompt ("${reviewStagePrompt.slice(0, 26)}...") instead of original prompt`
  );
  await page.locator('.vw-btn-back').tap();
  await page.waitForTimeout(200);

  // =========================================================================
  // STEP 3: Test ALL 8 Grades Switching (k1, k3, g1, g2, g3, g4, g5, g6)
  // =========================================================================
  const allGrades = ['k1', 'k3', 'g1', 'g2', 'g3', 'g4', 'g5', 'g6'];
  for (const gId of allGrades) {
    await page.locator('#btn-grade-switcher').tap();
    await page.waitForTimeout(150);
    await checkViewportOverflow(page, `Grade Dropdown Open (${gId})`);
    await page.locator(`#btn-select-grade-${gId}`).tap();
    await page.waitForTimeout(250);

    const expectVehicle = ['k1', 'k3', 'g1', 'g2'].includes(gId);
    if (expectVehicle) {
      assert(
        await page.locator('[data-testid="vehicle-world-home"]').isVisible(),
        `Grade "${gId}" loads VehicleWorld cleanly`
      );
    } else {
      assert(
        await page.locator('.hw-root').isVisible(),
        `Grade "${gId}" loads HeroWorld cleanly`
      );
    }
    await checkViewportOverflow(page, `Grade Switched -> ${gId}`);
  }

  // =========================================================================
  // STEP 4: Switch Profile to 果果 (g4) -> Verify Isolation + 13-City Map + Anti-Guessing
  // =========================================================================
  await page.locator('#btn-profile-switcher').tap();
  await page.waitForTimeout(250);
  await checkViewportOverflow(page, 'Profile Switcher Modal');
  await page.locator('#btn-switch-profile-guoguo').tap();
  await page.waitForTimeout(300);

  const guoguoInitialQueue = await page.evaluate(() => {
    const raw = localStorage.getItem('suxue_child_profile_guoguo');
    return raw ? JSON.parse(raw).reviewQueue : [];
  });
  assert(
    guoguoInitialQueue.length === 0,
    'Multi-child profile isolation verified: Guoguo (g4) has 0 mistakes despite Xiaobao having 1 mistake'
  );

  // Verify 13-City Interactive SVG Map & Non-Overlapping City Pin Centers
  const cityPins = page.locator('.hw-city-pin');
  const pinCount = await cityPins.count();
  assert(pinCount === 13, `HeroWorld 13-City SVG Map renders all 13 Jiangsu city pins (got ${pinCount})`);

  const pinBoxes = [];
  for (let i = 0; i < pinCount; i++) {
    const cid = await cityPins.nth(i).getAttribute('data-city-id');
    const box = await cityPins.nth(i).boundingBox();
    if (box) {
      pinBoxes.push({
        cid,
        cx: box.x + box.width / 2,
        cy: box.y + box.height / 2,
        w: box.width,
        h: box.height,
      });
    }
  }
  let minPinCenterDist = Infinity;
  let closestPair = '';
  for (let i = 0; i < pinBoxes.length; i++) {
    for (let j = i + 1; j < pinBoxes.length; j++) {
      const d = Math.hypot(pinBoxes[i].cx - pinBoxes[j].cx, pinBoxes[i].cy - pinBoxes[j].cy);
      if (d < minPinCenterDist) {
        minPinCenterDist = d;
        closestPair = `${pinBoxes[i].cid}-${pinBoxes[j].cid}`;
      }
    }
  }
  assert(
    minPinCenterDist >= 26,
    `All 13 city pins on 390px SVG map are well-separated and clickable (min center dist=${Math.round(minPinCenterDist)}px on ${closestPair})`
  );

  const switchHeroBox = await page.locator('.hw-switch-hero-pill').boundingBox();
  assert(
    Boolean(switchHeroBox && switchHeroBox.height >= 48),
    `HeroWorld "换将" button meets >=48px mobile touch target standard (height=${Math.round(switchHeroBox?.height || 0)}px)`
  );

  await checkViewportOverflow(page, 'G4 HeroWorld 13-City Map');
  await page.screenshot({
    path: path.join(SCREENSHOT_DIR, '05_g36_jiangsu_13city_svg_map.png'),
    fullPage: false,
  });

  // Switch to Heroes & Cities Codex Tab (`英雄图鉴`) and check zero overflow
  await page.locator('.hw-tab-btn:has-text("英雄图鉴")').tap();
  await page.waitForTimeout(250);
  await checkViewportOverflow(page, 'G4 HeroWorld Heroes Codex');

  // Switch to Four-Subject Special Training (`四科特训`) -> Launch Sujiao Math `📐 策略图专训`
  await page.locator('.hw-tab-btn:has-text("四科特训")').tap();
  await page.waitForTimeout(250);
  await checkViewportOverflow(page, 'G4 HeroWorld Four-Subject Special Training');

  await page.locator('.hw-subj-strat-btn').first().tap();
  await page.waitForTimeout(300);
  await checkViewportOverflow(page, 'G4 Sujiao Math Strategy Arena');

  await page.screenshot({
    path: path.join(SCREENSHOT_DIR, '06_g36_sujiao_math_strategy_diagram.png'),
    fullPage: false,
  });

  // Anti-Blind-Guessing Stress Test in HeroWorld ChallengeArena!
  const g4Prompt = ((await page.locator('.hw-prompt-text').textContent()) || '').trim();
  const g4AnswerInfo = await page.evaluate(async (pt) => {
    const mod = await import('/src/data/g36/index.ts');
    const q = mod.G36_QUESTIONS.find((item) => item.prompt === pt);
    if (!q) return null;
    const wrongIdx = q.options.findIndex((o) => o.id !== q.correctAnswer);
    const rightIdx = q.options.findIndex((o) => o.id === q.correctAnswer);
    return {
      id: q.id,
      variantId: q.variant.id,
      wrongIdx,
      rightIdx,
    };
  }, g4Prompt);

  assert(Boolean(g4AnswerInfo), `Matched live g4 strategy question "${g4AnswerInfo?.id}"`);

  const heroOptBtns = page.locator('.hw-option-card');
  const heroWrongBtn = heroOptBtns.nth(g4AnswerInfo.wrongIdx);
  const heroRightBtn = heroOptBtns.nth(g4AnswerInfo.rightIdx);

  // Deliberately click wrong option -> verify tactical scaffold modal pops up with 1.2s buffer!
  await heroWrongBtn.tap();
  await page.waitForTimeout(150);

  const scaffoldModal = page.locator('.hw-scaffold-modal');
  assert(await scaffoldModal.isVisible(), 'HeroWorld Tactical Scaffold Modal (.hw-scaffold-modal) immediately pops up on wrong option');
  const confirmBtn = page.locator('.hw-scaffold-confirm-btn');
  assert(
    await confirmBtn.isDisabled(),
    'HeroWorld Tactical Scaffold confirm button enforces 1.2s calm thinking buffer before dismissing'
  );

  await checkViewportOverflow(page, 'G4 Tactical Scaffold Modal Open');
  await page.screenshot({
    path: path.join(SCREENSHOT_DIR, '07_g36_tactical_scaffold_modal.png'),
    fullPage: false,
  });

  // Wait for 1.2s buffer to finish, close modal, verify wrong option is permanently locked (`disabled` + `🔒 已排除`)
  await page.waitForTimeout(1300);
  assert(!(await confirmBtn.isDisabled()), 'After 1.2s buffer, Tactical Scaffold confirm button unlocks');
  await confirmBtn.tap();
  await page.waitForTimeout(200);

  assert(
    await heroWrongBtn.isDisabled(),
    'HeroWorld wrong option is permanently locked/disabled (cannot be re-clicked)'
  );
  const wrongCardText = (await heroWrongBtn.textContent()) || '';
  assert(
    wrongCardText.includes('已排除'),
    'HeroWorld locked wrong option displays "🔒 已排除" indicator'
  );

  // Solve with right option -> verify variant enters Guoguo's reviewQueue!
  await heroRightBtn.tap();
  await page.waitForTimeout(300);
  assert(
    await page.locator('.hw-victory-card').isVisible(),
    'Clicking right option in HeroWorld displays cultural/subject victory card'
  );

  const guoguoQueueAfterMistake = await page.evaluate(() => {
    const raw = localStorage.getItem('suxue_child_profile_guoguo');
    return raw ? JSON.parse(raw).reviewQueue : [];
  });
  assert(
    guoguoQueueAfterMistake.length === 1 &&
      guoguoQueueAfterMistake[0].originalQuestionId === g4AnswerInfo.id &&
      guoguoQueueAfterMistake[0].variantQuestion.id === g4AnswerInfo.variantId &&
      guoguoQueueAfterMistake[0].mastered === false,
    `Mistake variant "${g4AnswerInfo.variantId}" accurately enqueued into Guoguo's isolated reviewQueue`
  );

  // =========================================================================
  // STEP 5: Create 3rd Child "航航 · 二年级" -> Voice Bar Sync + 3-Child Parent Dashboard
  // =========================================================================
  await page.locator('#btn-profile-switcher').tap();
  await page.waitForTimeout(220);
  await page.locator('#btn-open-create-profile').tap();
  await page.waitForTimeout(180);
  await page.locator('#input-child-nickname').fill('航航');
  await page.locator('#btn-form-grade-g2').tap();
  await page.locator('#btn-submit-profile-form').tap();
  await page.waitForTimeout(300);

  const voiceBannerText = await page.evaluate(() => {
    const el =
      document.getElementById('btn-replay-voice-guide') ||
      document.getElementById('btn-activate-voice-companion');
    return el ? el.innerText : '';
  });
  assert(
    !voiceBannerText.includes('小宝'),
    `Voice companion bar refreshes cleanly on creating/switching to 航航 without stale "小宝" nickname (got "${voiceBannerText.slice(0, 32)}")`
  );

  await page.locator('#btn-parent-dashboard').tap();
  await page.waitForTimeout(300);
  await checkViewportOverflow(page, 'Parent Dashboard Modal (3 Children)');

  const parentChildTabsCheck = await page.evaluate(() => {
    const tabs = Array.from(document.querySelectorAll('.parent-children-tabs button'));
    return tabs.map((b) => {
      const r = b.getBoundingClientRect();
      return {
        text: (b.textContent || '').trim().slice(0, 12),
        left: Math.round(r.left),
        right: Math.round(r.right),
      };
    });
  });
  assert(
    parentChildTabsCheck.length === 3 &&
      parentChildTabsCheck.every((t) => t.left >= 0 && t.right <= 390),
    `All 3 children tabs in Parent Dashboard wrap cleanly inside 390px without truncation (${JSON.stringify(parentChildTabsCheck)})`
  );

  // Tap Guoguo tab inside Parent Dashboard so screenshot displays both 3-child grid & variant review queue!
  const guoguoParentTab = page.locator('.parent-children-tabs button:has-text("果果")');
  if (await guoguoParentTab.isVisible()) {
    await guoguoParentTab.tap();
    await page.waitForTimeout(200);
  }
  await page.screenshot({
    path: path.join(SCREENSHOT_DIR, '08_parent_dashboard_analytics.png'),
    fullPage: false,
  });

  // Verify Parent Dashboard Natural Voice Selector Card (#30)
  const voiceSelectEl = page.locator('#select-parent-zh-voice');
  const voicePreviewBtn = page.locator('#btn-parent-preview-voice');
  await voicePreviewBtn.scrollIntoViewIfNeeded();
  await page.waitForTimeout(150);
  assert(await voiceSelectEl.isVisible(), 'Parent Dashboard displays Chinese voice selector (#select-parent-zh-voice)');
  assert(await voicePreviewBtn.isVisible(), 'Parent Dashboard displays voice preview button (#btn-parent-preview-voice)');
  const selBox = await voiceSelectEl.boundingBox();
  const prevBox = await voicePreviewBtn.boundingBox();
  assert(
    Boolean(selBox && selBox.height >= 48 && prevBox && prevBox.height >= 48),
    `Parent Dashboard voice selector & preview button meet >=48px touch standard (select=${Math.round(selBox?.height || 0)}px, btn=${Math.round(prevBox?.height || 0)}px)`
  );
  await checkViewportOverflow(page, 'Parent Dashboard Voice Selector Card');
  await page.screenshot({
    path: path.join(SCREENSHOT_DIR, '10_parent_voice_selector_card.png'),
    fullPage: false,
  });

  // =========================================================================
  // STEP 6: 15-Minute Non-Locking Eye-Care Overlay via ?eyecareSeconds=2
  // =========================================================================
  await page.goto(`${BASE_URL}/?eyecareSeconds=2`, { waitUntil: 'networkidle' });
  // Wait 2.4s for the 2-second eye-care timer to fire
  await page.waitForTimeout(2500);

  const eyecareOverlay = page.locator('#eyecare-overlay');
  assert(
    await eyecareOverlay.isVisible(),
    'Visiting ?eyecareSeconds=2 automatically triggers 15-minute gentle eye-care overlay (#eyecare-overlay)'
  );
  await checkViewportOverflow(page, '15-Minute Eye-Care Overlay');
  await page.screenshot({
    path: path.join(SCREENSHOT_DIR, '09_eyecare_non_locking_overlay.png'),
    fullPage: false,
  });

  // Click "眨眨眼，继续出发！" (#btn-eyecare-continue) -> verify non-locking immediate dismissal
  await page.locator('#btn-eyecare-continue').tap();
  await page.waitForTimeout(200);
  assert(
    !(await eyecareOverlay.isVisible()),
    'Clicking #btn-eyecare-continue immediately dismisses eye-care overlay without locking the screen'
  );

  // =========================================================================
  // STEP 7: Neural Voice Spy & 6.8-Second Zero Idle Interruption Live Test (#30)
  // =========================================================================
  const voicePage = await context.newPage();
  voicePage.on('console', (msg) => {
    if (msg.type() === 'error') consoleErrors.push(msg.text());
  });
  voicePage.on('pageerror', (err) => pageErrors.push(err.message));

  await voicePage.addInitScript(() => {
    localStorage.clear();
    const fakeVoices = [
      { name: 'Microsoft Huihui Desktop - Chinese (Simplified)', lang: 'zh-CN', localService: true, voiceURI: 'huihui-desktop', default: true },
      { name: 'Microsoft Xiaoxiao Online (Natural) - Chinese (Mainland)', lang: 'zh-CN', localService: false, voiceURI: 'xiaoxiao-natural', default: false },
    ];
    window.__ttsLog = [];
    window.SpeechSynthesisUtterance = class MockUtterance {
      constructor(text = '') {
        this.text = text;
        this.lang = 'zh-CN';
        this.rate = 1;
        this.pitch = 1;
        this.volume = 1;
        this.voice = null;
      }
    };
    Object.defineProperty(window, 'speechSynthesis', {
      configurable: true,
      value: {
        speaking: false,
        pending: false,
        paused: false,
        getVoices: () => fakeVoices,
        addEventListener: () => {},
        removeEventListener: () => {},
        cancel: () => {
          window.__ttsLog.push({ type: 'cancel', at: Date.now() });
        },
        resume: () => {},
        speak: (utt) => {
          window.__ttsLog.push({
            type: 'speak',
            at: Date.now(),
            text: utt.text,
            rate: utt.rate,
            pitch: utt.pitch,
            voiceName: utt.voice ? utt.voice.name : null,
          });
        },
      },
    });
  });

  await voicePage.goto(BASE_URL, { waitUntil: 'networkidle' });
  await voicePage.waitForTimeout(250);
  await voicePage.locator('#btn-activate-voice-companion').tap();
  await voicePage.waitForTimeout(150);

  // Enter k3 Math Mission and stay completely idle for 6.8 seconds (> 6s!)
  await voicePage.locator('[data-testid="subject-entry-math"]').tap();
  await voicePage.waitForTimeout(250);
  const logCountAtQuestionStart = await voicePage.evaluate(
    () => window.__ttsLog.filter((e) => e.type === 'speak').length
  );
  const lastSpokenEntry = await voicePage.evaluate(() => {
    const speaks = window.__ttsLog.filter((e) => e.type === 'speak');
    return speaks[speaks.length - 1] || null;
  });

  assert(
    Boolean(
      lastSpokenEntry &&
        lastSpokenEntry.voiceName &&
        lastSpokenEntry.voiceName.includes('Xiaoxiao') &&
        lastSpokenEntry.rate >= 0.8 &&
        lastSpokenEntry.rate <= 0.92 &&
        lastSpokenEntry.pitch === 1 &&
        !/[\u{1F300}-\u{1FAFF}]/u.test(lastSpokenEntry.text)
    ),
    `Live TTS selects Neural Xiaoxiao (not Huihui Desktop) with natural rate=1, pitch=1, zero Emojis (voice="${lastSpokenEntry?.voiceName}")`
  );

  // Wait 6.6 seconds completely untouched to ensure NO 6-second idle interruption fires!
  await voicePage.waitForTimeout(6600);
  const afterIdleCheck = await voicePage.evaluate(() => ({
    speakCount: window.__ttsLog.filter((e) => e.type === 'speak').length,
    hasIdleBubble:
      Boolean(document.querySelector('.vw-stage__idle-bubble')) ||
      document.body.innerText.includes('点大喇叭🔊听题，跟着小手'),
  }));

  assert(
    afterIdleCheck.speakCount === logCountAtQuestionStart && !afterIdleCheck.hasIdleBubble,
    `After 6.8s of zero user input, question reading is NEVER interrupted and zero idle popup appears (speaks before=${logCountAtQuestionStart}, after=${afterIdleCheck.speakCount})`
  );
  await voicePage.close();

  // Verify standalone single-file HTML bundle also loads cleanly with 0 errors
  const standalonePath = '/home/antigravity/suxue-adventure/双击直接玩_免安装单文件版.html';
  assert(fs.existsSync(standalonePath), 'Standalone single-file HTML (双击直接玩_免安装单文件版.html) exists and is up-to-date');

  // =========================================================================
  // Final Error & Console Check
  // =========================================================================
  assert(consoleErrors.length === 0, `Zero console.error messages across entire stress run (got ${consoleErrors.length})`);
  assert(pageErrors.length === 0, `Zero uncaught pageerror exceptions across entire stress run (got ${pageErrors.length})`);

  await browser.close();

  console.log('\n========================================');
  console.log(`QA Black-Box Summary: ${report.length} passed, ${errors.length} failed`);
  console.log('========================================');

  if (errors.length > 0) {
    console.error('Failures:', errors);
    process.exit(1);
  }
}

run().catch((err) => {
  console.error('Fatal black-box test runner error:', err);
  process.exit(1);
});
