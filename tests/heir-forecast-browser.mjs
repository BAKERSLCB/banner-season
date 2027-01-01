import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import * as E from '../dist/engine.mjs';
import {resumeCampaign,seedRegressionPreferences,openPanel} from './campaign-navigation.mjs';
import {departingGovernor,exposedBanner} from './heir-forecast-fixture.mjs';

const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||chromium.executablePath(),headless:true,args:['--no-sandbox']});
const context=await browser.newContext({viewport:{width:320,height:568},hasTouch:true,reducedMotion:'reduce'});
await seedRegressionPreferences(context);
const page=await context.newPage(),errors=[];
page.setDefaultTimeout(8000);
page.on('pageerror',error=>errors.push(error.message));
const state=()=>page.evaluate(()=>window.__bannerCampaign.getState());
const idle=()=>page.waitForFunction(()=>!window.__bannerCampaign.getDiagnostics().busy&&!window.__bannerCampaign.getDiagnostics().view.loading);
const review=from=>page.locator(`[data-action="reviewSuccession"][data-id="${from}"]`);
const back=page.locator('.return-from-council');
const focusIs=async locator=>assert.equal(await locator.evaluate(node=>node===document.activeElement),true);
async function install(save) {
  await page.evaluate(s=>localStorage.setItem('banner-season-dynasties-v2',JSON.stringify(s)),save);
  await page.reload();await resumeCampaign(page);await idle();
  return state();
}
async function attackPreview() {
  await page.locator('#map [data-x="3"][data-y="8"]').first().press('Enter');
  await idle();
}
async function usable(locator) {
  await locator.scrollIntoViewIfNeeded();
  const bounds=await locator.evaluate(node=>{
    const rect=node.getBoundingClientRect();
    const top=document.elementFromPoint(rect.x+rect.width/2,rect.y+rect.height/2);
    return {rect:rect.toJSON(),reachable:node.contains(top),top:top?.outerHTML.slice(0,120),width:innerWidth};
  });
  assert.ok(bounds.rect.height>=44&&bounds.rect.left>=0&&bounds.rect.right<=bounds.width&&bounds.reachable,JSON.stringify(bounds));
  assert.equal(await page.evaluate(()=>[document.documentElement,...document.querySelectorAll('dialog[open],#campaign-dock')].every(node=>node.scrollWidth<=node.clientWidth+1)),true);
}

