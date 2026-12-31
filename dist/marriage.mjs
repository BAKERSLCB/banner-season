import {clamp, normalizePerson, person} from './core.mjs';
import {isCore} from './rules.mjs';

// These adults are free to move to Willow. Each rival's heir stays at home.
const COURTS = {
  cedar: {
    names: ['Aoi', 'Akane', 'Daichi', 'Risa', 'Mio'], age: 21, role: 'Commander', trait: 'Ambitious',
    wish: 'I want to lead a banner.', ambition: 'Lead an army',
    attrs: {leadership: 4, martial: 4, stewardship: 2, diplomacy: 2}
  },
  reed: {
    names: ['Natsu', 'Saki', 'Yuna', 'Shin', 'Maki'], age: 23, role: 'Diplomat', trait: 'Thoughtful',
    wish: 'I want to keep our houses at peace.', ambition: 'Keep peace between our houses',
    attrs: {leadership: 3, martial: 2, stewardship: 3, diplomacy: 4}
  }
};

function newCandidate(s, house) {
  const {names, age, role} = COURTS[house.id];
  const known = [...s.people, ...s.rivals.flatMap(h => [h.ruler, h.heir, h.candidate]).filter(Boolean)];
  const taken = new Set(known.map(p => p.name));
  let number = s.year;
  while (known.some(p => p.id === `match-${house.id}-${number}`)) number++;
  let name = names.find(n => !taken.has(n));
  for (let i = 2; !name; i++) if (!taken.has(`${names[0]} ${i}`)) name = `${names[0]} ${i}`;
  return {id: `match-${house.id}-${number}`, name, age, role, willing: true};
}

function validCandidate(c, house) {
  return c && typeof c.id === 'string' && c.id.startsWith(`match-${house.id}-`)
    && typeof c.name === 'string' && c.name.trim() && Number.isInteger(c.age) && c.age >= 0 && c.age <= 10000
    && typeof c.willing === 'boolean' && typeof c.role === 'string'
    && [c.parent, c.otherParent, c.spouse].every(id => id == null || typeof id === 'string');
}

// Only creation, migration and the annual turn introduce new people. An explicit
// vacancy belongs to this save and stays vacant until the next annual turn.
export function ensureMarriageCandidates(s) {
  if (!isCore(s)) return;
  const ids = new Set(s.people.map(p => p.id));
  for (const house of s.rivals) {
    if (!Object.hasOwn(COURTS, house.id)) continue;
    if (!Object.hasOwn(house, 'candidate')) house.candidate = newCandidate(s, house);
    const c = house.candidate;
    if (c === null) continue;
    if (!validCandidate(c, house) || ids.has(c.id)) {
      throw new Error('Saved marriage candidate is invalid.');
    }
    ids.add(c.id);
  }
}

export function ageMarriageCandidates(s) {
  if (!isCore(s)) return;
  for (const house of s.rivals) {
    if (!Object.hasOwn(COURTS, house.id)) continue;
    const c = house.candidate;
    if (!c || c.role === 'Deceased' || c.spouse || c.age + 1 >= s.settings.lifespan) house.candidate = newCandidate(s, house);
    else c.age++;
  }
}

// Parents and grandparents include both recorded lines, even after adoption,
// death or remarriage. Unrecorded ancestors stay unknown.
function closeFamily(s, p) {
  const ids = new Set([p.id]);
  for (const parentId of [p.parent, p.otherParent]) {
    if (!parentId) continue;
    ids.add(parentId);
    const parent = person(s, parentId);
    if (parent?.parent) ids.add(parent.parent);
    if (parent?.otherParent) ids.add(parent.otherParent);
  }
  return ids;
}

export function marriageObstacle(s, p, house) {
  if (p.willing === false) return `${p.name} has declined marriage.`;
  // The same threshold at which a relative can bring a claim to court.
  if (p.id !== s.ruler && p.resentment >= 70) return `${p.name} wants their grievance settled before marrying.`;
  if (s.people.some(q => q.spouse === p.id && q.role !== 'Deceased')) return `${p.name} is already married.`;
  if (!house?.ruler || !house.heir || house.ruler.role === 'Deceased' || !Object.hasOwn(COURTS, house.id)
      || s.rivals.filter(h => h.id === house.id).length !== 1) {
    return 'There is no neighbouring court available to agree to this match.';
  }
  const c = house.candidate;
  if (!validCandidate(c, house)) return `${house.name} has no candidate at present.`;
  if (!c.willing) return `${c.name} has declined the match.`;
  if (c.age < 18 || c.age >= s.settings.lifespan || c.role !== COURTS[house.id].role || c.exiled || c.spouse || c.awayUntil >= s.year
      || [house.ruler, house.heir, ...s.people].some(q => q.id === c.id || q.name === c.name || q.spouse === c.id)) {
    return `${c.name} is unavailable for marriage.`;
  }
  const relatives = closeFamily(s, p), kin = closeFamily(s, c);
  if ([...relatives].some(id => kin.has(id) || person(s, id)?.originHouse === house.id)) {
    return `${p.name} has close family in ${house.name}.`;
  }
  return '';
}

export function marriageTreaty(s, house) {
  return {relationAfter: clamp(house.relation + 25, -100, 100), truceAfter: Math.max(house.truceUntil || 0, s.year + 3)};
}

// A quote contains only values. Keep treaty dates separate from effective
// peace so that signing never turns an existing alliance into a longer truce.
export function marriageTerms(s, p, house, info, {heirReady, current, after}) {
  const c = house.candidate, {trait, wish} = COURTS[house.id];
  const promise = p.promise && !p.promise.fulfilled && !p.promise.broken ? p.promise : null;
  const allianceUntil = house.allianceUntil || 0;
  const permanentPeace = house.allied === true || house.alliance === true;
  const peaceBefore = Math.max(house.truceUntil, allianceUntil);
  const {relationAfter, truceAfter} = marriageTreaty(s, house);
  const peaceAfter = Math.max(truceAfter, allianceUntil);
  return {
    year: s.year, rulerId: s.ruler, heirId: s.heir, heirReady, personId: p.id, personName: p.name, previousSpouseId: p.spouse,
    successorId: current.heirId, successorReady: current.ready, successorAutomatic: current.automatic, successorReason: current.reason,
    successorAfterId: after.heirId, successorAfterReady: after.ready, successorAfterAutomatic: after.automatic,
    openingGold: s.gold, openingCourt: s.court, promiseType: promise?.type ?? null, promiseDue: promise?.due ?? null,
    personAge: p.age, personRole: p.role, stance: 'Willing', home: 'House Willow',
    houseId: house.id, houseName: house.name, houseRuler: house.ruler.name, houseHeir: house.heir.name,
    candidateId: c.id, name: c.name, age: c.age, role: c.role, trait, wish,
    court: info.cost.court, gold: info.cost.gold, allowed: info.allowed, reason: info.allowed ? '' : info.reason,
    relationBefore: house.relation, relationAfter,
    truceBefore: house.truceUntil, truceAfter, allianceUntil, permanentPeace, peaceBefore, peaceAfter,
    peaceAdded: permanentPeace ? 0 : peaceAfter - Math.max(s.year, peaceBefore)
  };
}

export function joinHousehold(house, p) {
  const {id, name, age, role, parent, otherParent} = house.candidate;
  const {trait, ambition, attrs} = COURTS[house.id];
  house.candidate = null;
  return normalizePerson({id, name, age, role, trait, ambition, attrs, spouse: p.id, marriedInto: true,
    originHouse: house.id, parent: parent ?? null, otherParent: otherParent ?? null});
}
