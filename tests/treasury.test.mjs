// Run with node --test tests/treasury.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import * as E from '../dist/engine.mjs';
import {treasuryOfferLine} from '../dist/treasury.mjs';
import {PLAY_SETTINGS} from './balance-players.mjs';
import {exposedBanner} from './heir-forecast-fixture.mjs';

function fresh(options={}){
  const s=E.fresh({...PLAY_SETTINGS,seed:4242,...options});
  s.enemies=[];
  return s;
}
const town=(s,id)=>s.cities.find(c=>c.id===id);
const amounts=(f,kind)=>f.receipts.filter(row=>row.kind===kind).map(row=>row.amount);
const seal=(s,...cards)=>{
  E.ensureLegacy(s,{...E.freshCardProfile(),unlocked:E.CARD_CATALOG.map(c=>c.id)});
  assert.equal(E.sealLoadout(s,cards),true);
};
function checkYear(s){
  const before=structuredClone(s),f=E.treasuryForecast(s);
  assert.deepEqual(E.treasuryForecast(s),f);
  assert.deepEqual(s,before,'preview changed the save or consumed randomness');
  assert.equal(f.year,s.year+1);
  assert.equal(f.net,f.receipts.reduce((n,r)=>n+r.amount,0)-f.costs.reduce((n,c)=>n+c.amount,0));
  assert.equal(f.projected,f.opening+f.net);
  assert.equal(E.endYear(s),true,s.last);
  assert.equal(s.gold,f.projected,'actual year diverged from the forecast');
  return f;
}

test('next balance agrees with one or two banners, including upkeep before later income',()=>{
  const single=checkYear(fresh());
  assert.deepEqual([single.opening,single.net,single.projected],[60,8,68]);
  const s=fresh();
  assert.ok(E.recruitArmy(s,'ren','willow-home'));
  assert.equal(checkYear(structuredClone(s)).net,2);
  s.gold=0;s.realm.forecast='drought';s.rivals[0].tradeUntil=2;
  const f=checkYear(s);
  assert.deepEqual(amounts(f,'town'),[5]);
  assert.deepEqual(amounts(f,'trade'),[6]);
  assert.equal(f.costs[0].due,6);
  assert.equal(f.costs[0].shortfall,1);
  assert.equal(f.projected,6,'later trade must not retroactively cover a shortage');
});

test('governors collect in household order and raise craft before the yearly bonus',()=>{
  const s=fresh();
  town(s,'rivergate').owner='you';
  const ren=E.person(s,'ren'),aki=E.person(s,'aki');
  aki.age=19;s.traditions.craft=4;
  assert.ok(E.assignRole(s,'ren','Governor','rivergate'));
  assert.ok(E.assignRole(s,'aki','Governor','willow-home'));
  const before=structuredClone(s),absent=structuredClone(s);
  E.person(absent,'ren').awayUntil=2;
  assert.deepEqual(amounts(checkYear(absent),'governor'),[aki.attrs.stewardship]);
  const f=checkYear(s);
  assert.deepEqual(amounts(f,'governor'),[ren.attrs.stewardship,aki.attrs.stewardship+1]);
  assert.deepEqual(amounts(f,'craft'),[1]);
  town(s,'rivergate').governorId=null;
  assert.match(E.treasuryReview(before,s),/Rivergate changed governors/);
});

test('known weather, pending edict, plots, one finishing project, relic and teachings apply once',()=>{
  const s=fresh(),home=town(s,'willow-home');
  s.realm.forecast='drought';home.specialty='trade';s.relics=['harvest-idol'];
  assert.ok(E.buildProject(s,home.id,'granary'));
  s.realm.towns[home.id].project={id:'market',started:s.year,remaining:1};
  assert.ok(E.enactEdict(s,'prosperity'));
  seal(s,'household-ledger','caravan-logistics','prosperous-estate');
  E.recordCardEvent(s,'income',{amount:40});
  const f=checkYear(s);
  assert.deepEqual(amounts(f,'town'),[25]); // 8 + 6 trade + 2 granary + 4 market + 3 edict + 2 idol
  assert.deepEqual(amounts(f,'teaching'),[4,2]);
  assert.deepEqual(amounts(f,'ambition'),[35]);
  assert.match(f.receipts[0].detail,/Granary/);
  assert.match(f.receipts[0].detail,/Harvest Idol/);
  s.event=null;
  assert.deepEqual(amounts(checkYear(s),'ambition'),[]);
});

