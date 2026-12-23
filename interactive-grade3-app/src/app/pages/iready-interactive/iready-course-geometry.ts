export type CourseKind='line'|'place'|'groups'|'fraction'|'graph'|'clock'|'measure'|'shape';
export interface CourseModel {kind:CourseKind;values:number[];variant:string;labels?:string[]}
export interface CoursePlan {lesson:number;session:number;title:string;cue:string;model:CourseModel;teach:[string,string,string];challenge:string;hint:string}
type Tone='ink'|'blue'|'teal'|'amber'|'coral'|'violet'|'pale'|'line';
export type ArtMark={id:string;shape:'rect'|'circle'|'line'|'path'|'text';x:number;y:number;w?:number;h?:number;r?:number;d?:string;text?:string;tone:Tone;alpha:number;angle?:number;dash?:string}
export interface ModelView {marks:ArtMark[];result:string}
export interface Trial {delta:number; choice:number; action:number; counts?:number[]}
const mark=(id:string,shape:ArtMark['shape'],x:number,y:number,tone:Tone,rest:Partial<ArtMark>={}) => ({id,shape,x,y,tone,alpha:1,...rest});
const box=(id:string,x:number,y:number,w:number,h:number,tone:Tone='pale',alpha=1)=>mark(id,'rect',x,y,tone,{w,h,alpha});
const dot=(id:string,x:number,y:number,r:number,tone:Tone='blue',alpha=1)=>mark(id,'circle',x,y,tone,{r,alpha});
const line=(id:string,x:number,y:number,w:number,h:number,tone:Tone='line',alpha=1)=>mark(id,'line',x,y,tone,{w,h,alpha});
const path=(id:string,d:string,tone:Tone='line',alpha=1,angle?:number)=>mark(id,'path',0,0,tone,{d,alpha,angle});
const say=(id:string,x:number,y:number,text:string|number,tone:Tone='ink',alpha=1)=>mark(id,'text',x,y,tone,{text:String(text),alpha});
const clamp=(n:number,a:number,b:number)=>Math.min(b,Math.max(a,n));
const lerp=(a:number,b:number,t:number)=>a+(b-a)*clamp(t,0,1);
const reveal=(p:number,k=0)=>clamp((p-k)*2.5,0,1);
const list=(n:number)=>Array.from({length:Math.max(0,Math.floor(n))},(_,i)=>i);
const fmt=(n:number)=>String(Math.round(n*100)/100);
const time=(m:number)=>((Math.floor(m/60)%12)||12)+':'+String(m%60).padStart(2,'0');
const ratio=(n:number,d:number)=>d>0?n/d:0;
const colors:Tone[]=['blue','teal','coral','violet','amber'];

