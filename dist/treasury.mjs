// A forecast is a read of the ruler's accounts. Never run endYear, advance a
// simulation copy or inspect an unreported balance to price a proposal.
import {ownedCities, person} from './core.mjs';
import {incomingBattleRisks} from './engine.mjs';
import {appointmentActor, appointmentForPerson} from './appointments.mjs';
import {knowledgeView} from './knowledge.mjs';
import {administrationIncome} from './governors.mjs';
import {annualSuccessionRisks, nextGovernorReceipts, successionForecast} from './family.mjs';
import {treatyIncome, craftIncome} from './campaign.mjs';
import {incomeAdjustments, nextRealm, realmOutlook, realmTownEffects, realmYearEffects} from './realm.mjs';
import {TOWN_REWARDS, townRewards} from './town-rewards.mjs';
import {bannerUpkeep, giftIncome, VALLEY} from './valley.mjs';
import {relicIncome} from './dungeon.mjs';
import {allAtPeace, cardAmbitionProgress, cardModifiers} from './cards.mjs';

export const signedGold=n=>n>0?`+${n}`:n<0?`−${-n}`:'0';
const base=8;
const specialty=c=>c.specialty==='trade'?6:0;
// Called with the incoming year's weather and active edict, in both paths.
export const townIncome=(s,c)=>Math.max(0,base+specialty(c)+realmYearEffects(s,c.id).income+relicIncome(s));
function townDetail(s,c){
  const effects=realmTownEffects(s,c.id);
  const rewards=townRewards(s,s.realm.towns[c.id]).filter(r=>r.gold);
  const plots=effects.gold-rewards.reduce((sum,r)=>sum+r.gold,0);
  const parts=[`${base} base`];
  const add=(n,label)=>{if(n)parts.push(`${signedGold(n)} ${label}`);};
  add(specialty(c),'trade town');
  add(plots,'plots');
  for(const reward of rewards)add(reward.gold,reward.name);
  add(relicIncome(s),'Harvest Idol');
  const {weather,prosperity,shielded}=incomeAdjustments(s,effects);
  add(weather,s.realm.condition);
  add(prosperity,'Prosperity');
  if(shielded)parts.push('Granary shield');
  return parts.join(' · ');
}

// Dated costs are supplied by the caller, never inferred from a promise or
// from a field budget that has already left the treasury. One id per clause,
// one row per due year. Only the four-gold gift can back a river toll share.
function duePayments(rows,year){
  const due=new Map();
  for(const row of rows){
    if(row.year!==year||row.paid||!(row.amount>0)||due.has(row.id))continue;
    due.set(row.id,row);
  }
  return [...due.values()];
}

// A reported fatal risk is conditional on the attack actually happening.
// Only commit to a stopped calendar when the first actor has an unobstructed
// lethal strike. A courier, unknown target or independent order can change it.
function handover(s,forecast){
  const hits=incomingBattleRisks(s),hit=hits.find(h=>h.leaderId===s.ruler);
  if(hit?.deathRisk===100&&!s.knowledge&&!s.settings.fog&&
    !s.appointments?.items.some(a=>a.status!=='ended')&&
    s.enemies.find(e=>e.hp>0&&e.ap>0)?.id===hit.enemyId){
    forecast.year=s.year;
    forecast.outlook='Before the new year';
    forecast.timing='A fatal attack stops the calendar before governors collect.';
    const succession=successionForecast(s,{afterOrders:true});
    return {succession,conditional:succession.presenceMayChange};
  }
  const risks=annualSuccessionRisks(s),age=risks.find(r=>r.cause==='age');
  const warnings=[];
  if(hit)warnings.push('A fatal attack could stop the calendar before governors collect.');
  for(const r of risks){
    if(r.cause==='illness')warnings.push(`Illness could stop collection before governors pay (${r.deathRisk}% fatal risk).`);
    if(r.cause==='wounds'||r.cause==='politics')warnings.push(`${r.cause==='wounds'?'Wounds':'A political attack'} could stop the year after governors pay (${r.deathRisk}% fatal risk).`);
  }
  if(age)warnings.push('At the ruler’s age limit, accounts stop after governors collect, before town income and upkeep.');
  forecast.timing=warnings.join(' ');
  if(age)return {...age,conditional:age.conditional||Boolean(hit)||hits.some(h=>h.leaderId===age.succession.heirId)};
}