test('Rivergate gift, Toll gate and one-time War chest follow their own rules after capture',()=>{
  const s=fresh(),id='rivergate';
  town(s,id).owner='you';s.gold=120;
  for(let n=0;n<3;n++)assert.equal(E.buildProject(s,id,'house'),true);
  const chest=structuredClone(s);
  assert.ok(E.chooseTownReward(chest,id,'war-chest'));
  assert.equal(chest.gold,s.gold+40);
  assert.ok(E.chooseTownReward(s,id,'toll-gate'));
  const f=checkYear(structuredClone(s)),upfront=checkYear(chest);
  assert.deepEqual(amounts(f,'gift'),[4]);
  assert.deepEqual(amounts(f,'town'),[8,16]);
  assert.equal((f.net-upfront.net)*8,40);
  const lost=structuredClone(s);town(lost,id).owner='cedar';
  const gone=checkYear(lost);
  assert.deepEqual(amounts(gone,'gift'),[]);
  assert.deepEqual(amounts(gone,'town'),[8]);
  assert.match(E.treasuryReview(s,lost),/Rivergate changed hands/);
});

test('trade and alliance pay on the final active year and stop on the first expired year',()=>{
  const s=fresh({rules:'classic'});
  Object.assign(s.rivals[0],{tradeUntil:2,allianceUntil:2,truceUntil:2});
  const f=checkYear(s);
  assert.deepEqual(amounts(f,'trade'),[6]);
  assert.deepEqual(amounts(f,'alliance'),[3]);
  assert.equal(f.receipts.filter(r=>r.detail==='Final payment').length,2);
  assert.match(E.allianceBenefits(s,2),/Expedition danger falls by up to 8/);
  s.event=null;
  const expired=checkYear(s);
  assert.deepEqual(amounts(expired,'trade'),[]);
  assert.deepEqual(amounts(expired,'alliance'),[]);
  assert.equal(expired.expiring.length,2);
  assert.match(expired.expiring[0],/No payment in Year 3/);
});

test('draft terms include treaty premiums, peace rewards and the actual first payment',()=>{
  for(const action of ['trade','alliance','truce','hostage']){
    const s=fresh();
    s.gold=150;Object.assign(s.rivals[0],{relation:10,treaties:1});
    E.person(s,'aki').age=19;
    seal(s,'lasting-accord');s.legacy.loadouts[s.ruler].peaceYears=2;
    const before=structuredClone(s),baseline=E.treasuryForecast(s);
    const info=E.campaignActionInfo(s,action,'cedar');
    assert.equal(info.allowed,true,info.reason);
    const f=E.treasuryForecast(s,info.draft);
    assert.equal(f.firstYear,2);
    assert.equal(f.cost,{trade:15,truce:45,alliance:60,hostage:20}[action]);
    assert.equal(f.delta,f.projected-baseline.projected);
    assert.deepEqual(amounts(f,'ambition'),action==='trade'?[]:[25]);
    assert.deepEqual(s,before);
    assert.ok(E.diplomacy(s,'cedar',action));
    assert.equal(f.afterPayment,s.gold);
    assert.equal(checkYear(s).projected,f.projected);
    assert.doesNotMatch(E.allianceBenefits(s,11),/expedition/i);
  }
  const s=fresh(),offer={cost:20,rivalId:'cedar',truceUntil:4};
  assert.equal(treasuryOfferLine(s,offer),'40 left now · Year 2 ≈ 48 (−20)');
  s.gold=0;
  assert.equal(treasuryOfferLine(s,offer),'20 gold short now');
  assert.equal(E.treasuryForecast(s,offer).projected,null);
});

test('dated payments count once, only when due, and cannot double-pledge the same tolls',()=>{
  const s=fresh();town(s,'rivergate').owner='you';
  const share={id:'reed',label:'Reed tolls',year:2,source:'tolls',amount:4};
  const future={...share,year:3};
  const rent={id:'rent',label:'Fixed rent',year:2,amount:3};
  const signed=[rent,{...rent},{...rent,id:'past',year:1},{...rent,id:'paid',paid:true}];
  const draft={payments:[share,future,{...share,id:'cedar'}]};
  const before=structuredClone({s,draft,signed});
  const offer=E.treasuryForecast(s,draft,signed);
  assert.equal(offer.delta,-4);
  assert.deepEqual(offer.costs.map(c=>[c.amount,c.shortfall]),[[4,0],[0,4],[3,0]]);
  assert.equal(E.treasuryForecast(s,{payments:[future]}).firstYear,3);
  assert.deepEqual({s,draft,signed},before);
  town(s,'rivergate').owner='cedar';
  const lost=E.treasuryForecast(s,draft,signed);
  assert.equal(lost.delta,0);
  assert.equal(lost.costs.find(c=>c.kind==='payment').amount,3,'fixed debt survives loss of the source');
  assert.ok(lost.costs.filter(c=>c.kind==='tolls').every(c=>c.amount===0&&c.shortfall===4));
});