function road(spec:CourseModel,p:number,t:Trial,lab:boolean):ModelView{
  const [lo,hi,seed,dest,stepHint]=spec.values;
  const start=50,end=590,scale=(n:number)=>lerp(start,end,(n-lo)/(hi-lo||1));
  const tick=Math.max(1,Math.ceil((hi-lo)/10)), halfway=(lo+hi)/2, rounding=/round/.test(spec.variant);
  const targetBase=rounding?(lab?seed+t.delta*tick:seed):seed;
  const point=clamp(targetBase,lo,hi), target=rounding?(point>=halfway?hi:lo):dest;
  const multi=/(?:pattern|jump)/.test(spec.variant)&&!rounding;
  const sub=spec.variant==='subtract-jumps', step=Math.max(1,stepHint??(sub?seed-lo:Math.abs(dest-seed)||tick));
  const stepCount=multi&&!sub ? Math.min(10,Math.ceil((target-point)/step)) : 0;
  const starts=sub?[lo,seed,hi]:[point,...list(stepCount).map(i=>Math.min(target,point+(i+1)*step))];
  const x=rounding?scale(lerp(point,target,p-1)):scale(lerp(sub?lo:point,sub?hi:target,p/2));
  const marks:ArtMark[]=[line('axis',start,175,end,175,'ink'),say('lo',start,210,lo),say('hi',end,210,hi)];
  if(rounding){
    marks.push(
      ...list(12).slice(1).map((i)=>line('small'+i,lerp(start,end,i/12),p<.5?173:169,lerp(start,end,i/12),183,'line',reveal(p,.25))),
      line('mid',320,156,320,194,'violet'), say('midLabel',320,213,fmt(halfway),'violet'),
      line('dist1',start,230,scale(point),230,'blue',reveal(p,.7)),line('dist2',scale(point),246,end,246,'amber',reveal(p,.7)),
      say('left',(scale(point)+start)/2,276,fmt(point-lo)+' away','blue',reveal(p,.7)),
      say('right',(scale(point)+end)/2,276,fmt(hi-point)+' away','ink',reveal(p,.7)),
      dot('seek',x,175,13,'coral'),say('you',clamp(x,73,567),139,p>=1.97?target:point,'ink'));
  }else{
    starts.forEach((n,i)=>{
      const xp=scale(n); marks.push(line('tick'+i,xp,165,xp,187,'teal'),say('number'+i,xp,208,n,'ink',i===0?1:reveal(p,i*.25)));
      if(i>0){const xx=scale(starts[i-1]);marks.push(path('hop'+i,'M'+xx+' 157 Q'+((xx+xp)/2)+' '+(85-(i%2)*22)+' '+xp+' 157','blue',reveal(p,(i-1)*.5+.2)),say('distance'+i,(xx+xp)/2,115-(i%2)*12,'+'+(n-starts[i-1]),'ink',reveal(p,(i-1)*.5+.45)));}
    });
    marks.push(dot('runner',x,175,12,'coral'));
  }
  return {marks,result:rounding?(p<1.7?point+' is between '+lo+' and '+hi:point+' rounds to '+target):sub?(hi-lo)+' units from '+lo+' to '+hi:'Destination: '+target};
}

