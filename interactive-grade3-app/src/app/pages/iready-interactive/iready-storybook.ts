import {ChangeDetectorRef, Component, Input, OnChanges, OnDestroy, inject} from '@angular/core';
import {STORY_VOLUME1} from './iready-story-volume1';
import {STORY_MIDDLE} from './iready-story-middle';
import {STORY_VOLUME2} from './iready-story-volume2';
export const STORYBOOK={...STORY_VOLUME1,...STORY_MIDDLE,...STORY_VOLUME2};
@Component({selector:'app-iready-storybook',templateUrl:'./iready-storybook.html',styleUrl:'./iready-storybook.css'})
export class IReadyStorybook implements OnChanges,OnDestroy{
  @Input({required:true}) lesson=1;
  step=0;
  playing=false;
  private timer?:ReturnType<typeof setInterval>;
  private readonly cdr=inject(ChangeDetectorRef);
  get story(){return STORYBOOK[this.lesson];}
  get frame(){return this.story.frames[this.step];}
  get last(){return this.step===this.story.frames.length-1;}
  get place(){return 'translate('+this.frame.actor[0]+'px,'+this.frame.actor[1]+'px)';}
  ngOnChanges(){this.reset();}
  ngOnDestroy(){this.pause();}
  reset(){this.pause();this.step=0;}
  go(i:number){this.pause();this.step=Math.max(0,Math.min(i,this.story.frames.length-1));}
  play(){
    if(this.playing){this.pause();return;}
    if(this.last)this.step=0;
    this.playing=true;
    this.timer=setInterval(()=>{
      this.step++;if(this.last)this.pause();
      this.cdr.markForCheck();
    },2650);
  }
  private pause(){clearInterval(this.timer);this.timer=undefined;this.playing=false;}
}
