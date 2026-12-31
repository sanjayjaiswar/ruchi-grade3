import {units} from './concepts.js';
import {tracks} from './tracks.js';
import {fox} from './pip.js';
import {teacherExercise} from './teacher-exercises.js';
const $=id=>document.getElementById(id);
const colors=['#246ec4','#098477','#d66a18','#8053cd','#087d9a','#bd4171'];
const blue='#287dcc', mint='#0b9a82', gold='#f0ad31', plum='#8a5bd5', coral='#e36e50', ink='var(--ink)';
const svg=(body,view="0 0 640 300")=>`<svg viewBox="${view}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${body}</svg>`;
const tx=(x,y,s,n=23,c=ink)=>`<text x="${x}" y="${y}" font-family="var(--heading)" text-anchor="middle" font-size="${n}" fill="${c}">${s}</text>`;
const rect=(x,y,w,h,c,r=7,stroke='none',sw=2)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" stroke="${stroke}" stroke-width="${sw}"/>`;
const circ=(x,y,r,c,stroke='none')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="${stroke}" stroke-width="3"/>`;
const line=(x1,y1,x2,y2,c=ink,w=3)=>`<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" fill="none"/>`;
const list=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
const range=(label,min,max,start,step=1,format=x=>x)=>({label,min,max,start,step,format});
const choice=(label,options,start=0)=>({label,options,start,format:x=>options[x]});
const mission=(title,goal,controls,draw,win,hint,success)=>({title,goal,controls,draw,win,hint,success});
const r=(art,equation)=>({art,equation});
function placeDigits(values){
 return list(3,i=>{const x=120+200*i,c=[blue,mint,gold][i],n=values[i];let art=rect(x-91,12,182,221,'none',12,c,2)+tx(x,40,['Hundreds','Tens','Ones'][i],23)+tx(x,225,n*10**(2-i),32,c);
  if(i===0)art+=list(n,j=>rect(x-72+(j%3)*48,61+Math.floor(j/3)*47,43,43,c,2,'white')+list(9,k=>{const a=x-72+(j%3)*48,b=61+Math.floor(j/3)*47,q=(k+1)*4.3;return line(a,b+q,a+43,b+q,'#ffffff99',.65)+line(a+q,b,a+q,b+43,'#ffffff99',.65)}));
  else if(i===1)art+=list(n,j=>rect(x-70+j*16,69,13,116,c,3,'white')+list(9,k=>line(x-70+j*16,81+k*11,x-57+j*16,81+k*11,'#ffffff99',1)));
  else art+=list(n,j=>rect(x-47+(j%3)*31,75+Math.floor(j/3)*31,25,25,c,3,'white'));return art;})+tx(320,278,values.join(''),42);
}
function numberLine(v,start=240,end=250){const x=65+(v-start)/(end-start)*510;return line(65,160,575,160)+list(11,i=>line(65+51*i,146,65+51*i,174,ink,i%5?2:4)+tx(65+51*i,205,start+i,17))+circ(x,160,11,coral)+tx(x,117,v,32,coral)+line(x,130,x,148,coral,4)+tx(320,258,v<245?'Closer to 240':v===245?'Halfway → round up to 250':'Closer to 250',25);}
function columns(a,b,c,op){return list(3,i=>{const x=120+200*i,co=[blue,mint,gold][i];return rect(x-90,12,180,267,'none',12,co)+tx(x,45,['Hundreds','Tens','Ones'][i])+tx(x,100,a[i],40)+tx(x,153,b[i],40)+line(x-65,174,x+65,174,co,3)+tx(x,240,c[i],45,co)})+tx(22,151,op,39);}
function dots(groups,each,col=blue){let w=560/groups;return list(groups,i=>{const x=40+i*w;return rect(x+4,34,w-8,202,'none',12,[blue,mint,plum,gold,coral][i%5])+list(each,j=>circ(x+w/2+((j%2)-.5)*Math.min(35,w/3),77+Math.floor(j/2)*37,15,[col,mint,plum,gold,coral][i%5]))+tx(x+w/2,268,each,25)})}
function grid(rows,cols){const size=Math.min(49,190/rows,510/cols);const w=cols*size,h=rows*size,x=320-w/2,y=26+(200-h)/2;return list(rows,j=>list(cols,i=>rect(x+i*size,y+j*size,size-3,size-3,[blue,mint,plum,gold,coral][j%5],4)))+tx(320,246,`${rows} rows × ${cols} columns`,25)+tx(320,283,`${rows*cols} square units`,30,blue)}
function fractionBar(n,d){const w=500/d;return list(d,i=>rect(70+i*w,73,w-3,104,i<n?plum:'#cfc7f0',5,'#6947ae',1.5)+tx(70+(i+.5)*w,209,'1/'+d,22))+tx(320,39,'One whole · equal pieces',26)+tx(320,264,`${n}/${d}`,41,plum)}
function fractionLine(n,d,isRuler=false){let body=isRuler?rect(55,115,530,90,'#ffe6a8',10,'#af7b23'):'';body+=line(70,155,570,155)+list(d+1,i=>line(70+500*i/d,142,70+500*i/d,171,ink,i===0||i===d?5:3)+tx(70+500*i/d,199,i===0?'0':i===d?'1':i+'/'+d,23))+line(70,128,70+500*n/d,128,plum,7)+circ(70+500*n/d,128,12,coral)+tx(320,86,isRuler?'Measure from zero':'Equal jumps along the line',27)+tx(320,263,isRuler?`${n}/${d} inch`:`${n} jumps = ${n}/${d}`,29);return body}
function linePlot(counts){return line(65,229,575,229)+list(counts.length,i=>{let x=150+i*170;return line(x,219,x,239)+tx(x,272,i+3+' in',25)+list(counts[i],j=>tx(x,210-35*j,'×',35,[blue,mint,plum][i]))})}
function clock(minutes){const cx=320,cy=136,R=108;const angle=(a,l)=>[cx+Math.sin(a*Math.PI/180)*l,cy-Math.cos(a*Math.PI/180)*l];let h=angle(minutes/2,56),m=angle(minutes*6,88);return circ(cx,cy,R,'#fffdf9','#3169a1')+list(60,i=>{let a=angle(i*6,R-7),b=angle(i*6,R-(i%5?12:21));return line(...a,...b,'#426786',i%5?1:3)})+list(12,i=>{let a=angle(i*30,R-34);return tx(a[0],a[1]+7,i||12,20,'#284b76')})+line(cx,cy,...h,'#1b456b',8)+line(cx,cy,...m,coral,6)+circ(cx,cy,6,ink)+tx(320,286,Math.floor(minutes/60)%12+':'+String(minutes%60).padStart(2,'0'),30);}
function tank(v){return rect(216,16,208,244,'#e3f5ff',12,'#24618e',4)+list(v,i=>rect(223,231-i*27,194,25,i%2?'#47b6e6':'#78d7f2',2))+list(8,i=>line(400,232-i*27,423,232-i*27,'#1f5c88',2)+tx(454,239-i*27,i+1,20,'#1b577e'))+tx(320,291,`${v} liters`,27,ink)}
function balance(f){let delta=clamp((f-5)*8,-35,35),left=115,right=525,y1=126-delta,y2=126+delta;return line(320,67,320,255,ink,7)+line(245,256,395,256,ink,8)+line(left,y1,right,y2,ink,7)+circ(320,126,9,coral)+line(left,y1,left,y1+63,ink,2)+line(right,y2,right,y2+63,ink,2)+rect(45,y1+63,140,10,mint,2)+rect(455,y2+63,140,10,blue,2)+circ(115,y1+43,30,'#81bb66','#267b4c')+tx(115,y1+48,'5 kg',22,ink)+list(f,i=>rect(464+(i%4)*29,y2+42-Math.floor(i/4)*26,26,25,gold,4,'#955a19'))+tx(525,y2+104,f+' kg',24)+tx(320,30,'Balance the two pans',25)}
function boundary(w,h){const s=Math.min(49,225/h,440/w),x=320-w*s/2,y=18;return list(h,j=>list(w,i=>rect(x+i*s,y+j*s,s-2,s-2,'#b1e5cf',2,'#fff')))+rect(x,y,w*s,h*s,'none',1,coral,6)+tx(320,265,`Area = ${w*h} · Perimeter = ${2*(w+h)}`,27)}
const polygons=[['Triangle','0,80 60,0 120,80',3],['Rectangle','0,0 150,0 150,90 0,90',4],['Square','0,0 100,0 100,100 0,100',4],['Pentagon','60,0 120,46 96,110 24,110 0,46',5]];
function shapeArt(i){let [name,points,sides]=polygons[i];return `<g transform="translate(250 45) scale(1.4)"><polygon points="${points}" fill="#f2a0c4" stroke="#a32865" stroke-width="4" stroke-linejoin="round"/></g>`+tx(320,245,name,31)+tx(320,280,`${sides} sides`,26)}
const M=[
[
mission('Build the number 326','Use the hundred blocks, ten rods and ones. Make 326.',[range('Hundreds',0,9,2),range('Tens',0,9,4),range('Ones',0,9,1)],s=>r(placeDigits(s),`${s[0]*100} + ${s[1]*10} + ${s[2]} = ${Number(s.join(''))}`),s=>s.join('')==='326','The digits mean 3 hundreds, 2 tens and 6 ones.','Great! Each digit has a place and a value.'),
mission('Land on the closest ten','Move Pip between 240 and 250. Land on 247. Which ten is closer?',[range('Number',240,250,242)],s=>r(numberLine(s[0]),`${s[0]} rounds to ${Math.round(s[0]/10)*10}`),s=>s[0]===247,'Move the dot to 247. It is three away from 250.','247 is closer to 250 than 240.'),
mission('Put places together','Add 124 + 213. Set the three answer digits. The columns help you see each place.',[range('Hundreds',0,9,1),range('Tens',0,9,1),range('Ones',0,9,1)],s=>r(columns([1,2,4],[2,1,3],s,'+'),`124 + 213 = ${s.join('')}`),s=>s.join('')==='337','4 + 3 ones; 2 + 1 tens; 1 + 2 hundreds.','337! Matching places combine.'),
mission('Take places away','Subtract 586 − 243. Set the remaining hundreds, tens and ones.',[range('Hundreds',0,9,5),range('Tens',0,9,8),range('Ones',0,9,6)],s=>r(columns([5,8,6],[2,4,3],s,'−'),`586 − 243 = ${s.join('')}`),s=>s.join('')==='343','6 − 3; 8 − 4; 5 − 2.','343! Take away matching places.')
],[
mission('Pack equal groups','Build four baskets with three berries in each.',[range('Baskets',1,5,2),range('Berries in each',1,8,2)],s=>r(dots(...s),`${s[0]} × ${s[1]} = ${s[0]*s[1]}`),s=>s[0]===4&&s[1]===3,'Make 4 baskets and set 3 berries per basket.','12 berries! Multiplication counts equal groups.'),
mission('Plant a flower garden','Make three rows of five flowers.',[range('Rows',1,5,2),range('Flowers each',1,8,4)],s=>r(dots(...s,plum),`${s[0]} groups of ${s[1]} = ${s[0]*s[1]}`),s=>s[0]===3&&s[1]===5,'Three groups; five in every group.','15 flowers! Five, ten, fifteen.'),
mission('Share snacks fairly','Share exactly 18 snacks across three plates. Give each plate the same number.',[range('Snacks each',1,8,2)],s=>r(dots(3,s[0],gold),`18 ÷ 3 = ? · You placed ${3*s[0]}`),s=>s[0]===6,'Count in threes until you have placed all 18.','6 snacks each! Division shares equally.'),
mission('Find the fact family','Set an array with 4 rows and 6 coins in each. Watch the inverse facts appear.',[range('Rows',1,5,2),range('Coins in row',1,8,3)],s=>r(dots(...s,gold),`${s[0]} × ${s[1]} = ${s[0]*s[1]} · ${s[0]*s[1]} ÷ ${s[0]} = ${s[1]}`),s=>s[0]===4&&s[1]===6,'Four groups of six make 24.','4 × 6 = 24, so 24 ÷ 4 = 6.')
],[
mission('Cover a little rug','Fill a rug with 3 rows, 4 square tiles across.',[range('Rows',1,5,2),range('Columns',1,6,3)],s=>r(grid(...s),`${s[0]*s[1]} square units`),s=>s[0]===3&&s[1]===4,'Set the number of rows and columns.','12 tiles cover 12 square units.'),
mission('Design a tiled floor','Find another rectangular floor with 20 square units. Use four rows.',[range('Rows',1,5,2),range('Columns',1,8,4)],s=>r(grid(...s),`${s[0]} × ${s[1]} = ${s[0]*s[1]} square units`),s=>s[0]===4&&s[1]===5,'4 × 5 covers 20 units.','Area is rows times columns.'),
mission('Make a two-step plan','There are 8 oranges and 7 more. Use the total to share into 3 equal bags.',[range('Total oranges',8,21,8),range('Oranges per bag',1,7,2)],s=>r(tx(320,27,`8 + 7 = ${s[0]}`,30)+dots(3,s[1],gold),`${s[0]} ÷ 3 = ${s[1]}? · Bags hold ${3*s[1]}`),s=>s[0]===15&&s[1]===5,'First add 8 + 7. Then divide 15 among 3 bags.','Add first, then divide. Each bag gets 5.'),
mission('Read a scaled picture graph','Make a graph showing 12 votes. Each star stands for 3 votes.',[range('Stars',1,7,2)],s=>r(tx(320,45,'Key: ★ = 3 votes',28)+list(s[0],i=>tx(320+(i-(s[0]-1)/2)*70,155,'★',51,gold))+tx(320,230,'Total votes: '+(s[0]*3),34),`${s[0]} pictures × 3 = ${s[0]*3} votes`),s=>s[0]===4,'Each star counts as 3, not 1.','Four stars stand for 12 votes.')
],[
mission('Slice one whole','Split a bar into four equal pieces and shade three of them.',[range('Equal pieces',2,8,3),range('Shade pieces',0,8,1)],s=>{return r(fractionBar(Math.min(s[0],s[1]),s[0]),`${Math.min(s[0],s[1])}/${s[0]} of the whole`)},s=>s[0]===4&&s[1]===3,'The denominator is all four pieces. Shade exactly three.','Three of four equal parts means 3/4.'),
mission('Hop on the fraction line','Move three equal hops out of four from zero to one.',[range('Hops',0,4,1)],s=>r(fractionLine(s[0],4),`${s[0]}/4`),s=>s[0]===3,'Go to the tick labeled 3/4.','3/4 is a distance from zero.'),
mission('Measure a tiny bookmark','Move the ruler marker to one-half inch.',[range('Quarter-inch marks',0,4,1)],s=>r(fractionLine(s[0],4,true),`${s[0]}/4 inch`),s=>s[0]===2,'Two quarter inches make half an inch.','2/4 = 1/2. Equivalent fractions have the same size.'),
mission('Collect measurement marks','Record one 3-inch ribbon, three 4-inch ribbons and two 5-inch ribbons.',[range('3-inch ribbons',0,5,0),range('4-inch ribbons',0,5,1),range('5-inch ribbons',0,5,0)],s=>r(linePlot(s),`${s.reduce((a,b)=>a+b,0)} ribbons recorded`),s=>s.join(',')==='1,3,2','Each × is one ribbon; stack it above its length.','Six ribbons are shown on the line plot.')
],[
mission('Choose the right tool','You are filling a water bottle. Select the unit that measures how much it holds.',[choice('Pick a measurement',['Minutes','Liters','Kilograms'],0)],s=>{let a=[clock(630),tank(2),balance(5)];return r(a[s[0]],['Time','Liquid volume','Mass'][s[0]])},s=>s[0]===1,'A clock measures time; a measuring container shows liters.','Liters measure liquid volume.'),
mission('Move the clock hands','Start at 9:15. Move forward 40 minutes to 9:55.',[range('Minutes after 9:15',0,60,0,5)],s=>r(clock(555+s[0]),`9:15 + ${s[0]} min`),s=>s[0]===40,'Count five minutes per big mark.','40 minutes elapsed.'),
mission('Fill the water tank','The tank holds 8 liters. Fill it with 6 liters.',[range('Liters',0,8,1)],s=>r(tank(s[0]),`${s[0]} L in tank · ${8-s[0]} L space left`),s=>s[0]===6,'Add liters until the level reaches six.','6 liters filled, 2 liters still fit.'),
mission('Balance the scale','Add one-kilogram weights to balance a 5-kg object.',[range('1 kg weights',0,8,1)],s=>r(balance(s[0]),`Object: 5 kg · Weights: ${s[0]} kg`),s=>s[0]===5,'Both pans balance when the masses are equal.','Five 1-kg weights balance a 5-kg object.')
],[
mission('Fence a garden','Make a garden that is 4 units long and 3 units wide. Find the boundary.',[range('Length',1,8,3),range('Width',1,5,2)],s=>r(boundary(...s),`${2*(s[0]+s[1])} units around · ${s[0]*s[1]} square units inside`),s=>s[0]===4&&s[1]===3,'Perimeter is the sum of all four sides.','14 units around, 12 square units inside.'),
mission('Sort a square','Choose the quadrilateral with four equal sides and four right angles.',[choice('Shape',['Triangle','Rectangle','Square','Pentagon'],0)],s=>r(shapeArt(s[0]),polygons[s[0]][2]+' sides'),s=>s[0]===2,'A square has four sides of equal length and square corners.','A square is a quadrilateral (and a rectangle).'),
mission('Same area, different fence','Make a rectangle with area 12 and perimeter 16.',[range('Length',1,12,4),range('Width',1,6,3)],s=>r(boundary(...s),`Area ${s[0]*s[1]} · Perimeter ${2*(s[0]+s[1])}`),s=>s[0]*s[1]===12&&2*(s[0]+s[1])===16,'Try 6 by 2: 6 × 2 is 12; 6 + 2 + 6 + 2 is 16.','Same area can have a different perimeter.'),
mission('Make two equal areas','Split a rectangle into 8 tiles and shade exactly half.',[range('Shade tiles',0,8,2)],s=>r(list(8,i=>rect(145+(i%4)*88,41+Math.floor(i/4)*88,84,84,i<s[0]?plum:'#e1d9f7',5,'#8453bd'))+tx(320,270,`${s[0]} shaded · ${8-s[0]} unshaded`,27),`${s[0]}/8 shaded`),s=>s[0]===4,'Two equal areas have the same number of equal-size tiles.','4/8 = 1/2. The equal areas each have 4 tiles.')
]
];
const discoveryNames=[['Place value','Rounding','Addition','Subtraction'],['Equal groups','Multiply','Divide','Fact family'],['Square tiles','Area rows','Word problems','Picture graph'],['Equal parts','Number line','Measure','Line plots'],['Choose tools','Tell time','Liquid volume','Mass'],['Boundary','Sort shapes','Perimeter & area','Equal areas']];
const sourceMap=[[[1,1],[1,1],[2,1],[3,1]],[[4,1],[4,1],[10,1],[11,1]],[[14,1],[15,2],[18,2],[19,1]],[[20,1],[21,1],[26,2],[26,1]],[[27,1],[27,5],[28,2],[29,2]],[[32,1],[31,1],[32,1],[33,1]]];
let u=0,k=0,values=[],active=null,playing=false,elapsed=0,done=new Set(),uiToken=0;
try{done=new Set(JSON.parse(localStorage.getItem('math-fundamentals-stars-v1')||'[]'));}catch{}
const audio=new Audio();audio.preload='metadata';audio.preservesPitch=true;
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
$('pip').innerHTML=fox;
const q=new URLSearchParams(location.search);u=clamp(Number(q.get('unit')||1)-1,0,5);k=clamp(Number(q.get('scene')||1)-1,0,3);
if(!Number.isInteger(u)||!Number.isInteger(k)){u=0;k=0;}
const key=()=>u+'-'+k;
function updateProgress(){const n=done.size;$('stars').textContent='★ '+n+' / 24';$('progress').value=n;drawNav();}
function drawNav(){
 $('units').innerHTML=units.map((unit,i)=>`<button data-u="${i}" style="--unit:${colors[i]}" aria-current="${u===i}"><span class="unit-icon">${unit[3]}</span><span><small>Unit ${i+1} · ${[0,1,2,3].filter(j=>done.has(i+'-'+j)).length}/4 ★</small><strong>${unit[2]}</strong></span></button>`).join('');
 $('units').querySelectorAll('button').forEach(b=>b.onclick=()=>load(+b.dataset.u,0));
 $('scenes').innerHTML=units[u][4].map((scene,i)=>`<button data-k="${i}" aria-current="${k===i}" title="${scene[2]}"> <span>${discoveryNames[u][i]}</span> ${done.has(u+'-'+i)?'<span class="scene-check">★</span>':''}</button>`).join('');
 $('scenes').querySelectorAll('button').forEach(b=>b.onclick=()=>load(u,+b.dataset.k));
}
function renderAudio(t){const row=active.row,parts=row.parts;elapsed=clamp(t,0,row.dur);const idx=Math.max(0,parts.findLastIndex(([at])=>at<=elapsed));
 const span=(parts[idx+1]?.[0]??row.dur)-parts[idx][0];const frac=reduced.matches?.9999:clamp((elapsed-parts[idx][0])/Math.max(.001,span),0,.9999);
 const [pic,eq]=active.render(idx+frac,{narration:active.file,parts});$('board').innerHTML=svg(pic,'0 0 640 310');$('board').setAttribute('aria-label',parts[idx][1]);$('equation').textContent=eq;
 const cap=parts[idx][3]?.findLast(([at])=>at<=elapsed-parts[idx][0])?.[1]??parts[idx][1];$('caption').textContent=cap;$('seek').value=Math.round(elapsed/row.dur*1000);$('clock').textContent=Math.floor(elapsed)+' / '+Math.ceil(row.dur)+' s';
}
let raf=0;
function pause(){audio.pause();playing=false;cancelAnimationFrame(raf);$('play').textContent='▶ Play'}
async function play(reset=false){let token=uiToken;if(reset||elapsed>=active.row.dur-.05){elapsed=0;renderAudio(0)} $('audio-status').hidden=true;try{
 const go=async()=>{if(token!==uiToken)return;audio.currentTime=active.start+elapsed;await audio.play();if(token!==uiToken){audio.pause();return;}playing=true;$('play').textContent='Ⅱ Pause';raf=requestAnimationFrame(tick)};
 if(audio.readyState>=1) await go();else{await new Promise((resolve,reject)=>{audio.addEventListener('loadedmetadata',resolve,{once:true});audio.addEventListener('error',reject,{once:true})});await go()}
 }catch{if(token===uiToken){$('audio-status').textContent='Narration could not play. Please retry. Read the exact captions or slide the animation timeline.';$('audio-status').hidden=false;pause()}}}