const digits=(n:number)=>[Math.floor(n/100),Math.floor(n/10)%10,n%10];
function place(spec:CourseModel,p:number,t:Trial,lab:boolean):ModelView{
  const [aRaw,bRaw,sRaw]=spec.values;const sign=sRaw===-1?-1:1;
  const a=aRaw,b=clamp(bRaw+(lab?t.delta:0),0,sign<0?a:999);
  const estimate=spec.variant==='estimate';
  const roundPlace=Math.abs(spec.values[3]??10)||10, rounding=estimate&&p>=.7&&p<1.58, av=rounding?Math.round(a/roundPlace)*roundPlace:a, bv=rounding?Math.round(b/roundPlace)*roundPlace:b;
  const aa=digits(av),bb=digits(bv),out=av+sign*bv,dd=digits(out);
  const combined=aa.map((k,i)=>k+bb[i]); const open=aa.slice();
  if(sign<0){if(open[2]<bb[2]){if(!open[1]){open[0]--;open[1]+=10;}open[1]--;open[2]+=10;}if(open[1]<bb[1]){open[0]--;open[1]+=10;}}
  const columns=[123,319,515], roles=['Hundreds','Tens','Ones']; let marks:ArtMark[]=[];
  for(let i=0;i<3;i++){
    const cx=columns[i], w=173;
    marks.push(box('tray'+i,cx-w/2,43,w,205,'pale'),say('col'+i,cx,28,roles[i]));
    const tile=(id:string,n:number,y:number,color:Tone,visible=1)=>{
      const x=cx-61+(n%5)*27, y2=y+Math.floor(n/5)*28;
      return i===0?box(id,x,y2,20,20,color,visible):i===1?box(id,x+6,y2-2,8,29,color,visible):box(id,x+7,y2+7,10,10,color,visible);
    };
    if(sign===1){
      const gathered=clamp(p,0,1);
      marks.push(...list(aa[i]).map(j=>tile('a'+i+'-'+j,j,83,'blue',p>1.44?reveal(2-p,.08):1)));
      marks.push(...list(bb[i]).map(j=>tile('b'+i+'-'+j,Math.round(lerp(j,j+aa[i],gathered)),lerp(185,83,gathered),'teal',p>1.44?reveal(2-p,.08):1)));
    }else{
      const expanded=p>=.95?open[i]:aa[i];
      marks.push(...list(Math.max(expanded,aa[i])).map(j=>tile('a'+i+'-'+j,j,83,j>=aa[i]?'amber':'blue',j>=expanded?0:j>=expanded-bb[i]?lerp(1,.2,p-1):1)));
      marks.push(...list(bb[i]).map(j=>tile('sub'+i+'-'+j,j,185,'coral',1-clamp(p-1,0,1))));
    }
    const shown=sign===1?combined[i]:open[i];
    marks.push(...list(dd[i]).map(j=>tile('resolved'+i+'-'+j,j,124,'teal',reveal(p,1.53))));
    marks.push(say('number'+i,cx,273,p>=1.72?dd[i]:p>.84?shown:aa[i]+'  '+(sign===1?'+':'−')+'  '+bb[i]));
  }
  return {marks,result:fmt(av)+(sign===1?' + ':' − ')+fmt(bv)+(rounding?' ≈ ':' = ')+fmt(out)+(estimate&&p>=1.58?' · estimate '+(Math.round(a/roundPlace)*roundPlace+sign*Math.round(b/roundPlace)*roundPlace):'')};
}
function groups(spec:CourseModel,p:number,t:Trial,lab:boolean):ModelView{
  const [rowsRaw,colsRaw,cutRaw,weightRaw]=spec.values;
  const mode=spec.variant, w=Math.max(1,weightRaw??1), regroup=mode==='regroup';
  const rows=Math.max(0,Math.min(12,rowsRaw+(lab&&mode!=='share'&&mode!=='pack'&&mode!=='regroup'?t.delta:0)));
  const cols=clamp(colsRaw,0,16), count=(regroup?rows*cols*(cutRaw??1):rows*cols);
  if(mode==='table'){
    const n=Math.min(12,Math.max(6,rows,cols)), s=230/n, x=205,y=35;const marks:ArtMark[]=[];
    for(const i of list(n))for(const j of list(n)){
      const tone:Tone=(i+1===rows&&j+1===cols)?'teal':(i+1===rows||j+1===cols)?'blue':'pale';
      marks.push(box('g'+i+'-'+j,x+j*s,y+i*s,s-2,s-2,p>.55?tone:'pale',1));
      if(n<=9||i+1===rows&&j+1===cols)marks.push(say('n'+i+'-'+j,x+j*s+s/2,y+i*s+s*.66,(i+1)*(j+1),'ink',p<1&&tone==='teal'?0:1));
    }
    list(n).forEach(i=>marks.push(say('r'+i,x-17,y+(i+.67)*s,i+1),say('c'+i,x+(i+.5)*s,y-11,i+1)));
    return {marks,result:rows+' × '+cols+' = '+(rows*cols)};
  }
  const subtract=mode==='subtract', sharing=mode==='share'||mode==='pack', startRows=subtract?10:regroup?rows*cols:rows;
  const unitsPerRow=regroup?cutRaw??1:cols, itemCount=subtract?10*cols:count;
  const finalCols=sharing&&lab?Math.max(1,cols+t.delta):unitsPerRow, destRows=mode==='pack'&&lab?Math.ceil(count/finalCols):sharing&&lab&&mode==='share'?Math.max(1,rows+t.delta):rows;
  const destCols=mode==='share'&&lab?Math.ceil(count/Math.max(destRows,1)):finalCols;
  const turns=mode==='turn'&&p>=1;
  const split=clamp(cutRaw??Math.floor(startRows/2),0,startRows);
  const slot=Math.min(32,430/Math.max(unitsPerRow,destCols,cols,1),190/Math.max(startRows,turns?cols:0,destRows,1));
  const ww=Math.max(unitsPerRow,1)*slot;
  const top=53, px=320-ww/2;
  const marks:ArtMark[]=[];
  const rowsDraw=Math.max(1,Math.min(12,sharing?destRows:startRows));
  for(const i of list(rowsDraw)){
    if(!turns&&!regroup)marks.push(box('tray'+i,px-9,top+i*slot-slot*.39,ww+18,Math.max(16,slot*.84),'pale',reveal(p,.4)));
  }
  if(cols===0||rows===0)marks.push(say('empty',320,254,rows===0?'There are no groups.':rows+' groups, none in each'));
  for(const i of list(Math.min(itemCount,170))){
    let ri=Math.floor(i/Math.max(1,unitsPerRow)), ci=i%Math.max(unitsPerRow,1);
    const ordR=mode==='share'&&lab?i%destRows:mode==='pack'&&lab?Math.floor(i/destCols):ri;
    const ordC=mode==='share'&&lab?Math.floor(i/destRows):mode==='pack'&&lab?i%destCols:ci;
    if(sharing&&lab){ri=ordR;ci=ordC;}
    const originX=188+(i%13)*21, originY=44+Math.floor(i/13)*15;
    let tx=px+ci*slot+slot*.5,ty=top+ri*slot;
    if(mode==='turn'){const tt=clamp(p-1,0,1);tx=lerp(tx,320+(ri-(rows-1)/2)*slot,tt);ty=lerp(ty,top+ci*slot,tt);}
    if(mode==='split'&&ri>=split)ty+=lerp(0,Math.min(24,slot),p-1);
    if(regroup){
      const g=Math.floor(ri/Math.max(cols,1)), gaps=Math.min(60,410/Math.max(rows,1));
      tx += lerp((g-(rows-1)/2)*gaps,0,p-1);
      ty += lerp(g*2,0,p-1);
    }
    const takeAway=subtract&&ri>=rows, intake=sharing?clamp((p-.25)/1.15-i*.003,0,1):clamp((p+.52)-ri*.1,0,1);
    const x=lerp(originX,tx,intake)+(takeAway?lerp(0,110,p-1):0), y=lerp(originY,ty,intake);
    const tone:Tone=takeAway?'coral':mode==='split'&&ri>=split?'violet':colors[ri%3];
    const alpha=takeAway?lerp(1,0,p-1):1;
    marks.push(mode==='area'?box('unit'+i,x-slot*.42,y-slot*.42,slot*.84,slot*.84,tone,alpha):
      w===10?box('unit'+i,x-slot*.2,y-slot*.39,slot*.4,slot*.78,tone,alpha):dot('unit'+i,x,y,Math.max(2.8,slot*.28),tone,alpha));
  }
  if(mode==='split')marks.push(line('cut',px-18,top+(split-.5)*slot,px+ww+18,top+(split-.5)*slot,'amber',reveal(p,1)));
  const result=regroup?rows+' × ('+cols+' × '+unitsPerRow+') = '+count:
    sharing?mode==='share'?count+' shared among '+destRows+': '+Math.floor(count/(destRows||1))+' each'+(count%(destRows||1)?', '+count%(destRows||1)+' left':''):count+' packed by '+finalCols+': '+Math.floor(count/(finalCols||1))+' full groups'+(count%(finalCols||1)?', '+count%(finalCols||1)+' left':''):
    (turns?cols+' × '+rows:rows+' × '+(cols*w))+' = '+(count*w)+(mode==='area'?' square units':w===10?' units':'');
  return {marks,result};
}
function fraction(spec:CourseModel,p:number,t:Trial,lab:boolean):ModelView{
  const [n,d,n2,d2]=spec.values, mode=spec.variant, both=d2>0;
  const den=Math.max(1,d), val=lab?clamp(n+t.delta,0,den*2):n, subdivide=lab&&t.choice>0&&mode==='equivalent'&&den<=8, div=den*(subdivide?2:1), selected=val*(subdivide?2:1);
  const span=Math.max(1,Math.ceil(Math.max(ratio(selected,div),ratio(n2,d2)||0)));
  const x=53,w=534/span, end=x+span*w;const marks:ArtMark[]=[];
  if(mode==='line'){
    marks.push(line('axis',x,163,end,163,'ink'));
    for(const i of list(span*div+1)){
      const xx=x+i*w/div;
      marks.push(line('tick'+i,xx,151,xx,177,'line',i%div===0?1:reveal(p,.4)));
      if(i%div===0||div<=8)marks.push(say('f'+i,xx,205,i%div===0?i/div:i+'/'+div,'ink',i%div===0?1:reveal(p,.5)));
    }
    for(const i of list(selected)){
      const xx=x+i*w/div,xx2=xx+w/div;
      marks.push(path('hop'+i,'M'+xx+' 144 Q'+((xx+xx2)/2)+' 92 '+xx2+' 144','blue',reveal(p,.9+i/Math.max(1,selected)*.6)));
    }
    marks.push(dot('front',lerp(x,x+w*selected/div,p/2),163,10,'coral'));
  }else{
    const band=(id:string,nums:number,total:number,y:number,tone:Tone,stage:number)=>{
      const cells=span*total, width=w/total;const alpha=reveal(p,.3);
      marks.push(box('whole'+id,x,y,span*w,45,'pale'));
      marks.push(box('fill'+id,x,y,lerp(0,nums*width,p/1.45),45,tone));
      for(const i of list(cells)){
        marks.push(line('part'+id+i,x+i*width,y-5,x+i*width,y+50,'line',i%total===0?1:alpha));
      }
      marks.push(line('end'+id,end,y-5,end,y+52,'line'),say('total'+id,320,y-12,id==='1'?selected+'/'+div:nums+'/'+total,'ink',reveal(p,stage)));
    };
    band('1',selected,div,both?80:124,'blue',.95);
    if(both){
      band('2',n2,d2,183,'teal',1.05);
      marks.push(line('edge1',x+w*selected/div,126,x+w*selected/div,250,'violet',reveal(p,1.35)),
        line('edge2',x+w*n2/d2,174,x+w*n2/d2,251,'coral',reveal(p,1.55)));
    }
  }
  const compared=rtl(selected*d2,n2*div);
  return {marks,result:both?selected+'/'+div+' '+compared+' '+n2+'/'+d2:selected+' parts of size 1/'+div+' = '+selected+'/'+div};
}
const rtl=(a:number,b:number)=>a===b?'=':a<b?'<':'>';

