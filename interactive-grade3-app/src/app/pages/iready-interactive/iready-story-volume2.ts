import type { StoryFrame, StoryMark, StoryScript } from './iready-story-model';

type Tone = StoryMark['tone'];
const rect = (key:string,x:number,y:number,w:number,h:number,tone:Tone='pale'):StoryMark => ({key,kind:'rect',x,y,w,h,tone});
const dot = (key:string,x:number,y:number,w:number,tone:Tone='teal'):StoryMark => ({key,kind:'dot',x,y,w,tone});
const line = (key:string,x:number,y:number,w:number,h:number,tone:Tone='ink'):StoryMark => ({key,kind:'line',x,y,w,h,tone});
const arc = (key:string,x:number,y:number,w:number,h:number,tone:Tone='plum'):StoryMark => ({key,kind:'arc',x,y,w,h,tone});
const text = (key:string,x:number,y:number,value:string,tone:Tone='ink'):StoryMark => ({key,kind:'text',x,y,text:value,tone});
const f = (caption:string,math:string,actor:[number,number],marks:StoryMark[]):StoryFrame => ({caption,math,actor,marks});

const strip = (id:string,x:number,y:number,width:number,parts:number,filled:number,tone:Tone='teal') =>
  Array.from({length:parts},(_,i)=>rect(id+i,x+i*width/parts,y,width/parts-1,31,i<filled?tone:'pale'));

const picture20=(parts:number,filled:number)=>[
  text('tray',270,88,'One whole tray'),
  ...strip('piece',102,105,336,parts,filled),
  ...(parts>1 ? [text('count',270,168,filled ? `${filled} of ${parts} equal pieces` : `${parts} equal pieces`)] : []),
];

const ribbons22=(bottomParts:number,bottomFill:number,guide=false)=>[
  text('halves',58,103,'Halves'),
  text('quarters',58,157,'Fourths'),
  ...strip('top',120,85,312,2,1,'plum'),
  ...strip('lower',120,138,312,bottomParts,bottomFill,'plum'),
  ...(guide?[line('same',276,78,276,180,'ink')]:[]),
];

const trays23=(partitions:number,full:number)=>[
  text('tray1',160,94,'Tray 1'),
  text('tray2',380,94,'Tray 2'),
  ...strip('first',79,111,162,partitions,full>=1?partitions:0,'teal'),
  ...strip('second',299,111,162,full>=2?partitions:1,full>=2?partitions:0,'teal'),
  ...(partitions>1?[text('chunks',270,166,`${partitions} thirds make one tray`)]:[]),
];

const compare24=(showB:boolean,shade:boolean,guide=false)=>[
  text('labelA',61,103,'2/3'),
  ...strip('a',105,82,330,3,shade?2:0,'teal'),
  ...(showB?[text('labelB',61,158,'2/6'),...strip('b',105,137,330,6,shade?2:0,'coral')]:[]),
  ...(guide?[line('endA',325,76,325,129,'teal'),line('endB',215,130,215,181,'coral')]:[]),
];

const compare25=(fill:boolean,done=false)=>[
  text('labelA',53,103,'2/6'),
  text('labelB',53,153,'5/6'),
  ...strip('short',103,79,330,6,fill?2:0,'blue'),
  ...strip('long',103,130,330,6,fill?5:0,'sun'),
  ...(done?[text('symbol',270,192,'2/6 < 5/6','plum')]:[]),
];

const lengths26=['2','2¼','2½','2¾'] as const;
const readings26=[1,3,0,1,2,1] as const;
const rulerX=(k:number)=>105+110*k;
function plot26(count:number,showSample=false):StoryMark[]{
  const used=[0,0,0,0];
  return [
    text('units',270,66,'Leaf length (inches)'),
    line('axis',94,160,446,160),
    ...lengths26.flatMap((v,i)=>[line('tick'+i,rulerX(i),154,rulerX(i),166),text('length'+i,rulerX(i),188,v)]),
    ...readings26.slice(0,count).map((bin,i)=>text('data'+i,rulerX(bin),142-24*used[bin]++,'×','plum')),
    ...(showSample?[rect('leaf',95,82,125,11,'teal'),text('sample',157,113,'First leaf: 2¼ in.')]:[]),
  ];
}

