import { build } from 'esbuild';
import assert from 'node:assert/strict';
const output = await build({stdin:{contents:`
export { VISUAL_LABS } from './src/app/pages/iready-interactive/iready-visual-lab.data';
export { AREA_ACTIVITIES, AREA_PAGE_SUPPORT } from './src/app/pages/iready-interactive/iready-area-lab.data';
export { IREADY_VOLUME1_SOURCE_PROBLEMS, lessonHasCompleteSourceProblemCoverage } from './src/app/pages/iready-interactive/iready-volume1-problems';
export { IREADY_VOLUME_TWO_ACTIVITIES, IREADY_VOLUME_TWO_SESSIONS, v2HasExactActivityVisual, v2VisualForSession } from './src/app/pages/iready-interactive/iready-volume2';
export { GRADE3_CMC_UNITS } from './src/app/pages/syllabus-books/syllabus-books.data';
`,resolveDir:process.cwd()},bundle:true,format:'esm',platform:'node',write:false,logLevel:'silent'});
const d = await import('data:text/javascript;base64,'+Buffer.from(output.outputFiles[0].text).toString('base64'));
const lessons=d.GRADE3_CMC_UNITS.flatMap(u=>u.lessons);
assert.equal(lessons.length,33);
for(const l of lessons) {
  if(l.number===15) {
    assert.equal(Object.keys(d.AREA_PAGE_SUPPORT).length,20);
    continue;
  }
  const lab=d.VISUAL_LABS[l.number];
  assert(lab?.title && lab.why && lab.visuals.length && lab.visuals.some(x=>x.kind!=='equations'),'missing lab '+l.number);
  for(let x=3;x<8;x++) {
    const p=lab.practice(x);
    assert(p.answer.length && p.hint && p.why,'missing practice '+l.number);
  }
  if(l.number<20) assert(d.lessonHasCompleteSourceProblemCoverage(l.number),'missing V1 coverage '+l.number);
}
const v1=d.IREADY_VOLUME1_SOURCE_PROBLEMS;
const v2=d.IREADY_VOLUME_TWO_ACTIVITIES;
assert.equal(new Set(v1.map(x=>x.key)).size,v1.length);
assert.equal(new Set(v2.map(x=>x.key)).size,236);
let v1pages=0;
for(const act of v1){
  assert(act.solvedVisual?.sections.length,act.key);
  const [start,end=start]=act.printedPages.match(/\d+/g).map(Number);
  for(let p=start;p<=end;p++){
    if(act.lesson===15) assert(d.AREA_PAGE_SUPPORT[p],`area page ${p}`);
    else assert(d.VISUAL_LABS[act.lesson].practice(3+(p+act.session)%5).answer,act.key);
    v1pages++;
  }
}
for(const session of d.IREADY_VOLUME_TWO_SESSIONS){
  const activities=v2.filter(a=>a.lesson===session.lesson&&a.session===session.session);
  assert(activities.length);
  if(activities.some(a=>!d.v2HasExactActivityVisual(a))) assert(d.v2VisualForSession(session,true).sections.length);
  for(const a of activities) assert(d.VISUAL_LABS[a.lesson].practice(3+(a.printedPage+a.session)%5).answer,a.key);
}
console.log(JSON.stringify({lessons:lessons.length,sessions:lessons.reduce((a,l)=>a+l.sessions,0),vol1Activities:v1.length,vol1PageChoices:v1pages,vol2ActivityPages:v2.length,vol2Exact:v2.filter(d.v2HasExactActivityVisual).length}));
