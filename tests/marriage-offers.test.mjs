import test from 'node:test';
import assert from 'node:assert/strict';
import * as E from '../dist/engine.mjs';
import {PLAY_SETTINGS} from './balance-players.mjs';

const core = (options = {}) => E.fresh({...PLAY_SETTINGS, seed: 4242, ...options});
const reload = s => E.migrate(JSON.parse(JSON.stringify(s)));
const court = (s, houseId) => s.rivals.find(h => h.id === houseId);
const offer = (s, houseId, personId = 'ren') => E.marriageOffers(s, personId).offers.find(o => o.houseId === houseId);

test('the wedding review and the next actual year agree on available gold and succession for either house', () => {
  for (const houseId of ['cedar', 'reed']) {
    const s = core(), before = structuredClone(s), terms = offer(s, houseId, 'hana');
    const budget = E.treasuryForecast(s, {
      cost:terms.gold, rivalId:terms.houseId, truceUntil:terms.truceAfter
    });
    assert.deepEqual([budget.year, budget.afterPayment, budget.projected, budget.delta], [2, 40, 48, -20]);
    assert.deepEqual(s, before, 'Review is free, including the random sequence');
    assert.ok(E.acceptMarriage(s, 'hana', terms));
    assert.equal(s.gold, budget.afterPayment);
    assert.equal(E.successionForecast(s).heirId, terms.successorAfterId);
    assert.ok(E.endYear(s));
    assert.deepEqual([s.year, s.gold, s.heir], [budget.year, budget.projected, 'ren']);
  }
});

function rejected(s, id, terms, label) {
  const before = structuredClone(s);
  assert.equal(E.acceptMarriage(s, id, terms), false, label);
  assert.deepEqual(s, before, label);
}

test('opening a shortlist, inspecting a match and walking away are free and repeatable', () => {
  const s = core(), before = structuredClone(s);
  const first = E.marriageOffers(s, 'ren');
  assert.equal(first.reason, '');
  assert.deepEqual(first.offers.map(o => [o.houseId, o.name, o.age, o.role, o.trait]), [
    ['cedar', 'Aoi', 21, 'Commander', 'Ambitious'],
    ['reed', 'Natsu', 23, 'Diplomat', 'Thoughtful']
  ]);
  for (const o of first.offers) {
    const house = court(s, o.houseId);
    assert.equal(o.candidateId, house.candidate.id);
    assert.notEqual(o.name, house.heir.name);
    assert.notEqual(o.name, house.ruler.name);
    assert.equal(o.home, 'House Willow');
    assert.equal(o.heirReady, true);
    assert.equal(o.stance, 'Willing');
    assert.ok(o.wish.length > 0);
    assert.equal(o.allowed, true);
    assert.deepEqual([o.gold, o.court], [20, 1]);
    assert.equal(offer(s, o.houseId, 'hana').candidateId, o.candidateId);
  }
  assert.deepEqual(E.marriageOffers(s, 'ren'), first);
  assert.deepEqual(E.marriageOffers(reload(s), 'ren'), first);
  first.offers[0].name = 'Changed in the UI';
  assert.deepEqual(s, before);
  assert.equal(offer(s, 'cedar').name, 'Aoi');
});

