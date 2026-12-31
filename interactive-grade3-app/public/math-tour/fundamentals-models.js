/*
 Original supplemental models. They draw only the current teaching beat or
 learner-driven state. Numeric answers appear in one result strip.
*/
const ink='var(--ink)', muted='var(--muted)', blue='#2477cf', green='#078f79', gold='#e79b26', plum='#8357cf', pink='#c74779', coral='#e36b48', pale='#b7d9fa';
const list=(n,fn)=>Array.from({length:Math.max(0,n)},(_,i)=>fn(i)).join('');
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
const text=(x,y,s,n=24,c=ink,anchor='middle')=>`<text x="${x}" y="${y}" font-family="Fredoka, Nunito, sans-serif" font-weight="500" text-anchor="${anchor}" font-size="${n}" fill="${c}">${s}</text>`;
const box=(x,y,w,h,fill,rx=7,stroke='none',sw=2)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`;
const line=(x1,y1,x2,y2,c=ink,w=3,dash='none')=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-dasharray="${dash}"/>`;
const circle=(x,y,r,fill,stroke='none',sw=2)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`;
const focusbox=(x,y,w,h,focus)=>box(x,y,w,h,focus?'#fff0bd':'none',11,focus?'#e7a52a':'#9cb7d1',focus?3:1.5);
const svg=art=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 320" aria-hidden="true">${art}</svg>`;
const result=(art,label,summary)=>({art:svg(art),label,summary});
const fruit=(x,y,c=coral)=>circle(x,y,12,c)+`<path d="M${x} ${y-10}q8 -14 14 -9q-5 9 -14 9" fill="#4f9a4e"/>`;
const flower=(x,y,c=plum)=>list(5,j=>circle(x+Math.cos(j*Math.PI*2/5)*9,y+Math.sin(j*Math.PI*2/5)*9,6.5,c))+circle(x,y,5.3,gold);
function place(s,focus){
 const names=['Hundreds','Tens','Ones'],colors=[blue,green,gold],keys=['hundreds','tens','ones'],cell=5.8;let art='';
 for(let i=0;i<3;i++){const x=124+i*236,c=colors[i],v=s[i]??0;art+=focusbox(x-110,10,220,294,focus===keys[i])+text(x,42,names[i],25,c);
  if(i===0)art+=list(v,j=>{const a=x-91+j%3*64,b=61+Math.floor(j/3)*64;return box(a,b,cell*10,cell*10,c,2,'#fff',1)+list(9,k=>{let q=(k+1)*cell;return line(a,b+q,a+cell*10,b+q,'#d4efff',.8)+line(a+q,b,a+q,b+cell*10,'#d4efff',.8)})});
  if(i===1)art+=list(v,j=>{const a=x-85+j*19,b=103;return box(a,b,cell,cell*10,c,1,'#fff',.5)+list(9,k=>line(a,b+cell*(k+1),a+cell,b+cell*(k+1),'#c1f5e5',.65))});
  if(i===2)art+=list(v,j=>box(x-83+j*19,127,cell,cell,c,1,'#fff',.5));
  art+=text(x,283,v+' × '+[100,10,1][i]+' = '+v*[100,10,1][i],23,c);
 }
 const total=s[0]*100+s[1]*10+s[2];return result(art,`${s[0]*100} + ${s[1]*10} + ${s[2]} = ${total}`,'Each column has a different value.');
}
function round(s,focus){const v=s[0],x=65+(v-240)*59;let a=box(65,130,295,36,'#d5ecfc',8)+box(360,130,295,36,'#c8efdf',8)+line(65,148,655,148);
 a+=list(11,i=>line(65+59*i,137,65+59*i,160,ink,i%5?2:5)+text(65+i*59,193,240+i,i%5?18:24));
 a+=line(360,89,360,126,coral,3,'5 5')+text(360,72,'Halfway',22,coral);
 a+=circle(x,148,13,coral,'white',3)+line(x,132,x,118,coral,4)+text(x,115,v,28,coral);
 if(focus==='distance'||focus==='answer'||focus==='explore'){if(v>240)a+=line(65,235,x,235,blue,5)+text((65+x)/2,265,(v-240)+' steps',22,blue);if(v<250)a+=line(x,235,655,235,green,5)+text((x+655)/2,297,(250-v)+' steps',22,green)}
 const label=focus==='start'||focus==='bounds'?'240 to 250: nearby tens':focus==='half'?'245 is halfway':`${v} rounds to ${Math.round(v/10)*10}`;
 return result(a,label,'The nearest ten is the shorter distance.');
}
function columns(s,focus,op){let a=op==='+'?[1,2,4]:[5,8,6],b=op==='+'?[2,1,3]:[2,4,3],ans=op==='+'?'337':'343';
 let x=[160,360,560],colors=[blue,green,gold],names=['Hundreds','Tens','Ones'],keys=['hundreds','tens','ones'];let p=text(33,182,op,43);
 for(let i=0;i<3;i++)p+=focusbox(x[i]-92,12,184,283,focus===keys[i])+text(x[i],44,names[i],23,colors[i])+text(x[i],110,a[i],45)+text(x[i],176,b[i],45)+line(x[i]-62,195,x[i]+62,195,colors[i],3)+text(x[i],266,s[i]===null?'?':s[i],48,s[i]===null?muted:colors[i]);
 const filled=s.every(v=>v!==null),guess=s.map(v=>v??'□').join(''),opName=a.join('')+' '+op+' '+b.join('');
 return result(p,focus==='explore'?`${opName}  ·  Your answer: ${guess}`:filled?`${opName} = ${ans}`:`${opName} = ${guess}`,op==='+'?'Combine matching places from right to left.':'Take away matching places from right to left.');
}
function regroup(s,kind,progress=1){const phase=s[0],add=kind==='carry-add',a=add?[1,6,8]:[3,5,2],b=add?[1,5,7]:[1,7,8],answer=add?[3,2,5]:[1,7,4],xs=[108,215,322],cols=[blue,green,gold],keys=['Hundreds','Tens','Ones'];let art=text(40,153,add?'+':'−',42)+text(42,29,add?'168 + 157':'352 − 178',24,ink,'start');let focus=2-phase;
 for(let i=0;i<3;i++){const x=xs[i],col=cols[i];art+=focusbox(x-48,47,96,252,i===focus)+text(x,77,keys[i],14,col);if(add&&phase>=1&&i===1||add&&phase===2&&i===0)art+=text(x,99,'+1',17,green);let top=a[i];if(!add){if(i===2)top=12;if(i===1)top=phase===0?4:14;if(i===0&&phase>=1)top=2;}art+=text(x,148,top,40,col)+text(x,199,b[i],37,ink)+line(x-34,214,x+34,214,col,3)+text(x,267,i>=focus?answer[i]:'?',40,i>=focus?col:muted);}
 let title,first,third;if(add){if(phase===0){title='Exchange 10 ones';first='8 + 7 = 15 ones';third='1 ten + 5 ones';}else if(phase===1){title='Exchange 10 tens';first='6 + 5 + 1 = 12 tens';third='1 hundred + 2 tens';}else{title='Add the hundreds';first='1 + 1 + 1 = 3 hundreds';third='325';}}else{if(phase===0){title='Trade a ten';first='2 ones + 10 traded ones';third='12 − 8 = 4 ones';}else if(phase===1){title='Trade a hundred';first='4 tens + 10 traded tens';third='14 − 7 = 7 tens';}else{title='Subtract the hundreds';first='2 − 1 = 1 hundred';third='174';}}
 art+=box(393,47,314,252,'#eef6fe',12,'#9bbacf',2)+text(550,80,title,25,blue)+text(550,113,first,20);
 const mix=(a,b,t)=>a+(b-a)*t,p=clamp((progress-.13)/.55,0,1),v=p*p*(3-2*p),g=add?v:1-v;
 if(phase===0){const cell=10,n=add?5:2;for(let i=0;i<10;i++){const x=mix(420+(i%5)*29,500,g),y=mix(151+Math.floor(i/5)*29,130+i*cell,g);art+=box(x,y,cell,cell,g>.55?green:gold,1,'#fff',.7);}for(let i=0;i<n;i++)art+=box(552+i*23,180,cell,cell,gold,1,'#fff',.7);if(g>.95)art+=box(500,130,cell,cell*10,'none',1,green,2);art+=text(550,256,third,24,coral);}
 else if(phase===1){const cell=8,n=add?2:4;for(let i=0;i<10;i++){const x=mix(415+i*17,471+i*cell,g),y=136;art+=box(x,y,cell,cell*10,g>.55?blue:green,1,'#fff',.6)+list(9,j=>line(x,y+cell*(j+1),x+cell,y+cell*(j+1),'#d4efff',.5));}for(let i=0;i<n;i++){const x=603+i*18;art+=box(x,136,cell,cell*10,green,1,'#fff',.5)+list(9,j=>line(x,136+cell*(j+1),x+cell,136+cell*(j+1),'#d4efff',.5));}if(g>.95)art+=box(471,136,cell*10,cell*10,'none',1,blue,2);art+=text(550,256,third,24,coral);}
 else {const h=add?3:1,t=add?2:7,o=add?5:4,cell=6;art+=list(h,j=>box(411+j*65,137,cell*10,cell*10,blue,2,'#fff',1)+list(9,i=>line(411+j*65+i*cell,137,411+j*65+i*cell,137+cell*10,'#c4e5ff',.5)+line(411+j*65,137+i*cell,411+j*65+cell*10,137+i*cell,'#c4e5ff',.5)));art+=text(550,215,`${h} hundreds + ${t} tens + ${o} ones`,19,green)+text(550,256,third,30,coral);}
 return result(art,phase===2?(add?'168 + 157 = 325':'352 − 178 = 174'):third,add?'Regrouping changes the place, not the total.':'A trade keeps the original quantity unchanged.');}
