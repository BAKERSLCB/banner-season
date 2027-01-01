import assert from 'node:assert/strict';
import * as E from '../dist/engine.mjs';

export function departingGovernor(autoHeir) {
  const s=E.fresh({rules:'classic',fog:false,autoHeir});
  s.enemies=[];
  for(const tile of s.map){tile.terrain='plain';tile.road=true;}
  s.cities.find(c=>c.id==='rivergate').owner='you';
  E.ruler(s).age=s.settings.lifespan-1;
  if(!autoHeir)assert.ok(E.chooseHeir(s,'ren'));
  assert.ok(E.issueGovernor(s,'ren','rivergate',{budget:10}));
  return s;
}

export function exposedBanner({heir, leader='hana', hp=1, ...settings}={}) {
  const s=E.fresh({rules:'core',fog:false,...settings});
  if(heir&&s.heir!==heir)assert.equal(E.chooseHeir(s,heir),true);
  if(leader!=='hana')assert.equal(E.recruitArmy(s,leader,'willow-home'),true);
  Object.assign(E.activeArmy(s),{x:2,y:8,hp,retreatAt:0});
  for(const tile of s.map)if([2,3].includes(tile.x)&&tile.y===8)tile.terrain='plain';
  s.enemies=[{id:'raiders',name:'Raiders',faction:'bandits',x:3,y:8,hp:100,ap:2,troops:{spear:34,bow:33,horse:33},veteran:0}];
  return s;
}
