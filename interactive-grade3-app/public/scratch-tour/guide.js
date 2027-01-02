import {installTimelineArrowSeek} from '../player-keyboard-seek.js?v=1';
import {createRecordingCache} from './audio-track.js?v=1';
const $=id=>document.getElementById(id);
const lessons=await fetch('./lessons.json').then(r=>{if(!r.ok)throw Error('Lessons unavailable');return r.json()});
const colors=['#7563c6','#2563ba','#0c8f91','#be7a16','#ae4487','#17823d','#d65148','#3e72c4','#8b5c26','#7c43a4'];
const boxes={all:[.005,.005,.99,.98],top:[.006,.005,.43,.045],tabs:[.002,.057,.225,.048],palette:[.003,.101,.225,.78],cat:[.003,.103,.043,.423],workspace:[.23,.10,.40,.87],stage:[.64,.102,.354,.382],flag:[.64,.05,.054,.045],sprites:[.64,.493,.295,.50],props:[.64,.49,.295,.111],choose:[.883,.925,.045,.06],backdrop:[.94,.493,.055,.50],visual:[.02,.101,.612,.87],firstBlock:[.05,.125,.115,.065],move10:[70/1363,119/936,105/1363,41/936],repeat10:[70/1363,174/936,111/1363,68/936],wait1:[70/1363,119/936,111/1363,37/936],stack:[.29,.20,.15,.135],library:[.02,.03,.96,.94]};
const O=(title,shot,box,where,text,prompt,answer,kind,tip='')=>({title,shot,box,where,text,prompt,answer,kind,tip,phase:'EXPLORE',duration:Math.max(13,Math.ceil((text.length+prompt.length+answer.length)/13)+4)});
const orientation=[
 O('Your first superpower: make a character come alive','running','stage','A real program is running on the stage.','Scratch is a playground for ideas. Make a cat talk, create a game, design a story or build a math quiz. A few colorful blocks can make something happen!','What would YOU make first?','Start with a tiny win: move and say hello. You can turn it into your own story later.','welcome','You do not need to memorize anything today.'),
 O('Meet the whole workspace','code','all','Left: blocks · Center: code · Right: results.','This is the actual Scratch editor. The left has your toolbox, the middle is where you build instructions, and the right shows the result. Each part has a different job.','Where will you see the cat actually move?','On the stage at the right. The middle is where you tell it what to do.','layout'),
 O('The top bar: your project tools','file','top','File, Edit, Settings, Tutorials and Debug.','Use File to start a new project or save a copy. Edit helps undo mistakes. Tutorials give ideas. Settings changes how the editor looks. You can safely start with a blank project.','What should you do before starting a new project if you want to keep your old one?','Save the previous project first. Creating a new project is not the same as saving work.','file'),
 O('The three tabs: Code, Costumes, Sounds','code','tabs','Click the tabs above the left and middle panels.','Code is where instructions live. Costumes changes how a sprite looks. Sounds manages sounds it can use. Switch tabs without losing your code.','Which tab would you use to change the cat’s drawing?','Costumes! Return to Code to add instructions.','tabs'),
 O('Your block toolbox: colors have jobs','code','cat','The colorful categories are down the far-left side.','Each color is a family of blocks. Blue makes movement, purple changes appearance, yellow starts scripts, orange repeats or decides, light blue notices things, green calculates and orange-red remembers values.','Do you have to type code?','No. Drag blocks from the palette and snap them together.','categories'),
 O('Motion: make a sprite move','code','palette','Select blue Motion and find move or turn.','A move block tells the selected sprite to travel. A turn block changes its direction. The x and y numbers locate a sprite. You’ll use these to make a character explore.','What happens if you change move 10 to move 40?','Four times the intended distance, unless the character reaches the stage edge.','motion'),
 O('Looks and Sound: make it expressive','looks','palette','Purple Looks changes appearance. Sound has pink blocks.','Looks makes a sprite talk, change costumes, grow or change effects. Sound blocks can play a sound already available in the Sounds tab. Together these can make a game feel alive.','Can a sprite change how it looks without changing its position?','Yes! A costume or effect is not a movement instruction.','looks'),
 O('Sound blocks: start or wait','sound-blocks','palette','The pink Sound category has start sound and play sound until done.','Start sound lets the next block run right away. Play sound until done waits before moving to the next block. Choose a sound the sprite already has. This animation describes the difference without playing sounds.','Which block waits until the sound finishes?','Play sound until done. Start sound continues while the sound plays.','sound'),
 O('Events: the starting signal','events','firstBlock','Yellow Events contains the green flag hat and click/key hats.','A program needs something to start it. The green flag can begin a story. A key or clicking a sprite can begin another script. Hat blocks have a rounded top and belong at the top of a stack.','What happens to a loose movement block when you click the green flag?','It does not run as part of a green flag script unless connected below that event.','event'),
 O('Control: repeat or decide','control','palette','Orange Control has repeat, forever, if, and wait.','Repeat runs a group of blocks more than once. Wait pauses the script. If checks a condition before running its inside blocks. The C-shaped blocks can hold other blocks.','How many quarter turns make one full turn?','Four! Repeat 4 with turn 90 makes one whole circle.','loop'),
 O('Sensing and Operators: ask and think','sensing','palette','Light-blue Sensing notices inputs; green Operators calculate.','Sensing can ask a player a question or tell whether a key is pressed. Operators compare numbers and combine answers. These blocks help your project decide what to do.','If you ask 3 × 4 and the answer is 12, is answer = 12 true?','Yes. The if block can use that true/false result.','logic'),
 O('Operators: make numbers and decisions','operators','palette','Green Operators has plus, minus, equals, and true/false comparisons.','Use a reporter block inside a number or condition. Add 2 + 3, compare answer with 12, or pick a random number for a game. Operators return a result; they do not start a program by themselves.','What does 2 + 3 report?','5. You can put the answer into a move block, variable or comparison!','logic'),
 O('Variables: remember the score','variables','palette','Make a Variable creates a named value you can change.','A variable is a little named box of information. A game can set Score to 0 when it starts and add a point each time you catch a star. My Blocks can package a routine later when you use it many times.','If your score is 0 and you collect three stars, what is it?','3 points. Set resets a number; change adds to it.','score'),
 O('My Blocks: a reusable trick','my-blocks','palette','Pink My Blocks has Make a Block.','When you have a dance or routine you use a lot, you can name your own block. Scratch can run the same group of instructions whenever you call it. This is an optional tool for later.','Why name a routine you use many times?','It is easier to reuse and fix. You can learn this after the first projects.','event'),
 O('Code area: drag, snap and build','events','workspace','Drag a block from the left into the dotted space.','The code area is the middle. Put the yellow hat down first, then attach instructions underneath. You can move a whole stack by dragging its top block. A gap means the blocks are not connected.','Where do the blocks from the toolbox go?','Into the code area. They do not go onto the stage.','layout'),
 O('A real block, placed!','event-placed','stack','This screenshot was taken after dragging the actual hat block.','Drag the green flag hat into the middle. See the rounded yellow block? Now we have the starting signal. Next, select Motion to find a blue movement block.','Is the project ready to move yet?','Not yet. The event has no instruction underneath.','event'),
 O('Snap the motion block below it','motion-placed','stack','Actual editor: the blue block is attached to the yellow hat.','Drag move 10 steps below the green flag hat until they snap. Scratch will run the yellow signal, then the blue instruction. Click the green flag to see it move.','What if the two blocks are side by side, not connected?','The movement will not run from the flag. Connect the puzzle-like shapes.','motion'),
 O('Add a speech block','looks-placed','stack','Actual editor: yellow → blue → purple.','Choose Looks. Drag say Hello! for 2 seconds under the blue block. Your three blocks now form a sequence: start, move, then speak.','What if you remove the purple block?','The cat still moves, but it no longer says Hello!','looks'),
 O('Run and stop: watch your idea','running','stage','Green flag starts the script; red stop ends running scripts.','Click the green flag above the stage. The cat moves and says Hello! This is the first project actually running. Click red stop if you want to stop a running program.','Will the green flag always return the cat to the center?','No. You can add a go to x: 0 y: 0 block if you want a fresh position each time.','welcome'),
 O('Sprites: choose your own characters','sprite-library','library','Choose a Sprite opens the real sprite library.','A sprite is a character or object with its own code. The default cat is only a beginning. Choose a star, robot or another character. Click its thumbnail below the stage to code that sprite.','If you select a star, does the cat’s code become the star’s code?','No. Each sprite has its own scripts.','sprites'),
 O('Sprite controls: position, size, direction','code','props','The sprite properties are directly below the stage.','Name your sprite, set x and y, change its size, turn it or hide it. A size of 100 is normal. x moves left and right; y moves up and down. Watch the stage while these values change.','Which number changes when you move straight up?','The y value; x stays the same.','coords'),
 O('Costumes: a character can act','costumes','visual','The Costumes tab shows the cat’s two pictures and paint tools.','Each costume is a drawing of the same sprite. Change between two drawings quickly to make it look as if it is walking. The paint tools let you customize the drawings.','Does changing costumes create a new sprite?','No. It changes the current sprite’s look.','costume'),
 O('Sounds: choose a sound for your idea','sounds','visual','The Sounds tab manages a sprite’s sound list and editing area.','You can choose a sound from the library or use the sound already in a sprite. Then Code → Sound gives instructions for playing it. This guide shows the controls without playing sound.','Can a sprite have more than one sound?','Yes. Pick which sound to use in the block’s dropdown.','sound'),
 O('Backdrops: build your world','backdrop-library','library','Choose a Backdrop opens the real backdrop library.','The stage background is the scenery, not a sprite. Try a park, space or a classroom. Characters can move in front of that background and switch it as a story changes.','Can a background help tell the story?','Absolutely. A different background can make a new location or level.','backdrop'),
 O('Save your idea and start the adventure','file','top','File and your project controls are in the top bar.','You can work without signing in; save a local copy with File → Save to your computer. Sign in to save online. Keep projects unshared unless a parent agrees. Now you know the workspace. Let’s build!','What are our three power steps?','Imagine something, build one tiny piece, then test it. Keep improving!','finish')
];
const maps={
 hello:{shot:'motion-before',kind:'motion',badge:'First win',hook:'Make a tiny character do exactly what you imagine!',short:['Move farther','Swap speech and move']},
 coordinates:{shot:'code',kind:'coords',badge:'Map maker',hook:'Give your character a secret map and explore it.',short:['Find (20, 20)','Try (−50, 40)']},
 spin:{shot:'control',kind:'loop',badge:'Dance director',hook:'Teach a cat a dance without copying instructions.',short:['Eight short turns','Slow down the dance']},
 costumes:{shot:'costumes',kind:'costume',badge:'Animator',hook:'Bring a character to life with two pictures.',short:['Compare speed','Add movement']},
 keyboard:{shot:'events',kind:'keyboard',badge:'Game controller',hook:'Turn your keyboard into a game controller.',short:['Right, right, up','Unequal steps']},
 'click-art':{shot:'looks',kind:'color',badge:'Color inventor',hook:'Make your own color-changing magic toy.',short:['Empty space or star?','Try two effects']},
 score:{shot:'variables',kind:'score',badge:'Game builder',hook:'Build a game that remembers points.',short:['Score and reset','Double points']},
 story:{shot:'events',kind:'story',badge:'Story director',hook:'Make two characters talk using hidden messages.',short:['Who talks first?','Wrong message']},
 quiz:{shot:'operators',kind:'logic',badge:'Quiz master',hook:'Put a tiny brain inside your math quiz.',short:['Right versus wrong','Change answer key']}
};
// Post-build experiments and debugging deliberately reference the actual category
// that supplies the named instruction, not the lesson's original theme image.
const actionReferences={
 hello:{experiments:[['code','move10'],['looks-placed','stack']],debug:[['looks-placed','stack'],['code','props']],stretch:['looks','palette']},
 coordinates:{experiments:[['code','palette'],['code','palette']],debug:[['code','palette'],['code','palette']],stretch:['code','palette']},
 spin:{experiments:[['control','repeat10'],['control','wait1']],debug:[['control','wait1'],['control','repeat10']],stretch:['control','repeat10']},
 costumes:{experiments:[['control','wait1'],['code','move10']],debug:[['costumes','visual'],['control','repeat10']],stretch:['code','move10']},
 keyboard:{experiments:[['events','palette'],['code','palette']],debug:[['events','palette'],['code','palette']],stretch:['events','palette']},
 'click-art':{experiments:[['code','stage'],['looks','palette']],debug:[['code','sprites'],['looks','palette']],stretch:['looks','palette']},
 score:{experiments:[['variables','palette'],['variables','palette']],debug:[['variables','palette'],['variables','palette']],stretch:['sound-blocks','palette']},
 story:{experiments:[['events','palette'],['events','palette']],debug:[['code','sprites'],['events','palette']],stretch:['events','palette']},
 quiz:{experiments:[['sensing','palette'],['operators','palette']],debug:[['control','palette'],['sensing','palette']],stretch:['control','palette']}
};
const teach=(l,i)=>{
 const m=maps[l.id],d=l.deeper,refs=actionReferences[l.id],source=m.shot,box=source==='costumes'?'visual':source==='code'?'props':'palette';
 const C=(title,text,prompt,answer,phase,variant,shot=source,focus=box,tip='')=>({title,text,prompt,answer,phase,variant,shot,box:focus,where:'Find the matching controls in the real Scratch screenshot; the next steps show how to assemble the exact blocks.',kind:m.kind,tip,duration:Math.max(18,Math.ceil((text.length+prompt.length+answer.length)/13)+5)});
 return [
  C(m.hook,l.why+' '+d.why,'Imagine this: '+d.analogy,l.goal,'WHY IT WORKS',0,source,box),
  C('Plan your mission',l.goal+' Break it into a start signal, instructions and a test.',l.predict,l.choices[l.correct]+'. '+l.explain,'PREDICT',0,'events','palette','Next, we will build this project from a blank Scratch workspace.'),
  ...d.experiments.map((e,j)=>C(m.short[j],e.change+' '+e.test,e.predict,e.expected,'TRY IT',j+1,...refs.experiments[j],'Tap Show me after you predict. Then try this change in the real editor.')),
  ...d.debug.map((e,j)=>C('Detective time: '+(j===0?'Find the bug':'Fix one thing'),e.symptom,'Where would you look first?',e.fix,'DEBUG',j+1,...refs.debug[j],'Find only one change and test again.')),
  C('Make it yours!',d.stretch.task,'Need a clue?',d.stretch.hint+' '+d.stretch.success,'CREATIVE CHALLENGE',0,...refs.stretch,'A working small project is a win. Try your own idea, then show someone!'),
 ];
};
const shotMap={file:'file',sprite:'sprite-library',stage:'code',Events:'events',Motion:'code',Looks:'looks',Sound:'sound-blocks',Control:'control',Sensing:'sensing',Operators:'operators',Variables:'variables','My Blocks':'my-blocks'};
const helloScreens=['file','code','event-placed','motion-placed','looks-placed','running'];
function buildReference(l,step,i){if(step.zone==='sprite'){if(l.id==='costumes')return ['costumes','visual'];if(['click-art','score'].includes(l.id)||l.id==='story'&&i===1)return ['sprite-library','library'];return ['code',l.id==='story'?'sprites':'props'];}if(l.id==='hello')return [helloScreens[i],step.zone==='file'?'top':step.zone==='stage'?'stage':'stack'];if(step.zone==='Motion'&&/^Click blue Motion.*move 10 steps|^Drag [“\"]move 10 steps/.test(step.action))return ['code','move10'];return [shotMap[step.zone]||'code',step.zone==='file'?'top':step.zone==='stage'?'stage':'palette'];}
function buildScenes(l){return l.steps.map((step,i)=>({title:step.zone==='file'?'Start with a blank project':step.zone==='sprite'?'Choose the character':step.zone==='stage'?'Run your project!':step.focus?'Find '+step.focus:step.zone==='Variables'&&step.block===undefined?'Create a variable':'Build with '+step.zone,shot:buildReference(l,step,i)[0],box:buildReference(l,step,i)[1],where:'Animated construction shows the exact block sequence. The real screenshot is a reference for the editor controls.',text:step.action,prompt:'What you should see',answer:step.check,kind:'build',phase:step.zone==='stage'?'RUN & TEST':'BUILD YOUR PROJECT',duration:Math.max(step.zone==='stage'?18:9,Math.ceil((step.action.length+step.check.length)/14)+4),buildStep:i,tip:'Follow the highlighted action in Scratch, one small step at a time.'}))}
const chapters=[{id:'orientation',title:'1 · Meet Scratch',mission:'Explore the real workspace and celebrate your first working program.',badge:'Explorer',scenes:orientation},...lessons.map((l,i)=>{const t=teach(l,i);return {id:l.id,title:(i+2)+' · '+l.title,mission:l.goal,badge:maps[l.id].badge,scenes:[...t.slice(0,2),...buildScenes(l),...t.slice(2)],lesson:l}})];
const guideAudio=await fetch('./guide-audio/manifest.json?v=1').then(r=>r.ok?r.json():null).catch(()=>null);
const plan=chapters.flatMap((c,ci)=>c.scenes.map((s,si)=>({...s,ci,si,c}))).map((s,i)=>{const key=String(i+1).padStart(3,'0')+'-'+s.c.id+'-'+String(s.si+1).padStart(2,'0');const audio=guideAudio?.[key];return {...s,key,audio,duration:Number(audio?.duration)>0?Number(audio.duration):s.duration};}),starts=[];let total=0;for(const s of plan){starts.push(total);total+=s.duration}const ranges=chapters.map((c,i)=>({first:plan.findIndex(s=>s.ci===i),last:plan.findLastIndex(s=>s.ci===i)}));
const qs=new URLSearchParams(location.search);let index=ranges[Math.max(0,chapters.findIndex(c=>c.id===qs.get('lesson')))].first,time=0,playing=false,auto=true,speed=1,scope='all',last=0,replay=false,full=false,zoom=false,revealed=false,revealOverride=false,lastScene=-1,manual=0,keyX=0,keyY=0,keyChanged=false,answerKey=12,completed=[],seen=new Set(),embedReady=false,showActual=false,lastFrameKey='',cueManual=null,cameraManual=false,cameraPhase=-1,cameraDetail='',cameraDetailLabel='';
try{const previous=JSON.parse(localStorage.getItem('scratch-unified-seen-v1')||'[]');if(Array.isArray(previous))seen=new Set(previous);}catch{}
const sceneKey=s=>s.c.id+':'+s.si;
const shortLessons=['Meet Scratch','Hello Scratch','Move on a map','Spin dance','Costumes','Arrow keys','Color star','Star collector','Two friends','Math quiz'];
completed=chapters.filter(c=>c.scenes.every((_,i)=>seen.has(c.id+':'+i))).map(c=>c.id);
const fmt=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0'),sc=()=>plan[index],range=()=>({first:0,last:plan.length-1}),el=(tag,txt)=>{const e=document.createElement(tag);e.textContent=txt;return e};
const clamp=(n,a,b)=>Math.max(a,Math.min(b,n)),esc=s=>String(s).replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));
// One prerecorded human-sounding neural voice track per real scene. The media clock,
// not a synthetic animation timer, controls the camera, scene duration, and transport.
const narration=new Audio(),guideRecordings=createRecordingCache();narration.preload='metadata';narration.preservesPitch=true;
const ccStorage='scratch-guide-cc-v1';
let captionsOn=true,transcriptScene=-1;
try{captionsOn=localStorage.getItem(ccStorage)!=='off';}catch{}
// Use the already measured recording intervals and exact spoken strings. The
// existing instructional reveal boundary is reused inside the second segment
// when it contains a question and answer; it is not a word-level timestamp.
function narrationCues(scene){
 const a=scene.audio;if(!a)return [];
 const cues=[{start:0,end:a.firstDuration,text:a.first}];
 if(scene.kind==='build'){cues.push({start:a.secondStart,end:a.duration,text:a.second});return cues;}
 const revealAt=Math.min(a.duration*.91,a.secondStart+(a.duration-a.secondStart)*.55);
 const spokenPrompt=String(scene.prompt??'').replaceAll('×','times').trim(),second=String(a.second??'');
 if(spokenPrompt&&second.startsWith(spokenPrompt)){
  const question=second.slice(0,spokenPrompt.length).trim(),answer=second.slice(spokenPrompt.length).trim();
  if(question)cues.push({start:a.secondStart,end:revealAt,text:question});
  if(answer)cues.push({start:revealAt,end:a.duration,text:answer});
 }else if(second){
  // Fail safe: an unmatched future question never reveals its answer early.
  cues.push({start:revealAt,end:a.duration,text:second});
 }
 return cues;
}
let captionScene=-1,captionCues=[];
function renderNarrationCaption(){
 const strip=$('guideCaption');
 if(captionScene!==index){captionScene=index;captionCues=narrationCues(sc());}
 const cue=captionCues.find(c=>time>=c.start&&time<c.end);
 const text=cue?.text??'';
 if(strip.textContent!==text)strip.textContent=text;
 strip.hidden=!captionsOn||!sc().audio;
 $('cc').setAttribute('aria-pressed',String(captionsOn));
}
function renderGuideTranscript(){
 const panel=$('guideTranscript');if(panel.hidden)return;
 const s=sc(),a=s.audio;
 if(transcriptScene!==index){
  transcriptScene=index;$('guideTranscriptTitle').textContent=s.title;
  $('guideTranscriptNote').hidden=!a||s.kind==='build';
  const rows=$('guideTranscriptRows');rows.replaceChildren();
  if(!a){rows.append(el('p','Narration unavailable.'));return;}
  for(const [offset,text] of [[0,a.first],[a.secondStart,a.second]]){
   const button=el('button','');button.type='button';button.className='guide-transcript-row';button.dataset.offset=String(offset);
   const stamp=el('b',fmt(starts[index]+offset-starts[range().first]));const line=el('span',text);
   button.append(stamp,line);button.addEventListener('click',()=>jump(index,offset,playing));rows.append(button);
  }
 }
 for(const row of $('guideTranscriptRows').querySelectorAll('button[data-offset]')){
  const active=!!a&&(Number(row.dataset.offset)===0?time<a.firstDuration:time>=a.secondStart&&time<a.duration);
  if(row.getAttribute('aria-current')!==String(active))row.setAttribute('aria-current',String(active));
 }
}
function setGuideTranscript(open,restoreFocus=false){
 $('guideTranscript').hidden=!open;$('transcript').setAttribute('aria-expanded',String(open));
 if(open){transcriptScene=-1;renderGuideTranscript();}
 else if(restoreFocus)$('transcript').focus();
}
$('cc').addEventListener('click',()=>{captionsOn=!captionsOn;try{localStorage.setItem(ccStorage,captionsOn?'on':'off');}catch{}renderNarrationCaption();});
$('transcript').addEventListener('click',()=>setGuideTranscript($('guideTranscript').hidden));
$('guideTranscriptClose').addEventListener('click',()=>setGuideTranscript(false,true));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('guideTranscript').hidden){e.preventDefault();e.stopImmediatePropagation();setGuideTranscript(false,true);}},true);
window.SJPlayerPreferences.mountVolumeOnly({transport:'.control-row',volume:{available:true,apply:v=>{narration.volume=v;narration.muted=v===0;}}});

