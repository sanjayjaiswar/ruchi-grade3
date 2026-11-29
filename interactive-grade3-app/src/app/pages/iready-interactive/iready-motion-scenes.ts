/** Original supplemental examples, not Worktext transcriptions. Recipes follow the
 * reviewed Volume 1/2 lesson and session sequence. Geometry uses a stable 480×224 stage. */
type Tone = 'plum'|'blue'|'green'|'gold'|'ghost'|'ink';
type Mark = {key:string; kind:'rect'|'circle'|'line'|'text'|'path'; x:number;y:number;w?:number;h?:number;r?:number; t?:string; d?:string; tone:Tone; at:number; until?:number; rotate?:string};
export type MotionExample = {title:string; prompt:string; answer:string; alternatives:string[]; captions:[string,string,string,string]; equations:string[]; marks:Mark[]};
const rect=(key:string,x:number,y:number,w:number,h:number,tone:Tone='blue',at=0):Mark=>({key,kind:'rect',x,y,w,h,tone,at});
const circle=(key:string,x:number,y:number,r:number,tone:Tone='blue',at=0):Mark=>({key,kind:'circle',x,y,r,tone,at});
const line=(key:string,x:number,y:number,x2:number,y2:number,tone:Tone='ink',at=0):Mark=>({key,kind:'line',x,y,w:x2,h:y2,tone,at});
const label=(key:string,x:number,y:number,t:string,tone:Tone='ink',at=0):Mark=>({key,kind:'text',x,y,t,tone,at});
const path=(key:string,d:string,tone:Tone='blue',at=0):Mark=>({key,kind:'path',d,x:0,y:0,tone,at});
const num=(x:string|number)=>String(x);
const make=(title:string,prompt:string,answer:string|number,alternatives:(string|number)[],captions:MotionExample['captions'],equations:string[],marks:Mark[]):MotionExample=>({title,prompt,answer:num(answer),alternatives:alternatives.map(num),captions,equations,marks});
function array(id:string,rows:number,cols:number,x:number,y:number,sz:number,tone:Tone='blue',at=0,style:'tile'|'dot'|'rod'='tile',stepRows=false):Mark[]{
  return Array.from({length:rows*cols},(_,i)=>{
    const row=Math.floor(i/cols),col=i%cols, px=x+col*sz,py=y+row*sz,v=stepRows&&row>0?at+1:at;
    return style==='dot'?circle(id+i,px+sz/2,py+sz/2,sz*.28,tone,v):rect(id+i,px+1,py+1,sz-2,style==='rod'?sz*.42:sz-2,tone,v);
  });
}
function strip(id:string,n:number,k:number,x:number,y:number,w:number,shade:Tone,at=0):Mark[]{
  const size=w/k;
  return [rect(id+'whole',x,y,w,35,'ghost',at),...Array.from({length:k},(_,i)=>rect(id+i,x+i*size+1,y+1,size-2,33,i<n?shade:'ghost',i<n?at:Math.max(at,1)))];
}
function rounding(v:number,hundred:boolean) {
  const base=hundred?300:340, span=hundred?100:10, q=hundred?15+v*7:v, value=base+q, upper=base+span, answer=q*2<span?base:upper, pos=75+330*q/span;
  return make('Find the closer '+(hundred?'hundred':'ten'), 'Where does '+value+' round to?',answer,[answer===base?upper:base,value],
    ['Find the two multiples that bracket the number.','Mark the halfway point. Place the number where it belongs.','Compare the distance to each end. At halfway, round up.','Round to the closer multiple. The original number has not changed.'],
    [base+' and '+upper+' bracket '+value,(Math.abs(value-base))+' from '+base+' · '+(upper-value)+' from '+upper,value+' rounds to '+answer],
    [line('base',75,108,405,108),...Array.from({length:11},(_,i)=>line('tick'+i,75+i*33,i%5===0?97:103,75+i*33,i%5===0?120:113,'ink',i%5===0?0:1)),label('lo',75,143,num(base)),label('hi',405,143,num(upper)),label('mid',240,143,num(base+span/2),'plum',1),circle('point',pos,108,9,'gold',1),label('pointtext',pos,84,num(value),'ink',1),line('left',75,166,pos,166,'blue',2),line('right',pos,184,405,184,'gold',2),circle('answer',answer===base?75:405,108,13,'green',3)]);
}
function exchange(v:number,minus:boolean,estimate:boolean) {
  const a=minus?350+v:244+v%3,b=minus?128:177,onesA=a%10,onesB=b%10;
  if(estimate){
    const ra=Math.round(a/10)*10,rb=Math.round(b/10)*10,approx=ra+(minus?-rb:rb),op=minus?'−':'+',exact=a+(minus?-b:b);
    return make('Estimate, then check the exact answer','What is the nearest-ten estimate?',approx,[approx+10,approx-10],
      ['Read both numbers before you calculate.','Round each number to its nearest ten.','Use the same operation with the rounded numbers.','The estimate is a quick check, not the exact answer.'],
      [a+' → '+ra+'; '+b+' → '+rb,ra+' '+op+' '+rb+' ≈ '+approx,a+' '+op+' '+b+' = '+exact],
      [label('a',120,60,num(a)),label('b',360,60,num(b)),line('a1',120,72,120,108,'blue',1),line('b1',360,72,360,108,'plum',1),label('ra',120,130,num(ra),'blue',1),label('rb',360,130,num(rb),'plum',1),rect('total',160,156,160,42,'ghost',2),label('estimate',240,184,'About '+approx,'ink',2)]);
  }
  const start=minus?onesA:onesA+onesB, end=minus?onesA+10:start-10, result=minus?a-b:a+b;
  return make(minus?'Trade one ten for ten ones':'Trade ten ones for one ten',minus?'How many ones are available right after the trade?':'How many ones are left after the trade?',end,[start,minus?end-onesB:result],
    [minus?'Start with '+onesA+' ones. You need to remove '+onesB+' ones.':'Count the ones from both addends: '+onesA+' and '+onesB+'.',
    minus?'Exchange one ten for ten ones. The value of the whole number stays the same.':'Circle ten of the ones. They have the same value as one ten.',
    minus?'Now remove '+onesB+' ones. Subtract the remaining places too.':'Move the new ten to the tens place. Keep the loose ones in the ones place.',
    'Read the complete '+(minus?'difference':'sum')+'. Regroup whenever a place needs it.'],
    [minus?onesA+' + 10 = '+end+' ones':start+' ones = 1 ten + '+end+' ones',minus?end+' − '+onesB+' = '+(end-onesB)+' ones':'Loose ones: '+end,a+(minus?' − ':' + ')+b+' = '+result],
    [rect('tenbox',32,53,103,122,'ghost'),rect('onesbox',155,53,293,122,'ghost'),label('tens',83,42,'Trade a ten'),label('ones',301,42,'Look at the ones'),{...rect('rod',70,80,26,70,'gold',minus?0:2),until:minus?0:undefined},
     ...Array.from({length:minus?end:start},(_,i)=>({...rect('one'+i,173+i%10*26,83+Math.floor(i/10)*33,20,20,i<(minus?onesA:10)?'blue':'plum',minus&&i>=onesA?1:0),until:(minus?i>=end-onesB:i<10)?1:undefined})),
     line('trade',minus?105:153,133,minus?153:105,133,'gold',1),label('rename',300,198,minus?'One ten becomes ten ones':'Ten ones become one ten','ink',1)]);
}
function placeParts(v:number,minus:boolean,tradeTens:boolean){
  const a=minus?475+v:tradeTens?130+v%3:142+v%3, b=minus?134:tradeTens?280:212;
  const parts=(n:number)=>[Math.floor(n/100)*100,Math.floor(n%100/10)*10,n%10];
  const aa=parts(a),bb=parts(b),cc=aa.map((n,i)=>n+(minus?-bb[i]:bb[i])),answer=a+(minus?-b:b),op=minus?'−':'+';
  const center=[95,240,385];
  return make(tradeTens?'Trade ten tens for one hundred':minus?'Subtract the matching place values':'Add the matching place values',
    tradeTens?'How many tens are left after the trade?':'What is '+a+' '+op+' '+b+'?',tradeTens?cc[1]/10-10:answer,tradeTens?[cc[1]/10,0]:[answer+10,answer-10],
    ['Break each number into hundreds, tens and ones.','Line up and combine matching places.',tradeTens?'Trade ten tens for one hundred. Keep the extra ten in the tens place.':'Combine the place-value results.', 'Write the full result. Check that every place was counted.'],
    [aa.join(' + ')+' and '+bb.join(' + '),tradeTens?(cc[1]/10)+' tens = 1 hundred + '+(cc[1]/10-10)+' ten':cc.join(' + ')+' = '+answer,a+' '+op+' '+b+' = '+answer],
    center.flatMap((x,i)=>[rect('box'+i,x-57,56,114,129,'ghost'),label('place'+i,x,42,['Hundreds','Tens','Ones'][i]),label('top'+i,x,88,num(aa[i]),'blue'),label('bottom'+i,x,123,(i===0?op+' ':'')+bb[i],'plum'),line('line'+i,x-36,137,x+36,137,'ink',1),label('part'+i,x,170,num(cc[i]),'green',1)]));
}
function addOn(v:number){
  const start=134+v,end=205+v%3,bridge=200,difference=end-start;
  return make('Count up to subtract','How far is it from '+start+' to '+end+'?',difference,[difference-5,difference+10],
    ['Start at the smaller number.','Add enough to reach a friendly hundred.','Add the last few ones to reach the larger number.','The sum of the jumps is the difference.'],
    ['+'+(bridge-start)+' to '+bridge,'+'+(end-bridge)+' to '+end,(bridge-start)+' + '+(end-bridge)+' = '+difference],
    [line('base',55,134,425,134),label('start',55,162,num(start)),label('bridge',346,162,num(bridge),'ink',1),label('end',425,162,num(end),'ink',2),path('hop1','M 55 119 Q 201 25 346 119','blue',1),path('hop2','M 346 119 Q 386 69 425 119','plum',2),label('a',201,68,'+'+(bridge-start),'blue',1),label('b',386,87,'+'+(end-bridge),'plum',2)]);
}
function timesTable(v:number) {
  const row=3+v%3,col=4+v%2,a=row*col;
  const labels=Array.from({length:7},(_,i)=>i+1), cells=labels.flatMap(r=>labels.map(c=>{
    const x=125+c*35,y=19+r*25;
    return [rect('cell'+r+'-'+c,x-15,y-18,32,22,r===row&&c===col?'green':r===row?'blue':c===col?'plum':'ghost',r===row||c===col?1:0),label('number'+r+'-'+c,x,y,r===row&&c===col?num(a):num(r*c),'ink',r===row&&c===col?2:0)];
  })).flat();
  return make('Find a product in the table','What number is in row '+row+', column '+col+'?',a,[a+row,a-col],
    ['Find the factor on the left, then the factor across the top.','Follow the row and the column until they meet.','The number at their crossing is the product.','Read the same fact backward to make a division fact.'],
    ['Row '+row+' · column '+col,row+' × '+col+' = '+a,a+' ÷ '+row+' = '+col],
    [...cells,...labels.flatMap(i=>[label('r'+i,123,19+i*25,num(i),'blue'),label('c'+i,125+i*35,18,num(i),'plum')])]);
}
function groups(rows:number,cols:number,style:'dot'|'tile'|'rod'='dot',mode:'multiply'|'share'|'pack'|'missing'|'split'|'subtract'='multiply',split=3){
  const total=rows*cols*(style==='rod'?10:1), slot=Math.min(31,325/Math.max(cols,1),125/Math.max(rows,1)), x=240-cols*slot/2, y=48+Math.max(0,125-rows*slot)/2;
  let prompt='How many '+(style==='tile'?'square units':'in all')+'?', answer=total, options=[total+cols,Math.max(0,total-cols)];
  const ops=[rows+' groups of '+(cols*(style==='rod'?10:1)),rows+' × '+(cols*(style==='rod'?10:1))+' = '+total,style==='tile'?total+' square units':'Total: '+total];
  const captions:MotionExample['captions']=['Look at the first group. Count how many it contains.','Build the rest of the equal groups.','Count by the size of a group, or multiply.','Read the total and say what it counts.'];
  let marks=array('items',rows,cols,x,y,slot,'blue',0,style,true),title=style==='tile'?'Count the square units':style==='rod'?'Count groups of tens':'Build equal groups';
  if(rows>0) marks.push(label('first',240,34,style==='rod'?cols+' tens in each row':cols+(style==='tile'?' tiles':' in each group')));
  if(mode==='share'||mode==='pack'||mode==='missing'){
    const sharing=mode==='share', divisor=sharing?rows:cols;
    answer=sharing?cols:rows; options=[answer+1,total];
    title=mode==='missing'?'Find the missing factor':sharing?'Share the counters equally':'Make equal-size groups';
    prompt=mode==='missing'?'What factor makes '+cols+' × ? = '+total+'?':sharing?'Share '+total+' counters among '+rows+' friends. How many each?':'Pack '+total+' counters, '+cols+' per bag. How many bags?';
    captions[0]=sharing?'The number of shares is known. Each row is one share.':'Each row must have the known number of counters.';
    captions[1]=sharing?'Fill the shares evenly. No one gets an extra counter.':'Repeat equal groups until all the counters are used.';
    captions[2]=sharing?'Read how many are in one share.':'Count the completed groups.';
    captions[3]='Multiply the two factors to see if you get the original total.';
    ops[0]=total+' counters ÷ '+divisor; ops[1]=total+' ÷ '+divisor+' = '+answer;ops[2]=rows+' × '+cols+' = '+total;
  }
  if(mode==='split'||mode==='subtract'){
    const sub=mode==='subtract', built=sub?10:rows, first=sub?rows:Math.min(split,rows-1);
    const z=Math.min(29,325/cols,125/built), px=240-cols*z/2;
    marks=[...array('keep',first,cols,px,47,z,'blue',0,'dot',true),...array('extra',built-first,cols,px,47+first*z,z,sub?'gold':'plum',sub?0:1,'dot').map(m=>({...m,until:sub?1:undefined})),line('cut',px-9,47+first*z,px+cols*z+9,47+first*z,'gold',1),label('split',240,198,sub?'Take away '+(built-first)+' full rows':'Split the array into '+first+' and '+(built-first)+' rows','ink',1)];
    title=sub?'Use ten groups, then remove the extras':'Break the array into facts you know';
    captions[0]=sub?'Start with a ten-times fact.':'Start with one part of the array.';captions[1]=sub?'Mark the extra rows. Each extra row has a full group.':'Use the dividing line to find two smaller arrays.';
    captions[2]=sub?'Subtract the objects in the extra rows, not just the number of rows.':'Find each partial product separately.';
    captions[3]=sub?'The remaining rows have the product you wanted.':'Add the partial products. Every object is counted once.';
    ops[0]=first+' × '+cols+' = '+first*cols;
    ops[1]=sub?'10 × '+cols+' − '+(built-first)+' × '+cols:first*cols+' + '+(built-first)*cols;
    ops[2]=rows+' × '+cols+' = '+total;
  }
  if (rows===1 && mode==='multiply' && !marks.some(m=>m.key==='single')) { marks.push(label('single',240,196,'1 group × '+cols+' = '+total,'green',2)); captions[1]='There are no more groups to add.'; }
  if (rows===0) {options=[cols,cols*2]; marks=[rect('blank',130,58,220,93,'ghost'),label('zero',240,112,'No groups'),label('comparison',240,188,'One group would hold '+cols,'ink',1),...array('compare',1,cols,240-cols*20/2,143,20,'gold',1,'dot')];captions[1]='Compare zero groups with one group.';captions[2]='Only one group has counters. Zero groups has none.';}
  return make(title,prompt,answer,options,captions,ops,marks);
}
function reorder(grouping:boolean,v:number) {
  const b=3+(v%2), c=4, total=2*b*c;
  const marks=grouping?[rect('outline',56,45,367,120,'ghost',1),...array('p',b,c,78,61,24,'blue'),...array('q',b,c,285,61,24,'plum'),label('first',126,185,b+' × '+c,'blue',2),label('second',333,185,b+' × '+c,'plum',2)]:
    [...array('l',b,c,91,55,25,'blue'),...array('r',c,b,294,55,25,'plum',1),label('turn',240,105,'↻','ink',1),label('a',140,180,b+' × '+c),label('b',332,180,c+' × '+b,'ink',1)];
  return make(grouping?'Regroup three factors':'Turn the array',grouping?'What is the total across both groups?':'How many objects are in the turned array?',grouping?total:b*c,[b+c,grouping?b*c:2*b*c],
    ['Look at the array before anything changes.',grouping?'Pair the rows and columns inside each group first.':'Swap the rows and columns. No objects are added or removed.',grouping?'Look at the same counters as '+(2*b)+' rows of '+c+'.':'Compare both products, not the order of the factors.','Same objects, same total.'],
    grouping?['2 × ('+b+' × '+c+')','(2 × '+b+') × '+c,'Both equal '+total]:[b+' × '+c,c+' × '+b,'Both equal '+b*c],marks);
}
function pattern(v:number){
  const gap=v%2?4:5, start=v%3+1, seq=Array.from({length:5},(_,i)=>start+gap*i);
  return make('Follow the pattern one jump at a time','What is the fifth number?',seq[4],[seq[3],seq[4]+1],
    ['Compare the first two numbers.','Test the same jump on the next pair.','Apply the rule again to find the fifth term.','Check that your rule works for every jump.'],
    ['Rule: add '+gap,'Fourth term '+seq[3]+' + '+gap,seq.join(', ')],
    [line('base',60,104,420,104),...seq.flatMap((n,i)=>[circle('dot'+i,60+i*90,104,8,i===4?'green':'blue',i===4?2:i>1?1:0),label('num'+i,60+i*90,137,num(n),'ink',i===4?2:i>1?1:0),...(i?[label('jump'+i,15+i*90,86,'+'+gap,'plum',i===4?2:i>1?1:0)]:[])])]);
}
function twoStep(v:number,s:number) {
  if(s===4){
    const a=21+v,b=33+v, c=9+v, ra=Math.round(a/10)*10,rb=Math.round(b/10)*10,rc=Math.round(c/10)*10, answer=ra+rb-rc;
    return make('Estimate a two-step answer','How many stickers are left, using nearest tens?',answer,[answer+10,answer-10],
      ['Start with '+a+' stickers, get '+b+' more, then give away '+c+'.','Round all three numbers to the nearest ten.','Add the estimated starting amount and gifts. Then subtract the estimated giveaway.','The estimate is close enough to check the exact answer.'],
      [ra+' + '+rb+' − '+rc,(ra+rb)+' − '+rc+' = '+answer,'Exact: '+(a+b-c)+' stickers'],
      [label('start',80,67,num(a)),label('more',240,67,'+'+b),label('give',400,67,'−'+c),...[[80,ra],[240,rb],[400,rc]].flatMap(([x,n],i)=>[line('round'+i,x,78,x,114,'gold',1),label('rounded'+i,x,145,(i===1?'+':i===2?'−':'')+n,'blue',1)]),label('estimate',240,190,'About '+answer+' stickers','ink',2)]);
  }
  const items=v, bags=3, remove=s%2?2:4, total=bags*items, left=total-remove;
  return make('Use the first answer in the second step','Three bags have '+items+' tokens each. Give away '+remove+'. How many remain?',left,[total,total+remove],
    ['Find the amount in the bags before you think about giving any away.','Multiply to find how many tokens you have to start.','Take away the tokens you give away.','Check that the answer matches the question about what is left.'],
    [bags+' × '+items+' = '+total,total+' − '+remove+' = '+left,'('+bags+' × '+items+') − '+remove+' = '+left],
    [...array('t',bags,items,240-items*17,50,34,'blue',0,'dot',true),...Array.from({length:remove},(_,i)=>line('out'+i,240-items*17+(i%items)*34+7,50+Math.floor(i/items)*34+28,240-items*17+(i%items)*34+28,50+Math.floor(i/items)*34+7,'plum',2)),label('left',240,186,left+' tokens remain','green',2)]);
}
function graph(v:number,picture:boolean){
  const scale=v%2?2:4, counts=[3,2,4], names=['Swings','Slide','Climber'], total=counts[2]*scale, diff=(counts[2]-counts[1])*scale;
  const marks=[label('key',240,38,picture?'Each dot = '+scale+' votes':'Each tick = '+scale+' votes')];
  if(!picture) marks.push(line('axis',135,179,415,179),...Array.from({length:5},(_,i)=>label('scale'+i,135+i*63,204,num(i*scale),'ink',1)));
  for(let j=0;j<3;j++){
    marks.push(label('activity'+j,72,80+j*42,names[j]));
    if(picture) for(let i=0;i<counts[j];i++) marks.push(circle(j+'d'+i,167+i*56,74+j*42,12,(['blue','plum','green'] as Tone[])[j],j===2?2:1));
    else marks.push(rect('bar'+j,135,61+j*42,counts[j]*63,23,(['blue','plum','green'] as Tone[])[j],j===2?2:1));
  }
  return make(picture?'Read the picture graph key':'Build a scaled bar graph','How many more votes did Climber get than Slide?',diff,[counts[2]-counts[1]===diff?1:2,total],
    ['Read the title and the key before counting.','Each step on the scale stands for more than one vote.','Use the scale to find both numbers.','Subtract the votes, not just the marks.'],
    ['Slide: '+counts[1]+' × '+scale+' = '+counts[1]*scale,'Climber: '+counts[2]+' × '+scale+' = '+total,total+' − '+counts[1]*scale+' = '+diff+' votes'],marks);
}
function fractions(n:number,d:number,m:number,e:number,mode:'parts'|'line'|'same'|'compare'|'whole',s:number){
  const a=n+'/'+d,b=m+'/'+e;
  let title='Build a fraction from equal parts', question='What fraction is shaded?',answer=a,distractors=[n===1?'2/'+d:'1/'+d,d+'/'+n];
  const marks:Mark[]=[];
  const captions:MotionExample['captions']=['Start with one whole.','Partition the whole into equal parts.','Count the selected parts, not all of the marks.','The denominator tells the part size; the numerator counts those parts.'];
  let eq=[d+' equal parts',n+' parts selected',a];
  if(mode==='line'){
    title='Walk the fraction number line';question='Where do '+n+' equal jumps land?';
    captions[0]='The distance from 0 to 1 is one whole.';captions[1]='Divide that distance into '+d+' equal intervals.';
    captions[2]='Count '+n+' jumps starting at zero.';captions[3]='The final tick names the distance from zero.';
    marks.push(line('axis',55,117,425,117));
    for(let i=0;i<=d;i++){const x=55+i*370/d;marks.push(line('t'+i,x,104,x,131,'ink',i===0||i===d?0:1),label('label'+i,x,155,i===0?'0':i===d?'1':i+'/'+d,i===n?'plum':'ink',i===0||i===d?0:2));if(i<n)marks.push(path('jump'+i,'M '+x+' 99 q '+185/d+' -42 '+370/d+' 0','blue',2));}
    marks.push(circle('land',55+n*370/d,117,9,'green',2));
  } else if(mode==='whole'){
    title=e===1?'Count whole units as a fraction':'Count fractional pieces across two wholes';question='How can two wholes be written using '+(e===1?'a denominator of 1':d+' equal parts per whole')+'?';
    const denominator=e===1?1:d;answer=(2*denominator)+'/'+denominator;distractors=[denominator+'/'+denominator,'1/'+(2*denominator)];
    captions[0]='Start with two same-size wholes.';captions[1]=denominator===1?'Each unit is already one whole.':'Partition each whole into '+denominator+' equal parts.';
    captions[2]='Count the pieces across both wholes.';captions[3]='The denominator still tells how many pieces make just one whole.';
    marks.push(...strip('a',denominator,denominator,48,69,165,'blue',1),...strip('b',denominator,denominator,267,69,165,'plum',1),label('whole-a',130,141,'One whole'),label('whole-b',350,141,'One whole'),label('total',240,188,answer+' = 2','green',2));eq=[denominator+' part'+(denominator===1?'':'s')+' per whole',2*denominator+' parts total',answer+' = 2'];
  } else {
    marks.push(...strip('a',n,d,65,60,350,'blue',1),label('aLabel',240,47,mode==='parts'?'One whole':a));
    if(mode==='same'||mode==='compare'){
      const compare=n*e===m*d?'=':n*e>m*d?'>':'<';
      title=mode==='same'?'Split the pieces, keep the amount':'Compare same-size wholes';question='Which symbol belongs in '+a+' __ '+b+'?';answer=compare;distractors=['<','=','>'].filter(x=>x!==compare);
      captions[0]='Line up two identical wholes.';captions[1]='Count the equal pieces in each partition.';
      captions[2]=mode==='same'?'The two shaded ends line up.':'Check which shaded end goes farther to the right.';
      captions[3]=mode==='same'?'Different fraction names can describe the same amount.':'The open side of the symbol faces the greater amount.';
      marks.push(...strip('b',m,e,65,132,350,'plum',1),label('bLabel',240,120,b),line('shadowA',65+n/d*350,58,65+n/d*350,187,'blue',2),line('shadowB',65+m/e*350,132,65+m/e*350,187,'plum',2));
      if(s===2&&mode==='same'){marks.push(line('compareAxis',65,193,415,193,'ink',2),label('zero',65,214,'0','ink',2),label('one',415,214,'1','ink',2));}
      eq=[a+' of the first whole',b+' of the same-size whole',a+' '+compare+' '+b];
    } else if(s===3) {
      marks.push(rect('wrong1',65,132,81,33,'gold',2),rect('wrong2',146,132,180,33,'ghost',2),rect('wrong3',326,132,89,33,'ghost',2),label('notEqual',240,192,'These parts are not equal','ink',2));captions[2]='Compare with the uneven strip. Counting unequal pieces does not give a fraction.';
    }
  }
  distractors=[...new Set([...distractors,(n+1)+'/'+d,(n+2)+'/'+d])].filter(x=>x!==answer).slice(0,2);
  return make(title,question,answer,distractors,captions,eq,marks);
}
function measurePlot(v:number,s:number){
  const counts=[1,v%3+2,2,1], labels=['2','2¼','2½','2¾'], total=counts.reduce((a,b)=>a+b,0);
  return make('Turn lengths into a line plot',s===2?'How long is the highlighted ribbon?':'How many ribbons were measured?',s===2?'2¼ inches':total,s===2?['2 inches','2½ inches']:[counts[1],total-1],
    ['Measure every ribbon starting at the zero mark of a ruler.','Record each length in inches. Quarter-inch marks are equal spaces.','Place one X at each recorded length. Stack repeats on the same tick.','The horizontal position tells the length. The stack height tells how many ribbons have it.'],
    ['Length → labeled position','One X = one ribbon',counts.join(' + ')+' = '+total+' ribbons'],
    [line('base',62,163,420,163),rect('ribbon',75,39,215,16,'blue'),line('ruler',75,65,365,65,'ink',1),label('start',75,88,'0','ink',1),line('zeroMark',75,61,75,71,'ink',1),line('endMark',290,61,290,71,'plum',1),label('end',290,88,'2¼ inches','plum',1),
    ...counts.flatMap((n,i)=>[line('tick'+i,82+i*105,156,82+i*105,173),label('len'+i,82+i*105,198,labels[i]),...Array.from({length:n},(_,j)=>label('mark'+i+'-'+j,82+i*105,148-j*16,'×',i===1?'plum':'blue',i===1?1:2))])]);
}
const timeText=(mins:number)=>Math.floor(mins/60)%12+':'+num(mins%60).padStart(2,'0');
function time(s:number,v:number) {
  if(s<=2){
    const hour=4+v%3,minute=s===1?35:37+v%4, angleH=(hour+minute/60)*Math.PI/6,angleM=minute*Math.PI/30;
    const hand=(id:string,len:number,angle:number,color:Tone,at=0)=>line(id,240,117,240+len*Math.sin(angle),117-len*Math.cos(angle),color,at);
    return make('Read both clock hands','What time does the clock show?',hour+':'+minute,[(hour+1)+':'+minute,hour+':'+(minute-5)],
      ['Find the long minute hand and the short hour hand.','Count each small mark as one minute, starting at 12.','The hour hand is between '+hour+' and '+(hour+1)+'. Use the hour it has already passed.','Put the hour and minutes together.'],
      ['Minute hand: '+minute+' minutes','Hour hand: past '+hour,hour+':'+minute],
      [circle('face',240,117,84,'ghost'),...Array.from({length:60},(_,i)=>{const a=i*Math.PI/30, outer=79, inner=i%5===0?71:76;return line('minute'+i,240+inner*Math.sin(a),117-inner*Math.cos(a),240+outer*Math.sin(a),117-outer*Math.cos(a),'ink');}),
      ...Array.from({length:12},(_,i)=>label('hour'+i,240+61*Math.sin(i*Math.PI/6),122-61*Math.cos(i*Math.PI/6),num(i||12))),
      hand('minute-hand',70,angleM,'blue'),hand('hour-hand',46,angleH,'plum'),circle('pin',240,117,5,'ink'),circle('minuteTip',240+70*Math.sin(angleM),117-70*Math.cos(angleM),5,'blue',1),circle('hourTip',240+46*Math.sin(angleH),117-46*Math.cos(angleH),5,'plum',2)]);
  }
  const start=4*60+45+v%4,stop=5*60, end=stop+v+5, mins1=stop-start, mins2=end-stop, take=s===4, elapsed=s===5;
  const answer=elapsed?num(mins1+mins2):take?timeText(start):timeText(end), options=elapsed?[num(mins1),num(mins2)]:take?[timeText(stop),timeText(start+5)]:[timeText(stop),timeText(end+5)];
  const middle=65+350*mins1/(end-start), d1=take?'-':'+';
  return make(take?'Work back to the start time':'Bridge the hour',take?'It ends at '+timeText(end)+' and runs '+(end-start)+' minutes. When did it start?':elapsed?'How many minutes from '+timeText(start)+' to '+timeText(end)+'?':'It starts at '+timeText(start)+' and runs '+(end-start)+' minutes. When does it end?',answer,options,
    [take?'Start on the right at the known end time.':'Put the known start time on the left.',take?'Jump backward to the hour.':'Jump forward to the next hour.',take?'Keep going backward for the remaining minutes.':'Jump the rest of the minutes from the hour.',elapsed?'Add the two distances to get elapsed time.':'Check the endpoint by counting the full duration.'],
    [d1+(take?mins2:mins1)+' minutes to '+timeText(stop),d1+(take?mins1:mins2)+' more minutes',elapsed?mins1+' + '+mins2+' = '+answer+' minutes':(take?'Starts at ':'Ends at ')+answer],
    [line('base',65,119,415,119),...[65,middle,415].flatMap((x,i)=>[line('tick'+i,x,107,x,131),label('time'+i,x,155,([timeText(start),timeText(stop),timeText(end)])[i],'ink',(take?i===2:i===0)?0:i===1?1:2)]),
    path('hopA','M 65 100 Q '+(65+middle)/2+' 34 '+middle+' 100','blue',take?2:1),path('hopB','M '+middle+' 100 Q '+(middle+415)/2+' 34 415 100','plum',take?1:2),
    label('hopAmountA',(65+middle)/2,55,d1+mins1+' min','blue',take?2:1),label('hopAmountB',(middle+415)/2,55,d1+mins2+' min','plum',take?1:2)]);
}
function liquid(v:number,s:number){
  const first=2+v%3, second=2, total=first+second, size=18;
  const jug=(id:string,x:number,amount:number,at:number,tone:Tone)=>[rect(id+'cup',x,52,84,112,'ghost',at),rect(id+'water',x+3,163-amount*size,78,amount*size,tone,at),...Array.from({length:7},(_,i)=>line(id+'tick'+i,x+60,163-i*size,x+81,163-i*size,'ink',at)),label(id+'val',x+42,188,amount+' L','ink',at)];
  return make(s===2?'Use a one-liter benchmark':'Read and combine liters',s===2?'How many one-liter fills match the first jug?':'How many liters will the two jugs fill together?',s===2?first:total,s===2?[first-1,first+1]:[first,total+2],
    ['Look at the volume marked on the jug, not its shape.','Count the one-liter steps from the bottom to the waterline.','Each extra liter raises the level by one equal step on this scale.','Write liters with the answer. It measures how much liquid there is.'],
    [first+' L in the first jug',s===2?'One fill = 1 liter':first+' L + '+second+' L',s===2?first+' one-liter fills':total+' L in all'],
    [...jug('start',50,first,0,'blue'),...jug('pour',198,s===2?1:second,1,'plum'),...jug('finish',346,s===2?first:total,2,'green')]);
}
function mass(v:number,s:number){
  const kg=s===2||s===4, count=2+v%3, unit=kg?'kg':'g', weight=kg?1:100, total=count*weight;
  return make('Balance the object with known weights','What mass balances '+count+' weights of '+weight+' '+unit+' each?',total,[total+weight,total-weight],
    ['Put the unknown object on one side.','Add identical known weights to the other side.','When the scale is level, the total mass is the same on each side.','Multiply the number of weights by the mass of one weight. Include the unit.'],
    [weight+' '+unit+' per weight',count+' × '+weight+' '+unit,total+' '+unit],
    [path('base','M 213 180 L 240 111 L 267 180 Z','ghost'),line('level',73,112,407,112,'ink',2),{...line('test',73,143,407,81,'ink',0),until:1},{...rect('left',102,83,86,53,'blue'),until:1},rect('left-level',102,59,86,53,'blue',2),label('object',145,48,'Object'),...Array.from({length:count},(_,i)=>rect('weight'+i,296+(i%2)*43,80-Math.floor(i/2)*23,40,30,'gold',1)),label('mass',340,56,weight+' '+unit+' each','ink',1),label('equal',240,208,'Equal mass when level','green',2)]);
}
function shapes(s:number,quad:boolean){
  const marks:Mark[]=[path('square','M 52 50 H 126 V 124 H 52 Z','blue'),path('rect','M 170 57 H 283 V 117 H 170 Z','plum'),path('other',quad?'M 361 44 L 418 87 L 361 130 L 304 87 Z':'M 361 48 L 417 126 H 305 Z','gold'),label('nameA',89,157,'Square'),label('nameB',227,157,'Rectangle'),label('nameC',361,157,quad?'Rhombus':'Triangle')];
  marks.push(path('right1','M 53 70 H 72 V 51','ink',1),path('right2','M 171 76 H 192 V 58','ink',1));
  if(s>=3){
    const original=marks[2]; original.until=1;
    marks.push({...original,key:'turned-other',at:2,until:undefined,rotate:'rotate(24 361 87)'});
  }
  if(quad&&s<3) marks.push(...[[88,51],[125,88],[89,123],[52,88],[332,66],[389,66],[390,109],[332,109]].map(([x,y],i)=>line('equal'+i,x-4,y-6,x+4,y+6,'ink',2)));
  else if(!quad) marks.push(label('sidesA',89,185,'4 sides','blue',2),label('sidesB',227,185,'4 sides','plum',2),label('sidesC',361,185,'3 sides','ink',2));
  return make(quad?'Find the overlapping shape groups':'Sort by sides and corners',quad?'Which shape always has four equal sides and four right angles?':s===3?'Which shape is a counterexample to “all these shapes have four sides”?':'Which shape has three sides?',quad?'Square':'Triangle',quad?['Any rectangle','Any rhombus']:['Square','Rectangle'],
    ['Trace the edges of each shape. Ignore its size or direction.','Look for square corners. A right angle looks like the corner of a piece of paper.',quad?'Check which sides have equal length, then look for both properties together.':'Count the straight sides and compare how many each shape has.','Use checked side and corner clues to name the shape.'],
    [quad?'All three have four sides':'Square and rectangle: 4 sides',quad?'Equal sides do not guarantee four right angles':'Triangle: 3 sides',quad?'Square fits both categories':'Turning a shape does not change its side count'],marks);
}
function perimeter(s:number,v:number){
  let a=6,b=3,c=s===3?9:7,d=s===3?2:2; if(v%2&&s===3){a=4;b=6;c=3;d=8;} if(s===4&&v%2){a=5;b=4;c=6;d=3;}
  const paired=s===3||s===4, missing=s===2, area=s===1||s===4||s===5, A=a*b,P=2*(a+b), C=c*d,Q=2*(c+d), ans=s===3?Q:missing?b:area?(s===4?C:A):P;
  const tiles=(id:string,w:number,h:number,x:number,y:number,tone:Tone)=>[...array(id,h,w,x,y,16,tone,s===3||s===4?1:2),path(id+'outline','M '+x+' '+y+' h '+(16*w)+' v '+(16*h)+' h -'+(16*w)+' Z','ink',0),label(id+'w',x+8*w,y-10,num(w)),label(id+'h',x+16*w+16,y+8*h,num(h),'plum',missing?2:0)];
  return make(missing?'Find the missing side':s===3?'Same area, different perimeters':s===4?'Same perimeter, different areas':'Trace the outside and count the inside',
    missing?'The perimeter is '+P+' units. The long sides are '+a+' units. How long is a short side?':s===3?'What is the perimeter of the right rectangle?':s===4?'What is the area of the right rectangle?':'What is the area of the '+a+' by '+b+' rectangle?',ans,[ans+2,ans-2],
    ['Trace around all four sides. Opposite sides of a rectangle match.',missing?'Subtract the two known long sides from the perimeter.':'Compare the distance around each rectangle in units.',missing?'Two equal short sides share the remaining distance.':'Count square units inside. Each tile is one square unit.',missing?'Add all four sides to check.':paired?(s===3?'Same area does not guarantee the same perimeter.':'Same perimeter does not guarantee the same area.'):'Use square units for area and units for perimeter.'],
    missing?[P+' − '+a+' − '+a+' = '+2*b,2*b+' ÷ 2 = '+b,'Short side: '+b+' units']:[P+' units'+(paired?' and '+Q+' units':'')+' around',A+' square units'+(paired?' and '+C+' square units':''),paired?(s===3?'Equal areas, different perimeters':'Equal perimeters, different areas'):'Inside and outside measure different things'],
    [...tiles('left',a,b,paired?58:192,72,'blue'),...(paired?tiles('right',c,d,274,72,'plum'):[])]);
}
function equalAreas(v:number,s:number){
  const rows=3,cols=v%2?4:6, half=rows*cols/2;
  return make('Equal parts can look different',s===2?'How many tiles are in one half?':'What fraction of the whole is the blue part?',s===2?half:'1/2',s===2?[half-1,half+1]:['1/3','1/4'],
    ['Start with one whole made of equal-size square tiles.','Count the blue and the purple tiles.','Compare with a different cut. The regions look different, but the counts still match.','Equal area, not matching shapes, makes these equal shares.'],
    [half+' blue + '+half+' purple',half+' of '+2*half+' tiles','Each share is 1/2 of the whole'],
    [...Array.from({length:rows*cols},(_,i)=>rect('a'+i,77+i%cols*24,70+Math.floor(i/cols)*24,22,22,i%cols<cols/2?'blue':'plum',0)),...Array.from({length:rows*cols},(_,i)=>rect('b'+i,273+i%cols*24,70+Math.floor(i/cols)*24,22,22,i<half?'blue':'plum',2)),label('aCount',77+cols*12,175,half+' and '+half,'blue',1),label('bCount',273+cols*12,175,half+' and '+half,'plum',2)]);
}
export function lessonMotion(lesson:number, session:number, page:number):MotionExample|undefined {
  const v=3+Math.abs(page)%5, s=session;
  switch(lesson){
    case 1:return rounding(v,s===3||s===4&&page%2===1||s===1&&page===9);
    case 2:return s<=2&&page<=37?placeParts(v,false,s===2):exchange(v,false,s===4&&page%2===0);
    case 3:return s===1?placeParts(v,true,false):s===3?addOn(v):exchange(3+(v%4),true,false);
    case 4:return groups(3+s,v,'dot');
    case 5:return groups(s===3?page%2:([2,5,2,10][s-1]??5),v,'dot');
    case 6:{const n=[3,3,4,6,6][s-1]??6;return groups(n,v,'dot','split',n===3?2:n/2);}
    case 7:return groups(([7,7,8,9,9][s-1]??8),v,'dot','subtract');
    case 8:return reorder(s===3||s>=4&&page%2===0,v);
    case 9:return groups(3+s,v-1,'rod');
    case 10:return groups(s+2,v,'dot',page%2?'share':'pack');
    case 11:return groups(s+3,v,'dot','missing');
    case 12:return s===3?timesTable(v):groups(v,s+3,'dot',page%2?'pack':'missing');
    case 13:return pattern(v);
    case 14:return groups(s+2,v,'tile');
    case 17:return s===4?groups(3,v,'tile'):s===3?groups(4,v,'dot'):groups(s+2,v,'dot',page%2?'pack':'share');
    case 18:return twoStep(v,s);
    case 19:return graph(v,s===2||s===1&&page%2===1||s===5&&page%2===1);
    case 20:{const d=[3,4,6,8,4][v-3];return fractions(s===1?1:2,d,0,1,'parts',s);}
    case 21:{const d=[3,4,6,8,4][v-3];return fractions(d-1,d,0,1,'line',s);}
    case 22:return v%2?fractions(1,2,2,4,'same',s):fractions(1,3,2,6,'same',s);
    case 23:return s===3||s===4?fractions(1,[3,4,6,8,4][v-3],0,s===3?2:1,'whole',s):v%2?fractions(2,3,4,6,'same',s):fractions(1,4,2,8,'same',s);
    case 24:return v%2?fractions(2,3,2,6,'compare',s):fractions(1,4,3,4,'compare',s);
    case 25:return page%3===0?fractions(2,4,1,2,'compare',s):v%2?fractions(1,6,3,6,'compare',s):fractions(5,8,2,8,'compare',s);
    case 26:return measurePlot(v,s);
    case 27:return time(s,v);
    case 28:return liquid(v,s);
    case 29:return mass(v,s);
    case 30:return shapes(s,false);
    case 31:return shapes(s,true);
    case 32:return perimeter(s,v);
    case 33:return equalAreas(v,s);
    default:return undefined; // Lessons 15 and 16 keep their dedicated models.
  }
}
