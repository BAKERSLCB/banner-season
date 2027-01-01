import test from 'node:test';
import assert from 'node:assert/strict';
import * as E from '../dist/engine.mjs';
import {departingGovernor,exposedBanner} from './heir-forecast-fixture.mjs';
import {initiativeVisitFixture} from './initiatives-fixtures.mjs';

function verifyDeath(s,expected) {
  const before=structuredClone(s);
  const forecast=E.successionForecast(s);
  assert.equal(forecast.ready,Boolean(expected));
  if(expected)assert.equal(forecast.heirId,expected);
  assert.equal(E.preview(s,3,8).deathRisk,100);
  for(const resolve of [copy=>E.act(copy,3,8),E.npc,E.endYear]) {
    const copy=structuredClone(s);
    resolve(copy);
    assert.equal(E.person(copy,'hana').deathCause,'battle');
    assert.equal(copy.campaign.ended,!forecast.ready);
    if(forecast.ready)assert.equal(copy.ruler,forecast.heirId);
    assert.equal(copy.year,s.year);
  }
  assert.deepEqual(s,before);
  return forecast;
}

test('manual succession distinguishes a missing choice, a minor, an absent envoy and a wounded adult',()=>{
  for(const rules of ['core','classic']) {
    const s=exposedBanner({rules});
    assert.match(verifyDeath(s,null).reason,/No successor/);
    assert.equal(E.chooseHeir(s,'aki'),true);
    assert.match(verifyDeath(s,null).reason,/Aki.*18/);
    assert.equal(E.chooseHeir(s,'ren'),true);
    const heir=E.person(s,'ren');
    heir.awayUntil=s.year;
    assert.match(verifyDeath(s,null).reason,/Ren is away/);
    delete heir.awayUntil;
    heir.injury=3;
    assert.equal(verifyDeath(s,'ren').automatic,false);
  }
});

test('guided succession fills only a gap and preserves the same child and age priorities as death',()=>{
  const s=exposedBanner({guided:true,autoHeir:true,heir:'aki'});
  Object.assign(E.person(s,'yui'),{age:31,parent:null});
  assert.equal(verifyDeath(s,'ren').automatic,true);
  assert.equal(s.heir,'aki');
  E.person(s,'ren').awayUntil=s.year+1;
  assert.equal(verifyDeath(s,'yui').automatic,true);
  E.person(s,'aki').age=18;
  assert.equal(verifyDeath(s,'aki').automatic,false);
});

test('the enemy targets the exposed commander, independently of the selected banner or ruler',()=>{
  const s=exposedBanner({leader:'ren',heir:'ren'});
  E.selectArmy(s,'willow');
  assert.deepEqual(E.incomingBattleRisks(s),[{leaderId:'ren',enemyId:'raiders',deathRisk:100}]);
  const copy=structuredClone(s);
  E.npc(copy);
  assert.equal(E.person(copy,'ren').deathCause,'battle');
  assert.equal(copy.ruler,'hana');
  assert.equal(copy.campaign.ended,false);
  assert.equal(E.successionForecast(copy).ready,false);
});

test('walls, truces, opening grace, spent actions, strike limits, fog and legacy mortality suppress false warnings',()=>{
  for(const change of [
    s=>{const home=s.cities[0];Object.assign(home,{x:2,y:8});},
    s=>{s.enemies[0].faction='cedar';s.rivals.find(r=>r.id==='cedar').truceUntil=s.year;},
    s=>{s.settings.graceYears=s.year;},
    s=>{s.enemies[0].ap=1;},
    s=>{Object.assign(s.enemies[0],{struckYear:s.year,strikes:E.VALLEY.rivalStrikes});},
    s=>{s.settings.fog=true;s.explored=s.explored.filter(key=>key!=='3,8');},
    s=>{s.settings.mortality='legacy';}
  ]) {
    const s=exposedBanner();
    assert.equal(E.incomingBattleRisks(s).length,1);
    change(s);
    assert.deepEqual(E.incomingBattleRisks(s),[]);
  }
});

