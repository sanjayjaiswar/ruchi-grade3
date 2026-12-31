import {installTimelineArrowSeek} from '../player-keyboard-seek.js?v=1';
import {units} from './concepts.js';
import {fox} from './pip.js';
import {teacherExercise} from './teacher-exercises.js';
import {renderModel} from './fundamentals-models.js?v=2';
import {renderPlaceVideo} from './fundamentals-place-video.js?v=1';
import {createRecordingCache} from '../scratch-tour/audio-track.js?v=1';
const $=id=>document.getElementById(id), colors=['#246ec4','#098477','#d66a18','#8053cd','#087d9a','#bd4171'];
const names=[['Place value','Rounding','Addition','Subtraction'],['Equal groups','Multiply','Divide','Fact family'],['Square tiles','Area rows','Word problems','Picture graph'],['Equal parts','Number line','Measure','Line plots'],['Choose tools','Tell time','Liquid volume','Mass'],['Boundary','Sort shapes','Perimeter & area','Equal areas']];
const sourceMap=[[[1,1],[1,1],[2,1],[3,1]],[[4,1],[4,1],[10,1],[11,1]],[[14,1],[15,2],[18,2],[19,1]],[[20,1],[21,1],[26,2],[26,1]],[[27,1],[27,5],[28,2],[29,2]],[[32,1],[31,1],[32,1],[33,1]]];
const R=(label,min,max,start,step=1)=>({label,min,max,start,step}),C=(label,options,start=0)=>({label,options,start});
const m=(title,goal,controls,target,hint,success)=>({title,goal,controls,target,hint,success});
const missions=[
[
m('Build 384','Make three hundreds, eight tens, and four ones.',[R('Hundreds',0,9,0),R('Tens',0,9,0),R('Ones',0,9,0)],[3,8,4],'Start with three big hundred squares. Add eight ten rods and four little cubes.','384! You built 300 + 80 + 4.'),
m('Find 247','Move the dot to 247 and see the nearer ten.',[R('Number',240,250,240)],[247],'247 is seven steps from 240 but only three steps from 250.','247 rounds to 250.'),
m('Add 124 + 213','Fill the answer, one digit at a time.',[R('Hundreds',0,9,0),R('Tens',0,9,0),R('Ones',0,9,0)],[3,3,7],'Start on the right: four plus three is seven, two plus one is three, and one plus two is three.','337! You added matching places.'),
m('Subtract 586 − 243','Fill the three digits that are left.',[R('Hundreds',0,9,0),R('Tens',0,9,0),R('Ones',0,9,0)],[3,4,3],'Start with the ones: six minus three, eight minus four, and five minus two.','343! You subtracted matching places.')
],
[
m('Pack four baskets','Make four baskets with three berries in every basket.',[R('Baskets',1,5,1),R('Berries each',1,8,1)],[4,3],'Set four baskets, then give each one three berries.','12 berries in equal groups!'),
m('Plant three rows','Plant five flowers in each of three rows.',[R('Rows',1,5,1),R('Flowers each',1,8,1)],[3,5],'Make three rows and five flowers in each.','3 × 5 = 15 flowers.'),
m('Share eighteen snacks','Share all eighteen snacks equally among three friends.',[R('Snacks each',0,6,0)],[6],'Count by threes as you share. Stop when none are left.','18 ÷ 3 = 6 snacks each.'),
m('Find the fact family','Build four rows of six coins. See the multiplication and division facts.',[R('Rows',1,5,1),R('Coins each',1,8,1)],[4,6],'Four groups of six make twenty-four.','4 × 6 = 24; 24 ÷ 4 = 6.')
],
[
m('Cover the rug','Make a rug with three rows of four square tiles.',[R('Rows',1,5,1),R('Tiles across',1,8,1)],[3,4],'Three rows, four tiles across.','12 square units!'),
m('Build twenty square units','Cover a floor 4 rows tall and 5 tiles across.',[R('Rows',1,5,1),R('Tiles across',1,8,1)],[4,5],'Four rows of five cover twenty square units.','4 × 5 = 20 square units.'),
m('Share the oranges','First choose the total of 8 + 7 oranges. Then share equally into three bags.',[R('Total oranges',8,21,8),R('Oranges in each bag',0,7,0)],[15,5],'Eight plus seven is fifteen. Share fifteen so each bag has five.','You added first, then divided. Five oranges per bag!'),
m('Show twelve votes','Make a picture graph for twelve votes. One star represents three votes.',[R('Number of stars',1,7,1)],[4],'Count by threes as you add stars.','Four stars show twelve votes.')
],
[
m('Shade three fourths','Split one bar into four equal parts and shade three of them.',[R('Equal pieces',2,8,2),R('Shade pieces',0,8,0)],[4,3],'Make four equal parts first. Shade three.','3/4 of the bar!'),
m('Find three fourths','Move three equal jumps on the line from zero to one.',[R('Jumps',0,4,0)],[3],'Go to the third tick after zero.','Three fourths is a distance from zero.'),
m('Measure one half inch','Move to the mark that is one half inch from zero.',[R('Quarter-inch marks',0,4,0)],[2],'Two quarter inches make one half inch.','2/4 = 1/2 inch.'),
m('Make a line plot','Record one 3-inch ribbon, three 4-inch ribbons, and two 5-inch ribbons.',[R('3-inch ribbons',0,5,0),R('4-inch ribbons',0,5,0),R('5-inch ribbons',0,5,0)],[1,3,2],'Each ribbon gets one × above its length.','All six ribbons recorded!')
],
[
m('Pick a unit','To measure how much water fits in a bottle, which unit do you need?', [C('Measurement',['Minutes','Liters','Kilograms'],0)],[1],'A measuring jug shows liters.','Liters measure how much liquid fits.'),
m('Move to 9:55','Start at 9:15. Move the clock forty minutes forward.',[R('Minutes after 9:15',0,60,0,5)],[40],'Move eight big marks, each five minutes.','Forty minutes have passed.'),
m('Fill six liters','Fill an eight-liter tank with six liters of water.',[R('Liters of water',0,8,0)],[6],'Pour until the water reaches the six-liter mark.','Six liters inside, with room for two more.'),
m('Balance five kilograms','Add one-kilogram weights until the two pans balance.',[R('1 kg weights',0,8,0)],[5],'The object weighs five kilograms.','Five one-kilogram weights balance it!')
],
[
m('Make the garden','Make a four-unit-long, three-unit-wide garden.',[R('Length',1,8,2),R('Width',1,5,1)],[4,3],'Make it four across and three down.','Area is 12 square units; perimeter is 14 units.'),
m('Find the square','Choose a four-sided shape with four equal sides and four right angles.',[C('Shape',['Triangle','Rectangle','Square','Pentagon'],0)],[2],'A square has four equal sides and square corners.','A square is a quadrilateral and a rectangle.'),
m('Arrange twelve tiles','Build a rectangle with area 12 square units and perimeter 16 units.',[R('Length',1,12,4),R('Width',1,6,3)],[6,2],'Try two rows of six.','Same twelve tiles, a new perimeter of sixteen units.'),
m('Make two equal halves','Shade exactly half of the eight equal tiles.',[R('Tiles shaded',0,8,0)],[4],'Count an equal number of shaded and unshaded tiles.','4/8 = 1/2. Both areas are equal.')
]];
const dataRequest=fetch('fundamentals-lessons.json?v=3').then(r=>{if(!r.ok)throw Error('Lessons unavailable');return r.json()});
const audioRequest=fetch('fundamentals-enriched-audio/manifest.json?v=1').then(r=>{if(!r.ok)throw Error('Narration unavailable');return r.json()}).catch(()=>null);
let teaching,manifest;
try{[teaching,manifest]=await Promise.all([dataRequest,audioRequest]);}catch(e){$('title').textContent='Math Fundamentals could not load';$('caption').textContent='Please refresh the page to try again.';throw e;}
let u=0,k=0,step=0,s=[],mode='teach',elapsed=0,playing=false,pending=false,token=0,raf=0,drawKey='',active=null,done=new Set();
let autoNext=true,tourFinished=false,scrubResume=false,scrubbing=false;
const timeline=[];let tourDuration=0;
for(let unit=0;unit<6;unit++)for(let scene=0;scene<4;scene++){const duration=manifest?.[`u${unit+1}-d${scene+1}`]?.duration||0;timeline.push({unit,scene,start:tourDuration,duration});tourDuration+=duration;}
const completeTimeline=timeline.every(entry=>entry.duration>0);
try{done=new Set(JSON.parse(localStorage.getItem('math-fundamentals-stars-v1')||'[]').filter(v=>/^[0-5]-[0-3]$/.test(v)));}catch{}
const audio=new Audio();audio.preload='metadata';audio.preservesPitch=true;
const recordings=createRecordingCache();
function recordingPath(unit,scene){return `fundamentals-enriched-audio/u${unit+1}-d${scene+1}.mp3`;}
function prepareRecording(selection){
 return recordings.get(selection.path).then(url=>{if(active===selection&&audio.src!==url){audio.src=url;audio.playbackRate=Number($('speed').value);}return url;});
}
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const params=new URLSearchParams(location.search),clamp=(v,a,b)=>Math.min(b,Math.max(a,v)),fmt=t=>Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0');
u=clamp(Number(params.get('unit')||1)-1,0,5);k=clamp(Number(params.get('scene')||1)-1,0,3);
if(!Number.isInteger(u)||!Number.isInteger(k)){u=0;k=0;}
$('pip').innerHTML=fox;
const key=()=>u+'-'+k,clip=()=>`u${u+1}-d${k+1}`;
function nav(){
 $('stars').textContent='★ '+done.size+' / 24';$('progress').value=done.size;
 $('units').innerHTML=units.map((unit,i)=>`<button data-u="${i}" style="--unit:${colors[i]}" aria-current="${u===i}"><span class="unit-icon">${unit[3]}</span><span><small>Unit ${i+1} · ${[0,1,2,3].filter(j=>done.has(i+'-'+j)).length}/4</small><strong>${unit[2]}</strong></span></button>`).join('');
 $('units').querySelectorAll('button').forEach(b=>b.onclick=()=>navigate(+b.dataset.u,0));
 $('scenes').innerHTML=names[u].map((name,i)=>`<button data-k="${i}" aria-current="${k===i}"><span class="num">${i+1}</span>${name}${done.has(u+'-'+i)?'<span class="done">★</span>':''}</button>`).join('');
 $('scenes').querySelectorAll('button').forEach(b=>b.onclick=()=>navigate(u,+b.dataset.k));
}
function source(){
 const [lesson,session]=sourceMap[u][k],e=teacherExercise(lesson,session);
 $('full-lesson').href='/math-tour/#book-'+lesson+'-'+session;
 $('source').innerHTML=e?`i-Ready Classroom Mathematics, Volume ${e.volume} · Lesson ${lesson}, Session ${session} · printed pp. ${e.start}–${e.end}. <a target="_blank" rel="noopener" href="${e.urls.student}">Worktext p. ${e.page}${e.volume===2?' (reader '+(e.page-454)+')':''}</a><a target="_blank" rel="noopener" href="${e.urls.teacher}">Teacher Guide reader ${e.teacherPage}</a>`:'';
 if(u===4&&k===0)for(let n of [28,29]){const more=teacherExercise(n,1);if(more){const a=document.createElement('a');a.target='_blank';a.rel='noopener';a.href=more.urls.student;a.textContent=n===28?'Liquid volume · L28 S1 p. '+more.page:'Mass · L29 S1 p. '+more.page;$('source').append(a)}}
}
function paint(values,focus,animate=false,progress=1){
 const placeVideo=mode==='teach'&&u===0&&k===0,animated=placeVideo||focus==='walk-edge'||focus==='carry-add'||focus==='borrow-sub';
 const sig=[u,k,mode,focus,...values,animated?Math.round(progress*160):''].join('|');if(sig===drawKey)return;drawKey=sig;
 const out=placeVideo?renderPlaceVideo(values[0],progress):renderModel(u,k,values,focus,progress);$('model').innerHTML=out.art;$('model').setAttribute('aria-label',placeVideo?active.beats[step][0]+' · '+active.beats[step][1]:out.label+'. '+out.summary);
 $('result').textContent=out.label;$('result').hidden=!out.label;$('model-label').textContent=out.summary;$('model-label').hidden=!out.summary;
 if(animate&&!reduced.matches){$('model').classList.remove('focus-in');void $('model').offsetWidth;$('model').classList.add('focus-in');}
}
function drawBeatButtons(){let beats=active.beats;$('beats').innerHTML=beats.map((b,i)=>`<button data-beat="${i}" title="${b[0]}" aria-label="Step ${i+1}: ${b[0]}" aria-current="${i===step}" class="${i<step?'past':''}">${i+1}</button>`).join('');$('beats').querySelectorAll('button').forEach(b=>b.onclick=()=>jumpBeat(+b.dataset.beat,playing))}
function beatText(index){step=index;const b=active.beats[index];$('beat-title').textContent=b[0];$('caption').textContent=b[1];drawBeatButtons();$('beat-prev').disabled=step===0;$('beat-next').textContent=step===active.beats.length-1?'Next discovery ›':'Next step ›';}
function updateSeek(){
 const dur=active.record?.duration||0,position=timeline[u*4+k].start+elapsed;
 $('seek').value=completeTimeline?Math.round(position/tourDuration*1000):dur?Math.round(elapsed/dur*1000):step*1000/(active.beats.length-1);
 $('clock').textContent=completeTimeline?fmt(position)+' / '+fmt(tourDuration):dur?fmt(elapsed)+' / '+fmt(dur):'Step '+(step+1)+' of '+active.beats.length;
 $('seek').setAttribute('aria-valuetext',completeTimeline?fmt(position)+' of '+fmt(tourDuration):$('clock').textContent);
}
function progressive(i,entry,fraction){
 if(reduced.matches||i===0||fraction>=1||u===0&&k===0||entry[3]==='carry-add'||entry[3]==='borrow-sub'||u===4&&k===0||u===5&&k===1||u===3&&k===0)return entry[2];
 const prev=active.beats[i-1][2];
 // A rearrangement must never invent intermediate tiles or objects. Switch
 // to the new configuration while keeping its product exact.
 if(prev.length===2&&entry[2].length===2&&((u===1&&(k===1||k===3))||(u===2&&k<2)||(u===5&&k===2))&&prev[0]*prev[1]===entry[2][0]*entry[2][1])return entry[2];
 return entry[2].map((v,j)=>v===null||prev[j]===null||!Number.isFinite(prev[j])?v:prev[j]+Math.round((v-prev[j])*fraction));
}
function spokenCaption(c,local,fallback){
 if(!c?.transcript)return fallback;const sentences=c.transcript.match(/[^.!?]+[.!?]+|[^.!?]+$/g)?.map(x=>x.trim()).filter(Boolean)||[c.transcript];
 const weighted=sentences.map(x=>x.split(/\s+/).length+1),total=weighted.reduce((a,b)=>a+b,0),at=clamp(local/Math.max(.1,c.duration),0,.9999)*total;let passed=0;
 for(let i=0;i<sentences.length;i++){passed+=weighted[i];if(at<passed)return sentences[i];}return sentences.at(-1)||fallback;
}
function renderTime(t,force=false){
 elapsed=clamp(t,0,active.record?.duration||0);
 const cues=active.record?.cues||[],i=Math.max(0,cues.findLastIndex(c=>c.start<=elapsed+.001)),b=active.beats[i];
 let changed=i!==step;if(changed||force)beatText(i);
 const c=cues[i],local=c?elapsed-c.start:0,segment=c?.motion?.findLast(x=>x.start<=local+.001);
 const p=segment?segment.p0+(segment.p1-segment.p0)*clamp((local-segment.start)/segment.duration,0,1):c?clamp(local/c.duration,0,1):1;
 const frac=c?clamp(local/Math.max(1,c.duration*.55),0,1):1;
 paint(progressive(i,b,frac),b[3],changed,p);
 const subtitle=playing?spokenCaption(c,local,b[1]):b[1];if($('caption').textContent!==subtitle)$('caption').textContent=subtitle;
 updateSeek();
}
function pause(){audio.pause();playing=false;pending=false;token++;cancelAnimationFrame(raf);$('play').textContent='▶ Resume'}
function stop(){pause();$('play').textContent='▶ Play'}
function jumpBeat(index,resume=false){const was=resume;pause();step=clamp(index,0,active.beats.length-1);let b=active.beats[step];elapsed=active.record?.cues[step]?.start||0;beatText(step);drawKey='';paint(b[2],b[3],true,was?0:1);updateSeek();if(was)play();}
async function play(){
 if(!active.record){$('audio-status').hidden=false;$('audio-status').textContent='Recorded narration is unavailable. Use the teaching steps to continue.';return;}
 if(mode!=='teach'||pending)return;if(tourFinished){load(0,0);}if(elapsed>=active.record.duration-.08){elapsed=0;jumpBeat(0);}
 pending=true;$('audio-status').hidden=true;const my=++token;
 try{const selection=active;await prepareRecording(selection);if(my!==token||active!==selection)return;
 if(audio.readyState<1){await new Promise((resolve,reject)=>{const timeout=setTimeout(()=>reject(Error('Audio timed out')),8000);audio.addEventListener('loadedmetadata',()=>{clearTimeout(timeout);resolve()},{once:true});audio.addEventListener('error',()=>{clearTimeout(timeout);reject(Error('Audio error'))},{once:true})});}
 if(my!==token)return;audio.currentTime=elapsed;await audio.play();if(my!==token)return;pending=false;playing=true;$('play').textContent='Ⅱ Pause';raf=requestAnimationFrame(tick)
 }catch(e){if(my===token){pending=false;playing=false;$('play').textContent='▶ Retry playback';$('audio-status').hidden=false;$('audio-status').textContent='Narration could not play. Please retry or read the captions.';}}
}
function tick(){if(!playing)return;renderTime(audio.currentTime);if(audio.ended||audio.currentTime>=active.record.duration-.04){finishAudio();return}raf=requestAnimationFrame(tick)}
function finishAudio(){pause();step=active.beats.length-1;let b=active.beats[step];beatText(step);paint(b[2],b[3],true);elapsed=active.record?.duration||0;updateSeek();
 if(autoNext&&u*4+k<23){var next=timeline[u*4+k+1];load(next.unit,next.scene);play();return;}
 tourFinished=autoNext&&u*4+k===23;$('play').textContent=tourFinished?'↻ Watch all again':'↻ Replay chapter';$('try-now').classList.add('spark');}
