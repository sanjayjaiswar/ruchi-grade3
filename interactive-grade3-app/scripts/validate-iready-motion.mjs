import assert from 'node:assert/strict';
import { build } from 'esbuild';
const r = await build({stdin:{contents:`
  export { lessonMotion } from './src/app/pages/iready-interactive/iready-motion-scenes';
  export { AREA_ACTIVITIES, AREA_PAGE_SUPPORT } from './src/app/pages/iready-interactive/iready-area-lab.data';
  export { AREA_MOTION } from './src/app/pages/iready-interactive/iready-area-motion.data';
  export { IREADY_VOLUME1_SOURCE_PROBLEMS } from './src/app/pages/iready-interactive/iready-volume1-problems';
  export { IREADY_VOLUME_TWO_ACTIVITIES } from './src/app/pages/iready-interactive/iready-volume2';
`,resolveDir:process.cwd()},bundle:true,format:'esm',platform:'node',write:false});
const d=await import('data:text/javascript;base64,'+Buffer.from(r.outputFiles[0].text).toString('base64'));
const v1=d.IREADY_VOLUME1_SOURCE_PROBLEMS, v2=d.IREADY_VOLUME_TWO_ACTIVITIES;
const jobs=[...v1.map(a=>({...a,pages:a.printedPages.match(/\d+/g).map(Number)})),...v2.map(a=>({...a,pages:[a.printedPage]}))];
const sessionKeys=new Set(),lessonKeys=new Set();
let count=0;const recipeTitles=new Set();
for(const a of jobs) {
  const [start,end=start]=a.pages;sessionKeys.add(a.lesson+':'+a.session);lessonKeys.add(a.lesson);
  for(let page=start;page<=end;page++) {
    count++;
    if(a.lesson===15) { assert(d.AREA_ACTIVITIES[a.key]&&d.AREA_PAGE_SUPPORT[page],a.key);continue; }
    if(a.lesson===16) { assert(d.AREA_MOTION[a.key.replace('v1-u3-l16-','')],a.key);continue; }
    const m=d.lessonMotion(a.lesson,a.session,page);
    const k=a.key+' p.'+page;
    assert(m,k);
    assert.equal(m.captions.length,4,k);assert.equal(m.equations.length,3,k);
    assert(m.prompt&&m.answer&&m.alternatives.filter(x=>x!==m.answer).length>=2,k);
    assert(m.marks.some(x=>x.at===0)&&m.marks.some(x=>x.at>0),k);
    assert.equal(new Set(m.marks.map(x=>x.key)).size,m.marks.length,k);
    for (const x of m.marks) {
      assert(x.x>=0&&x.x<=480&&x.y>=0&&x.y<=224,k+':'+x.key);
      assert(x.at>=0&&x.at<=3,k);
      if(x.kind==='rect')assert(x.x+x.w<=480&&x.y+x.h<=224,k+':'+x.key);
      if(x.until!==undefined)assert(x.until>=x.at&&x.until<=3,k);
    }
    recipeTitles.add(m.title);
  }
}
assert.equal(jobs.length,476);
assert.equal(lessonKeys.size,33);
assert.equal(sessionKeys.size,129);
for(const [l,s,p,answer] of [[1,2,12,'350'],[3,3,64,'65'],[9,1,213,'200'],[22,1,499,'='],[23,4,527,'2/1'],[32,3,745,'22'],[32,4,751,'14']]) {
  const m=d.lessonMotion(l,s,p);
  assert.equal(m.answer,answer,`L${l} S${s} p${p}`);
}
console.log(JSON.stringify({lessons:lessonKeys.size,sessions:sessionKeys.size,sidebarActivities:jobs.length,activityPageCombinations:count,originalModelTitles:recipeTitles.size}));
