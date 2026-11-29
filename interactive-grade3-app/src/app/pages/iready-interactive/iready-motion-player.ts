import { ChangeDetectorRef, Component, inject, Input, OnChanges, OnDestroy } from '@angular/core';
import { lessonMotion, MotionExample } from './iready-motion-scenes';

@Component({
  selector:'app-iready-motion-player',
  templateUrl:'./iready-motion-player.html',
  styleUrl:'./iready-motion-player.css',
})
export class IReadyMotionPlayer implements OnChanges, OnDestroy {
  @Input({required:true}) lesson = 1;
  @Input({required:true}) session = 1;
  @Input({required:true}) page = 9;
  @Input() activity = '';
  example?: MotionExample;
  scene=0;
  guess='';
  playing=false;
  options:string[]=[];
  readonly steps=['Look','Build','Check','Explain'];
  private readonly cdr=inject(ChangeDetectorRef);
  private timer?: ReturnType<typeof setInterval>;
  ngOnChanges(){
    this.pause();
    this.scene=0; this.guess='';
    this.example=lessonMotion(this.lesson,this.session,this.page);
    if(this.example){
      const d=this.example, alternatives=d.alternatives.filter((v,i,a)=>v!==d.answer&&a.indexOf(v)===i);
      alternatives.splice(Math.abs(this.page+this.session)% (alternatives.length+1),0,d.answer);
      this.options=alternatives;
    }
  }
  ngOnDestroy(){this.pause();}
  go(i:number){this.pause();this.scene=Math.max(0,Math.min(3,i));}
  pick(option:string){this.pause();this.guess=option;}
  toggle(){
    if(this.playing){this.pause();return;}
    if(this.scene===3) this.scene=0;
    this.playing=true;
    this.timer=setInterval(()=>{this.scene++;if(this.scene>=3)this.pause();this.cdr.markForCheck();},3800);
  }
  private pause(){clearInterval(this.timer);this.timer=undefined;this.playing=false;}
}