let voiceIndex=-1,voiceLoadedIndex=-1,voicePendingSeek=null,voicePendingPlay=false,voiceToken=0,voiceLoadToken=0,voiceReadyPromise=Promise.resolve(false),voiceError=false;
function voiceStatus(message){$('guideVoiceStatus').textContent=message;}
function applyVoiceSeek(){if(voicePendingSeek===null||voiceLoadedIndex!==voiceIndex||narration.readyState<1)return;try{narration.currentTime=Math.min(voicePendingSeek,Number.isFinite(narration.duration)?narration.duration:sc().duration);voicePendingSeek=null;}catch{}}
const recordingPath=i=>plan[i]?.audio?'./guide-audio/'+plan[i].key+'.mp3?v=1':null;
function loadVoice(i,offset=0){
 const s=plan[i],retry=voiceError;voiceToken++;voicePendingPlay=false;narration.pause();voiceError=false;voicePendingSeek=offset;
 if(!s.audio){voiceIndex=-1;voiceLoadedIndex=-1;voiceStatus('Narration unavailable');return false;}
 const path=recordingPath(i),next=recordingPath(i+1);
 if(voiceIndex!==i||retry||voiceLoadedIndex!==i){
  const mine=++voiceLoadToken;voiceIndex=i;voiceLoadedIndex=-1;
  voiceReadyPromise=guideRecordings.get(path).then(url=>{
    if(mine!==voiceLoadToken||voiceIndex!==i)return false;
    voiceLoadedIndex=i;narration.src=url;narration.playbackRate=speed;
    guideRecordings.retain([path,next]);guideRecordings.prefetch(next);applyVoiceSeek();return true;
  }).catch(()=>{if(mine===voiceLoadToken){voiceError=true;playing=false;voiceStatus('Narration could not load. Press Play to retry.');render();}return false;});
 }
 narration.playbackRate=speed;applyVoiceSeek();return true;
}
async function beginVoice(){
 if(!playing||voicePendingPlay||voiceError)return;
 if(voiceIndex!==index&&!loadVoice(index,time)){playing=false;render();return;}
 if(!sc().audio){playing=false;voiceStatus('Narration unavailable');render();return;}
 if(sc().kind==='build'&&!embedReady){voiceStatus('Preparing example…');return;}
 const mine=++voiceToken;voicePendingPlay=true;voiceStatus('Preparing narration…');
 try{
  const ready=await voiceReadyPromise;if(mine!==voiceToken||!playing)return;
  if(!ready)throw new Error('Recording unavailable');applyVoiceSeek();narration.playbackRate=speed;await narration.play();
  if(mine!==voiceToken)return;voicePendingPlay=false;voiceStatus('Playing narration');render();
 }catch{if(mine!==voiceToken)return;voicePendingPlay=false;voiceError=true;playing=false;voiceStatus('Audio could not play. Press Play to retry.');render();}
}
function pauseVoice(){if(voicePendingPlay||!narration.paused){voiceToken++;voicePendingPlay=false;narration.pause();}if(!voiceError&&sc().audio)voiceStatus(time>0?'Paused':'Press play for narration');}
function finishVoice(){if(!playing||voiceIndex!==index||voiceLoadedIndex!==index||!narration.ended)return;time=sc().duration;saveDiscovery();if(replay||!auto||index===range().last){playing=false;replay=false;voiceStatus('Scene complete');render();}else jump(index+1,0,true);}
narration.addEventListener('loadedmetadata',()=>{applyVoiceSeek();if(playing&&!voicePendingPlay&&narration.paused)beginVoice();});
narration.addEventListener('ended',finishVoice);
narration.addEventListener('error',()=>{if(voiceIndex<0)return;voiceError=true;voicePendingPlay=false;playing=false;voiceStatus('Narration could not load. Press Play to retry.');render();});
function progress(){
 const c=sc().c,n=c.scenes.filter((_,i)=>seen.has(c.id+':'+i)).length;
 $('badge').textContent=(completed.includes(c.id)?'✓ Earned: ':'✦ Earn: ')+c.badge;
 $('chapterProgress').textContent=completed.length+' / '+chapters.length+' badges earned';
 $('lessonProgress').textContent='Lesson '+(sc().ci+1)+' of '+chapters.length+' · '+n+' / '+c.scenes.length+' steps complete';
}
function drawTabs(){
 $('chapters').replaceChildren(...chapters.map((c,i)=>{const b=el('button',(completed.includes(c.id)?'✓ ':'')+(i+1)+' · '+shortLessons[i]);b.title='Lesson '+c.title;b.setAttribute('aria-label','Lesson '+c.title);b.style.setProperty('--accent',colors[i%colors.length]);b.setAttribute('aria-current',String(i===sc().ci));b.onclick=()=>jump(ranges[i].first,0,true);return b}));
 $('steps').replaceChildren(...sc().c.scenes.map((s,i)=>{const o=el('option',(i+1)+' · '+s.title);o.value=String(i);return o}));$('steps').value=String(sc().si);
 const root=$('chapters'),b=root.querySelector('[aria-current=true]');if(b)root.scrollLeft=clamp(b.offsetLeft-root.offsetLeft-root.clientWidth/2+b.clientWidth/2,0,root.scrollWidth);
 progress();
}
$('steps').onchange=()=>jump(ranges[sc().ci].first+Number($('steps').value),0,true);
function showGuideCue(on){const panel=document.querySelector('.explain');const changed=panel.hidden===on;panel.hidden=!on;$('guideCueToggle').textContent=on?'Hide cue':'Show cue';$('guideCueToggle').setAttribute('aria-pressed',String(on));if(on&&changed)requestAnimationFrame(positionGuideCue);}
function positionGuideCue(){const panel=document.querySelector('.explain'),frame=document.querySelector('.teaching'),r=frame.getBoundingClientRect();if(panel.hidden||r.width<1)return;const visual=$('photoCanvas').getBoundingClientRect(),target=$('focus').getBoundingClientRect();let width=Math.min(430,r.width*.37);width=Math.max(265,width);if(r.width<650)width=Math.min(r.width-14,310);const build=sc().kind==='build'&&!showActual;let x=r.right-width-12;if(build){const zone=sc().c.lesson?.steps[sc().buildStep]?.zone;x=zone==='stage'?r.left+12:zone==='file'?r.left+r.width*.28:r.right-width-12;}else{const fileMenu=sc().shot==='file',blank=visual.left+visual.width*(fileMenu?.33:.25),blankWidth=visual.width*(fileMenu?.30:.37);const contextual=blankWidth>=220&&!['running','event-placed','motion-placed','looks-placed'].includes(sc().shot)&&!['workspace','stack'].includes(sc().box); if(contextual){width=Math.min(width,blankWidth-12);x=blank}else if(target.left>=r.left+r.width*.50)x=r.left+12;else x=r.right-width-12;}x=Math.max(r.left+8,Math.min(x,r.right-width-8));panel.style.width=width+'px';panel.style.left=x-r.left+'px';let y=Math.max(49,(r.height-panel.offsetHeight)/2);if(!build&&!$('focus').hidden){const tTop=target.top-r.top,tBottom=target.bottom-r.top;if(x<target.right&&x+width>target.left&&y<tBottom&&y+panel.offsetHeight>tTop){if(tBottom+panel.offsetHeight+12<r.height)y=tBottom+10;else if(tTop-panel.offsetHeight>45)y=tTop-panel.offsetHeight-8;else x=target.left-r.left>r.width*.48?r.left+8:r.right-width-8;}}if(!build&&!$('focusLabel').hidden){const label=$('focusLabel').getBoundingClientRect(),labelTop=label.top-r.top,labelBottom=label.bottom-r.top;if(x<label.right&&x+width>label.left&&y<labelBottom&&y+panel.offsetHeight>labelTop){if(labelBottom+panel.offsetHeight+10<r.height)y=labelBottom+8;else if(labelTop-panel.offsetHeight>42)y=labelTop-panel.offsetHeight-8;else if(label.right+width+8<=r.right)x=label.right+8;else if(label.left-width-8>=r.left)x=label.left-width-8;}}panel.style.left=Math.max(8,Math.min(x-r.left,r.width-width-8))+'px';panel.style.top=Math.max(42,y)+'px';}
function fitPhoto(){const photo=$('photo'),canvas=$('photoCanvas');if(photo.hidden)return;const w=Math.min(photo.clientWidth,photo.clientHeight*1363/936,1363);if(w>0){canvas.style.width=w+'px';canvas.style.height=w*936/1363+'px';}requestAnimationFrame(positionGuideCue);}
new ResizeObserver(fitPhoto).observe($('photo'));new ResizeObserver(positionGuideCue).observe(document.querySelector('.teaching'));
const focusLabels={top:'Project tools · File / Edit / Settings',tabs:'Code · Costumes · Sounds',palette:'Blocks in the toolbox',move10:'Motion · move 10 steps',repeat10:'Control · repeat 10',wait1:'Control · wait 1 second',cat:'Color-coded block categories',workspace:'Code area · snap blocks together',stage:'Stage · see your program run',flag:'Green flag · start',sprites:'Sprite list · select a character',props:'Sprite properties · x, y, size, direction',choose:'Choose a sprite',library:'Choose a sprite or backdrop',backdrop:'Stage and backdrop',stack:'Connected code blocks',firstBlock:'Start block',visual:'Editor tools'};
function positionFocusLabel(){const label=$('focusLabel'),photo=$('photo'),focus=$('focus');if(photo.hidden||focus.hidden){label.hidden=true;return;}const s=sc();let text=cameraDetailLabel||focusLabels[s.box]||'Scratch control';if(!cameraDetailLabel&&(s.box==='palette'||s.box==='firstBlock')){const byShot={code:'Motion · move / turn',looks:'Looks · say / costume', 'sound-blocks':'Sound · start / play sound',events:'Events · when green flag clicked',control:'Control · repeat / wait',sensing:'Sensing · touching / key pressed',operators:'Operators · arithmetic / compare',variables:'Variables · set / change','my-blocks':'My Blocks · Make a Block'};text=byShot[s.shot]||text;}label.textContent=text;label.hidden=false;const p=photo.getBoundingClientRect(),f=focus.getBoundingClientRect();let x=f.right-p.left+8,y=f.top-p.top;if(x+label.offsetWidth>p.width-6){x=Math.max(6,Math.min(f.left-p.left,p.width-label.offsetWidth-6));y=f.bottom-p.top+7;if(y+label.offsetHeight>p.height-6)y=f.top-p.top-label.offsetHeight-7;}if(s.box==='top'){const canvas=$('photoCanvas').getBoundingClientRect();x=Math.max(f.right-p.left+7,canvas.left-p.left+canvas.width*.33);x=Math.min(x,p.width-label.offsetWidth-8);y=f.bottom-p.top+7;}label.style.left=Math.max(6,x)+'px';label.style.top=Math.max(6,y)+'px';}
function place(x,y,w,h){fitPhoto();if(zoom&&w<.45&&h>.62){h=.46;}const focus=$('focus'),pointer=$('pointer');Object.assign(focus.style,{left:x*100+'%',top:y*100+'%',width:w*100+'%',height:h*100+'%'});Object.assign(pointer.style,{left:(x+w*.65)*100+'%',top:(y+h*.38)*100+'%'});focus.hidden=w>.9;pointer.hidden=w>.9;const nativeLimit=Math.max(1,Math.min(1363/Math.max(1,$('photoCanvas').clientWidth),936/Math.max(1,$('photoCanvas').clientHeight)));const k=zoom&&w<.85?clamp(Math.min(.91/w,.90/h),1,Math.min(1.75,nativeLimit)):1;const canvas=$('photoCanvas'),photo=$('photo'),bw=canvas.clientWidth,bh=canvas.clientHeight,pw=photo.clientWidth,ph=photo.clientHeight,rw=bw*k,rh=bh*k;const left=rw<=pw?(pw-rw)/2:clamp(pw/2-(x+w/2)*rw,pw-rw,0),top=rh<=ph?(ph-rh)/2:clamp(ph/2-(y+h/2)*rh,ph-rh,0);const tx=left-(pw-bw)/2,ty=top-(ph-bh)/2;canvas.style.transform='translate('+tx+'px,'+ty+'px) scale('+k+')';$('zoom').setAttribute('aria-pressed',String(zoom));$('zoom').title=zoom?'Show complete editor':'Zoom to highlighted control';$('zoom').textContent=zoom?'Whole editor':'Focus';$('zoom').setAttribute('aria-label',zoom?'Show complete editor':'Focus on the highlighted control');requestAnimationFrame(()=>{positionFocusLabel();positionGuideCue();});}
function saveDiscovery(){
 const key=sceneKey(sc());if(seen.has(key))return;seen.add(key);
 const c=sc().c;if(!completed.includes(c.id)&&c.scenes.every((_,i)=>seen.has(c.id+':'+i)))completed.push(c.id);
 try{localStorage.setItem('scratch-unified-seen-v1',JSON.stringify([...seen]))}catch{}
 progress();if(completed.includes(c.id))drawTabs();
}
let referenceToken=0,embedStart=performance.now(),embedError=false;
function showReference(s){
 const token=++referenceToken,photo=$('photo'),image=$('screen'),src='./editor-reference/'+s.shot+'.jpg';
 photo.dataset.ready='false';photo.setAttribute('aria-busy','true');photo.classList.add('changing');
 $('referenceLabel').textContent='Actual capture · '+s.shot.replaceAll('-',' ');image.alt='Actual Scratch screenshot: '+s.shot.replaceAll('-',' ');
 const complete=()=>{if(token!==referenceToken)return;const detail=cameraTarget(s,Math.min(1,time/Math.max(1,Number(s.audio?.secondStart??s.audio?.firstDuration)||s.duration*.68)),zoom);cameraDetailLabel=detail.label;place(...detail.box);photo.dataset.ready='true';photo.removeAttribute('aria-busy');void $('photoCanvas').offsetWidth;photo.classList.remove('changing')};
 image.src=src;
 if(image.complete&&image.naturalWidth>0&&image.currentSrc.endsWith(src.slice(1)))complete();
 else image.decode().then(complete).catch(()=>{if(token===referenceToken){photo.removeAttribute('aria-busy');$('referenceLabel').textContent='Editor capture unavailable';}});
}
const references=[...new Set(plan.map(s=>s.shot))];
for(const name of references){const image=new Image();image.src='./editor-reference/'+name+'.jpg';image.decode().catch(()=>{});}
function frameVisual(){
 const s=sc(),build=s.kind==='build',actual=!build||showActual;
 $('photo').hidden=!actual;$('buildVisual').hidden=actual;$('referenceToggle').hidden=!build;$('zoom').hidden=!actual;
 $('stageLabel').textContent=actual?'Real Scratch editor':'Animated Scratch editor';
 $('referenceToggle').textContent=actual?'Animated build':'Real screenshot';
 $('buildLoading').hidden=embedReady;
 if(actual){$('where').textContent=s.where;showReference(s)}else{$('referenceLabel').textContent='Step-by-step project';$('where').textContent='Watch the blocks snap together and the project run.'}
 document.body.classList.toggle('build-scene',build&&!actual);requestAnimationFrame(positionGuideCue);
}
function sendFrame(){
 const s=sc();if(s.kind!=='build'||!embedReady)return;
 const p=Math.max(0,Math.min(1,time/s.duration)),key=[s.c.id,s.buildStep,(Math.round(p*s.duration*24)/24).toFixed(3),document.documentElement.dataset.theme].join(':');
 if(lastFrameKey===key)return;lastFrameKey=key;
 $('buildFrame').contentWindow.postMessage({type:'scratch-unified-frame',lesson:s.c.id,step:s.buildStep,progress:p,theme:document.documentElement.dataset.theme},location.origin);
}
window.addEventListener('message',e=>{if(e.source!==$('buildFrame').contentWindow||e.origin!==location.origin)return;if(e.data?.type==='scratch-unified-height'&&Number.isFinite(e.data.height)&&e.data.height>100){$('buildVisual').style.setProperty('--embed-native-height',Math.ceil(e.data.height)+'px');return}if(e.data?.type!=='scratch-unified-ready')return;embedReady=true;lastFrameKey='';$('buildLoading').hidden=true;sendFrame()});
$('buildFrame').src=$('buildFrame').dataset.src;
$('photoCanvas').addEventListener('transitionend',()=>{positionFocusLabel();positionGuideCue()});$('focus').addEventListener('transitionend',()=>{positionFocusLabel();positionGuideCue()});
$('referenceToggle').onclick=()=>{showActual=!showActual;cameraManual=true;zoom=false;frameVisual();lastFrameKey='';sendFrame()};
function sceneChange(){
 const s=sc(),c=s.c,build=s.kind==='build';$('eyebrow').textContent=s.ci?'LEVEL '+(s.ci<=4?'1 · FOUNDATION':s.ci<=6?'2 · INTERACTION':'3 · GAME & STORY'):'START HERE · MEET THE EDITOR';$('title').textContent='Lesson '+c.title;$('mission').textContent=c.mission;$('phaseLabel').textContent=s.phase.charAt(0)+s.phase.slice(1).toLowerCase();$('sceneTitle').textContent=s.title;$('sceneNumber').textContent=(s.si+1)+' / '+c.scenes.length;$('sceneText').textContent=s.text;$('where').textContent=s.where;$('prompt').textContent=s.prompt;$('answer').textContent=s.answer;$('answer').hidden=!build;$('reveal').hidden=build;$('reveal').textContent='Show me';$('demo').hidden=build;$('testActions').hidden=build;$('tip').textContent=s.tip||'';$('read').hidden=!c.lesson;$('read').href=c.lesson?'/ruchika/grade3/scratch?lesson='+c.id:'#';$('read').textContent='Lesson notes';$('nextMessage').textContent='The course continues automatically through every lesson. You can pause or choose a lesson at any time.';cueManual=null;cameraManual=false;cameraPhase=-1;cameraDetail='';cameraDetailLabel='';zoom=false;showActual=false;showGuideCue(true);frameVisual();
 revealed=build;revealOverride=false;manual=0;keyX=0;keyY=0;keyChanged=false;answerKey=12;lastFrameKey='';
 drawTabs();setActions(s);let u=new URL(location.href);if(c.id==='orientation')u.searchParams.delete('lesson');else u.searchParams.set('lesson',c.id);u.searchParams.set('scope','all');history.replaceState(null,'',u);
}
function setActions(s){let labels={keyboard:['←','↑','↓','→','Reset'],color:['Tap the star','Reset'],score:['Catch a star','Reset'],logic:s.c.id==='quiz'&&s.variant===2?['Answer 20','Update answer key to 20','Reset']:['Answer 12','Answer 10','Reset'],story:['Send message','Reset'],coords:['Try the route','Reset'],motion:['Go!','Reset'],loop:['Dance!','Reset'],costume:s.variant===2?['Walk a step','Reset']:['Switch costume','Reset']};$('testActions').replaceChildren(...(labels[s.kind]||[]).map((v,i)=>{let b=el('button',v);b.onclick=()=>{playing=false;if(v==='Reset'){manual=0;time=0;keyChanged=false;keyX=0;keyY=0;answerKey=12;}else if(s.kind==='keyboard'){keyChanged=true;keyX=clamp(keyX+(v==='←'?-20:v==='→'?(s.variant===2?40:20):0),-220,220);keyY=clamp(keyY+(v==='↑'?20:v==='↓'?-20:0),-160,160);}else if(s.kind==='logic'){if(v.startsWith('Update')){answerKey=20;manual=20}else manual=Number(v.split(' ')[1]);}else{manual++;}render();};return b}));}
const sprite=(name,x,y,w=60,rotation=0,filter='')=>'<image href="./sprites/'+name+'.svg" x="'+(-w/2)+'" y="'+(-w/2)+'" width="'+w+'" height="'+w+'" transform="translate('+x+' '+y+') rotate('+rotation+')" '+(filter?'style="filter:'+filter+'"':'')+' />';
const rect=(x,y,w,h,fill,stroke='#a9bdd8',radius=10)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+radius+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="1.5"/>';
const label=(x,y,t,fill='#23364f',anchor='middle')=>'<text x="'+x+'" y="'+y+'" text-anchor="'+anchor+'" style="fill:'+fill+'">'+esc(t)+'</text>';
const arrow=(x1,y1,x2,y2,color='#4879bb')=>'<path d="M'+x1+' '+y1+' L'+x2+' '+y2+'" fill="none" stroke="'+color+'" stroke-width="4" stroke-linecap="round" marker-end="url(#arrow)"/>';
function svg(inner){return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 380 208" aria-hidden="true"><defs><marker id="arrow" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0 0L7 3.5L0 7Z" fill="#4879bb"/></marker></defs>'+inner+'</svg>'}
const tileIcons={
 Imagine:'<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M14 20a10 10 0 1 1 20 0c0 7-6 8-6 15h-8c0-7-6-8-6-15z" fill="#ffe06a" stroke="#ab7900" stroke-width="2.5"/><path d="M20 38h8m-7 4h6M24 2v5M6 11l4 4m28 0 4-4" stroke="#ab7900" stroke-width="2.5" stroke-linecap="round"/></svg>',
 Build:'<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M6 7h28v11H6z" fill="#4c97ff" stroke="#2463ac" stroke-width="1.5"/><path d="M13 19h29v11H13z" fill="#9966ff" stroke="#663ab7" stroke-width="1.5"/><path d="M6 31h29v11H6z" fill="#ffbf00" stroke="#bb8800" stroke-width="1.5"/></svg>',
 Save:'<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M8 6h28l6 6v30H8z" rx="4" fill="#7ed6c3" stroke="#16816d" stroke-width="2.5"/><rect x="15" y="7" width="20" height="12" rx="2" fill="#fff"/><rect x="15" y="26" width="20" height="15" rx="2" fill="#f3fffd" stroke="#16816d" stroke-width="2"/><path d="M20 32h10m-10 4h10" stroke="#16816d" stroke-width="2"/></svg>'
};
function tiles(arr,active){return '<div class="micro">'+arr.map((a,i)=>'<div class="tile '+(i===active?'active':'')+'" style="--tone:'+colors[i%colors.length]+'">'+(tileIcons[a[0]]||'')+esc(a[0])+'<small>'+esc(a[1])+'</small></div>'+(i===arr.length-1?'':'<span class="arrow">→</span>')).join('')+'</div>'}
function visual(s,t){
 const v=s.variant||0,p=(t%5)/5,n=manual||Math.floor(t/1.1)%4,base=rect(8,7,364,194,'#fff','#afc5e1',14),k=s.kind;
 if(k==='motion'||k==='welcome'){const xx=80+Math.min(1,v===2?Math.max(0,(p-.45)*2):p*2)*(v===1?240:105);return svg(base+label(190,26,k==='welcome'?'Press the flag: move → speak':'Compare movement')+arrow(78,116,v===1?320:185,116)+sprite('cat',manual?(v===1?320:185):xx,111,57)+rect(44,151,130,35,'#e8f1ff')+label(109,174,'move '+(v===1?'40':'10')+' steps')+rect(208,151,130,35,'#eee2ff')+label(273,174,v===2?(p<.45?'Speak first':'Then move'):'Hello! ✦'))}
 if(k==='coords'||k==='keyboard'){const gx=190,gy=100,scale=.55,x=v===2?-50:20,y=v===2?40:20;const autoX=v===2?[0,40,20,20][Math.min(n,3)]:[0,20,40,40][Math.min(n,3)],autoY=v===2?0:[0,0,0,20][Math.min(n,3)];let cx=k==='keyboard'?gx+(keyChanged?keyX:autoX)*scale:gx+(-100+(100+x)*p)*scale,cy=k==='keyboard'?gy-(keyChanged?keyY:autoY)*scale:gy-(-60+(60+y)*p)*scale;if(k==='coords'&&manual){cx=gx+x*scale;cy=gy-y*scale}return svg(base+'<path d="M190 26V176 M30 100H350" stroke="#7f98bb" stroke-width="1.5" stroke-dasharray="5 4"/>'+label(345,117,'+x')+label(205,38,'+y')+label(36,117,'−x')+label(207,179,'−y')+label(177,117,'0')+(k==='coords'?arrow(135,133,gx+x*scale,gy-y*scale):'')+sprite('cat',cx,cy,48)+rect(17,175,134,25,'#e9f3ff')+label(84,192,k==='coords'?'From (−100, −60)':'Arrow keys')+rect(232,175,130,25,'#e4f5ec')+label(297,192,k==='coords'?'→ ('+x+', '+y+')':'('+(keyChanged?keyX:autoX)+', '+(keyChanged?keyY:autoY)+')'))}
 if(k==='loop'){let count=v===1?8:4,step=Math.floor((t/(v===2?1.5:.60))%(count+1));if(manual)step=manual% (count+1);let degrees=step*(360/count);return svg(base+label(190,26,'Repeat '+count+' · turn '+360/count+'°')+'<circle cx="190" cy="101" r="57" stroke="#9db9de" stroke-width="2" fill="#eff5ff"/>'+sprite('cat',190,101,64,degrees)+label(190,177,step+' of '+count+' turns · '+degrees+'°')+Array.from({length:count},(_,i)=>'<circle cx="'+(190+80*Math.sin(i*2*Math.PI/count))+'" cy="'+(101-72*Math.cos(i*2*Math.PI/count))+'" r="5" fill="'+(i<step?'#13a561':'#bdcfe5')+'"/>').join(''))}
 if(k==='costume'){if(v===2){const step=manual?Math.min(6,manual):Math.floor(t/.7)%7,pose=step%2?'cat-b':'cat',cx=56+step*44;return svg(base+label(190,27,'Next costume → move 10 steps')+arrow(54,108,324,108)+sprite(pose,cx,98,62)+rect(21,156,338,36,'#e7f3ff')+label(190,179,'Loop '+step+' of 6 · '+(step*10)+' Scratch steps'))}let frame=manual?manual%2:Math.floor(t/(v===1?1:.32))%2;return svg(base+label(190,27,v===1?'Wait 1 second: slower':'Same character, two pictures')+rect(28,46,144,110,frame===0?'#fff0bc':'#eef2fb')+rect(208,46,144,110,frame===1?'#fff0bc':'#eef2fb')+sprite('cat',100,98,72)+sprite('cat-b',280,98,72)+label(100,175,'Costume 1')+label(280,175,'Costume 2')+arrow(178,98,202,98)+(v===2?label(190,196,'Add move 10 steps inside repeat'):''))}
 if(k==='color'||k==='score'){let hits=manual||Math.floor(t%5),points=hits*(v===2?2:1),x=k==='color'?190:60+(hits*97)%260,y=k==='color'?100:72+(hits*53)%76;return svg(base+label(190,27,k==='score'?'Catch the star!':'Tap the star!')+sprite('star',x,y,66,0,'hue-rotate('+hits*55+'deg)'+(k==='color'&&v===2?' brightness('+(1+Math.min(hits,8)*.08)+')':''))+'<rect class="star-hit" role="button" aria-label="Tap the star" tabindex="0" x="'+(x-36)+'" y="'+(y-36)+'" width="72" height="72" fill="transparent" pointer-events="all"/>'+rect(18,160,150,32,'#ffecd6')+label(93,181,k==='score'?'Score '+points:'Taps '+hits)+rect(214,160,148,32,'#eef5ff')+label(288,181,k==='score'?'+'+(v===2?2:1)+' each tap':'Color changes'))}
 if(k==='story'){const active=manual?manual%3:Math.floor(t/1.5)%3;return svg(base+sprite('cat',87,107,70)+sprite('robot',292,107,70)+label(87,166,'Cat')+label(292,166,'Robot')+(active===1?arrow(145,103,235,103):'')+rect(active===2?215:16,38,149,34,active===2?'#dff8eb':'#eee1ff')+label(active===2?290:91,60,active===0?'Hello, Robot!':active===1?'broadcast '+(v===2?'different':'hello'):v===2?'No matching cue':'Hello, Cat!')+label(190,190,v===2?'Different cue: no reply':'One message starts the next script'))}
 if(k==='logic'){let changed=s.c.id==='quiz'&&v===2,autoKey=changed&&t%6>3?20:12,actualKey=manual?answerKey:autoKey,answer=manual||(changed?20:((Math.floor(t/2)%2)?10:12)),correct=answer===actualKey;return svg(base+label(190,29,changed?'What is 5 × 4?':'What is 3 × 4?')+rect(22,47,137,42,'#e1f1fe')+label(90,72,'answer = '+answer)+rect(216,47,142,42,'#e9fae7')+label(287,72,answer+' = '+actualKey+'?')+arrow(162,68,210,68)+rect(52,114,276,60,correct?'#d9f8e6':'#ffe9d7')+label(190,138,correct?'TRUE ✓':'FALSE')+label(190,159,correct?'Say “Correct!”':'Skip the if body'))}
 if(k==='event')return tiles([['⚑ Event','Start signal'],['move 10','Instruction'],['say Hello','Result']],Math.floor(t/1.5)%3);
 if(k==='layout')return tiles([['Toolbox','Pick blocks'],['Code area','Snap together'],['Stage','See the result']],Math.floor(t/2)%3);
 if(k==='categories')return tiles([['Motion','Move'],['Looks','Appear'],['Events','Start'],['Control','Repeat']],Math.floor(t/1.3)%4);
 if(k==='file')return tiles([['Imagine','New project'],['Build','Try a few blocks'],['Save','Keep your work']],Math.floor(t/2)%3);
 if(k==='tabs')return tiles([['Code','Instructions'],['Costumes','Pictures'],['Sounds','Audio assets']],Math.floor(t/1.5)%3);
 if(k==='looks')return svg(base+sprite('cat',110,108,75)+rect(136,47,137,38,'#fff')+label(204,72,'Hello, coder!')+sprite('star',276,115,63,0,'hue-rotate('+Math.floor(t)*40+'deg)')+label(190,189,'Change looks without changing code location'));
 if(k==='sprites')return svg(base+sprite('cat',78,105,70)+sprite('star',190,105,65)+sprite('robot',300,105,65)+label(78,166,'Cat')+label(190,166,'Star')+label(300,166,'Robot')+label(190,25,'Each character gets its own code'));
 if(k==='sound')return tiles([['Choose sound','Sounds tab'],['Sound block','Code tab'],['Run','Sound plays']],Math.floor(t/2)%3);
 if(k==='backdrop')return svg(rect(8,7,364,194,'#daeeff','#afc5e1',14)+'<path d="M8 150Q120 110 190 154T372 150V200H8Z" fill="#b7e8c3"/>'+sprite('cat',190+Math.sin(t)*35,124,63)+label(190,32,'A stage is your world')+label(190,186,'Characters act in front of scenery'));
 return tiles([['Imagine','I have an idea'],['Build','One small win'],['Test','Show someone!']],Math.floor(t/1.5)%3);
}
function cameraTarget(scene,progress,on){if(!on)return {key:'context',box:boxes[scene.box],label:''};if(scene.box==='top'&&scene.shot==='file'&&scene.ci===0&&scene.si===2){const choices=[{key:'file',box:[.145,.004,.074,.047],label:'File · New / Save'},{key:'edit',box:[.218,.004,.078,.047],label:'Edit · Undo mistakes'},{key:'tutorials',box:[.303,.004,.105,.047],label:'Tutorials · ideas'},{key:'settings',box:[.080,.004,.071,.047],label:'Settings · editor look'}];return choices[progress<.43?0:progress<.59?1:progress<.75?2:3];}if(scene.box==='props'&&scene.shot==='code'){const choices=[{key:'x',box:[.802,.508,.079,.035],label:'x · left and right'},{key:'y',box:[.887,.508,.074,.035],label:'y · up and down'},{key:'size',box:[.77,.55,.101,.039],label:'Size · 100 is normal'},{key:'direction',box:[.875,.55,.087,.039],label:'Direction · turn'}];return choices[progress<.34?0:progress<.54?1:progress<.73?2:3];}return {key:scene.box,box:boxes[scene.box],label:''};}
function syncGuideCueMode(scene){const panel=document.querySelector('.explain'),compact=playing&&cueManual===null;const changed=panel.classList.contains('compact-cue')!==compact;panel.classList.toggle('compact-cue',compact);panel.classList.toggle('cue-diagram',compact&&['motion','welcome','coords','keyboard','loop','costume','color','score','story','logic','looks','sprites','backdrop'].includes(scene.kind));$('shortCue').hidden=!compact;const actions={file:'Open File to start a project or save a copy.',edit:'Use Edit to undo mistakes.',tutorials:'Tutorials give you project ideas.',settings:'Settings changes how the editor looks.',x:'x changes left and right.',y:'y changes up and down.',size:'Size 100 is normal.',direction:'Direction turns the sprite.'};const first=String(scene.text).match(/^.*?[.!?](?:\s|$)/)?.[0]?.trim()||scene.text;const text=actions[cameraDetail]||first;if($('shortCue').textContent!==text||changed){$('shortCue').textContent=text;requestAnimationFrame(positionGuideCue);}}
function render(){
 if(!playing&&(!narration.paused||voicePendingPlay))pauseVoice();const s=sc();if(lastScene!==index){lastScene=index;sceneChange()}const fraction=time/s.duration,cueEnd=Number(s.audio?.secondStart??s.audio?.firstDuration)||s.duration*.68;if(!cameraManual&&s.kind!=='build'){const target=(s.ci>0||s.si>=2)&&boxes[s.box][2]<.85&&fraction>=.12&&fraction<.84?1:0;const detail=cameraTarget(s,Math.min(1,time/Math.max(1,cueEnd)),!!target);if(target!==cameraPhase||detail.key!==cameraDetail){cameraPhase=target;cameraDetail=detail.key;cameraDetailLabel=detail.label;zoom=!!target;place(...detail.box);}}if(cueManual===null)showGuideCue(time<cueEnd);syncGuideCueMode(s);if(s.kind!=='build'&&!revealOverride&&!revealed&&time>=Math.min(s.duration*.91,cueEnd+(s.duration-cueEnd)*.55)){revealed=true;$('answer').hidden=false;$('reveal').textContent='Hide answer'}
 if(s.kind==='build'){sendFrame()}else{const content=visual(s,Math.floor(time*20)/20);if($('demo').innerHTML!==content)$('demo').innerHTML=content;}
 const r=range(),start=starts[r.first],end=starts[r.last]+plan[r.last].duration;let now=starts[index]+time-start;
 $('seek').value=Math.round(now/(end-start)*1000);$('clock').textContent=fmt(now)+' / '+fmt(end-start);$('play').textContent=playing?'Ⅱ':'▶';$('play').setAttribute('aria-label',playing?'Pause':'Play');$('prev').disabled=index===r.first;$('next').disabled=index===r.last;$('speed').textContent=speed+'×';$('auto').setAttribute('aria-pressed',String(auto));$('scope').textContent='All';
 renderNarrationCaption();renderGuideTranscript();
}
function jump(i,offset=0,start=false){index=clamp(i,0,plan.length-1);time=clamp(offset,0,sc().duration);lastScene=-1;playing=start;last=0;replay=false;const ready=loadVoice(index,time);if(!ready)playing=false;else voiceStatus(start?'Preparing narration…':time?'Paused':'Press play for narration');render();if(playing)beginVoice();}
function tick(ts){last=ts;if(playing){if(sc().kind==='build'&&!embedReady){if(!narration.paused)narration.pause();if(performance.now()-embedStart>12000&&!embedError){embedError=true;const b=el('button','Retry animation');b.onclick=()=>{embedStart=performance.now();embedError=false;$('buildLoading').textContent='Preparing the Scratch workspace…';$('buildFrame').src=$('buildFrame').dataset.src};$('buildLoading').replaceChildren(el('span','The example is still loading.'),b)}render();requestAnimationFrame(tick);return;}if(voiceLoadedIndex===index&&voicePendingSeek===null&&Number.isFinite(narration.currentTime))time=clamp(narration.currentTime,0,sc().duration);if(voiceLoadedIndex===index&&narration.ended)finishVoice();else if(narration.paused&&!voicePendingPlay&&!voiceError)beginVoice();}render();requestAnimationFrame(tick)}
const hitStar=()=>{playing=false;manual++;render()};$('demo').addEventListener('click',e=>{if(['color','score'].includes(sc().kind)&&e.target.closest('.star-hit'))hitStar()});$('demo').addEventListener('keydown',e=>{if(e.target.closest('.star-hit')&&['Enter',' '].includes(e.key)){e.preventDefault();e.stopPropagation();hitStar()}});
$('reveal').onclick=()=>{revealOverride=true;revealed=!revealed;$('answer').hidden=!revealed;$('reveal').textContent=revealed?'Hide answer':'Show me';playing=false};
$('zoom').onclick=()=>{cameraManual=true;zoom=!zoom;const detail=cameraTarget(sc(),Math.min(1,time/Math.max(1,Number(sc().audio?.secondStart??sc().audio?.firstDuration)||sc().duration*.68)),zoom);cameraDetailLabel=detail.label;place(...detail.box)};$('guideCueToggle').onclick=()=>{cueManual=document.querySelector('.explain').hidden;showGuideCue(cueManual);};
$('prev').onclick=()=>jump(index-1,0,playing);$('next').onclick=()=>{if(index<plan.length-1){saveDiscovery();jump(index+1,0,playing)}};$('play').onclick=()=>{if(time>=sc().duration){if(index<range().last)jump(index+1,0,true);else jump(range().first,0,true)}else{playing=!playing;last=0;if(playing){if(voiceError){loadVoice(index,time);}beginVoice();}else pauseVoice();render()}};
$('replay').onclick=()=>{jump(index,0,true);replay=true};$('auto').onclick=()=>{auto=!auto;render()};$('scope').onclick=()=>{jump(0,0,true)};$('speed').onclick=()=>{let opts=[1,1.5,2,3,4,.75];speed=opts[(opts.indexOf(speed)+1)%opts.length];narration.playbackRate=speed;render()};$('seek').oninput=e=>{const r=range(),a=starts[r.first],b=starts[r.last]+plan[r.last].duration,target=a+(+e.target.value/1000)*(b-a);let i=r.first;while(i<r.last&&starts[i]+plan[i].duration<target)i++;jump(i,target-starts[i])};
function theme(v){document.documentElement.dataset.theme=v;$('theme').textContent=v==='dark'?'☀':'☾';try{localStorage.setItem('scratch-voyage-theme',v)}catch{}}
let pref='light';try{pref=localStorage.getItem('scratch-voyage-theme')||'light'}catch{}theme(pref==='dark'?'dark':'light');$('theme').onclick=()=>theme(document.documentElement.dataset.theme==='dark'?'light':'dark');
function maximize(v){full=v;document.body.classList.toggle('maximized',v);$('full').textContent=v?'⤡':'⛶';$('full').setAttribute('aria-label',v?'Exit full screen':'Full screen');}
$('full').onclick=async()=>{if(full){maximize(false);if(document.fullscreenElement)await document.exitFullscreen().catch(()=>{})}else{maximize(true);if(document.documentElement.requestFullscreen)await document.documentElement.requestFullscreen().catch(()=>{})}};document.addEventListener('fullscreenchange',()=>{if(!document.fullscreenElement&&full)maximize(false)});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&full)maximize(false);if(['BUTTON','INPUT','SELECT','A'].includes(document.activeElement?.tagName))return;if(e.key===' '){e.preventDefault();$('play').click()}});document.addEventListener('visibilitychange',()=>{last=0});window.addEventListener('resize',()=>{const s=sc(),detail=cameraTarget(s,Math.min(1,time/Math.max(1,Number(s.audio?.secondStart??s.audio?.firstDuration)||s.duration*.68)),zoom);cameraDetailLabel=detail.label;place(...detail.box)});
installTimelineArrowSeek({transport:'.transport,#full',seek:delta=>{const r=range(),a=starts[r.first],b=starts[r.last]+plan[r.last].duration,target=clamp(starts[index]+time+delta,a,b);let i=r.first;while(i<r.last&&starts[i]+plan[i].duration<=target)i++;jump(i,target-starts[i],playing&&target<b-.05);}});
loadVoice(index,time);render();requestAnimationFrame(tick);