try {
  await page.goto(process.env.BANNER_QA_URL||'http://127.0.0.1:4173',{waitUntil:'networkidle'});
  const manual=await install(exposedBanner({heir:'aki'}));
  await attackPreview();
  assert.match(await page.locator('#battle-risk').innerText(),/Hana.*death risk.*100%/);
  assert.match(await page.locator('#battle-fate').innerText(),/Aki.*18.*dynasty ends/);
  await focusIs(review('attack'));await usable(review('attack'));
  await page.screenshot({path:'/tmp/banner-heir-attack-mobile.png'});
  await page.keyboard.press('Enter');
  await focusIs(back);await usable(back);
  await page.screenshot({path:'/tmp/banner-heir-council-mobile.png'});
  assert.deepEqual(await state(),manual);
  await page.keyboard.press('Escape');await page.waitForSelector('#game-dialog',{state:'hidden'});
  await focusIs(review('attack'));
  assert.deepEqual(await state(),manual);
  await page.keyboard.press('Enter');await page.keyboard.press('Shift+Tab');
  await focusIs(page.locator('.succession-heir [data-action="chooseHeir"][data-id="ren"]'));
  await page.keyboard.press('Enter');await idle();
  await focusIs(back);await page.keyboard.press('Enter');
  await focusIs(review('attack'));
  assert.match(await page.locator('#route-info').innerText(),/Attack Raiders/);
  assert.match(await page.locator('#battle-fate').innerText(),/Ren inherits/);
  const changed=await state();
  assert.equal(changed.heir,'ren');assert.equal(changed.court,manual.court-1);
  assert.equal(changed.rng,manual.rng);assert.deepEqual(changed.armies,manual.armies);
  await usable(page.locator('#confirm-route'));await page.locator('#confirm-route').tap();await idle();
  assert.equal((await state()).ruler,'ren');
  console.log('PASS keyboard council, Escape, change of heir and return to the same unspent attack');

  const year=exposedBanner({rules:'classic'});year.enemies=[];E.ruler(year).injury=3;year.rng=1;
  const before=await install(year);
  assert.match(await page.locator('#year-risk').innerText(),/30%.*wounds.*No successor.*dynasty ends/);
  assert.equal(await page.locator('#end-year').getAttribute('aria-describedby'),'year-risk');
  await usable(review('year'));await page.screenshot({path:'/tmp/banner-heir-year-mobile.png'});
  await review('year').tap();await usable(back);await back.tap();await idle();
  await focusIs(review('year'));assert.deepEqual(await state(),before);
  await review('year').tap();
  await page.locator('.succession-heir [data-action="chooseHeir"][data-id="ren"]').tap();await idle();
  await back.tap();
  assert.match(await page.locator('#year-risk').innerText(),/Ren inherits/);
  assert.equal((await state()).year,year.year);
  await page.locator('#end-year').tap();await idle();
  assert.equal((await state()).ruler,'ren');
  console.log('PASS phone year-end council, unspent return and actual wound succession');

  const guided=await install(exposedBanner({autoHeir:true,guided:true,heir:'aki'}));
  const tile=await page.locator('#map [data-x="3"][data-y="8"]').first().boundingBox();
  await page.touchscreen.tap(tile.x+tile.width/2,tile.y+tile.height/2);
  const warning=await review('attack').boundingBox(),order=await page.locator('#confirm-route').boundingBox();
  assert.ok(warning.y+warning.height<=order.y,'A touch must reveal the council above the sticky Attack button');
  assert.match(await page.locator('#battle-fate').innerText(),/Ren inherits automatically/);
  await review('attack').tap();await back.tap();
  assert.deepEqual(await state(),guided);
  await page.setViewportSize({width:390,height:844});
  await install(departingGovernor(false));
  assert.match(await page.locator('#year-risk').innerText(),/Ren may travel first.*nearby.*dynasty ends/);
  await install(departingGovernor(true));
  assert.match(await page.locator('#year-risk').innerText(),/Ren inherits/);
  assert.doesNotMatch(await page.locator('#year-risk').innerText(),/travel|dynasty ends/);
  const commander=await install(exposedBanner({heir:'ren',leader:'ren'}));
  assert.match(await page.locator('#year-risk').innerText(),/Raiders.*attack Ren.*Hana still rules/);
  await attackPreview();
  assert.match(await page.locator('#battle-risk').innerText(),/Ren.*death risk/);
  assert.match(await page.locator('#battle-fate').innerText(),/Hana still rules.*lose your named heir/);
  assert.doesNotMatch(await page.locator('#battle-fate').innerText(),/dynasty ends/);
  assert.deepEqual(await state(),commander);
  console.log('PASS guided replacement and a different commander targeted by a rival');

  const old=exposedBanner({mortality:'legacy'});
  await install(old);await attackPreview();
  assert.equal(await review('attack').count(),0);assert.equal(await review('year').count(),0);
  const expedition=exposedBanner({rules:'classic',heir:'ren'});
  const ruin=expedition.pois.find(p=>p.type==='ruin');
  Object.assign(expedition.armies[0],{x:ruin.x,y:ruin.y,hp:100});
  assert.ok(E.startExpedition(expedition,ruin.id,['hana','ren'],expedition.armies[0].id));
  expedition.expedition.depth=2;
  const started=await install(expedition);
  await openPanel(page,'journal');await page.locator('[data-action="expeditionDialog"]').first().tap();
  assert.match(await page.locator('#dialog-content').innerText(),/Ren inherits/);
  await review('expedition').tap();await back.tap();await focusIs(review('expedition'));
  assert.deepEqual(await state(),started);
  assert.deepEqual(errors,[]);
  console.log('PASS legacy mortality and return to the same unspent Classic expedition');
} catch(error) {
  await page.screenshot({path:'/tmp/banner-heir-fail.png'});
  throw error;
} finally {
  await browser.close();
}