function time27(minutes:number,measure=false):StoryMark[]{
  const cx=160,cy=129;
  const angle=(fraction:number)=>fraction*2*Math.PI-Math.PI/2;
  const pt=(a:number,r:number)=>[Math.round(cx+Math.cos(a)*r),Math.round(cy+Math.sin(a)*r)];
  const hour=pt(angle((minutes%720)/720),30), minute=pt(angle((minutes%60)/60),53);
  const timestamp=`${Math.floor(minutes/60)}:${(minutes%60).toString().padStart(2,'0')}`;
  return [
    dot('clock',cx,cy,63,'pale'),
    ...Array.from({length:12},(_,i)=>{
      const [x,y]=pt(angle(i/12),56),[u,v]=pt(angle(i/12),50);
      return line('dial'+i,x,y,u,v);
    }),
    text('twelve',cx,91,'12'),
    text('three',203,136,'3'),
    text('six',cx,174,'6'),
    text('nine',118,136,'9'),
    line('hour',cx,cy,hour[0],hour[1],'plum'),
    line('minute',cx,cy,minute[0],minute[1],'blue'),
    dot('axle',cx,cy,4,'ink'),
    text('time',369,113,timestamp),
    ...(measure?[text('elapsed',369,150,'15 minutes later')]:[]),
  ];
}

const jug28=(id:string,x:number,liters:number):StoryMark[]=>[
  rect(id+'body',x,80,71,101,'pale'),
  ...(liters?[rect(id+'water',x+3,177-liters*22,65,liters*22,'blue')]:[]),
  ...[1,2,3,4].map(i=>line(id+'tick'+i,x+52,177-i*22,x+68,177-i*22)),
  text(id+'units',x+35,207,liters+' L'),
];
const water28=(left:number,middle:number,right:number)=>[
  ...jug28('left',85,left),...jug28('mid',235,middle),...jug28('right',385,right),
];

const scale29=(left:boolean,weights:number,balanced:boolean):StoryMark[]=>[
  line('stand',270,111,270,181),
  line('base',237,181,303,181),
  line('beam',120,balanced?113:140,420,balanced?113:87),
  line('hangerL',120,balanced?113:140,120,balanced?164:191),
  line('hangerR',420,balanced?113:87,420,balanced?164:138),
  line('plateL',73,balanced?164:191,168,balanced?164:191,'plum'),
  line('plateR',373,balanced?164:138,468,balanced?164:138,'blue'),
  ...(left?[rect('bag',93,balanced?126:153,54,36,'coral')]:[]),
  ...Array.from({length:weights},(_,i)=>rect('weight'+i,382+i*39,balanced?143:117,35,19,i===0?'blue':'sun')),
  ...(balanced?[text('sum',417,199,'100 g + 100 g')]:[]),
];

interface Point {x:number;y:number}
const edge=(id:string,a:Point,b:Point,tone:Tone='ink')=>line(id,a.x,a.y,b.x,b.y,tone);
function polygon(id:string,pts:Point[],tone:Tone='ink',highlight=0):StoryMark[]{
  return pts.map((p,i)=>edge(id+i,p,pts[(i+1)%pts.length],i<highlight?'coral':tone));
}
const pts=(...pairs:[number,number][]):Point[]=>pairs.map(([x,y])=>({x,y}));
const sq=pts([92,96],[160,96],[160,164],[92,164]);
const tri=pts([271,88],[231,167],[309,167]);
const quad=pts([377,96],[430,96],[459,163],[357,163]);
const sort30=(checked:number):StoryMark[]=>[
  ...polygon('sq',sq,'teal',checked>=1?4:0),
  ...polygon('tri',tri,'plum',checked>=2?3:0),
  ...polygon('quad',quad,'teal',checked>=3?4:0),
  ...(checked>=1?[text('sqLabel',126,195,'4 sides','teal')]:[]),
  ...(checked>=2?[text('triLabel',270,195,'3 sides','plum')]:[]),
  ...(checked>=3?[text('qLabel',409,195,'4 sides','teal')]:[]),
];

const square31=pts([218,84],[318,84],[318,184],[218,184]);
function classify31(step:number):StoryMark[]{
  const out=polygon('square',square31,'blue',step>0?4:0);
  if(step>=2) {
    for(const [i,[x,y,dx,dy]] of ([[218,84,1,1],[318,84,-1,1],[318,184,-1,-1],[218,184,1,-1]] as const).entries()){
      out.push(line('r'+i+'a',x+dx*15,y,x+dx*15,y+dy*15,'plum'));
      out.push(line('r'+i+'b',x+dx*15,y+dy*15,x,y+dy*15,'plum'));
    }
  }
  if(step>=3) {
    out.push(text('left',120,128,'Rectangle? Yes!','blue'));
    out.push(text('right',415,128,'Rhombus? Yes!','teal'));
  }
  return out;
}

