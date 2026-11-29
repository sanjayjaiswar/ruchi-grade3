import type {StoryScript,StoryMark,StoryTone} from './iready-story-model';
const rect=(key:string,x:number,y:number,w:number,h:number,tone:StoryTone):StoryMark=>({key,kind:'rect',x,y,w,h,tone});
const text=(key:string,x:number,y:number,text:string):StoryMark=>({key,kind:'text',x,y,text,tone:'ink'});
const dot=(key:string,x:number,y:number,tone:StoryTone,w=7):StoryMark=>({key,kind:'dot',x,y,w,tone});
const line=(key:string,x:number,y:number,w:number,h:number,tone:StoryTone):StoryMark=>({key,kind:'line',x,y,w,h,tone});
const board=(cols:number,rows:number,x=122,y=78)=>Array.from({length:cols*rows},(_,i)=>rect('tile'+i,x+i%cols*28,y+Math.floor(i/cols)*28,25,25,i%2?'teal':'blue'));
const tiles=board(6,3);
const lTiles=[...board(4,2,155,78),...Array.from({length:4},(_,i)=>rect('arm'+i,155+i%2*28,134+Math.floor(i/2)*28,25,25,'teal'))];
const bags=[80,240,400].map((x,i)=>rect('bag'+i,x,102,64,72,'pale'));
const allMarbles=Array.from({length:12},(_,i)=>dot('marble'+i,87+i%4*15+Math.floor(i/4)*160,139,i%2?'plum':'coral'));
const chart=[text('s',90,95,'Swings'),text('l',90,143,'Slide'),text('k',90,191,'Kites')];
const votes=(counts:number[])=>counts.flatMap((count,j)=>Array.from({length:count},(_,i)=>dot('vote'+j+'-'+i,163+i*46,88+j*48,j===0?'plum':j===1?'teal':'coral',13)));
export const STORY_MIDDLE:Record<number,StoryScript>={
15:{title:'Tilly Tiles the Reading Nook',goal:'Cover the floor without gaps or overlaps.',world:'workshop',actor:'beaver',frames:[
{caption:'Tilly leaves room for three rows. Each row is six square tiles wide.',math:'6 across · 3 down',marks:[rect('floor',119,75,170,86,'pale'),text('width',204,68,'6 across')],actor:[73,152]},
{caption:'Tilly lays the first row. That is six square units covered.',math:'One row = 6 tiles',marks:[rect('floor',119,75,170,86,'pale'),...tiles.slice(0,6)],actor:[319,107]},
{caption:'Tilly adds a second row of six. Nothing overlaps.',math:'6 + 6 = 12',marks:[rect('floor',119,75,170,86,'pale'),...tiles.slice(0,12)],actor:[319,136]},
{caption:'The last row fills the floor. Three rows of six make eighteen square units.',math:'3 × 6 = 18 square units',marks:[rect('floor',119,75,170,86,'pale'),...tiles],actor:[319,165]}]},
16:{title:'Two Rugs for One Room',goal:'Split an L-shaped floor, then put the parts back together.',world:'workshop',actor:'beaver',frames:[
{caption:'Tilly’s floor bends around a corner. Find a line that makes two rectangles.',math:'One shape with a corner cut out',marks:lTiles.map(m=>({...m,tone:'pale'})),actor:[116,189]},
{caption:'Tilly marks a cut. The purple rectangle has two rows of four tiles.',math:'2 × 4 = 8',marks:[...lTiles.slice(0,8).map(m=>({...m,tone:'plum' as const})),...lTiles.slice(8),line('cut',150,132,270,132,'ink')],actor:[298,129]},
{caption:'Tilly checks the green rectangle. It has two rows of two tiles.',math:'2 × 2 = 4',marks:[...lTiles.slice(0,8).map(m=>({...m,tone:'plum' as const})),...lTiles.slice(8),line('cut',150,132,270,132,'ink')],actor:[252,189]},
{caption:'Tilly adds the two rugs’ areas. Every tile belongs to exactly one rug.',math:'8 + 4 = 12 square units',marks:[...lTiles.slice(0,8).map(m=>({...m,tone:'plum' as const})),...lTiles.slice(8),line('cut',150,132,270,132,'ink')],actor:[301,190]}]},
17:{title:'Pack the Art Cart',goal:'Each case holds six markers. How many cases do twenty-four markers need?',world:'workshop',actor:'robot',frames:[
{caption:'Zip counts twenty-four markers. This time, the number in each case is known, and the number of cases is the mystery.',math:'24 ÷ 6 = ?',marks:Array.from({length:24},(_,i)=>dot('marker'+i,79+i%12*31,105+Math.floor(i/12)*32,'coral')),actor:[458,178]},
{caption:'Zip puts six markers in each of the first two cases. Twelve markers still need cases.',math:'2 full cases · 12 markers left',marks:[...Array.from({length:2},(_,i)=>rect('case'+i,89+i*88,76,70,57,'pale')),...Array.from({length:24},(_,i)=>i<12?dot('marker'+i,102+i%3*21+Math.floor(i/6)*88,91+Math.floor(i%6/3)*24,'teal'):dot('marker'+i,77+(i-12)*31,171,'coral'))],actor:[276,139]},
{caption:'Zip packs the rest. Four full cases hold all twenty-four markers.',math:'24 ÷ 6 = 4 cases',marks:[...Array.from({length:4},(_,i)=>rect('case'+i,89+i*88,76,70,57,'pale')),...Array.from({length:24},(_,i)=>dot('marker'+i,102+i%3*21+Math.floor(i/6)*88,91+Math.floor(i%6/3)*24,'teal'))],actor:[458,143]}]},
18:{title:'Delivery Day at the Marble Shop',goal:'Count the delivery, then find what is left.',world:'market',actor:'fox',frames:[
{caption:'Fig receives three bags with four marbles in each. First find the total.',math:'3 groups of 4',marks:[...bags,...allMarbles],actor:[44,169]},
{caption:'Fig opens the bags. Put the groups together to count twelve.',math:'3 × 4 = 12',marks:allMarbles.map((m,i)=>({...m,x:98+i%6*60,y:111+Math.floor(i/6)*34})),actor:[43,189]},
{caption:'Fig gives two marbles away. Cross out those two; the remaining ten stay in the shop.',math:'12 − 2 = 10 marbles left',marks:[...allMarbles.map((m,i)=>({...m,x:98+i%6*60,y:111+Math.floor(i/6)*34,tone:i>=10?'pale' as const:m.tone})),line('out1',329,155,347,135,'ink'),line('out2',389,155,407,135,'ink')],actor:[461,187]}]},
19:{title:'Who Gets the Playground Vote?',goal:'Use the graph key to compare real votes, not just symbols.',world:'sky',actor:'owl',frames:[
{caption:'Olive places a key on the chart. Each circle is worth four votes.',math:'● means 4 votes',marks:chart,actor:[479,96]},
{caption:'Olive places three circles for swings and two for the slide.',math:'Swings: 12 · Slide: 8',marks:[...chart,...votes([3,2,0])],actor:[327,141]},
{caption:'One circle goes in the kites row. A gap of one circle between swings and slide means four votes.',math:'12 − 8 = 4 more votes',marks:[...chart,...votes([3,2,1])],actor:[312,185]}]},
};
