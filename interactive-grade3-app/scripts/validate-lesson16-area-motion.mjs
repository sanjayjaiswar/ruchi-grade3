import assert from 'node:assert/strict';
import fs from 'node:fs';
import { AREA_MOTION } from '../src/app/pages/iready-interactive/iready-area-motion.data.ts';

const dir='src/app/pages/iready-interactive/';
const read=f=>JSON.parse(fs.readFileSync(dir+f,'utf8'));
const problems=read('iready-volume1-problems.evidence.json').problems.filter(p=>p.lesson===16);
const pages=read('iready-volume1-page-inventory.json').pages.filter(p=>p.lesson===16 && p.session);
const sessions=read('iready-interactive.volume1-sessions.json').sessions.filter(s=>s.lesson===16);
assert.deepEqual(sessions.map(s=>s.session),[1,2,3,4]);
assert.equal(problems.length,10);
assert.equal(pages.length,20);
const targets=[10,15,21,18,24,14,16,14,20,8];
function rectangles(map) {
  assert(map.every(row=>row.length===map[0].length && /^[ABC.]+$/.test(row)));
  const flat=map.flatMap((line,y)=>[...line].map((id,x)=>({id,x,y})));
  return [...new Set(flat.map(c=>c.id).filter(c=>c!=='.'))].map(id=>{
    const cells=flat.filter(c=>c.id===id);
    const xs=cells.map(c=>c.x), ys=cells.map(c=>c.y);
    assert.equal(cells.length, (Math.max(...xs)-Math.min(...xs)+1)*(Math.max(...ys)-Math.min(...ys)+1));
    return cells.length;
  });
}
for(const [i,p] of problems.entries()){
  const lesson=AREA_MOTION[p.key.replace('v1-u3-l16-','')];
  assert(lesson);
  assert.equal(new Set(lesson.options).size,3);
  const [a,b]=p.printedPages.split('–').map(Number);
  assert(pages.some(x=>x.printedPage===a && x.session===p.session));
  assert(pages.some(x=>x.printedPage===b && x.session===p.session));
  assert.equal(b-a,1);assert.equal(lesson.cues.length,2);
  const parts=rectangles(lesson.map), total=parts.reduce((s,p)=>s+p,0);
  const answer=lesson.mode==='missing'?parts[1]:total;
  if(lesson.mode==='missing') assert.deepEqual([total,parts[0],parts[1]],[23,15,8]);
  if(lesson.mode==='whole') assert.equal(total,lesson.map.length*lesson.map[0].length);
  if(lesson.alternate){
    assert.deepEqual(lesson.map.map(s=>s.replace(/[ABC]/g,'X')),lesson.alternate.map(s=>s.replace(/[ABC]/g,'X')));
    assert.notDeepEqual(parts,rectangles(lesson.alternate));
  }
  assert.equal(answer,targets[i]);assert(lesson.options.includes(answer));
}
assert.equal(Object.keys(AREA_MOTION).length,problems.length);
console.log('Verified 4 workbook sessions, 10 activity mappings, 20 worktext pages, all areas and both alternate partitions.');