test('an interrupted succession is flagged and the next completed transition pays the quest only once',()=>{
  const s=fresh();
  E.ruler(s).age=s.settings.lifespan-1;
  const old=structuredClone(s),f=checkYear(s);
  assert.ok(f.interrupted);
  assert.deepEqual(f.receipts,[]);
  assert.equal(s.generation,2);
  assert.match(E.treasuryReview(old,s),/Succession interrupted/);
  s.event=null;
  assert.deepEqual(amounts(checkYear(s),'quest'),[25]);
  s.event=null;
  assert.deepEqual(amounts(checkYear(s),'quest'),[]);
});

test('unreceived gold, offices and treaties cannot change the preview or the review',()=>{
  const s=fresh({rules:'classic'});
  E.startKnowledge(s);
  const before=structuredClone(s),known=E.knowledgeView(s);
  E.observe(s,()=>{
    s.gold=98765;s.rivals[0].tradeUntil=100;
    town(s,'rivergate').owner='you';
    E.person(s,'ren').role='Governor';town(s,'rivergate').governorId='ren';
  },{source:'Unreceived accounts',location:{x:9,y:1},report:false});
  assert.notEqual(s.gold,E.knowledgeView(s).gold);
  assert.deepEqual(E.treasuryForecast(s),E.treasuryForecast(known));
  assert.equal(treasuryOfferLine(s,{cost:20}),treasuryOfferLine(known,{cost:20}));
  assert.equal(E.treasuryReview(before,s),E.treasuryReview(before,known));
});

test('only an exact old Core alliance receipt for a known house is corrected on import',()=>{
  for(const rules of ['core','classic']){
    const old=fresh({rules});
    assert.ok(E.diplomacy(old,'reed','alliance'));
    const current=structuredClone(old.log[0]);
    const text='House Reed swears a ten-year alliance. Peace, annual gifts and support on expeditions follow.';
    const corrected=rules==='core'?'House Reed swears a ten-year alliance. Peace and annual gifts of 3 gold follow.':text;
    const entry={year:1,type:'diplomacy',text};
    const other=[current,{...entry,type:'story'},{...entry,text:text.replace('Reed','Ash')},{...entry,text:`A traveller said “${text}”`}];
    old.year=2;
    old.log=[entry,...other];old.last=text;old.yearReport=[text,other[2].text,other[3].text];
    const before=structuredClone(old),s=E.migrate(old);
    assert.deepEqual(old,before);
    assert.deepEqual(s.log,[{...entry,text:corrected},...other]);
    assert.equal(s.last,corrected);
    assert.deepEqual(s.yearReport,[corrected,other[2].text,other[3].text]);
    assert.deepEqual(E.migrate(s).log,s.log);
    assert.deepEqual(s.rivals,old.rivals);
    assert.equal(s.gold,old.gold);
  }
});

test('Classic expedition relief is shared by two allies while each pays its own gift',()=>{
  const s=fresh({rules:'classic'}),ex={party:['ren'],depth:1};
  s.gold=100;s.rivals[0].relation=10;
  const danger=()=>E.expeditionForecast(s,ex).danger,baseline=danger();
  assert.ok(E.diplomacy(s,'reed','alliance'));
  assert.equal(danger(),baseline-8);
  assert.match(E.campaignActionInfo(s,'alliance','cedar').detail,/does not stack/);
  assert.ok(E.diplomacy(s,'cedar','alliance'));
  assert.match(s.last,/does not stack/);
  assert.equal(danger(),baseline-8);
  assert.deepEqual(amounts(checkYear(s),'alliance'),[3,3]);
  assert.doesNotMatch(E.campaignActionInfo(fresh(),'alliance','reed').detail,/does not stack/);
});