function baskets(groups,each,focus){let width=654/groups,a='';for(let j=0;j<groups;j++){const left=33+j*width,c=[blue,green,plum,gold,pink][j%5];a+=box(left+5,60,width-10,191,'#ffffffaa',20,c,3)+text(left+width/2,43,'Basket '+(j+1),20,c);
 a+=list(each,i=>fruit(left+width/2+((i%2)-.5)*Math.min(38,width*.30),99+Math.floor(i/2)*38,coral));
 a+=text(left+width/2,280,each,28,c);}
 return result(a,`${groups} groups of ${each} = ${groups*each}`,'Every basket holds the same number.');
}
function array(rows,cols,focus,type='flower'){const step=Math.min(50,610/cols,235/rows),x=360-(cols-1)*step/2,y=145-(rows-1)*step/2;let a=box(x-step/2,y-step/2,cols*step,rows*step,'#dceaf638',12,'#a3bdd6',1.5);
 for(let j=0;j<rows;j++){a+=box(x-step/2,y+j*step-step*.43,cols*step,step*.86,j%2?'#e4f4ed':'#f1f7fe',7);
 for(let i=0;i<cols;i++)a+=type==='coin'?circle(x+i*step,y+j*step,Math.min(16,step*.29),gold,'#b87b12',2):flower(x+i*step,y+j*step,plum);
 a+=text(x-step/2-20,y+j*step+7,j+1,17,muted);}
 a+=text(360,296,rows+' equal rows',23,muted);
 let equation=focus==='family'?`${rows} × ${cols} = ${rows*cols} · ${cols} × ${rows} = ${rows*cols} · ${rows*cols} ÷ ${rows} = ${cols} · ${rows*cols} ÷ ${cols} = ${rows}`:focus==='divide'?`${rows*cols} ÷ ${rows} = ${cols}`:(focus==='answer'||focus==='explore')&&type==='coin'?`${rows} × ${cols} = ${rows*cols} · ${rows*cols} ÷ ${rows} = ${cols}`:`${rows} × ${cols} = ${rows*cols}`;
 return result(a,equation,'Count the equal rows, not every object.');
}
function share(total,per,symbol='cracker',title='friends'){const used=3*per,left=Math.max(0,total-used);let a=text(360,29,left+' waiting to be shared',23,muted);
 a+=list(left,j=>symbol==='orange'?fruit(360+(j-(left-1)/2)*29,61,coral):box(360+(j-(left-1)/2)*30-11,48,23,23,gold,5,'#b67d1d',1.5));
 for(let g=0;g<3;g++){const x=126+g*234;a+=box(x-104,106,208,164,'#ffffffaa',24,[blue,green,plum][g],3)+text(x,132,title==='bags'?'Bag '+(g+1):'Friend '+(g+1),20,[blue,green,plum][g]);
 a+=list(per,j=>symbol==='orange'?fruit(x+((j%3)-1)*43,160+Math.floor(j/3)*40,coral):box(x+((j%3)-1)*43-12,147+Math.floor(j/3)*40,24,24,gold,5,'#b67d1d',1.5));a+=text(x,296,per+' each',24,[blue,green,plum][g]);}
 return a;
}
function divide(s,focus){let n=s[0];return result(share(18,n),n===6?'18 ÷ 3 = 6':`${3*n} shared · ${18-3*n} still waiting`,'Share the same amount with everyone.')}
function grid(rows,cols,focus){const st=Math.min(54,225/rows,510/cols),x=360-cols*st/2,y=135-rows*st/2;let a=box(x-6,y-6,cols*st+12,rows*st+12,'#cfdfef44',7,'#a8c1d7');
 for(let j=0;j<rows;j++)for(let i=0;i<cols;i++)a+=box(x+i*st,y+j*st,st,st,[blue,green,plum,gold,pink][j%5],3,'#fff',1.4);
 a+=text(360,280,`${rows} rows · ${cols} tiles across`,25);
 if(focus==='split-area'){const y2=y+2*st;a+=line(x-15,y2,x+cols*st+15,y2,coral,4,'7 5')+text(x+cols*st+31,y+st+6,'10',21,coral,'start')+text(x+cols*st+31,y+3*st+6,'10',21,coral,'start')}
 if(focus==='tile')a+=box(x,y,st,st,'none',4,'#f6bf46',5);
 return result(a,`${rows*cols} square units`,'Area counts the tiles covering the rectangle.')
}
function story(s,focus){const [total,per]=s;if(focus==='start'||focus==='total'){let a='';if(focus==='start'){for(let b=0;b<2;b++){const x=193+334*b,n=[8,7][b];a+=box(x-143,42,286,224,'#fffaf1',20,b?green:blue,2)+text(x,78,b?'Second bowl':'First bowl',24,b?green:blue)+list(n,i=>fruit(x-80+(i%4)*53,131+Math.floor(i/4)*53))+text(x,246,n+' oranges',29);}return result(a,'8 + 7 = ?','First find how many oranges there are.')}
 a+=box(94,35,532,235,'#fff8e9',18,gold,2)+text(360,74,'All the oranges together',25)+list(15,i=>fruit(360-132+(i%5)*66,118+Math.floor(i/5)*55,i<8?coral:gold));return result(a,'8 + 7 = 15','Now share all fifteen oranges.')}
 let a=share(total,per,'orange','bags');let over=3*per>total;let label=focus==='explore'&&total!==15?`Your total: ${total} · placed ${3*per}`:per===5&&total===15?'15 ÷ 3 = 5':`${3*per} placed · ${over?'too many!':total-3*per+' waiting'}`;
 return result(a,label,over?'You placed more than your chosen total.':'First find the total, then share equally.');
}
const star=(x,y,r,c=gold)=>{const points=list(10,i=>{let a=-Math.PI/2+i*Math.PI/5,q=i%2?r*.44:r;return (x+Math.cos(a)*q).toFixed(2)+','+(y+Math.sin(a)*q).toFixed(2)+' '});return `<polygon points="${points}" fill="${c}" stroke="#d19221" stroke-width="1.7"/>`;};
function graph(s,focus){let n=s[0],a=box(203,13,314,70,'#fff3c8',12,'#e1b043',2)+star(245,48,20)+text(380,56,'= 3 votes',27,'#81520a');
 const width=600/n,sz=Math.min(31,width*.28);a+=line(65,235,655,235,'#93aac2',2);for(let j=0;j<n;j++){const x=60+(j+.5)*width;a+=star(x,149,sz)+list(3,i=>circle(x+(i-1)*12,192,4.5,blue))+text(x,221,3*(j+1),20,muted);}
 return result(a,`${n} pictures × 3 = ${n*3} votes`,'Each picture stands for three votes.');
}
function fraction(s,focus){let [d,n]=s;n=Math.min(d,n);let a=text(360,54,'One whole chocolate bar',27);if(focus==='whole'){a+=box(65,94,590,126,'#bd804f',13,'#765330',3);return result(a,'1 whole','We can split one whole into equal pieces.')}
 let w=590/d;for(let i=0;i<d;i++){const x=65+i*w;a+=box(x+2,95,w-4,123,i<n?'#9161d7':'#dcd3ef',7,'#7951be',2)+text(x+w/2,256,'1/'+d,25,plum)}a+=line(65,77,655,77,muted,2)+line(65,77,65,88,muted,2)+line(655,77,655,88,muted,2);
 return result(a,`${n}/${d} of the whole`,'Equal parts are the same size.');
}
function fractionLine(s,focus,ruler=false){let n=s[0],x=72+144*n;let a=ruler?box(53,112,614,113,'#ffdfa0',10,'#bc8534',3):'';
 a+=line(72,159,648,159,ruler?'#84551c':ink,4);for(let i=0;i<5;i++){a+=line(72+144*i,145,72+144*i,179,ruler?'#84551c':ink,i%4?3:5)+text(72+144*i,211,i===0?'0':i===4?'1':i+'/4',25,ruler?'#84551c':ink)}
 a+=line(72,126,x,126,plum,8)+circle(x,126,13,coral,'white',2)+text(x,104,ruler?(n===2?'½':n+'/4'):(n===0?'0':n+'/4'),29,coral);
 if(focus==='answer'&&n===2&&ruler)a+=text(360,278,'2/4 = 1/2',29,plum);
 return result(a,ruler?`${n}/4 inch`:`${n} equal jumps · ${n}/4`,ruler?'Start measuring at zero.':'A fraction is a distance from zero.');
}
function lineplot(s,focus){let a=line(85,232,635,232,ink,3);for(let i=0;i<3;i++){let x=162+i*198;if(focus==='read-plot'&&i===1)a+=box(x-57,49,114,185,'#fff1c9',9,'#e9af3b',2);a+=line(x,220,x,245)+text(x,277,i+3+' inches',24)+list(s[i],j=>text(x,211-j*37,'×',36,[blue,green,plum][i]))}
 return result(a,s.reduce((a,b)=>a+b,0)+' ribbons recorded','Each × stands for one ribbon.');
}
function clockArt(minutes){const x=360,y=144,R=116;const pos=(a,r)=>[x+Math.sin(a*Math.PI/180)*r,y-Math.cos(a*Math.PI/180)*r];let a=circle(x,y,R,'#fffdf6',blue,4);
 a+=list(60,i=>line(...pos(i*6,R-9),...pos(i*6,R-(i%5?13:22)),'#385c82',i%5?1:2.5));a+=list(12,i=>{let p=pos(i*30,R-37);return text(p[0],p[1]+7,i||12,21,'#264d77')});
 a+=line(x,y,...pos(minutes/2,58),'#163f72',9)+line(x,y,...pos(minutes*6,91),coral,6)+circle(x,y,7,blue);return a;}