function graph(spec:CourseModel,p:number,t:Trial,lab:boolean):ModelView{
  const [countUnit,...nums]=spec.values;
  const scale=Math.max(1,countUnit+(lab&&spec.variant!=='lineplot'?t.delta:0));
  const lineplot=spec.variant==='lineplot', names=spec.labels??[];
  const values=nums.map((n,i)=>Math.max(0,n+(lineplot&&lab?(t.counts?.[i]??0):0)));
  const marks:ArtMark[]=[];
  const bars=spec.variant==='bars'||(spec.variant==='both'&&(lab?t.choice===1:p>=1));
  if(lineplot){
    const base=210;
    marks.push(line('plotAxis',68,base,572,base,'ink'),say('key',320,44,'One × = one measurement'));
    values.forEach((n,i)=>{
      let x=82+i*476/Math.max(values.length-1,1);
      marks.push(line('mark'+i,x,base-6,x,base+7,'line'),say('length'+i,x,245,names[i]??i));
      list(Math.min(n,10)).forEach(j=>marks.push(say('x'+i+'-'+j,x,lerp(85,base-16-j*20,p/1.5),'×',colors[i%5],reveal(p,j*.06))));
    });
    return {marks,result:'Measurements marked: '+values.reduce((a,b)=>a+b,0)};
  }
  const ymax=Math.max(...values,scale), cap=Math.ceil(ymax/scale)*scale, x=164,w=425;
  marks.push(say('key',320,37,(bars?'One tick':'One symbol')+' = '+scale));
  values.forEach((n,i)=>{
    const y=70+i*Math.min(57,166/Math.max(values.length-1,1));const tone=colors[i%5], count=n/scale;
    marks.push(say('name'+i,82,y+14,(names[i]??String(i+1)).slice(0,17)));
    if(bars)marks.push(box('bar'+i,x,y,w*n/cap*clamp(p/1.5,0,1),22,tone));
    else {
      const size=Math.min(37,w/Math.ceil(cap/scale));
      list(Math.ceil(count)).forEach(j=>marks.push(box('icon'+i+'-'+j,x+j*size,y,Math.max(1,(size-5)*Math.min(1,count-j)),23,tone,reveal(p,j*.14))));
    }
    marks.push(say('amount'+i,605,y+16,n,'ink',reveal(p,1.15)));
  });
  if(bars){
    marks.push(line('axis',x,259,x+w,259,'ink'));
    list(Math.min(12,Math.ceil(cap/scale))+1).forEach(i=>{
      const pos=x+i*w*scale/cap;marks.push(line('tick'+i,pos,253,pos,264,'line'),say('scale'+i,pos,286,i*scale));
    });
  }
  return {marks,result:values.map((v,i)=>(names[i]??(i+1))+': '+v).join(' · ')};
}

