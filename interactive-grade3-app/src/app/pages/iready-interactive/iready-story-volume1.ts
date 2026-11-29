import type { StoryFrame, StoryMark, StoryScript } from './iready-story-model';

type Tone = NonNullable<StoryMark['tone']>;
const rect = (key:string,x:number,y:number,w:number,h:number,tone:Tone='teal'):StoryMark => ({key,kind:'rect',x,y,w,h,tone});
const dot = (key:string,x:number,y:number,r=8,tone:Tone='teal'):StoryMark => ({key,kind:'dot',x,y,w:r,tone});
const label = (key:string,x:number,y:number,text:string,tone:Tone='ink'):StoryMark => ({key,kind:'text',x,y,text,tone});
const frame = (caption:string,math:string,x:number,y:number,marks:StoryMark[]):StoryFrame => ({caption,math,actor:[x,y],marks});
const count = (n:number) => Array.from({length:n},(_,i)=>i);
const dots = (key:string,n:number,x:number,y:number,dx=20,tone:Tone='teal') =>
  count(n).map(i=>dot(key+i,x+i*dx,y,7,tone));
const tray = (filled:number[],perGroup:number,tone:Tone='teal') =>
  filled.flatMap((n,g)=>[
    rect('tray'+g,123+g*96,115,81,54,'pale'),
    ...dots('seed'+g+'-',n,137+g*96,141,perGroup>4?13:17,tone),
  ]);
const array = (rows:number,cols:number,reveal=rows,split=97,small=false) => {
  const dx=small?34:42,dy=small?18:25, left=222,top=small?62:76;
  return count(rows).flatMap(r=>count(cols).map(c=>dot('light'+r+'-'+c,left+c*dx,top+r*dy,small?6:8,
    r>=reveal?'pale':r>=split?'plum':'teal')));
};
const tens = (prefix:string,n:number,x:number,y:number,tone:Tone='teal',w=12,h=43) =>
  count(n).map(i=>rect(prefix+i,x+i*(w+4),y,w,h,tone));