test('Core and Classic alliances quote the paid price, keep longer peace and expire after ten gifts',()=>{
  for(const rules of ['core','classic']){
    const s=fresh({rules}),r=s.rivals.find(r=>r.id==='reed');
    s.gold=200;r.truceUntil=18;
    if(rules==='core')r.treaties=1;
    const info=E.campaignActionInfo(s,'alliance','reed'),price=rules==='core'?60:40;
    assert.equal(info.allowed,true);
    assert.equal(info.cost,`${price} gold · 1 court`);
    assert.match(info.detail,/3 gold per paid year through Year 11/);
    assert.match(info.detail,/separate truce lasts through Year 18/);
    assert.equal(info.detail.includes('Expedition'),rules==='classic');
    assert.ok(E.diplomacy(s,'reed','alliance'));
    assert.equal(s.gold,200-price);assert.equal(s.court,2);
    assert.equal(r.allianceUntil,11);assert.equal(r.truceUntil,18);
    assert.ok(s.last.includes(`You paid ${price} gold and 1 court decision.`));
    assert.ok(s.last.endsWith(info.detail));
    let gifts=0;
    for(let year=2;year<=11;year++){
      s.enemies=[];s.event=null;
      const f=checkYear(s);
      gifts+=amounts(f,'alliance').reduce((a,b)=>a+b,0);
    }
    assert.equal(gifts,30);
    const active=E.campaignActionInfo(s,'alliance','reed');
    assert.equal(active.allowed,false);assert.equal(active.active,true);
    assert.match(active.detail,/final alliance year/);
    assert.equal(active.draft,null);
    if(rules==='classic'){
      const ex={depth:1,party:[s.ruler]};
      const neutral=E.expeditionForecast(s,ex,[]).danger;
      assert.equal(E.expeditionForecast(s,ex).danger,neutral-8);
    }else{
      // Core's dungeon forecast and resolution are unchanged by the alliance.
      const dungeon=structuredClone(s),poi=dungeon.pois.find(p=>p.type==='ruin');
      Object.assign(dungeon.armies[0],{x:poi.x,y:poi.y,ap:8});
      const alone=structuredClone(dungeon);alone.rivals.find(r=>r.id==='reed').allianceUntil=0;
      for(const state of [dungeon,alone])assert.ok(E.enterDungeon(state,poi.id));
      assert.deepEqual(E.dungeonView(dungeon).doors,E.dungeonView(alone).doors);
      assert.deepEqual(E.openDoor(dungeon,0),E.openDoor(alone,0));
    }
    s.enemies=[];s.event=null;
    assert.deepEqual(amounts(checkYear(s),'alliance'),[]);
    assert.equal(s.year,12);assert.equal(r.truceUntil,18);
    const renew=E.campaignActionInfo(s,'alliance','reed');
    assert.equal(renew.active,false);assert.equal(renew.allowed,true);
    assert.equal(renew.draft.cost,rules==='core'?80:40);
    assert.match(renew.detail,/through Year 22/);
    assert.doesNotMatch(renew.detail,/final alliance year/);
    if(rules==='classic'){
      const ex={depth:1,party:[s.ruler]};
      assert.equal(E.expeditionForecast(s,ex).danger,E.expeditionForecast(s,ex,[]).danger);
    }
  }
});

test('a governor acting independently has contingent earnings and already reserved funds',()=>{
  const s=fresh({rules:'classic'});
  assert.ok(E.appointGovernor(s,'ren','willow-home',{budget:10}));
  const f=E.treasuryForecast(s);
  assert.equal(f.opening,50);assert.deepEqual(f.costs,[]);
  assert.deepEqual(amounts(f,'governor'),[]);
  assert.ok(f.uncertain.some(text=>text.includes('Ren could earn 1 gold')));
  assert.ok(f.uncertain.some(text=>text.includes('Reserved field funds')));
});

test('a mentor can improve a younger governor before the annual receipt',()=>{
  const s=fresh();
  s.year=2;s.realm.forecast='fair';
  const ren=E.person(s,'ren'),aki=E.person(s,'aki');
  ren.age=35;aki.age=18;aki.education='stewardship';aki.attrs.stewardship=1;
  assert.ok(E.assignRole(s,ren.id,'Mentor'));
  assert.ok(E.assignRole(s,aki.id,'Governor','willow-home'));
  assert.deepEqual(amounts(checkYear(s),'governor'),[2]);
});

