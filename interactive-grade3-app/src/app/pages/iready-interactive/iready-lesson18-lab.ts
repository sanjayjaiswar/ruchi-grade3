import { ChangeDetectionStrategy, Component, computed, input, OnChanges, signal } from '@angular/core';

const SESSIONS = [
  { title:'Work the shirt delivery', art:'shirt', cue:'Unpack each color, then decide how the new shirts change the stock.' },
  { title:'Arrange fifteen paint cans', art:'paint', cue:'Pick up each can and put it in a row. Aim for exactly five in every row.' },
  { title:'Build one fundraising equation', art:'books', cue:'Build the part in parentheses first. Use the result to find the gap.' },
  { title:'Round Adela’s stair count', art:'stairs', cue:'Change the rounding place and compare the estimate with the real climb.' },
  { title:'Set aside enough for the bills', art:'money', cue:'Try the tens and hundreds estimates. Which one leaves you with enough to pay all three bills?' },
];
const COUNT = Array.from({length:15},(_,i)=>i);
type Rounding = 'ten' | 'hundred' | 'exact';

@Component({
  selector:'app-iready-lesson18-lab',
  templateUrl:'./iready-lesson18-lab.html',
  styleUrl:'./iready-lesson18-lab.css',
  changeDetection:ChangeDetectionStrategy.OnPush,
})
export class IReadyLesson18Lab implements OnChanges {
  readonly session = input.required<number>();
  readonly lab = computed(()=>SESSIONS[this.session()-1]);
  readonly notes = signal('');
  readonly colors = ['Green','Gray','Orange','Purple'];
  readonly opened = signal<number[]>([]);
  readonly stock = signal(false);
  readonly counts = COUNT;
  readonly selected = signal<number|null>(null);
  readonly packed = signal<Record<number,number>>({});
  readonly rows = [0,1,2];
  readonly slotIDs = [0,1,2,3,4,5];
  readonly countInRow = (row:number) => Object.values(this.packed()).filter(x=>x===row).length;
  readonly coinChips = [8, 9, 72, 178, 250];
  readonly coins = signal<number[]>([]);
  readonly round = signal<Rounding>('exact');
  readonly roundingTested = signal(false);
  readonly stairCounts = computed(() => this.round()==='ten' ? [150,10,310] : this.round()==='hundred' ? [200,0,400] : [152,12,316]);
  readonly bills = computed(() => this.round()==='ten' ? [130,120,140] : this.round()==='hundred' ? [100,100,100] : [125,115,138]);
  readonly billTotal = computed(() => this.bills().reduce((a,b)=>a+b,0));
  readonly billDiff = computed(() => this.billTotal()-378);

  ngOnChanges():void { this.reset(); }
  reset():void {
    this.notes.set(''); this.opened.set([]); this.stock.set(false);
    this.selected.set(null); this.packed.set({}); this.coins.set([]);
    this.round.set('exact');this.roundingTested.set(false);
  }
  unpack(i:number):void {
    if (this.opened().includes(i))return;
    this.opened.update(a=>[...a,i]);
    this.notes.set(this.opened().length===4 ? 'All four colors are unpacked. Now update the stock.' : 'Eight more shirts are on the delivery table.');
  }
  stockOperation(op:'+'|'-'|'×'|'÷'):void {
    if(this.opened().length!==4)return;
    if(op!=='+'){this.notes.set('The store received more shirts. Which operation increases the stock by exactly the delivery?');return;}
    this.stock.set(true);this.notes.set('438 shirts plus the 32 delivered makes 470 shirts in stock.');
  }
  chooseCan(i:number):void{ if(this.packed()[i]===undefined){this.selected.set(i);this.notes.set('Now choose a row for that can.');} }
  moveCan(i:number,row:number):void{
    if(!Number.isInteger(i)||i<0||i>=COUNT.length||this.packed()[i]!==undefined)return;
    if(this.countInRow(row)>=5){this.notes.set('That row already has five cans. Try another row.');return;}
    this.packed.update(m=>({...m,[i]:row})); this.selected.set(null);
    this.notes.set(Object.keys(this.packed()).length===15?'You used every can: 3 rows of 5, so 3 × 5 checks the total of 15.':this.countInRow(row)===5?'This row is full. Start another row.':'Can placed. Keep each row the same size.');
  }
  packInRow(row:number):void { const i=this.selected(); if(i===null){this.notes.set('Pick up a paint can, then tap a row.');return;}this.moveCan(i,row); }
  beginDrag(e:DragEvent,i:number):void { this.chooseCan(i);e.dataTransfer?.setData('text/plain',String(i)); }
  allowDrop(e:DragEvent):void { e.preventDefault(); }
  dropCan(e:DragEvent,row:number):void { e.preventDefault();const raw=e.dataTransfer?.getData('text/plain');if(raw)this.moveCan(Number(raw),row); }
  chooseCoin(n:number):void {
    const i=this.coins().length;
    if(i>=4)return;
    const ideal=[8,9,178,250][i];
    if(n!==ideal && !((i===0&&n===9)||(i===1&&this.coins()[0]===9&&n===8))){
      this.notes.set(['Begin with the number of days or the dollars per day.','Use the other factor: each day has the same nine dollars.','Find the missing part that makes 72 reach 250.','End at the library’s full goal.'][i]);return;
    }
    if(i===1&&n===this.coins()[0]){this.notes.set('Use one 8 and one 9. They represent different things.');return;}
    this.coins.update(a=>[...a,n]);
    this.notes.set(['Pick the other factor.','8 × 9 gives $72. What amount fills the rest of the goal?','Good. Finish with the total goal.','The known $72 and the missing $178 make the full $250.'][i]);
  }
  changeRound(place:Rounding):void{
    this.round.set(place);this.roundingTested.set(true);
    const n=this.session()===4?this.stairCounts()[2]:this.billTotal(), exact=this.session()===4?316:378;
    const delta=n-exact;
    if(this.session()===4) this.notes.set(place==='exact'?'The actual climb: 152 steps, then 164 more, makes 316.':delta>0?'This estimate is '+delta+' steps above the exact climb.':'This estimate is '+(-delta)+' steps below the exact climb.');
    else this.notes.set(place==='exact'?'The exact bills add to $378.':delta>0?'Enough to pay. This leaves $'+delta+' above the exact amount.':'Not enough. This estimate falls $'+(-delta)+' short.');
  }
}