// On accession, unused personal and field budgets go back to the treasury.
// Working adults can still spend before the handover. Use their reported
// reserve as an upper bound, never as spendable cash.
function successionReturns(s,{succession,conditional},receive,uncertain){
  const heir=succession.ready&&person(s,succession.heirId);
  if(!heir)return;
  const refund=(label,amount,frozen)=>{
    if(!amount)return;
    if(frozen&&!conditional)receive('refund',`${heir.name}’s ${label}`,amount,'Returned on succession');
    else uncertain.push(`${heir.name} could return up to ${amount} gold from the ${label} on succession. Only unspent funds return.`);
  };
  const activity=heir.initiative;
  if(activity&&activity.status!=='ended')refund('personal allowance',activity.funds,activity.status==='paused'||activity.actor.ap===0);
  const post=appointmentForPerson(s,heir.id);
  if(!post)return;
  const orders=s.appointments.orders.filter(o=>o.appointmentId===post.id&&o.status==='pending');
  const frozen=appointmentActor(s,post)?.ap===0||orders.some(o=>o.kind==='appoint'&&o.arrivalYear>s.year);
  refund('field budget',post.funds,frozen);
  for(const order of orders)refund('pending order',order.reserved,frozen||order.arrivalYear>s.year);
}

function estimate(s,draft,obligations){
  const year=s.year+1,opening=s.gold,cost=draft.cost??0;
  const afterPayment=opening-cost,receipts=[],costs=[],expiring=[],uncertain=[];
  const forecast={year,opening,cost,afterPayment,receipts,costs,expiring,uncertain};
  if(afterPayment<0)return {...forecast,afterPayment:null,net:null,projected:null,shortfall:-afterPayment};
  const rivals=s.rivals.map(r=>r.id!==draft.rivalId?r:{...r,
    tradeUntil:draft.tradeUntil??r.tradeUntil,allianceUntil:draft.allianceUntil??r.allianceUntil,
    truceUntil:Math.max(r.truceUntil,draft.truceUntil??0)});
  const next={...s,year,rivals,realm:nextRealm(s)};
  const outlook=realmOutlook(s);
  forecast.outlook=[outlook.next.name,outlook.edict?.name].filter(Boolean).join(' · ');
  let balance=afterPayment;
  function receive(kind,label,amount,detail=''){
    if(!amount)return;
    receipts.push({kind,label,amount,detail});
    balance+=amount;
  }
  function spend(kind,label,due,limit=balance){
    if(!due)return;
    const amount=Math.min(due,balance,limit);
    let reason='';
    if(due>amount){
      if(kind==='tolls')reason=giftIncome(next)?'The remaining Rivergate gift cannot cover the share.':'Rivergate’s gift is unavailable.';
      else if(kind==='upkeep')reason='Upkeep falls due before teaching and treaty income.';
      else reason='The treasury cannot cover the full payment.';
    }
    costs.push({kind,label,due,amount,shortfall:due-amount,reason});
    balance-=amount;
    return amount;
  }
  const finish=()=>({...forecast,net:balance-afterPayment,projected:balance});

  if(s.knowledge)uncertain.push('These are the latest reported accounts. Couriers may revise them.');
  for(const a of s.appointments?.items||[]){
    if(a.kind!=='govern'||a.status==='ended'||a.managedYear===s.year||a.actor?.ap<2)continue;
    if(a.status==='pending'&&!s.appointments.orders.some(o=>o.appointmentId===a.id&&o.status==='pending'&&o.arrivalYear<=s.year))continue;
    const p=s.people.find(p=>p.id===a.personId);
    if(p)uncertain.push(`${p.name} could earn ${administrationIncome(p)} gold by administering a town before year end.`);
  }
  if(s.appointments?.items.some(a=>a.status!=='ended'))uncertain.push('Reserved field funds are already set aside. Only unused funds can return.');
  const transfer=handover({...s,rivals},forecast);
  const {receipts:governors,craft}=nextGovernorReceipts(s);
  if(forecast.year===year)for(const g of governors)receive('governor',`Governor ${g.name}`,g.amount,g.town);
  if(transfer){
    forecast.interrupted=true;
    successionReturns(s,transfer,receive,uncertain);
    return finish();
  }
  uncertain.push('Assumes the same ruler, towns and banners. Battles, choices and prizes can change the balance.');

  const towns=ownedCities(next);
  let income=0;
  for(const c of towns){
    const amount=townIncome(next,c);
    receive('town',c.name,amount,townDetail(next,c));
    income+=amount;
  }
  const ambition=cardAmbitionProgress(next);
  const reward=(id,progress)=>{
    if(ambition?.id===id&&!ambition.claimed&&ambition.current+progress>=ambition.target)
      receive('ambition',ambition.title,ambition.gold,'One payment');
  };
  reward('prosperous-estate',income);
  let tolls=giftIncome(next);
  receive('gift','Rivergate gift',tolls,'River tolls while you hold the town');
  const gate=TOWN_REWARDS[2].find(r=>r.id==='toll-gate');
  if(tolls||towns.some(c=>townRewards(next,next.realm.towns[c.id]).includes(gate))){
    forecast.tollNote=`Rivergate’s ${VALLEY.tolls} gold is separate from the Toll gate’s ${gate.gold}. The town’s holder collects each year.`;
  }
  const due=duePayments([...obligations,...(draft.payments||[])],year);
  for(const row of due)if(row.source==='tolls')tolls-=spend('tolls',row.label,row.amount,tolls);

  // Upkeep has a zero floor *here*. A teaching or treaty paid later cannot
  // cover a shortage earlier in the transition.
  spend('upkeep','Extra banner upkeep',bannerUpkeep(next));
  const cards=cardModifiers(next);
  receive('teaching','Household Ledger',cards.annualGold);
  receive('teaching','Caravan Logistics',cards.townGold*towns.length);
  if(allAtPeace(next))reward('lasting-accord',1);
  for(const r of rivals){
    const income=treatyIncome(r,year);
    for(const [kind,label] of [['trade','trade'],['alliance','alliance gift']]){
      const until=r[kind+'Until'],name=`${r.name} · ${label}`;
      if(until===s.year)expiring.push(`${name} ends in Year ${until}. No payment in Year ${year}.`);
      receive(kind,name,income[kind],until===year?'Final payment':`Through Year ${until}`);
    }
  }
  const succession=s.generation>=2&&s.quests.find(q=>q.id==='succession'&&!q.done);
  if(succession){
    receive('quest',succession.title,succession.reward,'One payment');
    reward('far-horizons',1);
  }
  receive('craft','Craft tradition',craftIncome(craft));
  for(const row of due)if(!row.source)spend('payment',row.label,row.amount);
  return finish();
}