function clock(spec:CourseModel,p:number,t:Trial,lab:boolean):ModelView{
  const [a,rawEnd]=spec.values, interval=spec.variant!=='read'&&Number.isFinite(rawEnd), b=interval?Math.max(a,(rawEnd<a?rawEnd+1440:rawEnd)+(lab?t.delta:0)):a+(lab?t.delta:0);
  const reading=interval?lerp(spec.variant==='back'?b:a,spec.variant==='back'?a:b,p/2):lerp(lab?b:a-(a%5),b,p/1.1);
  const cx=interval?170:320,cy=143,r=103,theta=(q:number)=>q*Math.PI/180;
  const point=(angle:number,l:number)=>[cx+Math.sin(theta(angle))*l,cy-Math.cos(theta(angle))*l];
  const hand=(id:string,angle:number,l:number,tone:Tone)=>{const [x,y]=point(angle,l);return line(id,cx,cy,x,y,tone);};
  const marks:ArtMark[]=[dot('face',cx,cy,r,'pale')];
  list(60).forEach(i=>{const[x,y]=point(i*6,r-8),[x2,y2]=point(i*6,r-(i%5?14:23));marks.push(line('t'+i,x,y,x2,y2,i%5?'line':'ink'));if(i%5===0){const[a,b]=point(i*6,r-38);marks.push(say('n'+i,a,b+6,i/5||12));}});
  marks.push(hand('hour',reading/2,48,'violet'),hand('min',reading*6,75,'blue'),dot('pin',cx,cy,5,'coral'),say('time',cx,276,time(Math.round(reading))));
  if(interval){
    const span=Math.max(1,b-a),next=Math.min(b,Math.ceil((a+1)/60)*60), x0=330,end=592,px=(n:number)=>lerp(x0,end,(n-a)/span);
    marks.push(line('trail',x0,152,end,152,'ink'),say('start',x0,182,time(a)),say('end',end,182,time(b)));
    if(next>a&&next<b){marks.push(say('bridge',px(next),211,time(next)),line('hourtick',px(next),142,px(next),166,'amber'));}
    marks.push(box('duration',x0,120,Math.max(1,px(reading)-x0),18,'teal'),dot('walk',px(reading),151,7,'coral'),say('dur',460,240,fmt(Math.abs(b-a))+' minutes','ink',reveal(p,1.1)));
  }
  return {marks,result:interval?time(a)+' to '+time(b)+' is '+(b-a)+' minutes':time(b)};
}
function measure(spec:CourseModel,p:number,t:Trial,lab:boolean):ModelView{
  const [a,b,c]=spec.values, labels=spec.labels??[];
  if(spec.variant.startsWith('mass')){
    const weight=a, count=Math.max(0,b), available=lab?clamp((c??0)+t.delta,0,9):lerp(c??0,count,p/2);
    const center=149, tilt=clamp(count-available,-4,4)*10, marks:ArtMark[]=[
      path('base','M268 252 L320 151 L372 252 Z','pale'),
      line('balance',103,center+tilt,537,center-tilt,'ink'),dot('pin',320,center,8,'amber'),
      line('ropeA',132,center+tilt,132,center+tilt+45,'line'),line('ropeB',509,center-tilt,509,center-tilt+45,'line'),
      box('trayA',76,center+tilt+46,112,10,'teal'),box('trayB',454,center-tilt+46,112,10,'teal'),
      path('object','M105 '+(center+tilt+43)+' l4 -27 q22 -22 42 0 l9 27 Z','blue'),
      say('unknown',132,center+tilt+78,labels[1]??'Object'),
      say('weight',509,center-tilt+78,weight+' '+(labels[0]??'g')+' each')
    ];
    list(Math.max(1,Math.ceil(Math.max(available,count)))).forEach(i=>marks.push(box('weight'+i,465+(i%4)*24,center-tilt+27-Math.floor(i/4)*19,20,18,'amber',clamp(available-i,0,1))));
    return {marks,result:Math.abs(available-count)<.05?'Level: '+count+' × '+weight+' '+(labels[0]??'g')+' = '+fmt(count*weight)+' '+(labels[0]??'g'):fmt(Math.floor(available))+' known weights so far'};
  }
  const cap=Math.max(a,1), before=clamp(b,0,cap), after=clamp(before+(c??0)+(lab?t.delta:0),0,cap);
  const y0=247,size=Math.min(32,178/cap), yTop=y0-cap*size;
  const water=lerp(before,after,p/2);
  const marks:ArtMark[]=[box('fill',252,y0-water*size,136,water*size,'blue'),
    path('jug','M240 '+yTop+' V256 Q240 268 254 268 H390 Q405 268 405 256 V'+yTop,'ink'),
    path('handle','M405 '+(yTop+22)+' Q490 '+(yTop+29)+' 405 '+(yTop+118),'teal'),
    say('amount',320,289,fmt(water)+' L')];
  const dm=Math.max(1,Math.ceil(cap/12));for(const i of list(Math.floor(cap/dm)+1)){const n=i*dm,y=y0-n*size;marks.push(line('tick'+i,363,y,405,y,'ink'),say('liters'+i,444,y+6,n+' L'));}
  if(c!==undefined||lab)marks.push(say('from',137,112,'Start: '+before+' L','ink'),say('change',137,159,(after>=before?'+':'−')+fmt(Math.abs(after-before))+' L','violet',reveal(p,.6)));
  return {marks,result:fmt(water)+' L on the scale'};
}
const POLY=['M-52 42 H52 L0 -52 Z','M-44 -44 H44 V44 H-44 Z','M-57 -33 H57 V33 H-57 Z','M-55 0 L0 -41 L55 0 L0 41 Z','M-52 37 H52 L32 -35 H-24 Z'];
const SHAPENAMES=['Triangle','Square','Rectangle','Rhombus','Trapezoid'];
function shapes(spec:CourseModel,p:number,t:Trial,lab:boolean):ModelView{
  const [a,b,c,d]=spec.values,v=spec.variant;
  if(v==='attributes'){
    const which=spec.values.filter(x=>x>=0&&x<5), matches=which.length?which:[0,1,2];
    const pts:ArtMark[]=[];
    matches.slice(0,4).forEach((id,i)=>{
      const x=80+i*480/Math.max(matches.length-1,1), slot=(matches.length===1?320:x);
      pts.push(mark('shape'+i,'path',slot,136,colors[i%5],{d:POLY[id],angle:(lab?t.delta*15:p*18)*(i===0?-1:1)}));
      const att=['3 sides','4 square corners','4 square corners','4 equal sides','Parallel sides'][id];
      pts.push(say('label'+i,slot,231,SHAPENAMES[id]),say('attribute'+i,slot,263,id===1?'All sides equal':att,'ink',reveal(p,1)));
    });return {marks:pts,result:'Turning a shape does not change its side lengths, parallel sides, or angles.'};
  }
  const aa=Math.max(1,a),bb=Math.max(1,b+(lab&&v!=='equal-area'?t.delta:0)),has=Number.isFinite(c)&&Number.isFinite(d);
  const divisors=list(aa*bb).map(i=>i+1).filter(i=>i>1&&i<=6&&aa*bb%i===0);
  const partitionCount=v==='equal-area'?(lab&&t.choice>0?(divisors[(t.choice-1)%divisors.length]??2):Math.max(2,c??2)):2;
  const cc=Math.max(c??1,1),dd=Math.max(d??1,1), gap=v==='composite'?0:65;
  const slot=Math.min(34,184/Math.max(aa,cc,1),(500-gap)/Math.max(has?bb+dd:bb,1));
  const left=320-((has?bb+dd:bb)*slot+gap)/2+(has?0:gap/2),top=81, marks:ArtMark[]=[];
  const draw=(id:string,x:number,y:number,h:number,k:number,tone:Tone)=>{
    marks.push(box(id+'paper',x,y,k*slot,h*slot,'pale'));
    list(Math.min(160,h*k)).forEach(i=>marks.push(box(id+'tile'+i,x+i%k*slot+1,y+Math.floor(i/k)*slot+1,slot-2,slot-2,
      v==='equal-area'?colors[Math.min(colors.length-1,Math.floor(i/(h*k/partitionCount)))]:tone,reveal(p,.4+Math.floor(i/k)*.13))));
    const sides=[[x,y,x+k*slot,y],[x+k*slot,y,x+k*slot,y+h*slot],[x+k*slot,y+h*slot,x,y+h*slot],[x,y+h*slot,x,y]];
    if(v==='perimeter'||v==='compare-perimeter'||v==='missing-side')sides.forEach(([x1,y1,x2,y2],j)=>marks.push(line(id+'side'+j,x1,y1,lerp(x1,x2,(p-.45)*2-j*.35),lerp(y1,y2,(p-.45)*2-j*.35),'coral',p>.45?1:0)));
    marks.push(say(id+'width',x+k*slot/2,y-13,k),say(id+'height',x-17,y+h*slot/2+4,v==='missing-side'&&p<1.6?'?':h),say(id+'key',x+k*slot/2,280,v.includes('perimeter')?'Around: '+2*(h+k):'Inside: '+(h*k),'ink',reveal(p,1)));
  };
  draw('a',left,top,aa,bb,'blue'); if(has)draw('b',left+bb*slot+gap,top,cc,dd,'teal');
  const result=v==='composite'?aa+' × '+bb+' + '+cc+' × '+dd+' = '+(aa*bb+cc*dd)+' square units':
    v==='missing-side'?'Perimeter '+2*(aa+bb)+' units. Each short side in this model is '+aa+' units.':
    has?'Areas '+aa*bb+' and '+cc*dd+' square units. Perimeters '+2*(aa+bb)+' and '+2*(cc+dd)+' units.':
    v==='equal-area'?partitionCount+' equal regions of '+(aa*bb/partitionCount)+' square units.':'Area '+(aa*bb)+' square units. Perimeter '+2*(aa+bb)+' units.';
  return {marks,result};
}
export function courseModel(s:CourseModel,p:number,t:Trial,lab:boolean):ModelView{
  switch(s.kind){
    case 'line':return road(s,p,t,lab);
    case 'place':return place(s,p,t,lab);
    case 'groups':return groups(s,p,t,lab);
    case 'fraction':return fraction(s,p,t,lab);
    case 'graph':return graph(s,p,t,lab);
    case 'clock':return clock(s,p,t,lab);
    case 'measure':return measure(s,p,t,lab);
    case 'shape':return shapes(s,p,t,lab);
  }
}
