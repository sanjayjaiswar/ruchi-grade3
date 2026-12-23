const assert=require('node:assert/strict');
const fs=require('node:fs');
const ts=require('typescript');
const base='../src/app/pages/iready-interactive/';
require.extensions['.ts']=(m,p)=>m._compile(ts.transpileModule(fs.readFileSync(p,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022,resolveJsonModule:true,esModuleInterop:true}}).outputText,p);
const {COURSE_PLANS}=require(base+'iready-course-plans.ts');
const {courseModel}=require(base+'iready-course-geometry.ts');
const expected=[...require(base+'iready-volume1-page-inventory.json').sessions,...require(base+'iready-interactive.volume2-sessions.json').sessions].filter(r=>r.lesson!==18);
const key=p=>p.lesson+':'+p.session;
assert.deepEqual(COURSE_PLANS.map(key).sort(),expected.map(key).sort());
assert.equal(new Set(COURSE_PLANS.map(p=>p.title)).size,124);
const labControls=new Set();
for(const p of COURSE_PLANS){
  const m=p.model;
  assert(p.title&&p.cue&&p.challenge&&p.hint&&p.teach.length===3&&p.teach.every(x=>x.length>15),key(p));
  labControls.add(m.kind+':'+m.variant);
  assert(m.values.every(Number.isFinite),key(p));
  if(m.kind==='line')assert(m.values[1]>m.values[0]&&m.values[2]>=m.values[0]&&m.values[2]<=m.values[1]&&m.values[3]>=m.values[0]&&m.values[3]<=m.values[1],key(p));
  if(m.kind==='fraction')assert(m.values[1]&&(!m.values[3]||m.values[3]>0),key(p));
  for(const phase of [0,.34,1,1.75,2])for(const t of [{delta:0,choice:0,action:0},{delta:1,choice:1,action:1,counts:[1]},{delta:-1,choice:1,action:1}]){
    const view=courseModel(m,phase,t,!!t.action);
    assert(view.marks.length>3,key(p));
    assert(!/NaN|Infinity|undefined/.test(view.result),key(p)+' '+view.result);
    assert.equal(new Set(view.marks.map(m=>m.id)).size,view.marks.length,key(p));
    for(const mark of view.marks)for(const n of ['x','y','w','h','r','angle','alpha'])if(mark[n]!==undefined)assert(Number.isFinite(mark[n]),key(p)+': '+mark.id+' '+n);
  }
  const f='public/assets/iready-course-labs/l'+p.lesson+'-s'+p.session+'.mp3';
  assert(fs.statSync(f).size>7000,key(p));
}
console.log('124 session models + 5 existing Lesson 18 sessions; '+labControls.size+' distinct model modes; all geometry and audio files validated.');
