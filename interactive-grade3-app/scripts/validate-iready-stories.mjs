import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {build} from 'esbuild';
const r=await build({stdin:{contents:`
export { STORY_VOLUME1 } from './src/app/pages/iready-interactive/iready-story-volume1';
export { STORY_MIDDLE } from './src/app/pages/iready-interactive/iready-story-middle';
export { STORY_VOLUME2 } from './src/app/pages/iready-interactive/iready-story-volume2';`,resolveDir:process.cwd()},bundle:true,format:'esm',platform:'node',write:false});
const {STORY_VOLUME1,STORY_MIDDLE,STORY_VOLUME2}=await import('data:text/javascript;base64,'+Buffer.from(r.outputFiles[0].text).toString('base64'));
const stories={...STORY_VOLUME1,...STORY_MIDDLE,...STORY_VOLUME2};
assert.deepEqual(Object.keys(stories).map(Number),Array.from({length:33},(_,i)=>i+1).filter(i=>i!==21));
assert.equal(new Set(Object.values(stories).map(s=>s.title)).size,32);
for(const [lesson,story] of Object.entries(stories)){
 assert(story.title&&story.goal&&story.frames.length>=3&&story.frames.length<=5,lesson);
 assert(new Set(story.frames.map(f=>f.actor.join(','))).size>1,lesson+' actor action');
 assert(new Set(story.frames.map(f=>JSON.stringify(f.marks))).size>1,lesson+' prop action');
 for(const f of story.frames){
   assert(f.math&&f.caption,lesson);assert.equal(new Set(f.marks.map(m=>m.key)).size,f.marks.length,lesson+' distinct keys');
   assert(f.actor[0]>=24&&f.actor[0]<=516&&f.actor[1]>=40&&f.actor[1]<=239,lesson+' actor fits');
   for(const m of f.marks){
     assert(m.x>=0&&m.x<=540&&m.y>=0&&m.y<=245,lesson+' prop fits: '+m.key);
     if(m.kind==='rect')assert(m.x+m.w<=540&&m.y+m.h<=245,lesson+' rectangle fits: '+m.key);
   }
 }
}
const pilot=readFileSync('src/app/pages/iready-interactive/iready-fraction-story.ts','utf-8');
assert.match(pilot,/readonly whole=6/);assert.match(pilot,/readonly goal=5/);
console.log('33 Math Stories: 32 illustrated scripts and unchanged Lesson 21 pilot.');