test('a distant appointed heir stays absent until news arrives, even after an unreported death',()=>{
  const s=exposedBanner({rules:'classic',heir:'ren'});
  s.gold=500;
  assert.ok(E.recruitArmy(s,'ren','willow-home'));
  assert.ok(E.appointDefender(s,'ren','willow-home',{budget:0}));
  assert.equal(E.successionForecast(s).ready,true);
  Object.assign(E.activeArmy(s),{x:8,y:7});
  E.startKnowledge(s);
  const distant=E.successionForecast(s);
  assert.match(distant.reason,/Ren is absent/);
  assert.ok(E.resolveDeath(s,'ren','battle'));
  assert.deepEqual(E.successionForecast(s),distant);
  Object.assign(s.armies[0],{x:7,y:7});
  E.witnessKnowledge(s);
  assert.equal(E.successionForecast(s).ready,false);
  assert.doesNotMatch(E.successionForecast(s).reason,/absent/);
});

test('an appointment can take a manual heir away before the ruler reaches the age limit',()=>{
  for(const autoHeir of [false,true]){
    const s=departingGovernor(autoHeir),before=structuredClone(s);
    assert.equal(E.successionForecast(s).ready,true);
    assert.equal(Boolean(E.successionForecast(s,{afterOrders:true}).presenceMayChange),!autoHeir);
    const [risk]=E.annualSuccessionRisks(s);
    assert.equal(risk.conditional,!autoHeir);
    assert.equal(Boolean(risk.succession.presenceMayChange),!autoHeir);
    assert.deepEqual(s,before);
    assert.ok(E.endYear(s));
    assert.equal(E.person(s,'hana').deathCause,'age');
    assert.equal(s.campaign.ended,!autoHeir);
    if(autoHeir)assert.equal(s.ruler,'ren');
    else assert.equal(E.remotePerson(s,'ren'),true);
  }
});

test('a reported visit can change presence without disclosing unreceived movements',()=>{
  const s=initiativeVisitFixture();
  E.observe(s,()=>{E.ruler(s).age=s.settings.lifespan-1;assert.ok(E.chooseHeir(s,'aki'));},{remote:false});
  const [risk]=E.annualSuccessionRisks(s);
  assert.equal(risk.succession.ready,false);
  assert.equal(risk.succession.presenceMayChange,true);
  for(const activity of ['visit','return']){
    assert.ok(E.scheduleStep(s));
    assert.equal(E.person(s,'aki').initiative.activity,activity);
    assert.deepEqual(E.annualSuccessionRisks(s),[risk]);
  }
});

test('year-end wounds follow birthdays and envoy returns, and automatic designation precedes birthdays',()=>{
  for(const [options,change,expected] of [
    [{heir:'aki'},()=>{},null],
    [{heir:'aki'},s=>{E.person(s,'aki').age=17;},'aki'],
    [{heir:'aki',autoHeir:true},s=>{E.person(s,'aki').age=17;},'ren'],
    [{heir:'ren'},s=>{E.person(s,'ren').awayUntil=s.year;},'ren'],
    [{heir:'ren'},s=>{E.person(s,'ren').awayUntil=s.year+1;},null],
    [{heir:'ren'},s=>{E.person(s,'ren').age=s.settings.lifespan+3;},null]
  ]) {
    const s=exposedBanner(options);
    s.enemies=[];s.rng=1;E.ruler(s).injury=2;change(s);
    const before=structuredClone(s),[risk]=E.annualSuccessionRisks(s);
    assert.equal(risk.cause,'wounds');
    assert.equal(risk.deathRisk,20);
    assert.equal(risk.succession.ready,Boolean(expected));
    if(expected)assert.equal(risk.succession.heirId,expected);
    assert.deepEqual(s,before);
    assert.ok(E.endYear(before));
    assert.equal(E.person(before,'hana').deathCause,'wounds');
    assert.equal(before.campaign.ended,!expected);
    if(expected)assert.equal(before.ruler,expected);
  }
});