function navigate(unit,scene){const resume=playing||pending;load(unit,scene);if(resume)play();}
function nextDiscovery(){const next=timeline[(u*4+k+1)%24];navigate(next.unit,next.scene);}
function seekTo(value){const fraction=Number(value)/1000;if(completeTimeline){const time=clamp(fraction*tourDuration,0,tourDuration),entry=timeline.findLast(t=>t.start<=time+.001)||timeline[0];if(entry.unit!==u||entry.scene!==k)load(entry.unit,entry.scene);renderTime(clamp(time-entry.start,0,entry.duration),true);}else if(active.record)renderTime(fraction*active.record.duration,true);else jumpBeat(Math.round(fraction*(active.beats.length-1)));}
audio.addEventListener('ended',()=>{if(playing)finishAudio()});
function resetExplore(){s=missions[u][k].controls.map(c=>c.start);drawControls();paint(s,'explore');feedback('Take your time. Explore the picture.');}
function drawControls(){const controls=missions[u][k].controls;$('controls').innerHTML=controls.map((c,i)=>c.options?`<div class="choices" role="group" aria-label="${c.label}">${c.options.map((o,j)=>`<button data-option="${i},${j}" aria-pressed="${s[i]===j}">${o}</button>`).join('')}</div>`:`<div class="control-row"><span class="control-label">${c.label}</span><button data-change="${i},-1" aria-label="Decrease ${c.label}">−</button><output data-value="${i}">${s[i]}</output><button data-change="${i},1" aria-label="Increase ${c.label}">+</button><input type="range" data-i="${i}" aria-label="${c.label}" min="${c.min}" max="${u===3&&k===0&&i===1?s[0]:c.max}" step="${c.step}" value="${s[i]}"></div>`).join('');
 $('controls').querySelectorAll('[data-change]').forEach(b=>b.onclick=()=>{let [i,d]=b.dataset.change.split(',').map(Number);change(i,s[i]+d*controls[i].step)});
 $('controls').querySelectorAll('input').forEach(b=>b.oninput=()=>change(+b.dataset.i,+b.value));
 $('controls').querySelectorAll('[data-option]').forEach(b=>b.onclick=()=>{let [i,j]=b.dataset.option.split(',').map(Number);change(i,j)});
}
function change(i,v){let c=missions[u][k].controls[i];s[i]=c.options?clamp(v,0,c.options.length-1):clamp(v,c.min,c.max);if(u===3&&k===0){s[1]=Math.min(s[1],s[0]);let slider=$('controls').querySelector('input[data-i="1"]');if(slider)slider.max=s[0];}
 $('controls').querySelectorAll('output[data-value]').forEach(o=>o.textContent=s[+o.dataset.value]);$('controls').querySelectorAll('input').forEach(b=>b.value=s[+b.dataset.i]);$('controls').querySelectorAll('[data-option]').forEach(b=>{let [n,j]=b.dataset.option.split(',').map(Number);b.setAttribute('aria-pressed',String(s[n]===j))});paint(s,'explore');feedback('Look at the picture. What changed?')}
