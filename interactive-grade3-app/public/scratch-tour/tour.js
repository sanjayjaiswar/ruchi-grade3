import {installTimelineArrowSeek} from '../player-keyboard-seek.js?v=1';
const $=id=>document.getElementById(id);
const cats=['Motion','Looks','Sound','Events','Control','Sensing','Operators','Variables','My Blocks'];
const lessons=await fetch('./lessons.json').then(r=>{if(!r.ok)throw Error('Course data unavailable');return r.json()});
const short={
hello:['Create a new blank project in Scratch.','Select Sprite1, rename it Cat, and open Code.','Drag the green flag event into the code area.','Snap move 10 steps below the event.','Add say Hello! for 2 seconds.','Click the flag. Watch the cat move and speak.'],
coordinates:['Create a new blank project in Scratch.','Rename the default cat to Cat; open Code.','Add the green flag event.','Set the starting position: x −100, y −60.','Change x by 120.','Change y by 80.','Add the “I made it!” speech block.','Run: the cat finishes at (20, 20).'],
spin:['Create a new blank project in Scratch.','Rename the default cat to Cat; open Code.','Add the green flag event.','Add repeat and set it to 4.','Drag a clockwise turn inside repeat; set 90°.','Add wait 0.25 seconds inside the loop.','Add Ta-da! outside the loop.','Run: four quarter-turns make a full circle.'],
costumes:['Create a new blank project in Scratch.','Explore the cat’s two built-in costumes; return to Code.','Add the green flag event.','Add repeat 6.','Drag next costume inside repeat.','Add wait 0.3 seconds inside repeat.','Add Showtime! outside the repeat.','Run: watch six costume changes.'],
keyboard:['Create a new blank project in Scratch.','Rename the default cat to Cat; open Code.','Add the right-arrow event.','Snap change x by 20 below it.','Build the left-arrow script: change x by −20.','Build the up-arrow script: change y by 20.','Build the down-arrow script: change y by −20.','Add a green flag reset to (0, 0).','Run: press each arrow key and watch the coordinates.'],
'click-art':['Create a new blank project in Scratch.','Choose Star from the sprite library; remove the default cat.','Add when this sprite clicked.','Snap change color effect by 25 below it.','Tap the star repeatedly to change its color.'],
score:['Create a new blank project in Scratch.','Choose Star from the sprite library; remove the default cat.','Make a variable called Score.','Start with the flag and set Score to 0.','Snap go to x: 0 y: 0 underneath.','Add a new when this sprite clicked event.','Add change Score by 1.','Add go to random position.','Run: tap the star three times, then reset.'],
story:['Create a new blank project in Scratch.','Add Robot, position both sprites, then select Cat.','Add the green flag event to Cat.','Cat says Hello, Robot! for 2 seconds.','Create the message hello and broadcast it.','Select Robot.','Add when I receive hello to Robot.','Robot says Hello, Cat! for 2 seconds.','Run: Cat speaks, then Robot answers.'],
quiz:['Create a new blank project in Scratch.','Rename the default cat to Cat; open Code.','Add the green flag event.','Ask “What is 3 x 4?” and wait.','Add an if block with an empty condition.','Put the equals comparison inside the condition.','Insert answer on the left and type 12 on the right.','Put say Correct! inside the if block.','Test 12, then 10. Only 12 should say Correct!']};
const copy=v=>JSON.parse(JSON.stringify(v)); const catClass=x=>x.toLowerCase().replace(' ','-'); 
const opsFor=(l,i)=>{
  let s=l.steps[i],ret=[],op=(si,st,bi,extra={})=>({si,st,bi,kind:'add',...extra});
  const b=(si,st,bi)=>l.scripts[si]?.stacks[st]?.[bi];
  if(s.zone==='file'||s.zone==='sprite'||s.zone==='stage')return [];
  if(l.id==='keyboard'&&i>=4&&i<=7){const st=i-3;return [op(0,st,0),op(0,st,1)]}
  if(l.id==='score'&&i===2)return [{kind:'variable',label:'Make a Variable',category:'Variables'}];
  if(l.id==='score'&&i===3)return [op(0,0,0),op(0,0,1)];
  if(l.id==='quiz'&&i===4)return [op(0,0,2,{label:'if < > then',shell:true})];
  if(l.id==='quiz'&&i===5)return [{si:0,st:0,bi:2,kind:'edit',label:'if < [ ] = [ ] > then',drag:'< [ ] = [ ] >',category:'Operators'}];
  if(l.id==='quiz'&&i===6)return [{si:0,st:0,bi:2,kind:'edit',label:'if < (answer) = [12] > then',drag:'answer',category:'Sensing'}];
  if(s.script!==undefined&&s.stack!==undefined&&s.block!==undefined){
    const z=b(s.script,s.stack,s.block);
    if(!z)throw Error('Invalid source step '+l.id+' '+i);
    ret.push(op(s.script,s.stack,s.block,s.child!==undefined?{kind:'child',child:s.child}:z.body.length?{shell:true}:{}));
  }
  return ret;
};
const shapeOp=(l,o)=>{
 if(o.kind==='variable')return {category:o.category,label:o.label,body:[]};
 const b=l.scripts[o.si].stacks[o.st][o.bi];
 if(o.kind==='child')return b.body[o.child];
 if(o.kind==='edit')return {category:o.category,label:o.drag,body:[]};
 return {...b,label:o.label??b.label,body:o.shell?[]:b.body};
};
const apply=(l,state,o)=>{
 if(o.kind==='variable'){state.variable=true;return;}
 const b=l.scripts[o.si].stacks[o.st][o.bi], st=state.scripts[o.si][o.st];
 if(o.kind==='child'){if(!st[o.bi])throw Error('Missing parent');st[o.bi].body[o.child]=copy(b.body[o.child]);}
 else if(o.kind==='edit'){st[o.bi].label=o.label;}
 else st[o.bi]={...copy(b),label:o.label??b.label,body:o.shell?[]:copy(b.body)};
};
const blank=l=>({variable:false,scripts:l.scripts.map(s=>s.stacks.map(()=>[]))});
const plan=lessons.flatMap((l,li)=>l.steps.map((s,si)=>{
  const ops=opsFor(l,si),headline=short[l.id][si];
  const duration=s.zone==='stage'?(l.id==='quiz'?9:l.id==='score'?8:l.id==='story'?7:6):s.zone==='sprite'&&si===1?(['score','click-art','story'].includes(l.id)?9:l.id==='costumes'?7:5):Math.max(3.8,ops.length*2.6+1.5,headline.length/15+1.2);
  return {li,si,l,s,ops,headline,duration};
})); 
const starts=[];let allTime=0;for(const scene of plan){starts.push(allTime);allTime+=scene.duration;}
const ranges=lessons.map((l,li)=>({first:plan.findIndex(s=>s.li===li),last:plan.findLastIndex(s=>s.li===li)}));
const query=new URLSearchParams(location.search), initial=Math.max(0,lessons.findIndex(l=>l.id===query.get('lesson')));
let scope=query.get('scope')==='all'||(!query.has('lesson')&&location.hash==='#voyage')?'all':'lesson';
let index=ranges[initial].first,elapsed=0,playing=true,auto=true,speed=1,oneStep=false,finished=false,prevFrame=null,lastKey='',lastStage='',activeScene=null,savedScroll='';
const speedOptions=[.75,1,1.5,2,3,4];try{let saved=Number(sessionStorage.getItem('scratch-voyage-speed'));if(speedOptions.includes(saved))speed=saved}catch{}const fmt=s=>Math.floor(Math.max(0,s)/60)+':'+String(Math.floor(Math.max(0,s)%60)).padStart(2,'0');
const scene=()=>plan[index], range=()=>scope==='all'?{first:0,last:plan.length-1}:ranges[scene().li];
const endOf=i=>starts[i]+plan[i].duration;
const setText=(el,v)=>{if(el.textContent!==String(v))el.textContent=v;};
const esc=s=>String(s).replace(/[&<>"]/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]));
const blockText=s=>esc(s).replace(/\[([^\]]*)\]/g,'<span class="socket">$1</span>');
const makeBlock=(b,id,active='',extra='')=>'<div id="'+id+'" class="block '+catClass(b.category)+(b.label.startsWith('when ')?' hat':'')+(b.body.length||/^(repeat|if )/.test(b.label)?' c-shape':'')+(active===id?' active-block':'')+' '+extra+'">'+blockText(b.label)+(b.body.length||/^(repeat|if )/.test(b.label)?'<div class="nested">'+b.body.filter(Boolean).map((x,i)=>makeBlock(x,id+'-c'+i,active)).join('')+'</div>':'')+'</div>';
const keyOf=o=>o.kind==='child'?'b-'+o.si+'-'+o.st+'-'+o.bi+'-c'+o.child:'b-'+o.si+'-'+o.st+'-'+o.bi;
const activeSprite=(sc)=>{
 if(sc.s.script!==undefined)return sc.s.script;
 if(sc.l.id==='story'&&sc.si>=5)return 1;
 return 0;
};
const updateLocation=()=>{const sc=scene();const u=new URL(location.href);u.searchParams.set('lesson',sc.l.id);u.searchParams.set('scope',scope);u.hash=scope==='all'?'voyage':'lesson';if(u.href!==location.href)history.replaceState(null,'',u)};
const renderRoadmap=()=>{
 $('roadmap').innerHTML=lessons.map((l,i)=>'<button data-lesson="'+i+'" class="lesson-tone-'+(i<4?'foundation':i<6?'interaction':'applied')+' '+(i===scene().li?'active':'')+'" aria-current="'+(i===scene().li?'step':'false')+'"><b>'+(i+1)+'</b>'+esc(l.title)+'</button>').join('');
 $('steps').innerHTML=scene().l.steps.map((s,i)=>'<button data-zone="'+catClass(s.zone)+'" data-step="'+i+'" class="'+(i===scene().si?'active':'')+'" aria-current="'+(i===scene().si?'step':'false')+'"><b>'+(i+1)+'</b>'+esc(s.zone==='file'?'New':s.zone==='sprite'?'Sprite':s.zone==='stage'?'Test':s.zone)+'</button>').join('');
 let el=$('roadmap').querySelector('.active'),st=$('steps').querySelector('.active');
 for(let x of [el,st])if(x){let p=x.parentElement,r=x.getBoundingClientRect(),q=p.getBoundingClientRect();if(r.right>q.right||r.left<q.left)p.scrollLeft+=r.left-q.left-8;}
};
function updateHeader(){
 const sc=scene();setText($('lessonCount'),'LESSON '+(sc.li+1)+' / '+lessons.length);setText($('title'),sc.l.title);setText($('concept'),sc.l.concept);setText($('mission'),sc.l.goal);
 setText($('stepNo'),(sc.si+1)+' / '+sc.l.steps.length);setText($('instruction'),sc.headline);setText($('expected'),sc.s.check);
 $('read').href=$('readMore').href=$('practice').href='/ruchika/grade3/scratch?lesson='+sc.l.id;
 $('learnWhy').href=$('deepFinish').href='./guide.html?lesson='+sc.l.id;
 const codeScreens=['code','code','event-placed','motion-placed','looks-placed','running'];
 const referenceMap={'file':'file','sprite':'sprite-library','stage':'running','Events':'events','Motion':'code','Looks':'looks','Sound':'sound-blocks','Control':'control','Sensing':'sensing','Operators':'operators','Variables':'variables','My Blocks':'my-blocks'};
 let imageName=sc.l.id==='hello'?codeScreens[sc.si]:sc.s.zone==='sprite'&&sc.l.id==='costumes'?'costumes':(referenceMap[sc.s.zone]||'code');
 if(sc.s.zone==='stage'&&sc.l.id!=='hello')imageName='code';
 $('realReferenceImage').src='./editor-reference/'+imageName+'.jpg';$('realReferenceLink').href=$('realReferenceImage').src;
 $('realReferenceText').textContent=sc.l.id==='hello'?'Actual editor capture from building the first three-block program. The default sprite name in the capture is Sprite1.':'Actual Scratch editor reference for locating '+sc.s.zone+'. The animated demonstration above is a separate teaching illustration of your chosen project, not a screenshot of its exact code.';
 $('example').href='/scratch-projects/'+sc.l.id+'-example.sb3';$('starter').href='/scratch-projects/'+sc.l.id+'-starter.sb3';
 $('scope').textContent=scope==='all'?'Full course':'This lesson';$('scope').setAttribute('aria-pressed',String(scope==='all'));
 renderRoadmap();updateLocation();lastKey='';lastStage='';activeScene=sc;
 const sn=activeSprite(sc);$('spriteName').textContent=sc.si===0?'Sprite1':sc.l.scripts[sn].sprite;
 const addingStar=sc.l.sprites.includes('Star')&&sc.si<=1;
 $('sprites').innerHTML=(addingStar?'<div id="sprite-default" class="sprite-card active"><img src="./sprites/cat.svg" alt=""><span>Sprite1</span></div>':'')+sc.l.sprites.map((s,i)=>'<div id="sprite-'+i+'" class="sprite-card '+(i===sn?'active':'')+'"><img src="./sprites/'+s.toLowerCase()+'.svg" alt=""><span>'+esc(s)+'</span></div>').join('')+(sc.si===1&&(['score','click-art','story'].includes(sc.l.id))?'<div id="chooseSprite" class="sprite-card choose-sprite"><span>＋</span><b>Choose a Sprite</b></div>':'');
 const actors=[...new Set(['Cat',...sc.l.sprites])];$('stage').innerHTML=actors.map(s=>'<img class="actor" id="actor-'+s.toLowerCase()+'" src="./sprites/'+s.toLowerCase()+'.svg" alt="'+esc(s)+'">').join('')+'<div id="bubble" class="bubble" hidden></div><div id="scoreDisplay" class="score" hidden>Score <b>0</b></div><div id="askDisplay" class="ask" hidden></div><div id="tapDisplay" class="tap" hidden></div><span id="runtimeCue" class="runtime-cue"></span>';
}
const phaseFor=(sc,t)=>{
 const ops=sc.ops,progress=Math.max(0,Math.min(t,sc.duration));
 if(!ops.length)return {j:0,frac:progress/sc.duration,done:0,o:null};
 const segment=(sc.duration-.8)/ops.length,j=Math.min(ops.length-1,Math.floor(progress/segment)),f=Math.min(1,(progress-j*segment)/segment);
 return {j,frac:f,done:j+(f>=.64?1:0),o:ops[j]};
};
function stateAt(sc,done){
 let state=blank(sc.l);
 for(let si=0;si<sc.si;si++)for(let o of opsFor(sc.l,si))apply(sc.l,state,o);
 for(let o of sc.ops.slice(0,done))apply(sc.l,state,o);
 return state;
}
function drawBlocks(sc,ph,runBlock){
 const sn=activeSprite(sc);
 const active=runBlock??(ph.o&&ph.o.kind!=='variable'&&ph.done>ph.j?keyOf(ph.o):'');
 const key=[index,ph.j,ph.done,active].join('|');if(key===lastKey)return;lastKey=key;
 let state=stateAt(sc,ph.done),stacks=state.scripts[sn];
 $('categories').innerHTML=cats.map(x=>'<div class="category '+(x===(ph.o?shapeOp(sc.l,ph.o).category:sc.s.zone)?'active':'')+'" id="category-'+catClass(x)+'"><i class="'+catClass(x)+'"></i><span>'+esc(x)+'</span></div>').join('');
 const sample=ph.o?shapeOp(sc.l,ph.o):null;
 $('sample').innerHTML=sample?'<div class="label">Find this block</div>'+makeBlock(sample,'sampleBlock'):'<div class="label">'+esc(sc.s.zone==='stage'?'Code ready':sc.s.zone==='sprite'?'Set up the sprite':'Create a blank project')+'</div>';
 let html=stacks.map((stack,st)=>'<div class="script-stack" id="stack-'+sn+'-'+st+'">'+stack.filter(Boolean).map((b,bi)=>makeBlock(b,'b-'+sn+'-'+st+'-'+bi,active)).join('')+'</div>').filter((h,i)=>stacks[i].length||ph.o?.st===i&&ph.o?.si===sn).join('');
 $('stacks').classList.toggle('single',sc.l.scripts[sn].stacks.length===1);$('stacks').innerHTML=html;$('empty').hidden=!!stacks.some(x=>x.length)||!!ph.o;
 if(ph.o&&ph.done===ph.j&&ph.o.kind!=='variable'){
   let o=ph.o,id=keyOf(o),parent=$('b-'+o.si+'-'+o.st+'-'+o.bi);
   if(o.kind==='child'&&parent){let n=parent.querySelector('.nested');if(n)n.insertAdjacentHTML('beforeend',makeBlock(shapeOp(sc.l,o),'pendingBlock','','pending'));}
   else if(o.kind==='edit'&&parent){parent.classList.add('active-block');}
   else {const st=$('stack-'+o.si+'-'+o.st);if(st)st.insertAdjacentHTML('beforeend',makeBlock(shapeOp(sc.l,o),'pendingBlock','','pending'));}
 }
}
function pos(el){if(!el)return null;let b=el.getBoundingClientRect(),e=$('editor').getBoundingClientRect();return [b.left-e.left+b.width/2,b.top-e.top+b.height/2]}
const lerp=(a,b,f)=>a+(b-a)*Math.max(0,Math.min(1,f));
function point(a,b,f){if(!a)a=b;if(!b)b=a;return a&&b?[lerp(a[0],b[0],f),lerp(a[1],b[1],f)]:[10,10]}
function cursorAt(p,label,ghost=null){
 const c=$('cursor');c.hidden=!p;if(p)c.style.transform='translate('+Math.round(p[0]-3)+'px,'+Math.round(p[1]-4)+'px)';setText($('cursorTip'),label);
 const g=$('ghost');g.hidden=!ghost;if(ghost){let gc='ghost block '+catClass(ghost.category),gh=blockText(ghost.label);if(g.className!==gc)g.className=gc;if(g.innerHTML!==gh)g.innerHTML=gh;g.style.transform='translate('+Math.round(p[0]-17)+'px,'+Math.round(p[1]-9)+'px)';}
}
function dialog(show,title='',body='',button=''){const d=$('dialog');d.hidden=!show;if(show){const h='<b>'+esc(title)+'</b><div>'+esc(body)+'</div><span class="fake-button">'+esc(button)+'</span>';if(d.innerHTML!==h)d.innerHTML=h;}}

const stageActor=(s,x,y,rot=0,hue=0,costume=0)=>{
 const el=$('actor-'+s.toLowerCase());if(!el)return;
 el.style.left=(50+x/480*100)+'%';el.style.top=(50-y/360*100)+'%';el.style.transform='translate(-50%,-50%) rotate('+rot+'deg)';el.style.filter=hue?'hue-rotate('+hue+'deg)':'none';
 if(s==='Cat'){const src=costume?'./sprites/cat-b.svg':'./sprites/cat.svg';if(el.getAttribute('src')!==src)el.setAttribute('src',src);}
};
function stageState(sc,t){
 let x=0,y=0,rot=0,hue=0,costume=0,starX=0,starY=0,score=0,bubble='',who='Cat',cue='',ask='',answer='',tap=false,runBlock=null;
 let phase=Math.max(0,t-.7);const run=sc.s.zone==='stage'&&t>=.7;
 if(sc.l.id==='story'&&sc.si>=1){x=-110;stageActor('Robot',110,0)}
 if(sc.l.id==='score'&&sc.si>=2)$('scoreDisplay').hidden=false;else $('scoreDisplay').hidden=true;
 if(run){
  const f=phase;
  switch(sc.l.id){
   case 'hello': x=f>.3?10:lerp(0,10,f/.3);bubble=f>=.3&&f<2.3?'Hello!':'';runBlock=f<.3?'b-0-0-1':f<2.3?'b-0-0-2':null;cue=f<.3?'move 10 steps':bubble?'say Hello!':'x = 10';break;
   case 'coordinates':if(f<.6){x=-100;y=-60;runBlock='b-0-0-1';cue='go to (−100, −60)'}else if(f<1.25){x=lerp(-100,20,(f-.6)/.65);y=-60;runBlock='b-0-0-2';cue='change x by 120'}else if(f<1.9){x=20;y=lerp(-60,20,(f-1.25)/.65);runBlock='b-0-0-3';cue='change y by 80'}else{x=20;y=20;bubble=f<3.9?'I made it!':'';runBlock=bubble?'b-0-0-4':null;cue='(20, 20)'}break;
   case 'spin':{const n=Math.min(4,Math.floor(f/.44)+1);rot=90*n;cue=n<4?'Turn '+n+' of 4':'4 × 90° = 360°';if(f<1.76)runBlock='b-0-0-1-c0';else if(f<3.76){bubble='Ta-da!';runBlock='b-0-0-2'}break;}
   case 'costumes':{const n=Math.min(6,Math.floor(f/.43)+1);costume=n%2;cue=n<6?'Costume '+n+' of 6':'Six costume changes';if(f<2.58)runBlock='b-0-0-1-c0';else if(f<4.58){bubble='Showtime!';runBlock='b-0-0-2'}break;}
   case 'keyboard':{const n=Math.min(4,Math.floor(f/.85));let coords=[[0,0],[20,0],[20,20],[0,20],[0,0]];let keys=['→ Right','↑ Up','← Left','↓ Down'];let blocks=[0,2,1,3];if(n<4){let a=coords[n],b=coords[n+1],p=(f-n*.85)/.5;x=lerp(a[0],b[0],p);y=lerp(a[1],b[1],p);cue='Press '+keys[n];runBlock='b-0-'+blocks[n]+'-1'}else cue='Back at (0, 0)';break;}
   case 'click-art':{const n=Math.min(5,Math.floor(f/.77)+1);hue=n*45;tap=f%.77<.23&&f<3.85;cue='Color effect '+n*25;runBlock=f<3.85?'b-0-0-1':null;break;}
   case 'score':{let n=Math.min(3,Math.floor(f/1.25));let p=[[0,0],[-130,75],[115,-60],[-80,-80]][n];score=n;[starX,starY]=p;tap=n<3&&f%1.25>.92;cue='Score = '+score;runBlock=n?'b-0-1-1':'b-0-0-1';if(f>5.2){score=0;starX=starY=0;cue='Green flag resets score';runBlock='b-0-0-1'}break;}
   case 'story':if(f<2){bubble='Hello, Robot!';cue='Cat talks';runBlock='b-0-0-1'}else if(f<2.45){cue='Broadcast hello';runBlock='b-0-0-2'}else if(f<4.45){bubble='Hello, Cat!';who='Robot';cue='Robot receives hello'}else cue='The conversation is complete';break;
   case 'quiz':if(f<1.5){ask='What is 3 × 4?';answer=f>.65?'12':'';cue='Type 12';runBlock='b-0-0-1'}else if(f<3.5){bubble='Correct!';cue='12 = 12 → true';runBlock='b-0-0-2-c0'}else if(f<4.85){ask='What is 3 × 4?';answer=f>4.1?'10':'';cue='Try again: type 10';runBlock='b-0-0-1'}else{cue='10 ≠ 12 → no speech';runBlock='b-0-0-2'}break;
  }
 }else{cue=sc.s.zone==='stage'?(sc.l.id==='click-art'?'Tap the star':'Click the green flag'):sc.s.zone==='file'?'New blank project':sc.s.zone==='sprite'?'Choose or rename sprites':'Build your script';if(sc.l.id==='score'&&sc.si>=2)cue='Score variable ready';}
 stageActor('Cat',x,y,rot,hue,costume);stageActor('Star',starX,starY,0,hue);if(sc.l.id==='story')stageActor('Robot',110,0);
 const prepFrac=t/sc.duration,starLesson=sc.l.sprites.includes('Star'),initial=sc.si===0,prepping=sc.si===1;
 const catActor=$('actor-cat'),starActor=$('actor-star'),robotActor=$('actor-robot');
 if(catActor)catActor.hidden=starLesson&&!initial&&(!prepping||prepFrac>=.76);
 if(starActor)starActor.hidden=initial||(prepping&&prepFrac<.48);
 if(robotActor)robotActor.hidden=initial||(prepping&&prepFrac<.48);
 if(initial)stageActor('Cat',0,0);
 if(sc.l.id==='story'&&prepping){stageActor('Cat',prepFrac<.65?0:-110,0);if(robotActor&&!robotActor.hidden)stageActor('Robot',prepFrac<.65?70:110,0);}
 let def=$('sprite-default');if(def)def.hidden=!initial&&prepFrac>=.76;
 let st=$('sprite-0');if(st&&starLesson&&sc.si<=1)st.hidden=initial||prepFrac<.48;
 let ro=$('sprite-1');if(ro&&sc.l.id==='story'&&sc.si<=1)ro.hidden=initial||prepFrac<.48;
 if(initial)$('spriteName').textContent='Sprite1';else if(prepping)$('spriteName').textContent=starLesson?(prepFrac<.48?'Sprite1':'Star'):(prepFrac<.78?'Sprite1':'Cat');
 let spriteLabel=$('sprite-0')?.querySelector('span');if(spriteLabel&&!starLesson)spriteLabel.textContent=(initial||(prepping&&prepFrac<.78))?'Sprite1':'Cat';
 if(prepping&&sc.l.id==='costumes'&&prepFrac>.35&&prepFrac<.78)stageActor('Cat',0,0,0,0,Math.floor(prepFrac*8)%2);
 const b=$('bubble');b.hidden=!bubble;if(bubble){setText(b,bubble);b.style.left=(50+(who==='Robot'?110:x)/480*100)+'%';b.style.top=(50-(who==='Robot'?0:y)/360*100-5)+'%';}
 const sd=$('scoreDisplay');if(sc.l.id==='score'&&(run||sc.si>=2)){sd.hidden=false;setText(sd.querySelector('b'),score)}
 const a=$('askDisplay');a.hidden=!ask;if(ask){let h=esc(ask)+'<b>'+esc(answer||'Type your answer…')+'</b>';if(a.innerHTML!==h)a.innerHTML=h;}
 const tapEl=$('tapDisplay');tapEl.hidden=!tap;if(tap){tapEl.style.left=(50+starX/480*100)+'%';tapEl.style.top=(50-starY/360*100)+'%';}
 setText($('runtimeCue'),cue);setText($('stageInfo'),sc.l.sprites.includes('Cat')?'x: '+Math.round(x)+'    y: '+Math.round(y)+(sc.l.id==='spin'?'    turn: '+rot+'°':''):sc.l.id==='score'?'Score: '+score+' · random positions':sc.l.id==='click-art'?'Color effect: '+Math.round(hue/45*25):'Star sprite');
 return runBlock;
}
function drawFrame(){
 let sc=scene();if(activeScene!==sc)updateHeader();let ph=phaseFor(sc,elapsed),f=ph.frac,runBlock=stageState(sc,elapsed);
 // Switch to Robot during the response, so visual focus follows actual broadcast.
 if(sc.l.id==='story'&&sc.s.zone==='stage'){
  let sn=elapsed>=3.15?1:0,state=stateAt(sc,0),active=sn===1?'b-1-0-1':runBlock,key=index+'story'+sn+active;
  if(lastKey!==key){lastKey=key;$('spriteName').textContent=sc.l.scripts[sn].sprite;$('sprites').querySelectorAll('.sprite-card').forEach((e,i)=>e.classList.toggle('active',i===sn));$('stacks').classList.add('single');$('stacks').innerHTML=state.scripts[sn].map((st,stn)=>'<div class="script-stack">'+st.map((b,bi)=>makeBlock(b,'b-'+sn+'-'+stn+'-'+bi,active)).join('')+'</div>').join('');$('empty').hidden=true;$('categories').innerHTML=cats.map(x=>'<div class="category"><i class="'+catClass(x)+'"></i><span>'+x+'</span></div>').join('');$('sample').innerHTML='<div class="label">Code ready</div>'}
 }else drawBlocks(sc,ph,runBlock);
 let pointer=null,label='',ghost=null;
 $('file').classList.toggle('active-file',sc.s.zone==='file');$('file').style.outline=sc.s.zone==='file'?'2px solid #ffd65b':'none';
 if(sc.s.zone==='file'){
  let p=pos($('file'));if(f<.25){pointer=point([12,22],p,f/.25);label='Create a new project';dialog(false)}else if(f<.72){pointer=point(p,pos($('editor')),(f-.25)/.47);label='File → New';dialog(true,'New Scratch project','Start with the default cat and empty code.','Create new')}else{dialog(false);pointer=pos($('sprite-default')||$('sprite-0'));label='New project ready'}
 }else if(sc.s.zone==='sprite'){
  dialog(false);
  if(sc.si===1&&sc.l.sprites.includes('Star')){
   let choose=pos($('chooseSprite')),cat=pos($('sprite-default')),star=pos($('sprite-0'));
   if(f<.25){pointer=point(pos($('workspace')),choose,f/.25);label='Choose a Sprite'}
   else if(f<.48){pointer=choose;label='Search Star';dialog(true,'Choose a Sprite','Search: Star','Select Star')}
   else if(f<.76){pointer=point(choose,cat,(f-.48)/.28);label='Remove default cat'}
   else{pointer=star;label='Select Star'}
  }else if(sc.si===1&&sc.l.id==='story'){
   if(f<.25){pointer=pos($('sprite-0'));label='Rename Sprite1 to Cat';dialog(true,'Sprite name','Cat','Done')}
   else if(f<.48){pointer=pos($('chooseSprite'));label='Choose Robot';dialog(true,'Choose a Sprite','Search: Robot','Select Robot')}
   else if(f<.76){pointer=pos($('stage'));label='Set positions';dialog(true,'Position the sprites','Cat x: −110 · Robot x: 110 · y: 0','Done')}
   else{pointer=pos($('sprite-0'));label='Select Cat'}
  }else if(sc.si===1&&sc.l.id==='costumes'){
   if(f<.35){pointer=pos($('sprite-0'));label='Rename Cat';dialog(true,'Sprite name','Cat','Done')}
   else if(f<.78){pointer=pos($('costumesTab'));label='Inspect Costumes';dialog(true,'Two built-in costumes','cat-a and cat-b','Back to Code')}
   else{pointer=pos($('codeTab'));label='Click Code'}
  }else if(sc.si===1){
   if(f<.4){pointer=point(pos($('workspace')),pos($('sprite-0')),f/.4);label='Select default cat'}
   else if(f<.78){pointer=pos($('sprite-0'));label='Rename Cat';dialog(true,'Sprite name','Cat','Done')}
   else{pointer=pos($('codeTab'));label='Click Code'}
  }else{pointer=point(pos($('workspace')),pos($('sprite-'+activeSprite(sc))),Math.min(1,f*2));label='Select '+sc.l.scripts[activeSprite(sc)].sprite;}
 }else if(sc.s.zone==='stage'){
  dialog(false);pointer=elapsed<.7?point(pos($('workspace')),pos(sc.l.id==='click-art'?$('actor-star'):$('flag')),elapsed/.7):null;label=sc.l.id==='click-art'?'Tap the star':'Run';
  if(['score','click-art'].includes(sc.l.id)&&elapsed>1){pointer=pos($('actor-star'));label='Tap';}
 }else if(ph.o){
  const o=ph.o,b=shapeOp(sc.l,o),cat=pos($('category-'+catClass(b.category))),sample=pos($('sampleBlock'));
  const target=pos($('pendingBlock'))||pos($(keyOf(o)))||pos($('b-'+o.si+'-'+o.st+'-'+o.bi))||pos($('workspace'));
  if(o.kind==='variable'){dialog(f>.28&&f<.83,'Make a Variable','Score · For all sprites','OK');pointer=f<.28?point(cat,sample,f/.28):pos($('dialog'));label=f<.28?'Click Variables':'Type Score';}
  else{dialog(false);if(f<.19){pointer=cat;label='Click '+b.category;}else if(f<.33){pointer=point(cat,sample,(f-.19)/.14);label='Pick block';}else if(f<.64){pointer=point(sample,target,(f-.33)/.31);label='Drag';ghost=b;}else{pointer=target;label=o.kind==='edit'?'Insert / type':f<.82?'Snap into place':'Ready';}}
 }
 cursorAt(pointer,label,ghost);setText($('phaseLabel'),sc.s.zone==='stage'?'Run & test':sc.s.zone==='file'?'New project':sc.s.zone==='sprite'?'Select sprite':ph.frac<.33?'Find block':ph.frac<.64?'Drag block':'Snap & check');
 const r=range(),base=starts[r.first],total=endOf(r.last)-base,now=starts[index]+elapsed-base;
 $('seek').value=Math.round(now/total*1000);setText($('time'),fmt(now));setText($('total'),fmt(total));
 $('prev').disabled=index===0;$('next').disabled=index===plan.length-1;setText($('status'),finished?'Complete':playing?'Playing':'Paused');
 const playHTML=playing?'Ⅱ <span>Pause</span>':'▶ <span>Play</span>',autoHTML='Auto <span>'+(auto?'on':'off')+'</span>';if($('play').innerHTML!==playHTML)$('play').innerHTML=playHTML;$('play').setAttribute('aria-label',playing?'Pause playback':'Play walkthrough');$('auto').setAttribute('aria-pressed',String(auto));if($('auto').innerHTML!==autoHTML)$('auto').innerHTML=autoHTML;setText($('speed'),speed+'×');
}
function jump(i,t=0,play=false){index=Math.max(0,Math.min(plan.length-1,i));elapsed=Math.min(plan[index].duration,Math.max(0,t));playing=play;finished=false;oneStep=false;prevFrame=null;lastKey='';activeScene=null;$('finish').hidden=true;drawFrame();}
function complete(){
 playing=false;finished=true;$('finishTitle').textContent=scope==='all'?'You finished the Scratch Voyage!':'Lesson complete!';
 $('finishText').textContent=scope==='all'?'You watched all nine projects. Now build or remix them in real Scratch.':'You watched every step of '+scene().l.title+'. Open Scratch and build it yourself, or continue to the next project.';
 $('continue').hidden=scene().li===lessons.length-1;
 $('finish').hidden=false;
}
function frame(ts){if(prevFrame===null)prevFrame=ts;const dt=(ts-prevFrame)/1000;prevFrame=ts;
 if(playing){elapsed+=Math.min(.25,dt)*speed;if(elapsed>=scene().duration){let carry=elapsed-scene().duration;
   if(oneStep||!auto){elapsed=scene().duration;playing=false;oneStep=false;}
   else if(index>=range().last){elapsed=scene().duration;complete();}
   else{index++;elapsed=Math.min(carry,scene().duration);lastKey='';activeScene=null;}
 }}drawFrame();requestAnimationFrame(frame);}
$('roadmap').addEventListener('click',e=>{let b=e.target.closest('button[data-lesson]');if(b)jump(ranges[+b.dataset.lesson].first,0,false)});
$('steps').addEventListener('click',e=>{let b=e.target.closest('button[data-step]');if(b)jump(ranges[scene().li].first+ +b.dataset.step,0,false)});
$('prev').onclick=()=>jump(index-1,0,false);$('next').onclick=()=>{if(index<plan.length-1)jump(index+1,0,false)};
$('play').onclick=()=>{if(finished){jump(range().first,0,true);return}if(playing){playing=false}else{if(elapsed>=scene().duration){if(index<range().last&&auto)jump(index+1,0,true);else elapsed=0}playing=true;prevFrame=null;}drawFrame()};
$('replay').onclick=()=>{jump(index,0,true);oneStep=true};$('auto').onclick=()=>{auto=!auto;drawFrame()};
$('speed').onclick=()=>{speed=speedOptions[(speedOptions.indexOf(speed)+1)%speedOptions.length];try{sessionStorage.setItem('scratch-voyage-speed',String(speed))}catch{}drawFrame()};
$('scope').onclick=()=>{scope=scope==='all'?'lesson':'all';updateLocation();updateHeader();drawFrame()};
$('seek').addEventListener('input',e=>{const r=range(),secs=starts[r.first]+(+e.target.value/1000)*(endOf(r.last)-starts[r.first]);let i=r.first;while(i<r.last&&endOf(i)<secs)i++;jump(i,secs-starts[i],false)});
$('flag').onclick=()=>{jump(ranges[scene().li].last,0,true);oneStep=true};
$('continue').onclick=()=>{if(scene().li<lessons.length-1)jump(ranges[scene().li+1].first,0,true)};
$('again').onclick=()=>jump(ranges[scene().li].first,0,true);
$('closeFinish').onclick=()=>{$('finish').hidden=true;$('play').focus({preventScroll:true})};
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('finish').hidden){$('closeFinish').click();}});
function theme(next){document.documentElement.dataset.theme=next;$('theme').textContent=next==='dark'?'☀':'☾';$('theme').setAttribute('aria-label',next==='dark'?'Switch to light appearance':'Switch to dark appearance');try{localStorage.setItem('scratch-voyage-theme',next)}catch{}}
let pref='light';try{pref=localStorage.getItem('scratch-voyage-theme')||'light'}catch{}theme(pref==='dark'?'dark':'light');$('theme').onclick=()=>theme(document.documentElement.dataset.theme==='dark'?'light':'dark');
let maximized=false,nativeEntered=false;
function setMaximized(value){
 maximized=value;
 document.body.classList.toggle('is-maximized',value);
 $('expand').setAttribute('aria-pressed',String(value));
 if(value){$('player').scrollTop=0;$('focusClose').focus({preventScroll:true})}
 else{$('expand').focus({preventScroll:true})}
 prevFrame=null;
}
$('expand').onclick=()=>setMaximized(true);
$('focusClose').onclick=async()=>{setMaximized(false);if(document.fullscreenElement){try{await document.exitFullscreen()}catch{}}};
$('nativeFull').onclick=async()=>{try{if(!document.fullscreenElement&&$('player').requestFullscreen)await $('player').requestFullscreen()}catch{}};
document.addEventListener('fullscreenchange',()=>{if(document.fullscreenElement){nativeEntered=true;setMaximized(true)}else if(nativeEntered){nativeEntered=false;setMaximized(false)}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&maximized&&!document.fullscreenElement){setMaximized(false)}});
if(query.get('expand')==='1')setMaximized(true);
document.addEventListener('keydown',e=>{if(['INPUT','BUTTON','A'].includes(document.activeElement?.tagName))return;if(e.key===' '){e.preventDefault();$('play').click()}});
document.addEventListener('visibilitychange',()=>{prevFrame=null});
if(matchMedia('(prefers-reduced-motion: reduce)').matches)playing=false;
const embedded=query.get('embed')==='1'&&window.parent!==window;
installTimelineArrowSeek({active:()=>!embedded&&$('finish').hidden,transport:'.transport,#expand,#focusClose,#nativeFull',seek:delta=>{const r=range(),a=starts[r.first],b=endOf(r.last),target=Math.max(a,Math.min(b,starts[index]+elapsed+delta));let i=r.first;while(i<r.last&&endOf(i)<=target)i++;const old=index,stepOnly=oneStep; jump(i,target-starts[i],playing&&target<b-.05);if(i===old)oneStep=stepOnly;}});
if(embedded){
  playing=false;jump(index,0,false);
  window.addEventListener('message',e=>{
    if(e.source!==window.parent||e.origin!==location.origin||e.data?.type!=='scratch-unified-frame')return;
    const data=e.data,li=lessons.findIndex(l=>l.id===data.lesson),si=Number(data.step);
    if(li<0||!Number.isInteger(si)||si<0||si>=lessons[li].steps.length||!Number.isFinite(data.progress))return;
    const wanted=ranges[li].first+si,at=plan[wanted].duration*Math.max(0,Math.min(1,data.progress));
    if(data.theme&&document.documentElement.dataset.theme!==data.theme)theme(data.theme==='dark'?'dark':'light');
    if(wanted!==index){jump(wanted,at,false)}else{elapsed=at;playing=false;drawFrame()}
    document.body.dataset.lesson=lessons[li].id;document.body.dataset.step=String(si);document.body.dataset.progress=String(data.progress);
  });
  const sendSize=()=>{const height=Math.ceil($('demo').getBoundingClientRect().height);if(height>100)window.parent.postMessage({type:'scratch-unified-height',height},location.origin)};
  new ResizeObserver(sendSize).observe($('demo'));sendSize();
  window.parent.postMessage({type:'scratch-unified-ready'},location.origin);
}else{jump(index,0,playing);requestAnimationFrame(frame);}