for (const [houseId, before, after, until, added] of [['cedar', -30, -5, 4, 3], ['reed', 10, 35, 6, 0]]) {
  test(`Year 1 ${houseId} agreement moves the reviewed person and applies the quoted terms exactly once`, () => {
    const old = core(), terms = offer(old, houseId);
    const s = reload(old), h = court(s, houseId), ren = E.person(s, 'ren');
    const other = structuredClone(s.rivals.find(r => r.id !== houseId));
    const competing = offer(s, houseId, 'hana');
    assert.deepEqual([terms.relationBefore, terms.relationAfter, terms.peaceAfter, terms.peaceAdded], [before, after, until, added]);
    assert.equal(E.acceptMarriage(s, 'ren', {...terms}), true);
    assert.deepEqual([s.gold, s.court, s.rng, s.nextId], [40, 2, old.rng, old.nextId]);
    assert.deepEqual([h.relation, h.truceUntil, h.allianceUntil, h.candidate], [after, until, 0, null]);
    assert.deepEqual(h.heir, court(old, houseId).heir);
    assert.deepEqual(h.ruler, court(old, houseId).ruler);
    assert.deepEqual(court(s, other.id), other);
    assert.deepEqual([s.legacy.counters.marriage, s.legacy.counters.alliance], [1, 0]);
    assert.deepEqual([s.ruler, s.heir, E.successionReadiness(s).ready], ['hana', 'ren', true]);
    const partner = E.person(s, terms.candidateId);
    assert.equal(s.people.length, old.people.length + 1);
    for (const k of ['name', 'age', 'role', 'trait']) assert.equal(partner[k], terms[k]);
    assert.deepEqual([ren.spouse, partner.spouse, partner.originHouse], [partner.id, ren.id, houseId]);
    assert.deepEqual([partner.bonds.ren, ren.bonds[partner.id]], [45, 45]);
    assert.ok(ren.deeds.some(d => d.includes(partner.name)));
    assert.ok(partner.deeds.some(d => d.includes(ren.name)));
    assert.match(s.last, added ? /through Year 4/ : /peace is unchanged/);
    rejected(s, 'ren', terms, 'double submission');
    rejected(s, 'hana', competing, 'another member cannot take the same spouse');
    const imported = reload(s);
    assert.equal(court(imported, houseId).candidate, null);
    assert.equal(offer(imported, houseId, 'hana'), undefined);
    assert.equal(E.marry(imported, 'hana', houseId), false);
    assert.ok(offer(imported, other.id, 'hana'));
    assert.match(E.marriageOffers(imported, 'ren').reason, /already married/);
  });
}

test('longer treaties and alliances survive, peace counts only newly secured years, relations cap at 100', () => {
  for (const [changes, truce, peace, added] of [
    [{truceUntil: 20}, 20, 20, 0], [{truceUntil: 3}, 4, 4, 1],
    [{allianceUntil: 9}, 4, 9, 0], [{allianceUntil: 2}, 4, 4, 2],
    [{allied: true}, 4, 4, 0], [{alliance: true}, 4, 4, 0]
  ]) {
    const s = core(), h = court(s, 'cedar');
    Object.assign(h, changes, {relation: 95});
    const o = offer(s, 'cedar');
    assert.deepEqual([o.relationAfter, o.peaceAfter, o.peaceAdded], [100, peace, added]);
    assert.equal(o.permanentPeace, Boolean(changes.allied || changes.alliance));
    assert.equal(E.acceptMarriage(s, 'ren', o), true);
    assert.deepEqual([h.relation, h.truceUntil, h.allianceUntil], [100, truce, changes.allianceUntil || 0]);
    assert.deepEqual([h.allied, h.alliance], [changes.allied, changes.alliance]);
  }
});

test('insufficient gold or court time retains disabled terms and never charges a partial price', () => {
  for (const [key, low, enough] of [['gold', 19, 20], ['court', 0, 1]]) {
    const s = core(), quote = offer(s, 'cedar');
    s[key] = low;
    const blocked = E.marriageOffers(s, 'ren');
    assert.equal(blocked.offers.length, 2);
    assert.ok(blocked.offers.every(o => !o.allowed && o.reason.includes(key)));
    assert.ok(blocked.reason.includes(key));
    rejected(s, 'ren', quote, key);
    assert.equal(E.marry(s, 'ren'), false);
    s[key] = enough;
    rejected(s, 'ren', blocked.offers[0], 'a disabled quote must be reviewed anew');
    assert.equal(E.acceptMarriage(s, 'ren', offer(s, 'cedar')), true);
    assert.equal(s[key], 0);
  }
});