function feedback(t,style=''){$('feedback').className='feedback'+(style?' '+style:'');$('feedback').textContent=t;}
function setMode(which){pause();mode=which;document.querySelector('.story').dataset.mode=which;drawKey='';$('teach-mode').setAttribute('aria-pressed',String(which==='teach'));$('explore-mode').setAttribute('aria-pressed',String(which==='explore'));$('teach-panel').hidden=which!=='teach';$('explore-panel').hidden=which!=='explore';$('controls').hidden=which!=='explore';
 if(which==='explore'){const mission=missions[u][k];$('mission-title').textContent=mission.title;$('mission-goal').textContent=mission.goal;resetExplore();$('status-chip').hidden=!done.has(key());}
 else{const b=active.beats[step];beatText(step);paint(b[2],b[3],false,elapsed===0?0:1);updateSeek();$('status-chip').hidden=true;$('play').textContent=elapsed>0?'▶ Resume':'▶ Play'}
}
function load(unit,scene){stop();tourFinished=false;u=unit;k=scene;step=0;elapsed=0;const [title,beats]=teaching[u][k];active={title,beats,record:manifest?.[clip()]||null};audio.removeAttribute('src');audio.load();if(active.record&&active.record.cues.length===beats.length){active.path=recordingPath(u,k);const next=k<3?recordingPath(u,k+1):recordingPath((u+1)%6,0);recordings.retain([active.path,next]);prepareRecording(active).catch(()=>{});recordings.prefetch(next);}else{active.record=null;recordings.retain([]);}
 audio.playbackRate=Number($('speed').value);$('title').textContent=title;$('unit-label').textContent=`Unit ${u+1} · ${units[u][2]}`;$('position').textContent=`Discovery ${k+1} of 4 · Unit ${u+1} of 6`;$('prev').disabled=u===0&&k===0;$('next').textContent=u===5&&k===3?'Explore from the beginning ↻':'Next discovery →';$('audio-status').hidden=true;$('try-now').classList.remove('spark');source();nav();setMode('teach');history.replaceState(null,'','?unit='+(u+1)+'&scene='+(k+1));}
