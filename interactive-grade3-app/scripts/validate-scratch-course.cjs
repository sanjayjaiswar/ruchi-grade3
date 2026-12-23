// Run with Scratch VM 5 and Scratch Storage installed (or available through NODE_PATH).
const VM=require('scratch-vm'),{ScratchStorage}=require('scratch-storage'),fs=require('fs'),assert=require('node:assert/strict');
const root=require('node:path').resolve(__dirname,'../public/scratch-projects')+'/';
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const text=t=>t.getCustomState('Scratch.looks')?.text;
const load=async (id,kind)=>{let vm=new VM();vm.attachStorage(new ScratchStorage());vm.start();await vm.loadProject(fs.readFileSync(root+id+'-'+kind+'.sb3'));return vm};
const tap=(vm,t)=>vm.runtime.startHats('event_whenthisspriteclicked',{},t);
const get=(vm,name)=>vm.runtime.targets.find(t=>t.getName()===name);
async function test(id){
let v=await load(id,'starter');assert(v.runtime.targets.every(t=>Object.keys(t.blocks._blocks).length===0));v.stopAll();v.quit();
v=await load(id,'example');let cat=get(v,'Cat'),star=get(v,'Star'),robot=get(v,'Robot'),stage=get(v,'Stage');let res='';
try{
switch(id){
case 'hello':v.greenFlag();await sleep(220);assert.equal(cat.x,10);assert.equal(text(cat),'Hello!');res='cat x=10 and Hello!';break;
case 'coordinates':v.greenFlag();await sleep(220);assert.equal(cat.x,20);assert.equal(cat.y,20);assert.equal(text(cat),'I made it!');res='(20,20) and speech';break;
case 'spin':v.greenFlag();await sleep(100);assert.notEqual(cat.direction,90);await sleep(1550);assert.equal(cat.direction,90);assert.equal(text(cat),'Ta-da!');res='intermediate turn and full circle';break;
case 'costumes':v.greenFlag();await sleep(120);assert.equal(cat.currentCostume,1);await sleep(2100);assert.equal(cat.currentCostume,0);assert.equal(text(cat),'Showtime!');res='costume switches, loop finishes';break;
case 'keyboard':v.greenFlag();await sleep(80);for(let [key,x,y] of [['ArrowRight',20,0],['ArrowUp',20,20],['ArrowLeft',0,20],['ArrowDown',0,0]]){v.postIOData('keyboard',{key,isDown:true});await sleep(80);v.postIOData('keyboard',{key,isDown:false});await sleep(80);assert.equal(cat.x,x);assert.equal(cat.y,y)}res='all arrow keys move correctly';break;
case 'click-art':tap(v,star);await sleep(120);assert.equal(star.effects.color,25);tap(v,star);await sleep(120);assert.equal(star.effects.color,50);res='two taps change effect 25,50';break;
case 'score':v.greenFlag();await sleep(200);assert.equal(stage.variables['score-var'].value,'0');for(let i=1;i<=3;i++){tap(v,star);await sleep(120);assert.equal(+stage.variables['score-var'].value,i)}v.greenFlag();await sleep(150);assert.equal(+stage.variables['score-var'].value,0);res='score 0,1,2,3 then reset';break;
case 'story':v.greenFlag();await sleep(150);assert.equal(text(cat),'Hello, Robot!');assert.notEqual(text(robot),'Hello, Cat!');await sleep(2100);assert.equal(text(robot),'Hello, Cat!');res='cat speaks before robot replies';break;
case 'quiz':v.greenFlag();await sleep(120);v.runtime.emit('ANSWER','12');await sleep(220);assert.equal(text(cat),'Correct!');v.stopAll();v.greenFlag();await sleep(120);v.runtime.emit('ANSWER','10');await sleep(220);assert.notEqual(text(cat),'Correct!');res='12 correct, 10 not correct';break;
}
console.log('PASS',id,res);
}finally{v.stopAll();v.quit()}
}
(async()=>{for(let id of ['hello','coordinates','spin','costumes','keyboard','click-art','score','story','quiz'])await test(id);console.log('ALL 18 PROJECTS LOAD, 9 COMPLETED PROGRAMS EXECUTE');process.exit(0)})().catch(e=>{console.error(e);process.exit(1)});