test('an unavailable, unwilling or related adult drops out, including after a late refusal', () => {
  for (const [label, change] of Object.entries({
    'own refusal': (s, p) => p.willing = false,
    'active grievance': (s, p) => p.resentment = 70,
    'minor': (s, p) => p.age = 17,
    'death': (s, p) => p.role = 'Deceased',
    'revolt': (s, p) => p.role = 'Rebel',
    'exile': (s, p) => p.exiled = true,
    'guest': (s, p) => p.awayUntil = s.year,
    'expedition': (s, p) => s.expedition = {party: [p.id]},
    'married': (s, p) => p.spouse = 'hana',
    'reverse spouse link': s => E.person(s, 'hana').spouse = 'ren',
    'candidate refusal': (s, p, c) => c.willing = false,
    'candidate marriage': (s, p, c) => c.spouse = 'another',
    'candidate age': (s, p, c) => c.age = 16,
    'candidate death': (s, p, c) => c.role = 'Deceased',
    'candidate away': (s, p, c) => c.awayUntil = s.year,
    'candidate departed': s => court(s, 'cedar').candidate = null,
    'rival heir': (s, p, c) => court(s, 'cedar').heir.name = c.name,
    'own origin': (s, p) => p.originHouse = 'cedar',
    'other parent': (s, p, c) => p.otherParent = c.id,
    'adoptive parent': (s, p, c) => {p.adopted = true; c.parent = p.parent;},
    'candidate child': (s, p, c) => c.otherParent = p.id,
    'common grandparent': (s, p, c) => {E.person(s,'hana').otherParent = 'ancestor'; c.parent = 'aki'; E.person(s,'aki').parent = 'ancestor';},
    'other parent’s house': (s, p) => {p.otherParent = 'aki'; E.person(s,'aki').originHouse = 'cedar';},
    'campaign ended': s => s.campaign.ended = true,
    'ruler in exile': s => E.ruler(s).exiled = true,
    'rival ruler died': s => court(s, 'cedar').ruler.role = 'Deceased',
    'rival removed': s => s.rivals.shift()
  })) {
    const s = core(), quote = offer(s, 'cedar');
    change(s, E.person(s,'ren'), court(s, 'cedar').candidate);
    assert.equal(offer(s, 'cedar'), undefined, label);
    rejected(s, 'ren', quote, label);
    assert.equal(E.marry(s, 'ren', 'cedar'), false, label);
  }
});

test('empty shortlists explain why and a refusal remains in force on reload', () => {
  const s = core();
  assert.match(E.marriageOffers(s, 'aki').reason, /18/);
  assert.match(E.marriageOffers(s, 'unknown').reason, /living member/);
  court(s, 'reed').candidate.willing = false;
  court(s, 'cedar').candidate = null;
  const before = structuredClone(s), result = E.marriageOffers(s, 'ren');
  assert.deepEqual(result.offers, []);
  assert.match(result.reason, /Cedar.*no candidate/);
  assert.match(result.reason, /Natsu.*declined/);
  assert.deepEqual(E.marriageOffers(reload(s), 'ren'), result);
  assert.deepEqual(s, before);
});

test('tampered or stale terms never transfer a different person, role, treaty or price', () => {
  const s = core(), quote = offer(s, 'cedar');
  rejected(s, 'ren', null);
  rejected(s, 'ren', {});
  for (const change of [{gold: 0}, {court: 0}, {role: 'Ruler'}, {houseId: 'reed'}, {peaceAdded: 9},
    {name: 'Kaede'}, {candidateId: 'other'}, {relationAfter: 100}]) {
    rejected(s, 'ren', {...quote, ...change});
  }
  rejected(s, 'hana', quote, 'different recipient');
  for (const change of [
    t => t.year++, t => t.heir = null, t => t.ruler = 'aki', t => E.person(t,'ren').role = 'Commander',
    t => t.rivals[0].candidate.age++, t => t.rivals[0].candidate.id += '2', t => t.rivals[0].relation++,
    t => t.rivals[0].truceUntil++, t => t.rivals[0].allianceUntil++, t => t.rivals[0].ruler.name = 'Kaede'
  ]) {
    const t = structuredClone(s);
    change(t);
    rejected(t, 'ren', quote, String(change));
  }
});

test('if the heir becomes unavailable, review the revised succession risk before agreeing', () => {
  const s = core(), before = offer(s, 'cedar', 'hana');
  E.person(s, s.heir).awayUntil = s.year;
  assert.equal(offer(s, 'cedar', 'hana').heirReady, false);
  rejected(s, 'hana', before);
  assert.equal(E.marry(s, 'hana', 'cedar'), true);
  assert.equal(E.ruler(s).spouse, before.candidateId);
  assert.equal(s.heir, 'ren');
});