function clock(s){let minutes=555+s[0],time=(Math.floor(minutes/60)%12||12)+':'+String(minutes%60).padStart(2,'0');return result(clockArt(minutes),`${time} · ${s[0]} minutes after 9:15`,'The long hand moves five minutes between big marks.')}
function tankArt(v){const bottom=268,step=27,x=245,y=41,w=230,h=235;let a=box(x,y,w,h,'#e6f6ff',11,'#24618e',4);if(v>0)a+=box(x+7,bottom-v*step,w-14,v*step,'#54bae4',3);
 for(let i=1;i<=8;i++){const yy=bottom-i*step;a+=line(x+w-24,yy,x+w-2,yy,'#24618e',2)+text(x+w+29,yy+6,i,20,ink);}
 if(v>0)a+=line(x+7,bottom-v*step,x+w-7,bottom-v*step,'#077eaf',4);
 return a;}
function tank(s){return result(tankArt(s[0]),`${s[0]} liters · ${8-s[0]} liters of space left`,'Read the mark at the top of the water.')}
function scaleArt(n){let delta=clamp((n-5)*7,-32,32),lx=140,rx=580,y1=130-delta,y2=130+delta;let a=line(360,68,360,286,ink,6)+line(290,288,430,288,ink,7)+line(lx,y1,rx,y2,ink,7)+circle(360,130,9,coral);
 a+=line(lx,y1,lx,y1+76,ink,2)+line(rx,y2,rx,y2+76,ink,2)+box(57,y1+77,166,9,green,3)+box(497,y2+77,166,9,blue,3)+circle(lx,y1+49,29,'#80c66d','#277647',2)+text(lx,y1+57,'5 kg',21,'#12371a');
 a+=list(n,i=>box(507+i%4*38,y2+48-Math.floor(i/4)*29,32,28,gold,4,'#9c6818'));
 a+=text(rx,y2+113,n+' kg',22,ink);return a;}