test('succession returns frozen funds once and labels an active personal allowance as uncertain',()=>{
  for(const mode of ['paused','active','pending']){
    const s=E.fresh({rules:'classic',autoHeir:true,fog:false});
    s.enemies=[];E.ruler(s).age=s.settings.lifespan-1;
    if(mode==='pending')assert.ok(E.appointGovernor(s,'ren','willow-home',{budget:20,arrivalYear:2}));
    else{
      if(mode==='paused')assert.ok(E.manageInitiative(s,'ren','pause'));
      assert.ok(E.manageInitiative(s,'ren','fund20'));
    }
    const before=structuredClone(s),f=E.treasuryForecast(s);
    assert.deepEqual(s,before);assert.equal(f.opening,40);
    assert.ok(E.endYear(s));assert.equal(s.ruler,'ren');
    if(mode==='active'){
      assert.deepEqual(amounts(f,'refund'),[]);
      assert.match(f.uncertain.join(' '),/Ren could return up to 20 gold/);
      assert.equal(s.gold,50,'Ren spent 10 before taking the banner');
    }else{
      assert.deepEqual(amounts(f,'refund'),[20]);
      assert.equal(f.projected,60);assert.equal(f.projected,s.gold);
      assert.doesNotMatch(f.uncertain.join(' '),/administering/);
    }
  }
});

test('a known fatal first strike pre-empts both governors and old age, and a truce can avert it',()=>{
  for(const ageLimit of [false,true]){
    const s=exposedBanner({autoHeir:true});
    assert.ok(E.assignRole(s,'ren','Governor','willow-home'));
    if(ageLimit)E.ruler(s).age=s.settings.lifespan-1;
    s.enemies[0].faction='cedar';
    const before=structuredClone(s),f=E.treasuryForecast(s);
    assert.deepEqual([f.year,f.projected,f.interrupted],[1,60,true]);
    assert.match(f.timing,/fatal attack.+before governors/);
    assert.deepEqual(f.receipts,[]);assert.deepEqual(f.costs,[]);
    const protectedYear=E.treasuryForecast(s,E.campaignActionInfo(s,'truce','cedar').draft);
    assert.equal(protectedYear.year,2);
    assert.equal(protectedYear.delta,null,'never compare balances for different years');
    assert.deepEqual(amounts(protectedYear,'governor'),[2]);
    assert.deepEqual(s,before);
    assert.ok(E.endYear(s));assert.equal(s.year,f.year);assert.equal(s.gold,f.projected);
    assert.equal(E.person(s,'hana').deathCause,'battle');
    assert.ok(E.diplomacy(before,'cedar','truce'));assert.ok(E.endYear(before));
    assert.equal(before.gold,protectedYear.projected);
  }
});

test('annual warnings qualify the normal forecast before governing, without reading the death roll',()=>{
  const s=E.fresh({rules:'classic',autoHeir:true,fog:false});
  s.enemies=[];s.year=2;s.rng=1;
  assert.ok(E.assignRole(s,'ren','Governor','willow-home'));
  E.ruler(s).illness={stage:'ill',plan:'rest',onsetYear:1,changedYear:2,resolveYear:3};
  const f=E.treasuryForecast(s);
  assert.match(f.timing,/Illness.+before governors.+5%/);
  assert.deepEqual(f,E.treasuryForecast({...s,rng:55555}));
  assert.deepEqual(amounts(f,'governor'),[2]);
  assert.ok(E.endYear(s));assert.equal(s.gold,60);
  assert.equal(E.person(s,'hana').deathCause,'illness');
});

test('a hidden strike or unreported expenditure cannot alter the received treasury forecast',()=>{
  const s=exposedBanner({autoHeir:true,fog:true});
  s.explored=s.explored.filter(key=>key!=='3,8');
  assert.deepEqual(E.treasuryForecast(s),E.treasuryForecast({...s,enemies:[]}));
  const classic=E.fresh({rules:'classic',autoHeir:true,fog:false});
  classic.enemies=[];E.ruler(classic).age=classic.settings.lifespan-1;
  assert.ok(E.manageInitiative(classic,'ren','fund20'));
  E.startKnowledge(classic);
  const known=E.treasuryForecast(classic);
  E.observe(classic,()=>{const r=E.person(classic,'ren').initiative;r.spent=15;r.funds=5;},
    {source:'Delayed personal account',location:{x:9,y:1},report:false});
  assert.deepEqual(E.treasuryForecast(classic),known);
});