$('teach-mode').onclick=()=>{if(mode!=='teach')setMode('teach')};$('explore-mode').onclick=$('try-now').onclick=()=>{if(mode!=='explore')setMode('explore')};$('watch-again').onclick=()=>{if(mode!=='teach')setMode('teach');jumpBeat(0);play();};
$('play').onclick=()=>playing||pending?pause():play();$('replay').onclick=()=>{jumpBeat(0);play()};$('beat-prev').onclick=()=>jumpBeat(step-1,playing);$('beat-next').onclick=()=>step===active.beats.length-1?nextDiscovery():jumpBeat(step+1,playing);
$('seek').oninput=()=>{const v=$('seek').value;if(!scrubbing){scrubbing=true;scrubResume=playing||pending;}pause();tourFinished=false;seekTo(v);};
$('seek').onchange=()=>{const resume=scrubResume;scrubbing=false;scrubResume=false;if(resume)play();};
installTimelineArrowSeek({active:()=>mode==='teach'&&!!active?.record,transport:'#play,#replay,#beat-prev,#beat-next,#cc,#auto,#full,#prev,#next',seek:delta=>{const resume=playing||pending,duration=completeTimeline?tourDuration:active.record.duration,position=(completeTimeline?timeline[u*4+k].start:0)+elapsed,target=clamp(position+delta,0,duration);pause();tourFinished=false;seekTo(target/duration*1000);if(resume&&target<duration-.08)play();}});
$('auto').onclick=()=>{autoNext=!autoNext;$('auto').setAttribute('aria-pressed',String(autoNext));$('auto').textContent=autoNext?'Auto ✓':'Auto off';};
$('speed').onchange=()=>audio.playbackRate=Number($('speed').value);
$('full').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen();}catch{document.body.classList.toggle('immersive');$('full').textContent=document.body.classList.contains('immersive')?'Exit full screen':'⛶ Full screen';}};
window.addEventListener('keydown',e=>{if(e.key==='Escape'&&document.body.classList.contains('immersive')){document.body.classList.remove('immersive');$('full').textContent='⛶ Full screen';}});
$('cc').onclick=()=>{const show=$('cc').getAttribute('aria-pressed')!=='true';$('cc').setAttribute('aria-pressed',String(show));$('caption').hidden=!show;};
$('theme').onclick=()=>{let dark=document.documentElement.dataset.tourTheme!=='dark';if(window.SJPortalAppearance)SJPortalAppearance.save({...SJPortalAppearance.get(),theme:dark?'dark':'light'});else document.documentElement.dataset.tourTheme=dark?'dark':'light';$('theme').textContent=dark?'☀':'☾'};
$('check').onclick=()=>{const mission=missions[u][k],valid=s.every((v,i)=>v===mission.target[i])||(u===5&&k===2&&s[0]*s[1]===12&&2*(s[0]+s[1])===16);if(valid){const fresh=!done.has(key());done.add(key());try{localStorage.setItem('math-fundamentals-stars-v1',JSON.stringify([...done]))}catch{}$('status-chip').hidden=false;$('status-chip').textContent='★ Earned';feedback((fresh?'★ New star! ':'★ ')+mission.success,'success');nav();$('stars').classList.remove('spark');void $('stars').offsetWidth;$('stars').classList.add('spark')}else feedback(mission.hint,'retry')};
$('reset').onclick=resetExplore;$('hint').onclick=()=>feedback(missions[u][k].hint,'retry');
$('next').onclick=nextDiscovery;$('prev').onclick=()=>k>0?navigate(u,k-1):u>0&&navigate(u-1,3);
load(u,k);
