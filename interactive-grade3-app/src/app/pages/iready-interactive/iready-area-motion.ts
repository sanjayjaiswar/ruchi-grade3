import { ChangeDetectorRef, Component, inject, Input, OnChanges, OnDestroy } from '@angular/core';
import { AREA_MOTION } from './iready-area-motion.data';

@Component({
  selector: 'app-iready-area-motion',
  templateUrl: './iready-area-motion.html',
  styleUrl: './iready-area-motion.css',
})
export class IReadyAreaMotion implements OnChanges, OnDestroy {
  @Input({required:true}) activity = '';
  @Input({required:true}) page = 349;
  scene = 0;
  guess: number | null = null;
  playing = false;
  private readonly cdr = inject(ChangeDetectorRef);
  private timer?: ReturnType<typeof setInterval>;
  readonly scenes = ['Notice', 'Split', 'Count', 'Connect'];
  get data() { return AREA_MOTION[this.activity.replace('v1-u3-l16-','')]; }
  get cue() { return this.data.cues[(this.page - 349) % 2]; }
  get map() { return this.scene === 3 && this.data.alternate ? this.data.alternate : this.data.map; }
  get parts() { return this.measure(this.map); }
  get original() { return this.measure(this.data.map); }
  get total() { return this.original.reduce((sum,p)=>sum+p.area,0); }
  get target() { return this.data.mode === 'missing' ? this.original[1].area : this.total; }
  get tiles() {
    return this.map.flatMap((line,row)=>[...line].map((part,col)=>({row,col,part})));
  }
  get cols() { return this.map[0].length; }
  get rows() { return this.map.length; }
  get frame() { return `0 0 ${this.cols*38+16} ${this.rows*38+16}`; }
  get caption() {
    if(this.scene===0) return 'Look at the shape before you count. What is covered? What is empty?';
    if(this.scene===1) return 'The colored pieces are rectangles. Each covered tile belongs to just one piece.';
    if(this.scene===2) return 'Multiply columns by rows for each rectangle. The numbers count square units, not edge length.';
    if(this.data.mode==='whole') return 'Add the two pieces or multiply the full width by the shared height. Both count the same tiles.';
    if(this.data.mode==='compare') return 'The cut changes, but the covered tiles stay in the same places. Both sums match.';
    if(this.data.mode==='missing') return 'Subtract the known part from the whole. Then add the parts to check.';
    return 'Add the parts. No gaps or overlaps means no missing tiles or double counting.';
  }
  measure(map: string[]) {
    const ids = [...new Set(map.join('').replaceAll('.',''))];
    return ids.map(id=>{
      const cells = map.flatMap((line,y)=>[...line].flatMap((letter,x)=>letter===id?[{x,y}]:[]));
      const left=Math.min(...cells.map(c=>c.x)), top=Math.min(...cells.map(c=>c.y));
      const width=1+Math.max(...cells.map(c=>c.x))-left, height=1+Math.max(...cells.map(c=>c.y))-top;
      return {id,left,top,width,height,area:cells.length};
    });
  }
  ngOnChanges(){ this.reset(); }
  ngOnDestroy(){ this.pause(); }
  reset(){ this.pause(); this.scene=0; this.guess=null; }
  go(n:number){ this.pause(); this.scene=Math.max(0,Math.min(3,n)); }
  play(){
    if(this.playing){this.pause();return;}
    if(this.scene===3) this.scene=0;
    this.playing=true;
    this.timer=setInterval(()=>{ this.scene++; if(this.scene>=3) this.pause(); this.cdr.markForCheck(); },3200);
  }
  private pause(){clearInterval(this.timer); this.timer=undefined; this.playing=false;}
}
