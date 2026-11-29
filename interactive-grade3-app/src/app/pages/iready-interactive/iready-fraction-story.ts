import {ChangeDetectorRef, Component, inject, OnDestroy} from '@angular/core';

@Component({
  selector:'app-iready-fraction-story',
  templateUrl:'./iready-fraction-story.html',
  styleUrl:'./iready-fraction-story.css',
})
export class IReadyFractionStory implements OnDestroy {
  readonly whole=6;
  readonly goal=5;
  readonly pads=Array.from({length:this.whole+1},(_,i)=>i);
  readonly pace=760;
  landed=0;
  moving=false;
  playing=false;
  private timer?: ReturnType<typeof setTimeout>;
  private readonly cdr=inject(ChangeDetectorRef);
  readonly x=(pad:number)=>60+pad*70;
  readonly arc=(n:number)=>'M '+this.x(n-1)+' 156 q 35 -94 70 0';
  get atGoal(){return this.landed===this.goal;}
  get readout(){
    if(!this.landed) return 'Start at 0. The line to 1 is split into 6 equal spaces.';
    if(this.atGoal) return 'Moss landed on 5/6. Five hops of 1/6 make 5/6.';
    return 'Moss is at '+this.landed+'/6 after '+this.landed+(this.landed===1?' hop.':' equal hops.');
  }
  step(){if(!this.moving&&!this.playing&&!this.atGoal)this.jump();}
  playPause(){
    if(this.playing){this.playing=false;if(!this.moving)this.cancel();return;}
    if(this.atGoal)this.reset();
    this.playing=true;
    if(!this.moving)this.jump();
  }
  reset(){this.cancel();this.landed=0;this.moving=false;this.playing=false;}
  ngOnDestroy(){this.cancel();}
  private cancel(){clearTimeout(this.timer);this.timer=undefined;}
  private jump(){
    if(this.atGoal||this.moving)return;
    this.cancel();
    this.moving=true;
    this.timer=setTimeout(()=>{
      this.landed++;this.moving=false;
      if(this.atGoal)this.playing=false;
      if(this.playing)this.timer=setTimeout(()=>this.jump(),400);
      this.cdr.markForCheck();
    },this.pace);
    this.cdr.markForCheck();
  }
}