test('fresh agreement is needed when the remaining budget or a visible promise changes', () => {
  const s = core(), before = offer(s, 'cedar');
  assert.deepEqual([before.openingGold, before.openingCourt, before.promiseType, before.promiseDue], [60, 3, null, null]);
  for (const changes of [{gold: 25}, {court: 2}]) {
    const changed = {...structuredClone(s), ...changes};
    assert.ok(offer(changed, 'cedar').allowed);
    rejected(changed, 'ren', before);
  }
  const ren = E.person(s, 'ren');
  ren.promise = {type:'command', due:4, fulfilled:false, broken:false};
  rejected(s, 'ren', before);
  const pledged = offer(s, 'cedar');
  assert.deepEqual([pledged.promiseType, pledged.promiseDue], ['command', 4]);
  for (const change of [{type:'estate'}, {due:5}, {fulfilled:true}, {broken:true}]) {
    const changed = structuredClone(s);
    Object.assign(E.person(changed, 'ren').promise, change);
    rejected(changed, 'ren', pledged);
  }
});

test('both today’s and the projected automatic successor must still match the review', () => {
  const s = core();
  s.heir = null;
  E.person(s, 'ren').parent = null;
  const before = structuredClone(s), terms = offer(s, 'cedar', 'hana');
  assert.deepEqual(s, before);
  assert.deepEqual([terms.successorId, terms.successorReady, terms.successorAutomatic], ['ren', true, true]);
  assert.deepEqual([terms.successorAfterId, terms.successorAfterReady, terms.successorAfterAutomatic], [terms.candidateId, true, true]);
  const absent = structuredClone(s);
  E.person(absent, 'ren').awayUntil = s.year;
  assert.equal(offer(absent, 'cedar', 'hana').successorAfterId, terms.successorAfterId);
  rejected(absent, 'hana', terms, 'only the current successor changed');
  const older = structuredClone(s);
  E.person(older, 'ren').age = 22;
  assert.equal(offer(older, 'cedar', 'hana').successorId, terms.successorId);
  rejected(older, 'hana', terms, 'only the projected successor changed');
  assert.equal(E.acceptMarriage(s, 'hana', terms), true);
  assert.equal(E.successionForecast(s).heirId, terms.successorAfterId);
  assert.equal(s.heir, null, 'a wedding never designates an heir');
  const manual = offer(core({autoHeir:false}), 'cedar', 'hana');
  assert.deepEqual([manual.successorId, manual.successorAfterId, manual.successorAfterReady], [null, null, false]);
});

test('people age once and rival succession leaves the same willing non-heir in place', () => {
  const s = core(), h = court(s, 'reed'), before = offer(s, 'reed'), heir = h.heir.name;
  h.ruler.age = s.settings.lifespan - 1;
  assert.equal(E.endYear(s), true);
  assert.equal(h.ruler.name, heir);
  assert.equal(h.candidate.id, before.candidateId);
  assert.equal(h.candidate.age, before.age + 1);
  rejected(s, 'ren', before);
  const current = offer(reload(s), 'reed');
  assert.equal(E.acceptMarriage(s, 'ren', current), true);
  assert.equal(E.person(s, current.candidateId).age, before.age + 1);
  const old = court(s, 'cedar').candidate;
  old.age = s.settings.lifespan - 1;
  s.event = null;
  E.endYear(s);
  assert.equal(E.person(s, current.candidateId).age, before.age + 2);
  assert.notEqual(h.candidate.id, current.candidateId);
  assert.notEqual(h.candidate.name, current.name);
  assert.notEqual(court(s, 'cedar').candidate.id, old.id);
});

