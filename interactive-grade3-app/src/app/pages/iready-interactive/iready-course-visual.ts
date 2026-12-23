import { ChangeDetectionStrategy, Component, computed, input, OnChanges, OnDestroy, signal } from '@angular/core';
import { ArtMark, courseModel, CourseModel, Trial } from './iready-course-geometry';
import { coursePlan } from './iready-course-plans';

type Control={label:string; fn:string; value?:number; chosen?:boolean};
const blank=():Trial=>({delta:0,choice:0,action:0,counts:[]});
@Component({
  selector:'app-iready-course-visual',
  templateUrl:'./iready-course-visual.html',
  styleUrl:'./iready-course-visual.css',
  changeDetection:ChangeDetectionStrategy.OnPush,
})
export class IReadyCourseVisual implements OnChanges, OnDestroy {
  readonly lesson=input.required<number>();
  readonly session=input.required<number>();
  readonly mode=input<'teaching'|'lab'>('teaching');
  readonly plan=computed(()=>coursePlan(this.lesson(),this.session()));
  readonly progress=signal(0);
  readonly step=signal(0);
  readonly playing=signal(false);
  readonly trial=signal<Trial>(blank());
  readonly changed=signal(false);
  readonly stage=computed(()=>{const a=this.plan();return a&&courseModel(a.model,this.progress(),this.trial(),this.mode()==='lab');});
  readonly artTheme=computed(()=>this.plan()?.model.kind??'line');
  readonly labControls=computed<Control[]>(()=>{
    const x=this.plan()?.model;if(!x)return [];
    return this.controlsFor(x);
  });
  private anim:number|undefined;
  private timer:ReturnType<typeof setTimeout>|undefined;
  ngOnChanges(){this.cancel();this.progress.set(0);this.step.set(0);this.trial.set(blank());this.changed.set(false);}
  ngOnDestroy(){this.cancel();}
  readonly marksKey=(m:ArtMark)=>m.id;
  transform(m:ArtMark):string|null{return m.angle!==undefined?'translate('+m.x+' '+m.y+') rotate('+m.angle+')':null;}
  private controlsFor(m:CourseModel):Control[]{
    const t=this.trial(),s=this.step(),kind=m.kind,v=m.variant;
    const next=(a:string,b:string):Control=>({label:s===0?a:b,fn:'step'});
    if(kind==='line')return v==='round'?[{label:'Move left',fn:'delta',value:-1},{label:'Move right',fn:'delta',value:1},{label:'Round this number',fn:'reveal'}]:
      [next('Make the first jump','Finish the jumps')];
    if(kind==='place')return [next(v==='estimate'?'Round the amounts':m.values[2]===-1?'Trade to make enough':'Combine matching places','Read the exact result'),{label:m.values[2]===-1?'Remove one more':'Add one more',fn:'delta',value:1}];
    if(kind==='groups'){
      const more:Control={label:v==='share'?'One more share':v==='pack'?'One more per group':'Add a row',fn:'delta',value:1};
      const fewer:Control={label:v==='share'?'One fewer share':v==='pack'?'One fewer per group':'Remove a row',fn:'delta',value:-1};
      if(v==='regroup')return [next('Gather into groups','Regroup the same objects')];
      if(v==='table')return [next('Trace row and column','Reveal their crossing'),more,fewer];
      if(v==='turn')return [next('Lay out the array','Turn the same array'),more,fewer];
      if(v==='split')return [next('Build the array','Split the array'),more,fewer];
      if(v==='subtract')return [next('Make ten groups','Take away the extras'),more,fewer];
      return [next(v==='share'?'Start sharing':v==='pack'?'Start packing':'Build the groups',v==='share'||v==='pack'?'Finish grouping':'Show the total'),more,fewer];
    }
    if(kind==='fraction')return [
      {label:'Add a piece',fn:'delta',value:1},{label:'Remove a piece',fn:'delta',value:-1},
      ...(v==='equivalent'?[{label:t.choice?'Use original pieces':'Split each piece in two',fn:'choice',value:t.choice?0:1,chosen:t.choice!==0}]:[]),
      next(v==='line'?'Mark the intervals':'Make the partitions',v==='line'?'Walk to the fraction':'Check the shaded amount')
    ];
    if(kind==='graph'){
      if(v==='lineplot')return (m.labels??[]).map((l,i)=>({label:'Record '+l,fn:'tally',value:i}));
      return [next('Build the graph','Read the values'),{label:'Change the key −',fn:'delta',value:-1},{label:'Change the key +',fn:'delta',value:1},
        ...(v==='both'?[{label:'Picture graph',fn:'choice',value:0,chosen:t.choice===0},{label:'Bar graph',fn:'choice',value:1,chosen:t.choice===1}]:[])];
    }
    if(kind==='clock')return v==='read'?[{label:'Back 1 minute',fn:'delta',value:-1},{label:'Ahead 1 minute',fn:'delta',value:1},{label:'Ahead 5 minutes',fn:'delta',value:5}]:
      [next(v==='back'?'Jump backward':'Make the first time jump','Measure the whole trip'),{label:'End 5 minutes later',fn:'delta',value:5},{label:'End 5 minutes earlier',fn:'delta',value:-5}];
    if(kind==='measure')return v==='liquid'?[{label:'Pour in 1 L',fn:'delta',value:1},{label:'Pour out 1 L',fn:'delta',value:-1},next('Read the starting level','Check the change')]:
      [{label:'Add one weight',fn:'delta',value:1},{label:'Take away a weight',fn:'delta',value:-1}];
    if(v==='attributes')return [{label:'Turn left',fn:'delta',value:-1},{label:'Turn right',fn:'delta',value:1},next('Look at the corners','Check the attributes')];
    if(v==='equal-area')return [next('Fill the whole with tiles','See the equal regions'),{label:'Try another equal partition',fn:'choice',value:t.choice+1}];
    return [next(v.includes('perimeter')?'Trace the edge':'Lay down the tiles','Check the measurements'),{label:'Add one column',fn:'delta',value:1},{label:'Remove a column',fn:'delta',value:-1}];
  }
  act(a:Control){
    const x=this.plan()?.model;if(!x)return;
    this.stopAuto();
    this.changed.set(true);
    if(a.fn==='step'){this.to(this.step()>=2?0:this.step()+1);return;}
    if(a.fn==='reveal'){this.to(2);return;}
    const t=this.trial();
    if(a.fn==='choice')this.trial.set({...t,choice:a.value??0});
    if(a.fn==='delta'){
      let floor=-6,ceil=6, v=x.variant;
      if(x.kind==='groups'){const base=v==='pack'?x.values[1]:x.values[0];floor=1-base;ceil=(v==='subtract'?10:12)-base;}
      if(x.kind==='clock'){floor=-65;ceil=65;}
      if(x.kind==='measure'){
        if(v==='liquid'){const now=x.values[1]+(x.values[2]??0);floor=-now;ceil=x.values[0]-now;}
        else {floor=-(x.values[2]??0);ceil=9+(floor);}
      }
      if(x.kind==='graph'){floor=1-x.values[0];ceil=5;}
      this.trial.set({...t,delta:Math.max(floor,Math.min(ceil,t.delta+(a.value??0)))});
    }
    if(a.fn==='tally'){
      const index=a.value??0, counts=[...(t.counts??[])];counts[index]=Math.min(10-x.values[index+1],(counts[index]??0)+1);this.trial.set({...t,counts});
    }
    this.step.set(2);
    this.animateTo(2);
  }
  reset(){this.ngOnChanges();}
  to(step:number){this.stopAuto();this.step.set(step);this.animateTo(step);}
  play(){
    if(this.playing()){this.stopAuto();return;}
    if(this.step()>=2){this.progress.set(0);this.step.set(0);}
    this.playing.set(true);
    const advance=()=>{
      const k=this.step()+1;this.step.set(k);this.animateTo(k);
      if(k>=2)this.stopAuto();else this.timer=setTimeout(advance,3300);
    };
    this.timer=setTimeout(advance,850);
  }
  private animateTo(value:number){
    if(this.anim!==undefined)cancelAnimationFrame(this.anim);
    const start=this.progress();
    if(start===value||typeof requestAnimationFrame==='undefined'||
      (typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches)){
      this.progress.set(value);return;
    }
    let ts:number|undefined;
    const frame=(now:number)=>{
      ts??=now;const t=Math.min(1,(now-ts)/780);
      this.progress.set(start+(value-start)*(1-Math.pow(1-t,3)));
      if(t<1)this.anim=requestAnimationFrame(frame);else this.anim=undefined;
    };
    this.anim=requestAnimationFrame(frame);
  }
  private stopAuto(){clearTimeout(this.timer);this.timer=undefined;this.playing.set(false);}
  private cancel(){this.stopAuto();if(this.anim!==undefined&&typeof cancelAnimationFrame!=='undefined')cancelAnimationFrame(this.anim);this.anim=undefined;}
}
