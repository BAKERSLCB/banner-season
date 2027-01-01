// Playtest A, seed 4242. Use the real import, dialog and save paths on a phone.
import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {openPanel, resumeCampaign, seedRegressionPreferences} from './campaign-navigation.mjs';

const browser = await chromium.launch({
  executablePath:process.env.CHROMIUM_PATH || chromium.executablePath(), headless:true, args:['--no-sandbox']
});
const context = await browser.newContext({
  viewport:{width:390, height:664}, hasTouch:true, isMobile:true, reducedMotion:'reduce'
});
await seedRegressionPreferences(context);
const page = await context.newPage(), errors = [];
page.setDefaultTimeout(10000);
page.on('pageerror', error => errors.push(error.message));
const dialog = page.locator('#game-dialog');
const action = key => dialog.locator(`[data-action="${key}"]`);
const match = house => dialog.locator(`button[data-house="${house}"]`);
const state = () => page.evaluate(() => window.__bannerCampaign.getState());
const idle = () => page.waitForFunction(() => !window.__bannerCampaign.getDiagnostics().busy);
const capture = label => page.screenshot({path:`/tmp/banner-marriage-${label}.png`});
async function install(s) {
  await page.locator('#import-file').setInputFiles({
    name:'willow.json', mimeType:'application/json', buffer:Buffer.from(JSON.stringify(s))
  });
  await page.locator('#confirm-import').click();
  await idle();
}
async function profile(id) {
  await openPanel(page, 'household');
  await page.locator(`#panel-household [data-action="personDialog"][data-id="${id}"]`).tap();
  assert.ok(await action('findMatch').isVisible());
  assert.ok(await action('reviewSuccession').isVisible());
  assert.ok(await action('profileWork').isVisible());
}
async function checkLayout(fullHeight) {
  const {widthOK, heightOK, controls} = await dialog.evaluate(el => ({
    widthOK:el.scrollWidth <= el.clientWidth + 1 && document.documentElement.scrollWidth <= innerWidth,
    heightOK:el.scrollHeight <= el.clientHeight + 1,
    controls:[...el.querySelectorAll('.match-sheet button,.match-sheet select,.profile-shortcuts button')]
      .map(b => ({text:b.textContent, height:b.getBoundingClientRect().height}))
  }));
  assert.ok(widthOK, 'No horizontal scrolling');
  if (fullHeight) assert.ok(heightOK, 'Both proposals and all actions fit on the opening phone');
  assert.ok(controls.length);
  for (const control of controls) assert.ok(control.height >= 44, control.text);
}
function checkWedding(s, house, relation, until, candidate, role, id='hana') {
  const partner = s.people.find(p => p.id === candidate.id);
  assert.equal(partner.name, candidate.name);
  assert.equal(partner.role, role);
  assert.equal(partner.spouse, id);
  assert.equal(s.people.find(p => p.id === id).spouse, partner.id);
  assert.equal(s.people.filter(p => p.id === partner.id).length, 1);
  const r = s.rivals.find(r => r.id === house);
  assert.equal(r.relation, relation);
  assert.equal(r.truceUntil, until);
  assert.ok(!r.allied && !r.alliance && !r.allianceUntil);
  assert.equal(s.gold, 40);
  assert.equal(s.court, 2);
}