/** Original examples, one child-led journey per lesson. Illustrations build from the quantities in each frame. */
export const STORY_VOLUME1: Record<number,StoryScript> = {
  1: (() => {
    const track=(pick?:number)=>[
      rect('road',112,141,316,9,'blue'),
      ...count(11).map(i=>rect('tick'+i,112+i*31.6-2,132,4,(i===0||i===10||i===5)?25:14,'ink')),
      label('lo',112,181,'40'), label('hi',428,181,'50'), label('half',270,181,'45'),
      ...(pick===undefined?[]:[dot('where',112+pick*31.6,145,9,'coral')]),
    ];
    return {title:'The 46-step trail',goal:'Moss is at step 46. Which sign is closer: 40 or 50?',world:'trail',actor:'frog',frames:[
      frame('Start at 40 and look ahead to 50. The signs are ten steps apart.','40 to 50',112,113,track()),
      frame('Moss takes six little steps from 40 to reach step 46.','40 + 6 = 46',302,113,track(6)),
      frame('Moss checks the halfway mark, 45. From 46, it is only four steps to 50.','6 steps back · 4 steps ahead',365,113,[...track(6),rect('far',112,198,189,8,'plum'),rect('near',302,198,126,8,'teal')]),
      frame('Moss goes to the nearer sign. Rounded to the nearest ten, 46 is 50.','46 → 50',428,113,[...track(6),rect('near',302,198,126,8,'teal')]),
    ]};
  })(),
  2: (() => {
    const board=(hundreds:number,severalTens:number,ones:number)=>[
      label('hTitle',153,73,'Hundreds'),label('tTitle',277,73,'Tens'),label('oTitle',411,73,'Ones'),
      ...count(hundreds).map(i=>rect('crate'+i,124+i*38,114,31,39,i?'plum':'blue')),
      ...tens('ten',severalTens,226,111,'teal',11,43),
      ...count(ones).map(i=>dot('one'+i,368+(i%5)*18,120+Math.floor(i/5)*20,6,i<6?'blue':'plum')),
      label('hc',153,185,String(hundreds)),label('tc',277,185,String(severalTens)),label('oc',411,185,String(ones)),
    ];
    return {title:'The robot’s button delivery',goal:'Add two boxes of buttons: 126 and 137.',world:'workshop',actor:'robot',frames:[
      frame('Zip opens the first box: one hundred, two tens and six ones.','126 = 100 + 20 + 6',73,142,board(1,2,6)),
      frame('Zip adds the second box by place value. The ones pile has thirteen loose buttons.','6 ones + 7 ones = 13 ones',464,99,board(2,5,13)),
      frame('Zip trades ten loose buttons for a ten-stick. Three loose buttons stay.','13 ones = 1 ten + 3 ones',330,112,board(2,6,3)),
      frame('Read the three columns: two hundreds, six tens and three ones.','126 + 137 = 263',106,192,board(2,6,3)),
    ]};
  })(),
  3: (() => {
    const board=(h:number,t:number,o:number)=>[
      label('hTitle',147,73,'Hundreds'),label('tTitle',267,73,'Tens'),label('oTitle',397,73,'Ones'),
      ...count(h).map(i=>rect('crate'+i,115+i*39,112,33,42,'blue')),
      ...tens('ten',t,225,111,'teal',12,40),
      ...count(o).map(i=>dot('loose'+i,347+i%5*18,119+Math.floor(i/5)*20,6,'sun')),
      label('hc',147,184,String(h)),label('tc',267,184,String(t)),label('oc',397,184,String(o)),
    ];
    return {title:'The robot’s seed order',goal:'Take 126 seeds out of 243.',world:'workshop',actor:'robot',frames:[
      frame('Zip lays out 243 seeds by place value. The order needs six loose seeds, but there are only three loose.','243 = 200 + 40 + 3',72,144,board(2,4,3)),
      frame('Zip opens one group of ten. Now there are three tens and thirteen ones. The total has not changed.','243 = 200 + 30 + 13',313,115,board(2,3,13)),
      frame('Zip takes away six ones. Seven ones are left.','13 − 6 = 7',462,120,board(2,3,7)),
      frame('Zip takes away two tens and one hundred. Read what is left.','243 − 126 = 117',91,188,board(1,1,7)),
    ]};
  })(),
  4: {
    title:'Four nests, one breakfast',goal:'Give three berries to each of four nests.',world:'garden',actor:'owl',frames:[
      frame('Olive places three berries in the first nest. That is one group of three.','1 group of 3',160,96,tray([3,0,0,0],3)),
      frame('Olive fills another nest with just as many berries.','3 + 3 = 6',256,96,tray([3,3,0,0],3)),
      frame('Olive fills the last two nests. Every group has the same size.','3 + 3 + 3 + 3 = 12',448,96,tray([3,3,3,3],3)),
      frame('Count the four nests, not four berries. Four groups of three berries is twelve.','4 × 3 = 12',490,188,tray([3,3,3,3],3)),
    ],
  },
  5: (() => {
    const baskets=(n:number)=>[
      ...count(10).flatMap(i=>{
        const x=128+i%5*60,y=72+Math.floor(i/5)*57;
        return [rect('box'+i,x,y,51,39,i<n?'sun':'pale'),...(i<n?dots('leaf'+i+'-',2,x+16,y+20,17,'coral'):[])];
      }),
    ];
    return {title:'Bundle two at a time',goal:'Make garden bundles with two leaves in each basket.',world:'garden',actor:'rabbit',frames:[
      frame('Pip starts with no filled baskets. There are zero groups of two.','0 × 2 = 0',71,92,baskets(0)),
      frame('One basket gets a pair. Two baskets get two pairs.','1 × 2 = 2 · 2 × 2 = 4',204,107,baskets(2)),
      frame('Pip fills the first row of five baskets. Count five groups of two.','5 × 2 = 10',426,91,baskets(5)),
      frame('Pip fills another row just like it. Ten baskets make twenty leaves.','10 × 2 = 20',426,149,baskets(10)),
    ]};
  })(),
  6: {
    title:'The six-row lantern show',goal:'Count six rows of four lanterns by splitting the rows.',world:'sky',actor:'owl',frames:[
      frame('Olive finds six rows with four lantern places in each row.','6 × 4 = ?',166,93,array(6,4,0,3)),
      frame('Olive lights the first three rows. Three fours make twelve.','3 × 4 = 12',166,125,array(6,4,3,3)),
      frame('Olive lights three more rows. The purple half also has twelve lights.','3 × 4 = 12',386,166,array(6,4,6,3)),
      frame('Both halves together light up every one of the six rows.','6 × 4 = 12 + 12 = 24',166,198,array(6,4,6,3)),
    ],
  },
  7: (() => {
    const racks=(rows:number,hint=false)=>[
      ...count(hint?10:rows).flatMap(r=>[
        rect('rack'+r,207,55+r*15,123,13,r<rows?'pale':'sun'),
        ...count(3).map(c=>dot('bolt'+r+'-'+c,232+c*36,61+r*15,4,r<rows?'teal':'coral')),
      ]),
    ];
    return {title:'Take two racks away',goal:'Find 8 × 3 using a ten-times fact.',world:'workshop',actor:'robot',frames:[
      frame('Zip can quickly count ten identical racks of three bolts.','10 × 3 = 30',169,72,racks(10)),
      frame('To keep only eight racks, Zip marks the last two for removal: six bolts in all.','2 × 3 = 6',357,181,racks(8,true)),
      frame('Zip slides the two marked racks away, leaving eight racks of three.','30 − 6 = 24',388,181,racks(8)),
      frame('Think ten groups, then take away two groups. The answer is the bolts in eight groups.','8 × 3 = 24',169,153,racks(8)),
    ]};
  })(),
  8: (() => {
    const shelves=(paired:boolean)=> [
      ...count(2).flatMap(row=>count(3).flatMap(col=>{
        const x=125+col*101,y=74+row*55;
        return [rect('basket'+row+'-'+col,x,y,86,41,paired?'pale':row?'plum':'blue'),
          ...dots('apple'+row+'-'+col+'-',4,x+16,y+21,17,paired?(col===1?'plum':col===2?'coral':'teal'):'sun')];
      })),
      ...(paired?count(3).map(i=>label('count'+i,168+i*101,193,'8')):[
        label('total-top',457,100,'12'),label('total-low',457,155,'12'),
      ]),
    ];
    return {title:'Same apples, new groups',goal:'Count two shelves of three baskets, with four apples in every basket.',world:'market',actor:'fox',frames:[
      frame('Fig sets four apples in every basket. There are three baskets on each shelf and two shelves.','2 × 3 × 4',81,104,shelves(false)),
      frame('First count by shelf: three baskets of four make twelve. Then count the two shelves.','2 × (3 × 4) = 24',83,155,shelves(false)),
      frame('Now pair the baskets from top to bottom. Each pair has eight apples. The apples did not move.','3 × (2 × 4) = 24',370,199,shelves(true)),
      frame('Six baskets of four is another way to count the same apples.','(2 × 3) × 4 = 24',466,198,shelves(true)),
    ]};
  })(),
  9: (() => {
    const packs=(number:number)=>count(4).flatMap(i=>[
      rect('pack'+i,122+83*i,98,69,70,i<number?'sun':'pale'),
      ...tens('bundle'+i+'-',i<number?3:0,132+83*i,108,'teal',13,42),
    ]);
    return {title:'Four packs of 30',goal:'Count 4 × 30 by thinking in tens.',world:'market',actor:'fox',frames:[
      frame('Fig ties three sticks of ten into one pack. There are thirty in that pack.','30 = 3 tens',156,83,packs(1)),
      frame('Fig sets out four packs just like that one. Each has three tens.','4 groups of 3 tens',406,83,packs(4)),
      frame('Count the ten-sticks, not individual ones. Four groups of three tens make twelve tens.','4 × 3 tens = 12 tens',320,195,packs(4)),
      frame('Each of the twelve sticks is worth ten. Fig now knows the total.','12 tens = 120 · 4 × 30 = 120',452,197,packs(4)),
    ]};
  })(),
  10: (() => {
    const share=(served:number)=>[
      ...tray([0,0,0],4,'teal'),
      ...count(12).map(i=>i<served
        ? dot('counter'+i,137+(i%3)*96+Math.floor(i/3)*17,141,7,'teal')
        : dot('counter'+i,111+i*28,76,7,'sun')),
      ...count(3).map(i=>label('label'+i,165+i*96,196,'Friend '+(i+1))),
    ];
    return {title:'A fair share of twelve',goal:'Share twelve berries equally among three friends.',world:'garden',actor:'rabbit',frames:[
      frame('Pip has twelve berries and three empty trays. Each friend needs the same amount.','12 berries · 3 friends',67,99,share(0)),
      frame('Pip puts one berry in each tray. Repeat so nobody is left behind.','3 served · 9 left',356,99,share(3)),
      frame('After three rounds there are three berries in each tray, with three berries left.','9 served · 3 left',164,101,share(9)),
      frame('The last round uses the last three berries. Each friend gets four.','12 ÷ 3 = 4',356,100,share(12)),
    ]};
  })(),
  11: (() => {
    const rows=(n:number)=>[
      ...count(4).flatMap(row=>[
        rect('row'+row,191,72+31*row,160,25,'pale'),
        ...dots('part'+row+'-',n,208,84+31*row,30,'plum'),
      ]),
    ];
    return {title:'The missing boat crew',goal:'Twenty passengers fill four boats equally. How many per boat?',world:'pond',actor:'frog',frames:[
      frame('Moss finds four boats. All twenty passengers must fit, equally.','4 × ? = 20',159,85,rows(0)),
      frame('Moss tries four passengers in each boat. Four groups of four carry only sixteen.','4 × 4 = 16',159,145,rows(4)),
      frame('Moss adds one to each boat. Four groups of five carry all twenty.','4 × 5 = 20',380,169,rows(5)),
      frame('The multiplication fact solves the division question: twenty shared across four boats is five each.','20 ÷ 4 = 5',380,91,rows(5)),
    ]};
  })(),
  12: (() => {
    const facts=(rowsMode:boolean)=>[
      ...(rowsMode?count(3).map(i=>rect('row'+i,174,68+i*35,189,31,'pale')):count(6).map(i=>rect('col'+i,173+i*30,65,27,108,'pale'))),
      ...count(3).flatMap(r=>count(6).map(c=>dot('wheel'+r+'-'+c,186+c*30,83+r*35,8,((rowsMode?r:c)%2===0)?'teal':'plum'))),
    ];
    return {title:'Eighteen wheels, four facts',goal:'Read multiplication and division facts from one wheel array.',world:'workshop',actor:'robot',frames:[
      frame('Zip lays out three rows. Each row has six wheels.','3 × 6 = 18',148,83,facts(true)),
      frame('Zip walks across the top. There are also six columns, with three wheels in each column.','6 × 3 = 18',383,72,facts(false)),
      frame('Zip traces the three rows again. Eighteen shared among three rows gives six wheels per row.','18 ÷ 3 = 6',148,151,facts(true)),
      frame('Zip traces the six columns. Eighteen shared among six columns gives three wheels per column.','18 ÷ 6 = 3',384,162,facts(false)),
    ]};
  })(),
  13: (() => {
    const stones=(shown:number)=>[
      ...count(5).map(i=>rect('stone'+i,105+i*82,124,64,32,i<shown?(i%2===0?'sun':'teal'):'pale')),
      ...count(shown).map(i=>label('number'+i,137+i*82,147,String((i+1)*3))),
    ];
    return {title:'The stepping-stone pattern',goal:'Find the next number and explain the odd-even pattern.',world:'trail',actor:'rabbit',frames:[
      frame('Pip starts with stones marked three and six. What has been added?','3, 6, …',219,110,stones(2)),
      frame('The rule is add three. Pip checks the same jump from six to nine.','3 → 6 → 9',301,110,stones(3)),
      frame('Another jump of three lands on twelve. The color alternates: odd, even, odd, even.','6 + 3 = 9 · 9 + 3 = 12',383,110,stones(4)),
      frame('Adding odd three flips odd and even. The next stone is odd fifteen.','12 + 3 = 15',465,110,stones(5)),
    ]};
  })(),
  14: (() => {
    const floor=(placed:number)=>[
      rect('floor',187,69,168,126,'pale'),
      ...count(12).map(i=>rect('tile'+i,187+i%4*42,69+Math.floor(i/4)*42,42,42,
        i>=placed?'pale':Math.floor(i/4)%2===0?'teal':'sun')),
    ];
    return {title:'A floor with no gaps',goal:'Cover the floor with equal square tiles. How many square units fit?',world:'workshop',actor:'beaver',frames:[
      frame('Tilly tries one square tile. Every tile must be the same size.','1 tile = 1 square unit',157,86,floor(1)),
      frame('Tilly fills the first strip with four tiles, touching edge to edge.','4 square units covered',380,84,floor(4)),
      frame('Tilly fills the second strip. No overlaps, and no gaps between tiles.','8 square units covered',380,124,floor(8)),
      frame('Tilly fills the last strip and counts all twelve tiles covered.','Area = 12 square units',380,166,floor(12)),
    ]};
  })(),
};