test('annual risk disappears after treatment and qualifies an heir facing an earlier fatal roll',()=>{
  const s=exposedBanner({heir:'ren'});
  s.enemies=[];E.ruler(s).injury=3;E.person(s,'ren').injury=2;
  const [risk]=E.annualSuccessionRisks(s);
  assert.equal(risk.conditional,true);
  assert.equal(risk.succession.ready,true);
  assert.ok(E.recover(s,'hana','rest'));
  assert.deepEqual(E.annualSuccessionRisks(s),[]);
  E.ruler(s).age=s.settings.lifespan-1;
  const [oldAge]=E.annualSuccessionRisks(s);
  assert.equal(oldAge.cause,'age');
  assert.equal(oldAge.deathRisk,100);
  assert.equal(oldAge.conditional,false);
  assert.ok(E.endYear(s));
  assert.equal(s.ruler,oldAge.succession.heirId);
});

test('only due Classic illness and local unguarded political opportunities can kill this year',()=>{
  const s=exposedBanner({rules:'classic',heir:'ren'});
  s.enemies=[];s.year=2;s.rng=1;
  const r=E.ruler(s);
  r.illness={stage:'ill',plan:'rest',onsetYear:1,changedYear:2,resolveYear:3};
  r.politicalThreat={stage:'warned',plan:'none',onsetYear:1,changedYear:1,resolveYear:3,sourceId:'aki',
    cause:{kind:'unresolved-claim',year:1,reason:'Passed over'},location:{x:2,y:8}};
  const riskList=()=>E.annualSuccessionRisks(s).map(({cause,deathRisk})=>[cause,deathRisk]);
  assert.deepEqual(riskList(),[['illness',5],['politics',20]]);
  for(const cause of ['illness','politics']) {
    const copy=structuredClone(s);
    if(cause==='politics')delete E.ruler(copy).illness;
    E.endYear(copy);
    assert.equal(copy.ruler,'ren');
    assert.equal(E.person(copy,'hana').deathCause,cause);
  }
  s.settings.rules='core';
  assert.deepEqual(riskList(),[]);
  s.settings.rules='classic';r.politicalThreat.location={x:9,y:1};
  assert.deepEqual(riskList(),[['illness',5]]);
  s.year=3;
  assert.deepEqual(riskList(),[]);
});

test('a fatal expedition releases the surviving heir before eligibility is checked',()=>{
  const s=exposedBanner({rules:'classic',heir:'ren'});
  const ruin=s.pois.find(p=>p.type==='ruin');
  Object.assign(s.armies[0],{x:ruin.x,y:ruin.y});
  assert.ok(E.startExpedition(s,ruin.id,['hana','ren'],s.armies[0].id));
  assert.equal(E.successionReadiness(s).ready,false);
  const forecast=E.successionForecast(s);
  assert.equal(forecast.ready,true);
  assert.ok(E.resolveDeath(s,'hana','expedition'));
  assert.equal(s.ruler,forecast.heirId);
});

test('repeated critical-risk forecasts preserve the save, including movement, court and random sequence',()=>{
  const s=exposedBanner({rules:'classic',autoHeir:true,heir:'aki',hp:30});
  E.ruler(s).injury=3;s.rng=1;
  E.startKnowledge(s);
  const untouched=structuredClone(s);
  for(let i=0;i<10;i++){
    assert.equal(E.preview(s,3,8).deathRisk,45);
    assert.equal(E.incomingBattleRisks(s)[0].leaderId,'hana');
    assert.equal(E.successionForecast(s).heirId,'ren');
    assert.equal(E.annualSuccessionRisks(s)[0].deathRisk,30);
  }
  assert.deepEqual(s,untouched);
  E.act(s,3,8);E.act(untouched,3,8);
  assert.equal(s.ruler,'ren');
  assert.deepEqual(s,untouched);
});
