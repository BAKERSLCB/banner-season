// Rendering is read-only. Confirmation uses the exact quote saved by the dialog,
// never terms parsed from markup or substituted by a later preview.
import {person} from './engine.mjs';
import {treasuryOfferLine} from './treasury.mjs';

const signed = n => n > 0 ? `+${n}` : String(n).replace('-', '−');

function peaceLine(offer) {
  if (offer.permanentPeace) return 'No extra peace · already permanent';
  const years = offer.peaceAdded;
  const gain = years ? `+${years} ${years === 1 ? 'year' : 'years'} of peace` : 'No extra peace';
  return `${gain} · through Year ${offer.peaceAfter}`;
}

function candidateCard(offer, review, {esc, portrait}) {
  const details = `
    <span class="match-identity">
      ${portrait(offer)}
      <span><strong>${esc(offer.name)}, ${esc(offer.age)}</strong> · ${esc(offer.houseName)}
        <span class="match-job">${esc(offer.trait)} ${esc(offer.role)} · ${esc(offer.stance)}</span>
      </span>
      ${review ? '' : '<span class="match-arrow" aria-hidden="true">›</span>'}
    </span>
    <span class="match-wish">“${esc(offer.wish)}”</span>
    <span class="match-effect">
      <span>Relations ${esc(signed(offer.relationBefore))} → ${esc(signed(offer.relationAfter))}</span>
      <strong>${esc(peaceLine(offer))}</strong>
    </span>`;
  const style = `class="match-card" data-house="${esc(offer.houseId)}"`;
  return review ? `<div ${style}>${details}</div>`
    : `<button ${style} data-action="reviewMatch" data-id="${esc(offer.candidateId)}">${details}</button>`;
}

function heirLine(s, offer, esc, review = false) {
  const outcome = offer.successorReady
    ? `${person(s, offer.successorId).name} can inherit today.`
    : `${offer.successorReason} The dynasty would end if the ruler died today.`;
  const change = review && offer.successorAfterAutomatic && offer.successorAfterId === offer.candidateId
    ? ` After the wedding, ${offer.name} would be the automatic heir.` : '';
  const promise = offer.promiseType ? ` The ${offer.promiseType} promise is still due in Year ${offer.promiseDue}.` : '';
  return `<p class="match-heir${offer.successorReady ? '' : ' at-risk'}">${esc(outcome + change + promise)}</p>`;
}

export function marriageTreasury(s, offer) {
  return treasuryOfferLine(s, {cost:offer.gold, rivalId:offer.houseId, truceUntil:offer.truceAfter});
}

function costLine(offer) {
  return `${offer.gold} gold · ${offer.court} court decision${offer.court === 1 ? '' : 's'}`;
}

export function marriageSheet(s, {id, adults, offers, reason, offer, treasury}, ui) {
  const {esc, button} = ui, p = person(s, id);
  const wait = button('Wait for free', 'waitMarriage');
  const warning = message => message ? `<p class="match-warning">${esc(message)}</p>` : '';
  if (offer) {
    return `<div class="match-sheet">
      ${candidateCard(offer, true, ui)}
      <p>${esc(offer.name)} joins ${esc(offer.home)} as a ${esc(offer.role.toLowerCase())}. ${esc(p.name)} stays in the household. This marriage creates no alliance.</p>
      ${heirLine(s, offer, esc, true)}
      <div class="match-price"><strong>${esc(costLine(offer))}</strong><span>${esc(treasury)}</span></div>
      ${warning(offer.allowed ? '' : offer.reason)}
      <div class="match-actions">
        ${button('Agree', 'confirmMarriage', '', {primary:true, disabled:!offer.allowed, reason:offer.reason})}
        ${button('Back', 'backToMatches')}
        ${wait}
      </div>
    </div>`;
  }
  const picker = adults?.length ? `<label class="match-picker">Find a match for
    <select id="match-person">${adults.map(a => `<option value="${esc(a.id)}" ${a.id === id ? 'selected' : ''}>${esc(a.name)}, ${esc(a.age)}</option>`).join('')}</select>
  </label>` : '';
  const first = offers[0];
  return `<div class="match-sheet">
    ${picker}
    ${first ? `<p class="match-terms"><strong>${esc(costLine(first))}</strong> · Joins ${esc(first.home)}</p>` : ''}
    ${offers.map(o => candidateCard(o, false, ui)).join('')}
    ${warning(reason)}
    ${first ? heirLine(s, first, esc) : ''}
    ${wait}
  </div>`;
}