test('succession, birth, bereavement and remarriage preserve both parents and the previous union', () => {
  const s = core(), first = offer(s, 'cedar');
  assert.equal(E.acceptMarriage(s, 'ren', first), true);
  assert.equal(E.succeed(s), true);
  assert.equal(s.ruler, 'ren');
  assert.equal(E.birth(s), true);
  const child = s.people.at(-1);
  assert.deepEqual([child.parent, child.otherParent], ['ren', first.candidateId]);
  assert.equal(E.resolveDeath(s, first.candidateId, 'age'), true);
  s.court = 3;
  const widower = reload(s), next = offer(widower, 'reed');
  assert.equal(E.acceptMarriage(widower, 'ren', next), true);
  const saved = reload(widower), ren = E.person(saved,'ren'), late = E.person(saved,first.candidateId);
  assert.ok(ren.deeds.some(d => d.includes(first.name)));
  assert.ok(ren.deeds.some(d => d.includes(next.name)));
  assert.deepEqual([ren.spouse, late.role, late.spouse], [next.candidateId, 'Deceased', 'ren']);
  assert.equal(E.person(saved, child.id).otherParent, late.id);
  assert.equal(saved.legacy.counters.marriage, 2);
});

test('a surviving incoming spouse stays in Willow and cannot marry back into their own close family', () => {
  const s = core(), first = offer(s, 'cedar');
  assert.equal(E.acceptMarriage(s, 'ren', first), true);
  assert.equal(E.resolveDeath(s, 'ren', 'age'), true);
  assert.equal(E.endYear(s), true);
  const t = reload(s);
  assert.ok(court(t, 'cedar').candidate);
  assert.equal(offer(t, 'cedar', first.candidateId), undefined);
  assert.equal(E.marry(t, first.candidateId, 'reed'), true);
  const survivor = E.person(t, first.candidateId);
  assert.equal(survivor.originHouse, 'cedar');
  assert.equal(E.person(t, survivor.spouse).name, 'Natsu');
  assert.equal(E.person(t, 'ren').spouse, first.candidateId);
});

test('older Core imports keep existing names, IDs, spouses, map and randomness', () => {
  const old = core();
  for (const h of old.rivals) delete h.candidate;
  E.person(old, 'ren').name = 'Aoi';
  E.person(old, 'ren').spouse = 'match-cedar-1';
  old.people.push({...structuredClone(E.person(old, 'aki')), id: 'match-cedar-1', name: 'Natsu', age: 21,
    parent: null, role: 'Diplomat', spouse: 'ren', originHouse: 'reed', marriedInto: true});
  const before = structuredClone(old), s = reload(old);
  assert.deepEqual(old, before);
  assert.deepEqual(s.people, old.people);
  assert.deepEqual(s.map, old.map);
  assert.deepEqual([s.nextId, s.rng], [old.nextId, old.rng]);
  assert.equal(E.marriageOffers(s, 'ren').offers.length, 0);
  const current = E.marriageOffers(s, 'hana');
  assert.equal(current.offers.length, 2);
  for (const o of current.offers) {
    assert.ok(!old.people.some(p => p.name === o.name || p.id === o.candidateId));
  }
  assert.deepEqual(E.marriageOffers(reload(old), 'hana'), current);
  assert.deepEqual(E.marriageOffers(reload(s), 'hana'), current);
});

test('invalid imported candidates are rejected before they can enter the family', () => {
  for (const damage of [{age: -1}, {age: 'adult'}, {name: ''}, {id: 'ren'}, {id: 'match-reed-1'}, {willing: 'yes'}]) {
    const s = core();
    Object.assign(court(s, 'cedar').candidate, damage);
    assert.throws(() => E.migrate(s), /marriage candidate/);
  }
  const duplicate = core();
  duplicate.people.push({...structuredClone(E.person(duplicate,'aki')), id: court(duplicate,'cedar').candidate.id});
  assert.throws(() => E.migrate(duplicate), /marriage candidate/);
});

test('Classic keeps its original seeded one-click spouse and does not expose Core offers', () => {
  const s = E.fresh({seed: 4242}), before = structuredClone(s);
  assert.equal(E.marriageOffers(s, 'ren').offers.length, 0);
  rejected(s, 'ren', offer(core(), 'cedar'));
  assert.deepEqual(s, before);
  assert.equal(E.marry(s, 'ren', 'cedar'), true);
  const partner = E.person(s, E.person(s, 'ren').spouse);
  assert.deepEqual([partner.id, partner.name, partner.age, partner.role], ['spouse-11', 'Nori', 20, 'Diplomat']);
  assert.deepEqual([s.gold, s.court, s.rng, s.nextId], [40, 2, 2807098175, 11]);
  assert.ok(reload(s).rivals.every(h => !Object.hasOwn(h, 'candidate')));
});