try {
  await page.goto(process.env.BANNER_QA_URL || 'http://127.0.0.1:4173');
  await page.waitForFunction(() => window.__bannerCampaign);
  const initial = await page.evaluate(async () => {
    const E = await import('./engine.mjs');
    return E.fresh({rules:'core', guided:true, autoHeir:true, graceYears:3, freshMap:true, ambition:'unify', fog:false, seed:4242});
  });
  const [cedar, reed] = initial.rivals;
  await install(initial);
  await profile('hana');
  await capture('profile');
  await checkLayout(false);
  const before = await state();
  await action('findMatch').tap();
  await capture('offers');
  await checkLayout(true);
  const cards = await dialog.locator('.match-card').allTextContents();
  assert.equal(cards.length, 2);
  assert.match(cards[0], /Aoi, 21.*House Cedar.*Ambitious Commander.*Willing.*lead a banner.*−30 → −5.*\+3 years of peace.*Year 4/s);
  assert.match(cards[1], /Natsu, 23.*House Reed.*Thoughtful Diplomat.*Willing.*keep our houses at peace.*\+10 → \+35.*No extra peace.*Year 6/s);
  assert.match(await dialog.innerText(), /20 gold.*1 court decision.*House Willow/s);
  assert.match(await dialog.innerText(), /Ren can inherit/);
  await match('reed').tap();
  await capture('reed');
  await checkLayout(true);
  assert.match(await dialog.innerText(), /no alliance.*40 left now.*Year 2.*−20/s);
  await action('backToMatches').tap();
  await action('waitMarriage').tap();
  assert.equal(await page.locator('#dialog-title').textContent(), 'Hana, 42');
  assert.ok(await action('findMatch').evaluate(b => document.activeElement === b));
  assert.deepEqual(await state(), before, 'Review and Wait cost nothing, including random draws');
  await action('findMatch').tap();
  await match('cedar').tap();
  await page.keyboard.press('Escape');
  assert.equal(await page.locator('#dialog-title').textContent(), 'Hana, 42');
  assert.deepEqual(await state(), before);
  console.log('PASS Compare actual peace gained, review, back, wait and Escape on a 390 × 664 phone');

  await page.reload();
  await resumeCampaign(page);
  await openPanel(page, 'diplomacy');
  await page.locator('#panel-diplomacy [data-action="findMatch"]').tap();
  await capture('diplomacy');
  await checkLayout(true);
  assert.deepEqual(await dialog.locator('.match-card').allTextContents(), cards);
  await page.locator('#match-person').selectOption('ren');
  await match('reed').tap();
  assert.match(await page.locator('#dialog-title').innerText(), /Ren & Natsu/);
  await action('waitMarriage').tap();
  assert.ok(await page.locator('#panel-diplomacy').isVisible());
  await page.locator('#panel-diplomacy [data-action="diplomacyDialog"][data-id="reed"]').tap();
  await action('findMatch').tap();
  await match('reed').tap();
  await action('confirmMarriage').tap();
  await idle();
  assert.equal(await page.locator('#dialog-title').innerText(), 'House Reed');
  checkWedding(await state(), 'reed', 35, 6, reed.candidate, 'Diplomat');
  console.log('PASS Diplomacy sees the same offers after reload, switches person and signs with Reed');

  await install(before);
  await profile('hana');
  await action('findMatch').tap();
  assert.deepEqual(await dialog.locator('.match-card').allTextContents(), cards);
  await match('cedar').tap();
  await capture('cedar');
  await action('confirmMarriage').evaluate(button => { button.click(); button.click(); });
  await idle();
  await capture('married');
  assert.equal(await page.locator('#dialog-title').innerText(), 'Hana, 42');
  assert.match(await dialog.innerText(), /Married to Aoi/);
  checkWedding(await state(), 'cedar', -5, 4, cedar.candidate, 'Commander');
  await dialog.getByRole('button', {name:'View spouse'}).tap();
  await action('profileWork').tap();
  assert.equal(await page.locator('#role-choice').inputValue(), 'Commander');
  assert.equal(await page.locator('#role-city').isVisible(), false);
  await page.reload();
  await resumeCampaign(page);
  checkWedding(await state(), 'cedar', -5, 4, cedar.candidate, 'Commander');
  console.log('PASS A real import preserves identities, a double click spends once and the marriage survives reload');

  const bereaved = await page.evaluate(async id => {
    const E = await import('./engine.mjs'), s = window.__bannerCampaign.getState();
    E.resolveDeath(s, id, 'wounds');
    return s;
  }, cedar.candidate.id);
  await install(bereaved);
  await profile('hana');
  assert.match(await dialog.innerText(), /Late spouse Aoi/);
  await dialog.locator('[data-close]').tap();
  await page.locator('#panel-household [data-action="treeDialog"]').tap();
  assert.match(await dialog.innerText(), /From House Cedar · Was married to Hana/);
  console.log('PASS Bereavement allows another proposal and keeps the spouse’s origin in family history');

  await page.setViewportSize({width:320, height:568});
  await install(initial);
  await profile('ren');
  await action('profileWork').tap();
  assert.ok(await page.locator('#role-choice').isVisible());
  assert.ok(await action('roleSelected').isEnabled(), 'Core governorship is available without an independent assignment');
  await capture('work');
  await page.locator('#role-choice').selectOption('Diplomat');
  await action('reviewSuccession').tap();
  await dialog.locator('[data-close]').tap();
  assert.equal(await page.locator('#dialog-title').innerText(), 'Ren, 19');
  assert.equal(await page.locator('#role-choice').inputValue(), 'Diplomat');
  await action('findMatch').press('Enter');
  await checkLayout(false);
  await capture('small-offers');
  await match('cedar').press('Enter');
  await checkLayout(false);
  await capture('small-review');
  await dialog.locator('[data-close]').tap();
  assert.equal(await page.locator('#dialog-title').innerText(), 'Ren, 19');
  assert.equal(await page.locator('#role-choice').inputValue(), 'Diplomat', 'Reviewing a proposal preserves an unsubmitted role');
  await action('profileWork').tap();
  await action('findMatch').tap();
  await match('reed').tap();
  await action('confirmMarriage').tap();
  await idle();
  checkWedding(await state(), 'reed', 35, 6, reed.candidate, 'Diplomat', 'ren');
  console.log('PASS Work, council, keyboard, close and signing are reachable at 320 px');

  const empty = structuredClone(initial);
  empty.rivals[0].candidate.willing = false;
  empty.rivals[1].candidate = null;
  await install(empty);
  await profile('hana');
  await action('findMatch').tap();
  await capture('empty');
  assert.equal(await dialog.locator('.match-card').count(), 0);
  assert.match(await dialog.innerText(), /Aoi|Cedar/);
  assert.match(await dialog.innerText(), /Reed/);
  await action('waitMarriage').tap();
  assert.equal((await state()).gold, 60);
  await install({...initial, gold:19, heir:null, settings:{...initial.settings, autoHeir:false}});
  await profile('hana');
  await action('findMatch').tap();
  await match('cedar').tap();
  await capture('short');
  assert.ok(await action('confirmMarriage').isDisabled());
  assert.match(await dialog.innerText(), /20 gold/);
  assert.match(await dialog.innerText(), /dynasty would end/i);
  await action('waitMarriage').tap();
  assert.equal((await state()).gold, 19);
  console.log('PASS Empty and unaffordable offers explain the blocker, names and succession risk');
  const noHeir = structuredClone(initial);
  noHeir.people.find(p => p.id === 'ren').age = 17;
  noHeir.heir = null;
  await install(noHeir);
  await openPanel(page, 'diplomacy');
  await page.locator('#panel-diplomacy [data-action="findMatch"]').tap();
  await match('cedar').tap();
  assert.match(await dialog.innerText(), /Aoi would be the automatic heir/);
  await action('confirmMarriage').tap();
  await idle();
  assert.equal(await page.locator('#dialog-title').innerText(), 'Hana, 42');
  assert.match(await page.locator('#dialog-feedback').innerText(), /Hana married Aoi/);
  assert.equal(await page.evaluate(async () => {
    const E = await import('./engine.mjs');
    return E.successionForecast(window.__bannerCampaign.getState()).heirId;
  }), cedar.candidate.id);
  await dialog.locator('[data-close]').tap();
  await page.locator('#panel-diplomacy [data-action="findMatch"]').tap();
  assert.match(await dialog.innerText(), /No single adult/);
  await action('waitMarriage').tap();
  console.log('PASS The preview identifies an incoming guided heir and Diplomacy handles a full household');

  await page.setViewportSize({width:1200, height:820});
  await install(initial);
  await profile('ren');
  await action('profileWork').click();
  await action('roleSelected').click();
  await idle();
  assert.equal((await state()).people.find(p => p.id === 'ren').role, 'Governor');
  await action('findMatch').click();
  await match('reed').click();
  await action('waitMarriage').click();
  assert.ok(await page.locator('#profile-work').isVisible());
  assert.equal((await state()).court, 2);
  console.log('PASS Desktop work assignment and a free return to the open profile section');
  assert.deepEqual(errors, []);
} catch (error) {
  await page.screenshot({path:'/tmp/banner-marriage-failure.png'});
  console.error(await dialog.innerText().catch(() => ''), errors);
  throw error;
} finally {
  await browser.close();
}