function scale(s){return result(scaleArt(s[0]),`5 kg compared with ${s[0]} kg`,'When the pans balance, the masses are equal.')}
function chooseTool(s){const option=s[0];return option===0?result(clockArt(630),'Minutes · time','Use a clock to measure time.'):option===1?result(tankArt(2),'Liters · liquid volume','Use a measuring jug or container.'):result(scaleArt(5),'Kilograms · mass','Use a scale to measure mass.')}
function rectangle(s,focus,progress=1){let [w,h]=s,st=Math.min(55,220/h,470/w),x=360-w*st/2,y=145-h*st/2;let a=list(h,j=>list(w,i=>box(x+i*st,y+j*st,st,st,j%2?'#86d9ba':'#a5e4ca',2,'#fff',1.4)));
 const edge=focus==='edge'||focus==='walk-edge'||focus==='answer'||focus==='explore';a+=box(x,y,w*st,h*st,'none',1,edge?coral:'#337e68',edge?5:2);
 a+=text(360,y-10,w+' units',22,edge?coral:muted)+text(x-13,145+7,h+' units',22,edge?coral:muted,'end');
 if(focus==='walk-edge'){const sides=[[x,y,x+w*st,y],[x+w*st,y,x+w*st,y+h*st],[x+w*st,y+h*st,x,y+h*st],[x,y+h*st,x,y]],total=2*(w+h)*st;let distance=progress*total;for(const [x1,y1,x2,y2] of sides){const len=Math.hypot(x2-x1,y2-y1),p=Math.max(0,Math.min(1,distance/len));if(p>0)a+=line(x1,y1,x1+(x2-x1)*p,y1+(y2-y1)*p,blue,7);distance-=len;}}
 if(edge){a+=text(360,y+h*st+29,w+' units',22,coral)+text(x+w*st+13,145+7,h+' units',22,coral,'start')}
 let label=focus==='area'?`Area: ${w*h} square units`:(focus==='edge'||focus==='walk-edge')?`Perimeter: ${w}+ ${h}+ ${w}+ ${h} = ${2*(w+h)} units`:`Area ${w*h} square units · Perimeter ${2*(w+h)} units`;
 return result(a,label,'Inside space is area; the outside edge is perimeter.');
}
const shapes=[['Triangle','0,100 70,0 140,100',3],['Rectangle','0,0 190,0 190,111 0,111',4],['Square','0,0 130,0 130,130 0,130',4],['Pentagon','70,0 140,52 112,126 28,126 0,52',5]];
function polygon(s){let [name,points,n]=shapes[s[0]],x=s[0]===1?265:s[0]===2?295:290,y=58;
 let a=`<g transform="translate(${x} ${y})"><polygon points="${points}" fill="#f3b1cd" stroke="#a42666" stroke-width="4" stroke-linejoin="round"/>${points.split(' ').map(p=>{let [a,b]=p.split(',').map(Number);return circle(a,b,7,gold,'white')}).join('')}`;
 if(s[0]===1||s[0]===2){let w=s[0]===1?190:130,h=s[0]===1?111:130;a+=`<path d="M0 17H17V0M${w-17} 0V17H${w}M${w} ${h-17}H${w-17}V${h}M0 ${h-17}H17V${h}" stroke="#a42666" stroke-width="2.7" fill="none"/>`}
 a+='</g>';a+=text(360,262,n+' straight sides · '+n+' corners',27);
 return result(a,name,s[0]===2?'Four equal sides and four right angles.':s[0]===1?'Four right angles.':'Count the sides and corners.');
}
function halves(s,focus){let n=s[0],a=list(8,i=>box(176+i%4*92,52+Math.floor(i/4)*92,88,88,(focus==='vertical-halves'?i%4<2:i<n)?plum:'#e0d7f4',5,'#8c64ca',2));return result(a,`${n} shaded · ${8-n} not shaded`,n===4?'Equal parts cover the same area.':'Make two parts with equal areas.')}
export function renderModel(u,k,s,focus,progress=1){
 if(focus==='carry-add'||focus==='borrow-sub')return regroup(s,focus,progress);
 if(u===0)return [()=>place(s,focus),()=>round(s,focus),()=>columns(s,focus,'+'),()=>columns(s,focus,'−')][k]();
 if(u===1)return [()=>baskets(...s,focus),()=>array(...s,focus,'flower'),()=>divide(s,focus),()=>array(...s,focus,'coin')][k]();
 if(u===2)return [()=>grid(...s,focus),()=>grid(...s,focus),()=>story(s,focus),()=>graph(s,focus)][k]();
 if(u===3)return [()=>fraction(s,focus),()=>fractionLine(s,focus),()=>fractionLine(s,focus,true),()=>lineplot(s,focus)][k]();
 if(u===4)return [()=>chooseTool(s),()=>clock(s),()=>tank(s),()=>scale(s)][k]();
 return [()=>rectangle(s,focus,progress),()=>polygon(s),()=>rectangle(s,focus,progress),()=>halves(s,focus)][k]();
}