/** Project the next transition. A draft can be a campaignActionInfo draft,
 * a marriage fee {cost, rivalId, truceUntil}, or dated payments. Supply only
 * already reported signed payments as the third argument. No save changes. */
export function treasuryForecast(state,draft=null,obligations=[]){
  const s=knowledgeView(state),baseline=estimate(s,{},obligations);
  if(!draft)return baseline;
  const offer=estimate(s,draft,obligations);
  const dates=(draft.payments||[]).filter(p=>!p.paid&&p.year>s.year).map(p=>p.year);
  const firstYear=offer.cost||draft.rivalId||!dates.length?offer.year:Math.min(...dates);
  return {...offer,firstYear,baselineYear:baseline.year,delta:offer.projected===null||offer.year!==baseline.year?null:offer.projected-baseline.projected};
}
export function treasuryOfferLine(s,draft,obligations){
  const f=treasuryForecast(s,draft,obligations);
  if(f.shortfall)return `${f.shortfall} gold short now`;
  const short=f.costs.find(c=>c.shortfall);
  const warning=short?` · ${short.label} short by ${short.shortfall}. ${short.reason}`:f.interrupted?' · Succession interrupts income':f.timing?' · Income at risk':'';
  const start=f.firstYear>f.year?` · First due Year ${f.firstYear}`:'';
  const comparison=f.delta===null?` · Without agreement the turn stops in Year ${f.baselineYear}`:` (${signedGold(f.delta)})`;
  return `${f.afterPayment} left now · Year ${f.year} ≈ ${f.projected}${comparison}${warning}${start}`;
}

// Compare visible snapshots only. A change in holdings can matter even when
// other receipts happen to leave the treasury at exactly the estimated sum.
export function treasuryReview(before,after){
  const from=knowledgeView(before),to=knowledgeView(after),f=treasuryForecast(from);
  const changes=[];
  if(to.ruler!==from.ruler||to.generation!==from.generation)changes.push('Succession interrupted the year.');
  for(const c of from.cities){
    const now=to.cities.find(t=>t.id===c.id);
    if((c.owner==='you')!==(now?.owner==='you'))changes.push(`${c.name} changed hands.`);
    else if(c.owner==='you'&&now.governorId!==c.governorId)changes.push(`${c.name} changed governors.`);
  }
  if(from.armies.length!==to.armies.length)changes.push('The banner count changed.');
  if(!changes.length&&f.projected!==to.gold)changes.push(to.knowledge?'Orders or remote reports changed the account.':'Other activity changed the balance.');
  return changes.length?`Year ${f.year} estimate was ${f.projected} gold. ${changes.join(' ')}`:'';
}
