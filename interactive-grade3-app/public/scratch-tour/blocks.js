const $=id=>document.getElementById(id);
const colors={motion:'#4C97FF',looks:'#9966FF',sound:'#CF63CF',events:'#FFBF00',control:'#FFAB19',sensing:'#5CB1D6',operators:'#59C059',variables:'#FF8C1A',my:'#FF6680'};
const categories=[
{id:'motion',name:'Motion',shot:'code',role:'Where and how a sprite moves',intro:'Blue Motion blocks move or turn a sprite. A step is one unit on the Scratch stage. Move ten steps means go ten units in the direction the cat faces. Zero steps means no movement. Change the number and watch the difference.',examples:[
['Move steps','Make the cat walk','move 10 steps','The number tells the cat how far to travel. Positive moves forward; zero stays still; negative moves backward.','Try 0, 10, and 80. What changes?','move'],
['Turn degrees','Make the cat turn','turn 15 degrees','Degrees tell the cat how much to rotate. A full turn is 360 degrees.','Try 15 and 90 degrees.','turn']]},
{id:'looks',name:'Looks',shot:'looks',role:'What a sprite looks like',intro:'Purple Looks blocks change what you see. A sprite is a character and a costume is one picture of that character. A speech bubble can show words. Changing to another costume changes the picture, not the sprite or its code.',examples:[
['Say words','Make the cat speak','say Hello! for 2 seconds','The words appear in a speech bubble. The seconds input decides how long the bubble appears. This is not sound.','Change Hello! to your own words.','say'],
['Next costume','Give the cat a new pose','next costume','A costume is another picture of the same sprite. The cat has two poses. This block swaps to the next picture.','Click Run twice and watch the feet.','costume']]},
{id:'sound',name:'Sound',shot:'sound-blocks',role:'What sound the sprite plays',intro:'Pink Sound blocks play the sounds belonging to a sprite. The Sounds tab is where you choose or record the sound. A play sound until done block waits for the sound to finish. Volume controls how loud the sound plays, from zero to one hundred percent.',examples:[
['Play sound','Hear the cat meow','play sound Meow until done','This plays the cat’s sound rather than showing speech. The next block waits until the sound ends.','Tap Run; listen for the sound.','sound'],
['Set volume','Make a sound quiet or loud','set volume to 50 %','Volume zero is silent. One hundred is the loudest in Scratch. Changing volume does not make a sound by itself, so this example plays Meow afterward.','Try 0, 25, and 100.','volume']]},
{id:'events',name:'Events',shot:'events',role:'When a program starts',intro:'Yellow Events blocks tell Scratch when to begin a script. A green flag starts the program. A sprite-click event starts just that script when you click the sprite. They look like hats because other blocks go underneath. The event itself does not move or speak.',examples:[
['Green flag','Start a tiny program','when green flag clicked','The yellow hat listens for the green flag. The purple block below does the work.','Press the green flag. Notice the speech begins only then.','flag'],
['Sprite clicked','Start when you click the cat','when this sprite clicked','This is another start signal. Click the cat rather than the green flag to trigger the code beneath the event.','Click the cat in the stage.','click']]},
{id:'control',name:'Control',shot:'control',role:'Repeat, wait, decide',intro:'Orange Control blocks change the way a script runs. A repeat block does the instructions inside it again and again for a set number of times. Wait pauses the next instruction. The shape with an opening holds blocks inside it.',examples:[
['Repeat','Walk more than once','repeat 3','Repeat runs every block placed inside the C shape. Three repeats with thirty steps walks ninety steps total.','Try 1, 3, and 5 repeats.','repeat'],
['Wait','Pause before the next action','wait 1 seconds','Wait stops this script briefly, then the next instruction begins. It does not stop the entire project.','Try 0 and 2 seconds.','wait']]},
{id:'sensing',name:'Sensing',shot:'sensing',role:'Notice what is happening',intro:'Light blue Sensing blocks help a sprite notice its world. The touching mouse pointer block reports true when the pointer touches the sprite and false when it does not. Key pressed also reports true or false. These blocks answer a question; they do not move the sprite by themselves.',examples:[
['Touching pointer','Notice the pointer','touching mouse-pointer?','The hexagon reports true when the pointer is on the cat. Otherwise it reports false.','Hover the pointer over the cat, or touch it on a tablet.','touching'],
['Key pressed','Notice a key','key space pressed?','Scratch can check whether the space key is currently held. This returns true or false.','Hold Space or press the stage button, then release.','key']]},
{id:'operators',name:'Operators',shot:'operators',role:'Calculate and compare',intro:'Green Operators blocks do math, compare things, or combine words. An oval operator returns a number or text. A pointed comparison returns true or false. You can put an operator inside another block’s input, such as a Looks say block.',examples:[
['Addition','Add two numbers','3 + 4','The oval block returns the sum. Placing it inside say makes the cat show the result.','Change either number and see a different sum.','add'],
['Random number','Let Scratch choose a number','pick random 1 to 6','Scratch chooses a number between the two endpoints, including both. The number can be different each time.','Try 1 to 6, like a die, then 1 to 10.','random']]},
{id:'variables',name:'Variables',shot:'variables',role:'Remember information',intro:'Orange Variables blocks store information with a name. Think of a variable as a little box that holds a value. Set score to zero empties the old score and writes zero. Change score by one adds one to the value already stored. A reporter lets you use the stored number elsewhere.',examples:[
['Set a value','Give memory a starting value','set score to 0','Set replaces the old score with the new number. The variable monitor shows the value on the stage.','Set score to 10, then to 2.','set'],
['Change a value','Add to a remembered number','change score by 1','Change adds the input to the current value. Run several times to see the score build up.','Try +1, then -1. Reset returns it to zero.','change']]},
{id:'my',name:'My Blocks',shot:'my-blocks',role:'Reuse your own instruction',intro:'Rose My Blocks lets you make a named instruction of your own. Define tells Scratch what the new block means. When you call your named block, Scratch follows that definition. You can call it many times instead of copying the same steps.',examples:[
['Define and call','Make one reusable dance','define little dance','The definition is the recipe. Calling little dance runs its two blue instructions: move and turn.','Try calling the same block more than once.','custom'],
['Reuse the recipe','Call the same block twice','little dance','Each call executes the very same definition, without duplicating the recipe. Changing the definition changes both calls.','Change the number in the move block; see both calls use it.','custom2']]}
];
let active=0,which=0,seq=0,x=-96,y=-25,turn=0,score=0,costume=0,volume=100,hasRun=false,focused=true,held=false,touching=false,currentVoice=null;
const sound=new Audio('./block-audio/meow.wav');
const block=(kind,html,extra='')=>'<div class="block '+kind+' '+extra+'" style="--block:'+colors[kind]+'">'+html+'</div>';
const number=(id,val,min,max,step=1)=>'<input id="'+id+'" type="number" value="'+val+'" min="'+min+'" max="'+max+'" step="'+step+'" aria-label="'+id.replaceAll('-',' ')+'">';
const phrase=(id,val)=>'<input id="'+id+'" type="text" maxlength="40" value="'+val+'" aria-label="Words to say">';
const val=(id,def,min=-500,max=500)=>{let n=Number($(id)?.value);return Number.isFinite(n)?Math.max(min,Math.min(max,n)):def};
const wait=ms=>new Promise(r=>setTimeout(r,ms));const alive=t=>t===seq;
function heading(){let c=categories[active];document.documentElement.style.setProperty('--tone',colors[c.id]);$('categoryHeading').textContent=c.name;$('categoryRole').textContent=c.role;}
function setCat(){const w=$('catwrap');w.style.left=(50+x/480*100)+'%';w.style.top=(50-y/360*100)+'%';$('cat').style.setProperty('--turn',turn+'deg');$('cat').src='./sprites/cat'+(costume%2?'-b':'')+'.svg';}
function showResult(t){$('result').textContent=t;}
function monitor(t=''){const node=$('monitor');node.replaceChildren();if(t){const s=document.createElement('span');s.textContent=t;node.append(s)}}
function bubble(t){$('speech').textContent=t;$('speech').hidden=!t}
function move(n){x=Math.max(-205,Math.min(205,x+Math.cos(turn*Math.PI/180)*n));y=Math.max(-150,Math.min(150,y-Math.sin(turn*Math.PI/180)*n));setCat()}
function reset(){seq++;x=-96;y=-25;turn=0;score=0;costume=0;volume=100;hasRun=false;held=false;touching=false;sound.pause();sound.currentTime=0;bubble('');setCat();monitor('');$('stage').style.cursor='default';showResult('Ready. Try the block!');setRun()}
function setRun(){const id=categories[active].examples[which][5];$('run').textContent= id==='click'?'Click cat':id==='touching'?'Hover cat':id==='key'?'Hold Space':'⚑ Run';$('run').disabled=false;}
function updatePalette(){const c=categories[active];$('categories').replaceChildren(...categories.map((v,i)=>{const b=document.createElement('button');b.innerHTML='<span class="dot"></span>'+v.name;b.style.setProperty('--tone',colors[v.id]);b.setAttribute('aria-current',String(i===active));b.onclick=()=>select(i,0);return b}));$('examples').replaceChildren(...c.examples.map((v,i)=>{const b=document.createElement('button');b.textContent=v[0];b.style.setProperty('--tone',colors[c.id]);b.setAttribute('aria-current',String(i===which));b.onclick=()=>select(active,i);return b}));}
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
function stopNarration(){if(currentVoice){currentVoice.pause();currentVoice=null}$('voiceStatus').textContent='';$('listen').textContent='▶ Listen'}
function select(i,j){stopNarration();active=i;which=j;const c=categories[i],e=c.examples[j];reset();heading();updatePalette();$('editorImage').src='./editor-reference/'+c.shot+'.jpg';$('editorImage').alt='Actual Scratch editor showing '+c.name+' blocks';$('editorPhoto').dataset.category=c.id;$('editorPhoto').classList.toggle('focus',focused);$('focusRef').textContent=focused?'Show whole editor':'Enlarge block palette';$('referenceCaption').textContent='Find '+c.name+' in the color-coded toolbox on the left. The picture is an actual Scratch editor reference.';$('transcript').textContent=c.intro;$('lessonTitle').textContent=e[1];$('meaning').textContent=e[3];$('try').textContent=e[4];buildCode(e[5]);if(e[5]==='touching'||e[5]==='key')monitor('false');if(e[5]==='set'||e[5]==='change')monitor('score = 0');if(e[5]==='move'||e[5]==='turn')monitor('x: '+Math.round(x)+' · y: '+Math.round(y)+' · direction: 90°');}
function senses(on){const mode=categories[active].examples[which][5];if(mode==='touching' || mode==='key'){monitor(on?'true':'false');showResult(on?'true: Scratch noticed it!':'false: not happening right now.');}}
async function playMeow(t){sound.volume=volume/100;sound.currentTime=0;try{await sound.play();monitor('Volume '+volume+'%');showResult(volume===0?'Volume is 0%: the sound plays silently.':'Playing Meow…');await wait(1000);if(alive(t))showResult('The sound finished. The next instruction can run.')}catch{if(alive(t))showResult('Sound could not load. Try Meow in the real Scratch editor.');}}
async function run(source='button'){const id=categories[active].examples[which][5],t=++seq;hasRun=true;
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
$('run').onclick=()=>run();$('reset').onclick=()=>{reset();const id=categories[active].examples[which][5];if(id==='set'||id==='change')monitor('score = 0');if(id==='touching'||id==='key')monitor('false');};
$('catwrap').addEventListener('pointerenter',()=>{touching=true;if(categories[active].examples[which][5]==='touching')senses(true)});
$('catwrap').addEventListener('pointerleave',()=>{touching=false;if(categories[active].examples[which][5]==='touching')senses(false)});
$('catwrap').addEventListener('pointerdown',()=>{touching=true;if(categories[active].examples[which][5]==='touching')senses(true)});
$('catwrap').addEventListener('pointerup',()=>{if(categories[active].examples[which][5]==='touching'){setTimeout(()=>{touching=false;senses(false)},500)}});
$('catwrap').onclick=()=>{if(categories[active].examples[which][5]==='click')run('cat')};
document.addEventListener('keydown',e=>{if(e.code!=='Space'||e.target.tagName==='INPUT'||categories[active].examples[which][5]!=='key')return;e.preventDefault();held=true;senses(true)});document.addEventListener('keyup',e=>{if(e.code==='Space'&&held){held=false;senses(false)}});
$('run').addEventListener('pointerdown',()=>{if(categories[active].examples[which][5]==='key'){held=true;senses(true)}});$('run').addEventListener('pointerup',()=>{if(held){held=false;senses(false)}});
$('focusRef').onclick=()=>{focused=!focused;$('editorPhoto').classList.toggle('focus',focused);$('focusRef').textContent=focused?'Show whole editor':'Enlarge block palette'};
$('listen').onclick=async()=>{const c=categories[active];if(currentVoice&&!currentVoice.paused){currentVoice.pause();$('listen').textContent='▶ Resume';return}if(!currentVoice){currentVoice=new Audio('./block-audio/'+c.id+'.mp3');$('voiceStatus').textContent='';currentVoice.onended=()=>{currentVoice=null;$('listen').textContent='▶ Listen';$('voiceStatus').textContent=''};}try{await currentVoice.play();$('listen').textContent='Ⅱ Pause';$('voiceStatus').textContent='Playing category explanation'}catch{$('voiceStatus').textContent='Narration unavailable';currentVoice=null}};
$('stopVoice').onclick=()=>stopNarration();$('theme').onclick=()=>{const d=document.documentElement;d.dataset.theme=d.dataset.theme==='dark'?'light':'dark';$('theme').textContent=d.dataset.theme==='dark'?'☀':'☾'};
select(0,0);