function tick(){if(!playing)return;let t=audio.currentTime-active.start;if(t>=active.row.dur-.018||audio.ended){pause();renderAudio(active.row.dur);return}renderAudio(t);raf=requestAnimationFrame(tick)}
function paintLab(){let m=M[u][k];const out=m.draw(values);$('lab-art').innerHTML=svg(out.art);$('lab-art').setAttribute('aria-label',out.equation);$('lab-equation').textContent=out.equation;
 $('controls').querySelectorAll('[data-value]').forEach(x=>{let i=+x.dataset.value;x.textContent=m.controls[i].format(values[i]);});$('controls').querySelectorAll('input[data-index]').forEach(x=>x.value=values[+x.dataset.index]);$('controls').querySelectorAll('[data-option]').forEach(b=>{let [i,j]=b.dataset.option.split(',').map(Number);b.setAttribute('aria-pressed',String(values[i]===j))});}
function changed(i,v){let c=M[u][k].controls[i];values[i]=c.options?clamp(v,0,c.options.length-1):clamp(v,c.min,c.max);if(u===3&&k===0){values[1]=Math.min(values[1],values[0]);let inp=$('controls').querySelector('input[data-index="1"]');if(inp)inp.max=values[0];}paintLab();feedback('Watch what changed. Try to make the mission goal.', '');}
function renderControls(){let m=M[u][k];$('controls').innerHTML=m.controls.map((c,i)=>c.options?`<div class="choices" role="group" aria-label="${c.label}">${c.options.map((v,j)=>`<button data-option="${i},${j}" aria-pressed="${values[i]===j}">${v}</button>`).join('')}</div>`:`<div class="controls-row"><span class="control-label">${c.label}</span><button data-change="${i},-1" aria-label="Decrease ${c.label}">−</button><output class="value" data-value="${i}">${c.format(values[i])}</output><button data-change="${i},1" aria-label="Increase ${c.label}">+</button><input type="range" data-index="${i}" aria-label="${c.label}" min="${c.min}" max="${u===3&&k===0&&i===1?values[0]:c.max}" step="${c.step}" value="${values[i]}"></div>`).join('');
 $('controls').querySelectorAll('[data-change]').forEach(b=>b.onclick=()=>{const [i,dir]=b.dataset.change.split(',').map(Number);changed(i,values[i]+m.controls[i].step*dir)});$('controls').querySelectorAll('input[data-index]').forEach(b=>b.oninput=()=>changed(+b.dataset.index,+b.value));$('controls').querySelectorAll('[data-option]').forEach(b=>b.onclick=()=>{const [i,j]=b.dataset.option.split(',').map(Number);changed(i,j)});}
