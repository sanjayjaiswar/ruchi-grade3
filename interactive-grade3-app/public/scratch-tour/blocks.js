import {teaching} from './block-teaching.js?v=2';
const $=id=>document.getElementById(id);
const colors={motion:'#4C97FF',looks:'#9966FF',sound:'#CF63CF',events:'#FFBF00',control:'#FFAB19',sensing:'#5CB1D6',operators:'#59C059',variables:'#FF8C1A',my:'#FF6680'};
const categories=[
{id:'motion',name:'Motion',shot:'code',role:'Where and how a sprite moves',examples:[
['Move steps','Make the cat walk','move 10 steps','The number tells the cat how far to travel. Positive moves forward; zero stays still; negative moves backward.','Try 0, 10, and 80. What changes?','move'],
['Turn degrees','Make the cat turn','turn 15 degrees','Degrees tell the cat how much to rotate. A full turn is 360 degrees.','Try 15 and 90 degrees.','turn']]},
{id:'looks',name:'Looks',shot:'looks',role:'What a sprite looks like',examples:[
['Say words','Make the cat speak','say Hello! for 2 seconds','The words appear in a speech bubble. The seconds input decides how long the bubble appears. This is not sound.','Change Hello! to your own words.','say'],
['Next costume','Give the cat a new pose','next costume','A costume is another picture of the same sprite. The cat has two poses. This block swaps to the next picture.','Click Run twice and watch the feet.','costume']]},
{id:'sound',name:'Sound',shot:'sound-blocks',role:'What sound the sprite plays',examples:[
['Play sound','Hear the cat meow','play sound Meow until done','This plays the cat’s sound rather than showing speech. The next block waits until the sound ends.','Tap Run; listen for the sound.','sound'],
['Set volume','Make a sound quiet or loud','set volume to 50 %','Volume zero is silent. One hundred is the loudest in Scratch. Changing volume does not make a sound by itself, so this example plays Meow afterward.','Try 0, 25, and 100.','volume']]},
{id:'events',name:'Events',shot:'events',role:'When a program starts',examples:[
['Green flag','Start a tiny program','when green flag clicked','The yellow hat listens for the green flag. The purple block below does the work.','Press the green flag. Notice the speech begins only then.','flag'],
['Sprite clicked','Start when you click the cat','when this sprite clicked','This is another start signal. Click the cat rather than the green flag to trigger the code beneath the event.','Click the cat in the stage.','click']]},
{id:'control',name:'Control',shot:'control',role:'Repeat, wait, decide',examples:[
['Repeat','Walk more than once','repeat 3','Repeat runs every block placed inside the C shape. Three repeats with thirty steps walks ninety steps total.','Try 1, 3, and 5 repeats.','repeat'],
['Wait','Pause before the next action','wait 1 seconds','Wait stops this script briefly, then the next instruction begins. It does not stop the entire project.','Try 0 and 2 seconds.','wait']]},
{id:'sensing',name:'Sensing',shot:'sensing',role:'Notice what is happening',examples:[
['Touching pointer','Notice the pointer','touching mouse-pointer?','The hexagon reports true when the pointer is on the cat. Otherwise it reports false.','Hover the pointer over the cat, or touch it on a tablet.','touching'],
['Key pressed','Notice a key','key space pressed?','Scratch can check whether the space key is currently held. This returns true or false.','Hold Space or press the stage button, then release.','key']]},
{id:'operators',name:'Operators',shot:'operators',role:'Calculate and compare',examples:[
['Addition','Add two numbers','3 + 4','The oval block returns the sum. Placing it inside say makes the cat show the result.','Change either number and see a different sum.','add'],
['Random number','Let Scratch choose a number','pick random 1 to 6','Scratch chooses a number between the two endpoints, including both. The number can be different each time.','Try 1 to 6, like a die, then 1 to 10.','random']]},
{id:'variables',name:'Variables',shot:'variables',role:'Remember information',examples:[
['Set a value','Give memory a starting value','set score to 0','Set replaces the old score with the new number. The variable monitor shows the value on the stage.','Set score to 10, then to 2.','set'],
['Change a value','Add to a remembered number','change score by 1','Change adds the input to the current value. Run several times to see the score build up.','Try +1, then -1. Reset returns it to zero.','change']]},
{id:'my',name:'My Blocks',shot:'my-blocks',role:'Reuse your own instruction',examples:[
['Define and call','Make one reusable dance','define little dance','The definition is the recipe. Calling little dance runs its two blue instructions: move and turn.','Try calling the same block more than once.','custom'],
['Reuse the recipe','Call the same block twice','little dance','Each call executes the very same definition, without duplicating the recipe. Changing the definition changes both calls.','Change the number in the move block; see both calls use it.','custom2']]}
];
let active=0,which=0,seq=0,x=-96,y=-25,turn=0,score=0,costume=0,volume=100,hasRun=false,focused=false,held=false,touching=false;
let auto=true,tourRunning=false,voiceToken=0,voiceCategory=-1,pendingVoice=false,pendingSeek=null,immersiveFallback=false,savedPageScroll=0,phase="explain",phaseManually=false,beat=0;
const voice=new Audio();voice.preload='metadata';voice.preservesPitch=true;
const colorNames={motion:'Blue',looks:'Purple',sound:'Pink',events:'Yellow',control:'Amber',sensing:'Light blue',operators:'Green',variables:'Orange',my:'Rose'};
const manifest=await fetch('./block-audio/manifest.json?v=2').then(r=>r.ok?r.json():null).catch(()=>null);
const sound=new Audio('./block-audio/meow.wav');
const block=(kind,html,extra='')=>'<div class="block '+kind+' '+extra+'" style="--block:'+colors[kind]+'">'+html+'</div>';
const number=(id,val,min,max,step=1)=>'<input id="'+id+'" type="number" value="'+val+'" min="'+min+'" max="'+max+'" step="'+step+'" aria-label="'+id.replaceAll('-',' ')+'">';
const phrase=(id,val)=>'<input id="'+id+'" type="text" maxlength="40" value="'+val+'" aria-label="Words to say">';
const val=(id,def,min=-500,max=500)=>{let n=Number($(id)?.value);return Number.isFinite(n)?Math.max(min,Math.min(max,n)):def};
const wait=ms=>new Promise(r=>setTimeout(r,ms));const alive=t=>t===seq;
function heading(){let c=categories[active],t=teaching[c.id];document.documentElement.style.setProperty('--tone',colors[c.id]);$('categoryHeading').textContent=c.name;$('categoryRole').textContent=c.role;$('categoryColor').textContent=colorNames[c.id]+' blocks';$('watchCategory').textContent=c.name+' · '+colorNames[c.id]+' blocks';$('toolboxWhat').textContent=t.what;$('toolboxWhy').textContent=t.why;useCase();$('toolboxBlock').innerHTML=block(c.id,t.block,(c.id==='events'||c.id==='my')?'hat':c.id==='sensing'?'bool':c.id==='operators'?'reporter':'');$('toolboxExample').textContent=t.example;$('transcript').textContent=t.narration;$('lessonCount').textContent=(active+1)+' of '+categories.length+' categories';$('previous').disabled=active===0;$('next').disabled=active===categories.length-1;}
function setCat(){const w=$('catwrap');w.style.left=(50+x/480*100)+'%';w.style.top=(50-y/360*100)+'%';$('cat').style.setProperty('--turn',turn+'deg');$('cat').src='./sprites/cat'+(costume%2?'-b':'')+'.svg';}
function showResult(t){$('result').textContent=t;}
function monitor(t=''){const node=$('monitor');node.replaceChildren();if(t){const s=document.createElement('span');s.textContent=t;node.append(s)}}
function bubble(t){$('speech').textContent=t;$('speech').hidden=!t}
function move(n){x=Math.max(-205,Math.min(205,x+Math.cos(turn*Math.PI/180)*n));y=Math.max(-150,Math.min(150,y-Math.sin(turn*Math.PI/180)*n));setCat()}
function reset(){seq++;$('demoPointer').hidden=true;x=-96;y=-25;turn=0;score=0;costume=0;volume=100;hasRun=false;held=false;touching=false;sound.pause();sound.currentTime=0;bubble('');setCat();monitor('');$('stage').style.cursor='default';showResult('Ready. Try the block!');setRun()}
function setRun(){const id=categories[active].examples[which][5];$('run').textContent= id==='click'?'Click cat':id==='touching'?'Hover cat':id==='key'?'Hold Space':'⚑ Run';$('run').disabled=false;}
function updatePalette(){const c=categories[active];$('categories').replaceChildren(...categories.map((v,i)=>{const b=document.createElement('button');b.innerHTML='<span class="dot"></span>'+v.name;b.style.setProperty('--tone',colors[v.id]);b.setAttribute('aria-current',String(i===active));b.onclick=()=>chooseCategory(i);return b}));$('examples').replaceChildren(...c.examples.map((v,i)=>{const b=document.createElement('button');b.textContent=v[0];b.style.setProperty('--tone',colors[c.id]);b.setAttribute('aria-current',String(i===which));b.onclick=()=>{if(which!==i){pauseTour();select(active,i)}};return b}));}
function buildCode(id){let b='';switch(id){
case'move':b=block('motion','move '+number('steps',10,-100,100)+' steps');break;
case'turn':b=block('motion','turn ↻ '+number('degrees',15,-360,360)+' degrees');break;
case'say':b=block('looks','say '+phrase('words','Hello!')+' for '+number('seconds',2,0,5,.5)+' seconds');break;
case'costume':b=block('looks','next costume');break;
case'sound':b=block('sound','play sound <b>Meow ▾</b> until done');break;
case'volume':b=block('sound','set volume to '+number('volume',50,0,100)+' %')+block('sound','play sound Meow until done');break;
case'flag':b=block('events','when ⚑ green flag clicked','hat event')+block('looks','say Hello! for 2 seconds');break;
case'click':b=block('events','when this sprite clicked','hat event')+block('looks','say You clicked me! for 2 seconds');break;
case'repeat':b=block('control','repeat '+number('repeats',3,0,6),'control')+block('motion','move 30 steps','nested')+block('control','end','control');break;
case'wait':b=block('control','wait '+number('seconds',1,0,5,.5)+' seconds','control')+block('looks','say Ready!');break;
case'touching':b=block('sensing','touching mouse-pointer ▾ ?','bool');break;
case'key':b=block('sensing','key space ▾ pressed ?','bool');break;
case'add':b=block('looks','say '+block('operators',number('first',3,-99,99)+' + '+number('second',4,-99,99),'reporter'));break;
case'random':b=block('looks','say '+block('operators','pick random '+number('first',1,-99,99)+' to '+number('second',6,-99,99),'reporter'));break;
case'set':b=block('variables','set score ▾ to '+number('points',0,-99,999));break;
case'change':b=block('variables','change score ▾ by '+number('points',1,-99,99));break;
case'custom':case'custom2':b=block('my','define little dance','hat')+block('motion','move '+number('steps',30,0,60)+' steps','nested')+block('motion','turn ↻ 15 degrees','nested')+'<small style="margin-top:8px">Call your block:</small>'+block('my','little dance')+(id==='custom2'?block('my','little dance'):'');break}
$('code').innerHTML=b.replaceAll('<div class="block operators reporter"','<span class="block operators reporter"').replace(/(<span class="block operators reporter"[^>]*>.*?)(<\/div>)/g,'$1</span>');}
const fmt=t=>Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0');
function currentDuration(){const known=manifest?.[categories[active].id]?.duration;return Number.isFinite(voice.duration)&&voice.duration>0?voice.duration:(known||0);}
function updateClock(){const duration=currentDuration(),current=Math.min(duration,pendingSeek!==null?duration*pendingSeek:Number.isFinite(voice.currentTime)?voice.currentTime:0);$('voiceClock').textContent=fmt(current)+' / '+fmt(duration);$('voiceSeek').value=duration?Math.round(current/duration*1000):0;phaseFor(current,duration);}
function applyPendingSeek(){if(pendingSeek===null||voice.readyState<1)return;const duration=currentDuration();if(duration>0){voice.currentTime=duration*pendingSeek;pendingSeek=null;}updateClock();}
function setPhase(next,manual=false){if(manual)phaseManually=true;phase=next;document.querySelector('.learn-pane').hidden=next!=='explain';document.querySelector('.play-pane').hidden=next!=='watch';$('explainPhase').setAttribute('aria-pressed',String(next==='explain'));$('watchPhase').setAttribute('aria-pressed',String(next==='watch'));}
function showTeaching(){setPhase('explain');showBeat(0)}
function showStage(){setPhase('watch')}
// Approximate cue boundaries follow the same spoken transcript's transitions.
const beatPhrases={motion:['Use Motion',"Let's look"],looks:['Use Looks','Here is a real block'],sound:['Use sound','Play sound Meow'],events:['Use events','Here is a real block'],control:["You don't want",'Repeat three'],sensing:['Imagine navigating','The real block'],operators:['Use them','Here is a real oval block'],variables:['Make a box','Set score'],my:['Instead of copying','Define little dance']};
function cueFractions(){const c=categories[active],text=teaching[c.id].narration,phrases=beatPhrases[c.id];const words=t=>t.trim().split(/\s+/).filter(Boolean).length;return [0,...phrases.map((phrase,i)=>{const at=text.indexOf(phrase);return at>=0?words(text.slice(0,at))/words(text):[.3,.55][i]})];}
const useCaseVisuals={
 motion:['Walk across the stage','<path d="M65 95H295" stroke="#4c97ff" stroke-width="5" stroke-linecap="round" marker-end="url(#whyArrow)"/><image class="why-walk" href="./sprites/cat.svg" x="50" y="35" width="68" height="68"/><text x="180" y="130">Move forward</text>'],
 looks:['Tell a story with a speech bubble','<image href="./sprites/cat.svg" x="76" y="52" width="76" height="76"/><rect x="157" y="19" width="131" height="55" rx="17" fill="white" stroke="#9966ff" stroke-width="3"/><path d="M178 74L157 92 203 74" fill="white" stroke="#9966ff" stroke-width="3"/><text x="222" y="52">Hello!</text>'],
 sound:['Play the cat’s sound','<image href="./sprites/cat.svg" x="56" y="52" width="82" height="82"/><path d="M163 72l18 0 24-20v64l-24-20h-18z" fill="#cf63cf"/><path class="why-wave" d="M218 62q32 22 0 46m18-62q48 40 0 78" fill="none" stroke="#cf63cf" stroke-width="5" stroke-linecap="round"/><text x="270" y="35">Meow!</text>'],
 events:['Green flag starts the script','<path d="M70 35v83M72 35q25-16 55 0v43q-28-16-55 0" stroke="#19a55b" fill="#51c477" stroke-width="4"/><path d="M142 76H216" stroke="#ffbf00" stroke-width="5" marker-end="url(#whyArrow)"/><image class="why-pop" href="./sprites/cat.svg" x="232" y="43" width="78" height="78"/><text x="94" y="137">Start</text><text x="272" y="137">Action!</text>'],
 control:['Repeat one dance step','<rect x="51" y="23" width="258" height="46" rx="11" fill="#ffcf72" stroke="#cc8300" stroke-width="2"/><text x="180" y="51">repeat 3</text><g class="why-repeat"><image href="./sprites/cat.svg" x="75" y="75" width="55" height="55"/><image href="./sprites/cat.svg" x="152" y="75" width="55" height="55"/><image href="./sprites/cat.svg" x="229" y="75" width="55" height="55"/></g>'],
 sensing:['Notice a pointer on the cat','<image href="./sprites/cat.svg" x="60" y="38" width="94" height="94"/><path class="why-point" d="M154 53l16 42 10-16 19-6z" fill="#253b51" stroke="white" stroke-width="2"/><rect x="220" y="55" width="92" height="43" rx="20" fill="#b8e5f2" stroke="#5cb1d6" stroke-width="2"/><text x="266" y="82">true</text>'],
 operators:['Add numbers to work out a result','<rect x="36" y="46" width="188" height="66" rx="32" fill="#a7e1a6" stroke="#59c059" stroke-width="3"/><text x="130" y="87" style="font-size:28px">3 + 4</text><path d="M232 79H266" stroke="#59c059" stroke-width="5" marker-end="url(#whyArrow)"/><circle cx="305" cy="79" r="27" fill="white" stroke="#59c059" stroke-width="3"/><text x="305" y="87" style="font-size:27px">7</text>'],
 variables:['Keep track of a score','<rect x="56" y="35" width="122" height="77" rx="12" fill="#ffe3bc" stroke="#ff8c1a" stroke-width="3"/><text x="117" y="65">score</text><text x="117" y="96" style="font-size:27px">2</text><path d="M184 74H240" stroke="#ff8c1a" stroke-width="5" marker-end="url(#whyArrow)"/><text x="211" y="57">+1</text><rect class="why-pop" x="247" y="35" width="65" height="77" rx="12" fill="white" stroke="#ff8c1a" stroke-width="3"/><text x="279" y="85" style="font-size:28px">3</text>'],
 my:['Call your own dance recipe','<rect x="36" y="24" width="150" height="48" rx="10" fill="#ffbcc8" stroke="#ff6680" stroke-width="3"/><text x="111" y="53">little dance</text><path d="M191 47H243" stroke="#ff6680" stroke-width="5" marker-end="url(#whyArrow)"/><image class="why-pop" href="./sprites/cat.svg" x="252" y="12" width="74" height="74"/><rect x="36" y="88" width="150" height="34" rx="6" fill="#bcd9fe"/><text x="111" y="110">move · turn</text><text x="286" y="116">Run it again!</text>']
};
const paletteBoxes={motion:[70,119,105,41],looks:[70,119,165,40],sound:[70,119,181,40],events:[70,119,101,49],control:[70,174,111,68],sensing:[70,119,184,32],operators:[70,119,76,32],variables:[70,194,169,40],my:[70,119,134,31]};
function useCase(){const [label,art]=useCaseVisuals[categories[active].id];$('whyVisual').setAttribute('aria-label',label);$('whyVisual').innerHTML='<svg viewBox="0 0 360 150" aria-hidden="true"><defs><marker id="whyArrow" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path fill="context-stroke" d="M0 0L7 3.5L0 7z"/></marker></defs>'+art+'</svg>';}
function markPalette(){const img=$('editorImage'),photo=$('editorPhoto'),mark=$('paletteHighlight');if(beat!==2||phase!=='explain'||!img.complete){mark.hidden=true;return;}const [x,y,w,h]=paletteBoxes[categories[active].id],i=img.getBoundingClientRect(),r=photo.getBoundingClientRect();Object.assign(mark.style,{left:i.left-r.left+photo.scrollLeft+x*i.width/1363+'px',top:i.top-r.top+photo.scrollTop+y*i.height/936+'px',width:w*i.width/1363+'px',height:h*i.height/936+'px'});mark.hidden=false;}
$('editorImage').addEventListener('load',markPalette);new ResizeObserver(markPalette).observe($('editorPhoto'));
function showBeat(next){const changed=beat!==next;if(changed&&next===1)useCase();beat=next;if(changed){focused=next===2;updateReferenceView();}document.querySelectorAll('[data-explain-beat]').forEach((node,i)=>{node.hidden=i!==next});document.querySelectorAll('[data-beat]').forEach((node,i)=>node.setAttribute('aria-current',String(i===next)));markPalette();}
function phaseFor(current,duration){if(phaseManually||duration<=0)return;const f=current/duration,cues=cueFractions();setPhase(f>=.91?'watch':'explain');if(f<.91)showBeat(f+.003>=cues[2]?2:f+.003>=cues[1]?1:0);}
function pauseTour(message='Paused. Watch or try a block.') {voiceToken++;tourRunning=false;pendingVoice=false;voice.pause();$('listen').textContent='▶ Continue';$('voiceStatus').textContent=message;seq++;$('demoPointer').hidden=true;sound.pause();}
function select(i,j){if(i!==active||voiceCategory!==i){voiceToken++;tourRunning=false;pendingVoice=false;voice.pause();pendingSeek=null;phaseManually=false;showTeaching();voiceCategory=i;voice.src='./block-audio/'+categories[i].id+'.mp3?v=2';voice.playbackRate=Number($('voiceSpeed').value);$('listen').textContent='▶ Play tutorial';$('voiceStatus').textContent='Ready to play';}active=i;which=j;const c=categories[i],e=c.examples[j];reset();heading();updatePalette();$('editorImage').src='./editor-reference/'+c.shot+'.jpg';$('editorImage').alt='Actual Scratch editor showing '+c.name+' blocks';$('editorPhoto').dataset.category=c.id;updateReferenceView();$('referenceCaption').textContent='Find '+c.name+' on the left. Code, Costumes and Sounds are at the top.';$('lessonTitle').textContent=e[1];$('meaning').textContent=e[3];$('try').textContent=e[4];buildCode(e[5]);if(e[5]==='touching'||e[5]==='key')monitor('false');if(e[5]==='set'||e[5]==='change')monitor('score = 0');if(e[5]==='move'||e[5]==='turn')monitor('x: '+Math.round(x)+' · y: '+Math.round(y)+' · direction: 90°');updateClock();}
function chooseCategory(i){if(i<0||i>=categories.length)return;phaseManually=false;const resume=tourRunning;pauseTour();select(i,0);showTeaching();if(resume)startNarration();}
async function startNarration(){if(pendingVoice||tourRunning)return;phaseManually=false;const mine=++voiceToken;pendingVoice=true;tourRunning=true;$('listen').textContent='Ⅱ Pause';$('voiceStatus').textContent='Playing '+categories[active].name;try{applyPendingSeek();if(pendingSeek===null&&(voice.ended||(currentDuration()>0&&voice.currentTime>=currentDuration()-.1))){voice.currentTime=0;updateClock();}await voice.play();if(mine!==voiceToken)return;pendingVoice=false;updateClock();}catch{if(mine===voiceToken){pendingVoice=false;tourRunning=false;$('listen').textContent='▶ Retry narration';$('voiceStatus').textContent='Narration could not play. You can still read the category explanation.'}}}
async function showAutoExample(mine){if(which!==0)select(active,0);if(!tourRunning||mine!==voiceToken||!auto)return;
 $('voiceStatus').textContent='Watch '+categories[active].examples[0][0]+' in action';const id=categories[active].examples[0][5];showStage();await wait(250);if(mine!==voiceToken||!tourRunning||!auto)return;
 if(id==='touching'){$('demoPointer').hidden=false;senses(true);await wait(1100);if(mine!==voiceToken)return;$('demoPointer').hidden=true;senses(false)}
 else if(id==='set'){score=5;monitor('score = 5');showResult('Scratch remembers the previous score.');await wait(900);if(mine!==voiceToken)return;await run('auto')}
 else await run('auto');
 await wait(1700);
 if(mine!==voiceToken||!tourRunning||!auto)return;
 if(active<categories.length-1){select(active+1,0);showTeaching();startNarration()}else{tourRunning=false;$('listen').textContent='▶ Play again';$('voiceStatus').textContent='All nine block categories explained. Choose any color to explore again.';}
}
voice.addEventListener('timeupdate',updateClock);voice.addEventListener('loadedmetadata',()=>{applyPendingSeek();updateClock()});voice.addEventListener('ended',()=>{updateClock();if(tourRunning&&auto){showAutoExample(voiceToken)}else{showStage();tourRunning=false;$('listen').textContent='▶ Replay category';$('voiceStatus').textContent='Category complete. Try the examples or choose the next color.'}});
function senses(on){const mode=categories[active].examples[which][5];if(mode==='touching' || mode==='key'){monitor(on?'true':'false');showResult(on?'true: Scratch noticed it!':'false: not happening right now.');}}
async function playMeow(t){sound.volume=volume/100;sound.currentTime=0;try{await sound.play();monitor('Volume '+volume+'%');showResult(volume===0?'Volume is 0%: the sound plays silently.':'Playing Meow…');await wait(1000);if(alive(t))showResult('The sound finished. The next instruction can run.')}catch{if(alive(t))showResult('Sound could not load. Try Meow in the real Scratch editor.');}}
async function run(source='button'){if(source!=='auto'&&tourRunning)pauseTour('Paused for hands-on practice.');const id=categories[active].examples[which][5],t=++seq;hasRun=true;
switch(id){
case'move':{const n=val('steps',10,-100,100);move(n);monitor('x: '+Math.round(x)+' · y: '+Math.round(y));showResult(n===0?'0 steps: the cat stays exactly where it is.':'Moved '+n+' steps. Change the number; run again.');break}
case'turn':{const n=val('degrees',15,-360,360);turn+=n;setCat();monitor('direction: '+(((90+turn+180)%360+360)%360-180)+'°');showResult('Turned '+n+' degrees. 360° is a full turn.');break}
case'say':{const w=$('words').value,sec=val('seconds',2,0,5);bubble(w);showResult('The cat says “'+w+'” for '+sec+' seconds.');await wait(sec*1000);if(alive(t))bubble('');break}
case'costume':costume++;setCat();showResult('Changed to costume '+(costume%2+1)+'. Same sprite, different picture.');break;
case'volume':volume=val('volume',50,0,100);await playMeow(t);break;
case'sound':await playMeow(t);break;
case'flag':case'click':if(id==='click'&&source!=='cat'){showResult('Now click the cat itself to trigger this event.');break}bubble(id==='flag'?'Hello!':'You clicked me!');showResult('Event triggered → the block underneath runs.');await wait(2000);if(alive(t))bubble('');break;
case'repeat':{const count=Math.round(val('repeats',3,0,6));for(let i=0;i<count;i++){if(!alive(t))return;move(30);monitor((i+1)+' of '+count+' repeats');showResult('Repeat '+(i+1)+': move 30 steps');await wait(480)}if(alive(t))showResult(count+' repeats × 30 steps = '+(count*30)+' steps (the stage has edges).');break}
case'wait':{const sec=val('seconds',1,0,5);bubble('');showResult('Waiting '+sec+' seconds…');await wait(sec*1000);if(alive(t)){bubble('Ready!');showResult('Wait finished. Now the next block runs.')}break}
case'touching':senses(touching);showResult('Move the pointer onto the cat, or tap it.');break;
case'key':senses(false);break;
case'add':{const a=val('first',3,-99,99),b=val('second',4,-99,99);bubble(String(a+b));showResult(a+' + '+b+' = '+(a+b)+'. The green oval reports that number.');break}
case'random':{const a=Math.round(val('first',1,-99,99)),b=Math.round(val('second',6,-99,99)),lo=Math.min(a,b),hi=Math.max(a,b),v=lo+Math.floor(Math.random()*(hi-lo+1));bubble(String(v));showResult('Scratch chose '+v+' between '+lo+' and '+hi+'. Run again!');break}
case'set':score=val('points',0,-99,999);monitor('score = '+score);showResult('The old number was replaced. Score is now '+score+'.');break;
case'change':{const old=score,n=val('points',1,-99,99);score+=n;monitor('score = '+score);showResult(old+' + '+n+' = '+score+'. Scratch remembered the old value.');break}
case'custom':case'custom2':{const n=val('steps',30,0,60),calls=id==='custom2'?2:1;for(let i=0;i<calls;i++){if(!alive(t))return;move(n);await wait(450);if(!alive(t))return;turn+=15;setCat();showResult('Call '+(i+1)+': moved '+n+' steps and turned 15° using the same definition.');await wait(500)}break}
}}
$('run').onclick=()=>run();$('reset').onclick=()=>{if(tourRunning)pauseTour();reset();const id=categories[active].examples[which][5];if(id==='set'||id==='change')monitor('score = 0');if(id==='touching'||id==='key')monitor('false');};
$('catwrap').addEventListener('pointerenter',()=>{touching=true;if(categories[active].examples[which][5]==='touching')senses(true)});
$('catwrap').addEventListener('pointerleave',()=>{touching=false;if(categories[active].examples[which][5]==='touching')senses(false)});
$('catwrap').addEventListener('pointerdown',()=>{touching=true;if(categories[active].examples[which][5]==='touching')senses(true)});
$('catwrap').addEventListener('pointerup',()=>{if(categories[active].examples[which][5]==='touching'){setTimeout(()=>{touching=false;senses(false)},500)}});
$('catwrap').onclick=()=>{if(categories[active].examples[which][5]==='click')run('cat')};
document.addEventListener('keydown',e=>{if(e.code!=='Space'||e.target.tagName==='INPUT'||categories[active].examples[which][5]!=='key')return;e.preventDefault();held=true;senses(true)});document.addEventListener('keyup',e=>{if(e.code==='Space'&&held){held=false;senses(false)}});
$('run').addEventListener('pointerdown',()=>{if(categories[active].examples[which][5]==='key'){held=true;senses(true)}});$('run').addEventListener('pointerup',()=>{if(held){held=false;senses(false)}});
function updateReferenceView(){const photo=$('editorPhoto');photo.classList.toggle('focus',focused);photo.scrollTop=0;photo.scrollLeft=0;$('focusRef').textContent=focused?'Show whole editor':'Enlarge block palette';$('focusRef').setAttribute('aria-pressed',String(focused));photo.tabIndex=focused?0:-1;requestAnimationFrame(markPalette);}
$('focusRef').onclick=()=>{focused=!focused;updateReferenceView();};
$('listen').onclick=()=>tourRunning?pauseTour():startNarration();
$('explainPhase').onclick=()=>{setPhase('explain',true);showBeat(0);};$('watchPhase').onclick=()=>setPhase('watch',true);
document.querySelectorAll('[data-beat]').forEach((button,i)=>button.onclick=()=>{pauseTour('Ready to play');phaseManually=true;pendingSeek=cueFractions()[i];applyPendingSeek();showBeat(i);setPhase('explain');updateClock();});
$('stopVoice').onclick=()=>{const resume=tourRunning;pauseTour('Category restarted.');pendingSeek=null;phaseManually=false;voice.currentTime=0;select(active,0);updateClock();if(resume)startNarration()};
$('previous').onclick=()=>chooseCategory(active-1);$('next').onclick=()=>chooseCategory(active+1);
$('voiceSeek').oninput=()=>{const fraction=Number($('voiceSeek').value)/1000;phaseManually=false;pendingSeek=fraction;pauseTour('Narration ready at the selected time.');applyPendingSeek();updateClock()};
$('voiceSpeed').onchange=()=>voice.playbackRate=Number($('voiceSpeed').value);
$('autoVoice').onclick=()=>{auto=!auto;$('autoVoice').setAttribute('aria-pressed',String(auto));$('autoVoice').textContent='Auto: '+(auto?'On':'Off');if(!auto&&voice.ended&&tourRunning)pauseTour('Auto advance is off. Choose the next category when you are ready.')};
function updateFullscreen(){const on=!!document.fullscreenElement||immersiveFallback;document.body.classList.toggle('immersive-watch',on);$('full').setAttribute('aria-label',on?'Exit full screen':'Full screen');$('full').title=on?'Exit full screen (Esc)':'Full screen';$('full').textContent=on?'⤢ Exit':'⛶';}
function exitImmersive(){if(immersiveFallback){immersiveFallback=false;updateFullscreen();window.scrollTo({top:savedPageScroll,behavior:'instant'});}else if(document.fullscreenElement)document.exitFullscreen?.().catch(()=>{});}
$('full').onclick=async()=>{if(immersiveFallback||document.fullscreenElement){exitImmersive();return;}try{if(!document.documentElement.requestFullscreen)throw new Error('No fullscreen API');await document.documentElement.requestFullscreen();}catch{savedPageScroll=window.scrollY;immersiveFallback=true;updateFullscreen();}};
document.addEventListener('fullscreenchange',()=>{updateFullscreen();});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&immersiveFallback){e.preventDefault();exitImmersive();}});
$('theme').onclick=()=>{const d=document.documentElement;d.dataset.theme=d.dataset.theme==='dark'?'light':'dark';$('theme').textContent=d.dataset.theme==='dark'?'☀':'☾'};
select(0,0);