function tileGrid(id:string,x:number,y:number,cols:number,rows:number,size:number,tones?:Tone[]):StoryMark[]{
  return Array.from({length:cols*rows},(_,i)=>rect(id+i,x+(i%cols)*size,y+Math.floor(i/cols)*size,size-1,size-1,tones?.[i]??'pale'));
}
function fence32(filled:boolean,edges:number):StoryMark[]{
  const outline=pts([164,81],[344,81],[344,189],[164,189]);
  return [
    ...tileGrid('bed',164,81,5,3,36,filled?Array(15).fill('teal'):undefined),
    ...polygon('fence',outline,'ink',edges),
    text('width',254,69,'5 units'),
    text('height',398,140,'3 units'),
  ];
}
const mosaic33=(reveal:number)=>[
  ...tileGrid('mosaic',150,77,6,3,40,Array.from({length:18},(_,i)=>{
    const row=Math.floor(i/6),col=i%6;
    const a=col<[3,2,1][row];
    const b=row===1&&col>=2&&col<=3||row===2&&col>=1&&col<=4;
    return a&&reveal>=1?'teal':b&&reveal>=2?'sun':!a&&!b&&reveal>=3?'plum':'pale';
  })),
  ...(reveal>=1?[text('a',159,220,'6 tiles','teal')]:[]),
  ...(reveal>=2?[text('b',270,220,'6 tiles','sun')]:[]),
  ...(reveal>=3?[text('c',381,220,'6 tiles','plum')]:[]),
];