function feedback(t,style){$('feedback').textContent=t;$('feedback').className='feedback'+(style?' '+style:'')}
function resetMission(){values=M[u][k].controls.map(c=>c.start);renderControls();paintLab();feedback('Try the controls. Watch the math change!','');$('status-chip').textContent=done.has(key())?'★ Earned':'Try it'}
function load(unit,scene){pause();uiToken++;u=unit;k=scene;const [file,track,title,render]=units[u][4][k];const row=tracks[file][track];active={file,render,row,start:file==='overview'?0:row.start,src:file==='overview'?'intro-'+track:file};elapsed=0;audio.src='audio/'+active.src+'.mp3';audio.playbackRate=Number($('speed').value);$('audio-status').hidden=true;
 $('unit-label').textContent=`Unit ${u+1} · ${units[u][2]}`;$('title').textContent=title;$('position').textContent=`Discovery ${k+1} of 4 · Unit ${u+1} of 6`;
 const [lesson,session]=sourceMap[u][k],e=teacherExercise(lesson,session);$('full-lesson').href='/math-tour/#book-'+lesson+'-'+session;$('source').innerHTML=e?`i-Ready Classroom Mathematics, Volume ${e.volume} · Lesson ${lesson}, Session ${session} · printed pp. ${e.start}–${e.end}. <a target="_blank" rel="noopener" href="${e.urls.student}">Worktext p. ${e.page}${e.volume===2?' (reader '+(e.page-454)+')':''}</a><a target="_blank" rel="noopener" href="${e.urls.teacher}">Teacher Guide reader ${e.teacherPage}</a>`:'';if(u===4&&k===0){for(let n of [28,29]){const more=teacherExercise(n,1);if(more){const a=document.createElement('a');a.target='_blank';a.rel='noopener';a.href=more.urls.student;a.textContent=n===28?'Liquid volume · L28 S1 p. '+more.page:'Mass · L29 S1 p. '+more.page;$('source').append(a)}}}
 let m=M[u][k];$('mission-title').textContent=m.title;$('mission-goal').textContent=m.goal;resetMission();renderAudio(0);updateProgress();$('prev').disabled=u===0&&k===0;$('next').textContent=u===5&&k===3?'Back to first unit ↻':'Next discovery →';history.replaceState(null,'','?unit='+(u+1)+'&scene='+(k+1));
}
$('play').onclick=()=>playing?pause():play();$('replay').onclick=()=>{pause();play(true)};$('seek').oninput=()=>{pause();renderAudio(Number($('seek').value)/1000*active.row.dur);};$('speed').onchange=()=>audio.playbackRate=Number($('speed').value);
$('cc').onclick=()=>{let show=$('cc').getAttribute('aria-pressed')!=='true';$('cc').setAttribute('aria-pressed',String(show));$('caption').hidden=!show};
$('theme').onclick=()=>{let dark=document.documentElement.dataset.tourTheme!=='dark';if(window.SJPortalAppearance)SJPortalAppearance.save({...SJPortalAppearance.get(),theme:dark?'dark':'light'});else document.documentElement.dataset.tourTheme=dark?'dark':'light';$('theme').textContent=dark?'☀':'☾'};
$('check').onclick=()=>{let m=M[u][k];if(m.win(values)){let already=done.has(key());done.add(key());try{localStorage.setItem('math-fundamentals-stars-v1',JSON.stringify([...done]));}catch{}$('status-chip').textContent='★ Earned';feedback((already?'★ ': '★ New explorer star! ')+m.success,'success');updateProgress();$('stars').classList.remove('spark');void $('stars').offsetWidth;$('stars').classList.add('spark');}else feedback('Not quite. '+m.hint,'retry')};
$('reset').onclick=resetMission;$('hint').onclick=()=>feedback(M[u][k].hint,'retry');
$('next').onclick=()=>k<3?load(u,k+1):load((u+1)%6,0);$('prev').onclick=()=>k>0?load(u,k-1):u>0&&load(u-1,3);
audio.addEventListener('ended',()=>{if(playing){pause();renderAudio(active.row.dur)}});
load(u,k);
