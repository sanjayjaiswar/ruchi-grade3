import { Component, DestroyRef, inject } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import curriculum from './scratch-lessons.json';

type Block={category:string,label:string,body:Block[]};
type Step={zone:string,action:string,check:string,script?:number,stack?:number,block?:number,focus?:string,child?:number};
type Deeper={why:string,analogy:string,experiments:{predict:string,change:string,test:string,expected:string}[],debug:{symptom:string,fix:string}[],stretch:{task:string,hint:string,success:string}};
type Lesson={id:string,group:string,title:string,concept:string,why:string,goal:string,sprites:string[],scripts:{sprite:string,stacks:Block[][]}[],steps:Step[],predict:string,choices:string[],correct:number,explain:string,challenge:string,deeper:Deeper};
const LESSONS=curriculum as Lesson[];
const categories=['Motion','Looks','Sound','Events','Control','Sensing','Operators','Variables','My Blocks'];
const storageKey='grade3-scratch-progress-v1';
@Component({selector:'app-scratch-page',imports:[RouterLink],templateUrl:'./scratch.html',styleUrl:'./scratch.css'})
export class ScratchPage {
  lessons=LESSONS;
  groups=[...new Set(LESSONS.map(l=>l.group))];
  categories=categories;
  lesson:Lesson|undefined;
  stepIndex=0;
  selectedAnswer:number|null=null;
  done:string[]=[];
  private route=inject(ActivatedRoute);
  private router=inject(Router);
  private destroyRef=inject(DestroyRef);
  constructor(){
    try {const d=JSON.parse(localStorage.getItem(storageKey)||'[]');this.done=Array.isArray(d)?d.filter((s:unknown)=>typeof s==='string'&&LESSONS.some(l=>l.id===s)):[];}catch{}
    this.route.queryParamMap.pipe(takeUntilDestroyed(this.destroyRef)).subscribe(q=>{
      const l=LESSONS.find(x=>x.id===q.get('lesson'));
      if(!l){window.location.replace('/scratch-tour/guide.html?scope=all');return;}
      if(l?.id!==this.lesson?.id){this.lesson=l;this.stepIndex=0;this.selectedAnswer=null;window.scrollTo({top:0});}
    });
  }
  byGroup(g:string){return LESSONS.filter(l=>l.group===g)}
  get currentStep(){return this.lesson?.steps[this.stepIndex]}
  get scriptIndex(){return this.currentStep?.script??(this.lesson?.id==='story'&&this.stepIndex>=5?1:0)}
  get activeScript(){return this.lesson?.scripts[this.scriptIndex]}
  get selectedStack(){return this.currentStep?.stack??0}
  get blocks(){return this.activeScript?.stacks[this.selectedStack]??[]}
  get currentBlock(){if(this.currentStep?.focus)return {category:this.currentStep.zone,label:this.currentStep.focus,body:[]};return this.currentStep?.block!==undefined?this.blocks[this.currentStep.block]:undefined}
  get actionType(){let z=this.currentStep?.zone;return z==='file'?'Open':z==='sprite'?'Select':z==='stage'?'Test':z==='Variables'&&this.currentStep?.block===undefined?'Create':'Build'}
  get nextLesson(){let i=LESSONS.findIndex(l=>l.id===this.lesson?.id);return LESSONS[i+1]}
  get completed(){return this.lesson?this.done.includes(this.lesson.id):false}
  get progress(){return this.lesson?Math.round(((this.stepIndex+1)/this.lesson.steps.length)*100):0}
  label(l:Lesson){return 'Lesson '+(LESSONS.indexOf(l)+2)}
  selectStep(i:number){if(this.lesson)this.stepIndex=Math.min(this.lesson.steps.length-1,Math.max(0,i))}
  selectAnswer(i:number){this.selectedAnswer=i}
  markDone(){if(!this.lesson||this.done.includes(this.lesson.id))return;this.done=[...this.done,this.lesson.id];try{localStorage.setItem(storageKey,JSON.stringify(this.done))}catch{}}
  file(l:Lesson,kind:'starter'|'example'){return '/scratch-projects/'+l.id+'-'+kind+'.sb3'}
  color(c:string){return c.toLowerCase().replace(' ','-')}
  isActive(zone:string){return this.currentStep?.zone===zone}
  isBlockActive(si:number,bi:number){return this.currentStep?.stack===si&&this.currentStep?.block===bi;}
  get cue(){const z=this.currentStep?.zone;return z==='file'?'1 · Create or File → New':z==='sprite'?'2 · Sprite list':z==='stage'?'5 · Green flag / stage':z==='Variables'&&this.currentStep?.block===undefined?'3 · Variables palette':'3 · Block palette → 4 · Code area'}
}