export const STORY_VOLUME2:Record<number,StoryScript>={
  20:{
    title:'The Picnic Tray',goal:'Help Jun share one snack fairly among four friends.',world:'garden',actor:'rabbit',frames:[
      f('Jun brings one whole tray. Nobody has taken a piece yet.','1 whole',[76,145],picture20(1,0)),
      f('Jun cuts it into four equal pieces. Every friend gets the same amount.','4 equal pieces',[270,101],picture20(4,0)),
      f('Jun puts one of those four pieces on a friend’s plate.','1 piece = 1/4',[142,153],picture20(4,1)),
      f('Two friends have their pieces now. That is two copies of one fourth.','1/4 + 1/4 = 2/4',[228,153],picture20(4,2)),
    ],
  },
  22:{
    title:'Two Ribbons, One Length',goal:'Help Fern match a half ribbon without making it longer.',world:'workshop',actor:'fox',frames:[
      f('Fern lays out two ribbons of the same length. Only half of the top one is purple.','1/2 of the top ribbon',[79,190],ribbons22(1,0)),
      f('Fern puts four equal spaces on the lower ribbon.','4 equal pieces',[264,139],ribbons22(4,0)),
      f('Fern colors two lower pieces. Both colored ends stop at the same place.','1/2 = 2/4',[274,202],ribbons22(4,2,true)),
    ],
  },
  23:{
    title:'The Bakery’s Two Trays',goal:'Help Bolt count whole trays using thirds.',world:'market',actor:'robot',frames:[
      f('Bolt slides two same-size trays onto the counter.','2 whole trays',[51,151],trays23(1,0)),
      f('Bolt splits the first tray into three equal pieces. Nothing was removed.','1 whole = 3/3',[155,191],trays23(3,1)),
      f('Bolt counts all six pieces. Each piece is a third of a tray, and six make two trays.','2 = 6/3',[376,191],trays23(3,2)),
    ],
  },
  24:{
    title:'The Two Trail Maps',goal:'Help Brook find which of two same-size trails has more marked.',world:'trail',actor:'beaver',frames:[
      f('Brook divides the top trail into three equal sections.','3 equal sections',[82,115],compare24(false,false)),
      f('Brook divides the same-length lower trail into six equal sections.','6 equal sections',[82,174],compare24(true,false)),
      f('Brook marks two sections on each trail. The thirds are bigger than the sixths, so the top mark reaches farther.','2/3 is more than 2/6',[234,202],compare24(true,true,true)),
    ],
  },
  25:{
    title:'Fern’s Sign Shop',goal:'Help Fern choose the sign between two fractions.',world:'market',actor:'fox',frames:[
      f('The two signs are the same size. Fern divides each into sixths.','Same size whole, same denominator',[74,178],compare25(false)),
      f('Fern paints two sixths on top and five sixths below. The bottom strip is longer.','2 sixths compared with 5 sixths',[382,191],compare25(true)),
      f('Fern hangs the less-than sign. Its open side faces the greater fraction.','2/6 < 5/6',[199,207],compare25(true,true)),
    ],
  },
  26:{
    title:'Hazel’s Leaf Notebook',goal:'Help Hazel turn six leaf measurements into a line plot.',world:'garden',actor:'owl',frames:[
      f('Hazel measures the first leaf: 2¼ inches. Tick marks are spaced one quarter inch apart.','Length in inches',[66,142],plot26(0,true)),
      f('Hazel puts one X above each of the first three leaf lengths.','3 measured leaves = 3 Xs',[324,211],plot26(3)),
      f('Hazel adds the last three Xs. Each X is one leaf. Three Xs stack over 2¼ inches.','6 leaves; 3 are 2¼ inches',[219,214],plot26(6)),
    ],
  },
  27:{
    title:'Jun’s Race to the Bus',goal:'The ride starts at 3:50 and lasts 15 minutes. When does Jun arrive?',world:'trail',actor:'rabbit',frames:[
      f('The minute hand points to 50. Jun gets on at 3:50.','Start: 3:50',[296,148],time27(230)),
      f('Jun rides ten minutes to the next hour. The minute hand reaches 12.','3:50 + 10 min = 4:00',[324,183],time27(240)),
      f('Five more minutes take Jun to 4:05. The full ride was fifteen minutes.','4:00 + 5 min = 4:05',[431,182],time27(245,true)),
    ],
  },
  28:{
    title:'Brook Fills the Watering Can',goal:'How much water goes into Brook’s big can?',world:'garden',actor:'beaver',frames:[
      f('Brook reads the marks: one jug holds two liters, the other holds one.','2 L and 1 L',[60,151],water28(2,1,0)),
      f('Brook pours the first jug into the big can. Its water reaches the two-liter mark.','0 L + 2 L = 2 L',[360,151],water28(0,1,2)),
      f('Brook pours in one more liter. The water reaches three liters.','2 L + 1 L = 3 L',[474,154],water28(0,0,3)),
    ],
  },
  29:{
    title:'What Does the Seed Bag Weigh?',goal:'Help Bolt balance a seed bag using 100-gram blocks.',world:'workshop',actor:'robot',frames:[
      f('Bolt puts a bag of seeds on the left. That side drops.','Mass in grams (g)',[57,175],scale29(true,0,false)),
      f('Bolt adds one 100-gram block. The bag is still heavier.','Seed bag is more than 100 g',[480,135],scale29(true,1,false)),
      f('Bolt adds a second matching block. Now the beam balances.','100 g + 100 g = 200 g',[479,163],scale29(true,2,true)),
    ],
  },
  30:{
    title:'Hazel’s Shape Parade',goal:'Which parade signs have four sides?',world:'sky',actor:'owl',frames:[
      f('Hazel traces the square and counts four straight sides.','A square has 4 sides',[126,83],sort30(1)),
      f('Hazel traces the triangle. It has just three sides.','A triangle has 3 sides',[269,80],sort30(2)),
      f('Hazel traces the slanted sign. It looks different, but it also has four sides.','Square and slanted sign: quadrilaterals',[411,84],sort30(3)),
    ],
  },
  31:{
    title:'A Square with Two Badges',goal:'Help Fern decide which shape badges a square can wear.',world:'workshop',actor:'fox',frames:[
      f('Fern starts with a square and traces its four sides.','4 sides: a quadrilateral',[174,133],classify31(0)),
      f('Fern measures all four sides and finds the same length each time.','4 equal sides: a rhombus',[267,76],classify31(1)),
      f('Fern fits a square corner marker into all four corners.','4 right angles: a rectangle',[371,184],classify31(2)),
      f('The same square earned both badges. A shape can belong to two groups.','A square is a rectangle and a rhombus.',[272,218],classify31(3)),
    ],
  },
  32:{
    title:'Tiles Inside, Fence Outside',goal:'Help Brook measure the garden floor and its fence.',world:'garden',actor:'beaver',frames:[
      f('Brook marks out a bed five units long and three units wide.','5 units by 3 units',[114,158],fence32(false,0)),
      f('Brook fills the inside with three rows of five square tiles.','Area = 5 × 3 = 15 square units',[250,215],fence32(true,0)),
      f('Brook walks the outside edges, not the tiles. The whole fence takes sixteen units.','Perimeter = 5 + 3 + 5 + 3 = 16 units',[352,194],fence32(true,4)),
    ],
  },
  33:{
    title:'Three Shares of the Mosaic',goal:'Help Fern make three equal shares out of eighteen tiles.',world:'workshop',actor:'fox',frames:[
      f('Fern lays out a whole mosaic with three rows of six same-size tiles.','3 × 6 = 18 tiles',[111,154],mosaic33(0)),
      f('Fern fits six tiles into the teal corner. She counts each tile only once.','First share: 6 teal tiles',[147,147],mosaic33(1)),
      f('Fern colors six more tiles yellow. They make a different shape.','Second share: 6 yellow tiles',[286,220],mosaic33(2)),
      f('Fern colors the last six tiles purple. The parts are different shapes, but each has the same area.','Each share: 6 of 18 tiles = 1/3',[431,174],mosaic33(3)),
    ],
  },
};
