import { Component, input, signal } from '@angular/core';

@Component({
  selector: 'app-classroom-practice',
  templateUrl: './classroom-practice.html',
  styleUrl: './classroom-practice.css',
})
export class ClassroomPractice {
  readonly topic=input.required<'math'|'reading'|'civics'|'writing'|'gratitude'>();
  readonly w=signal(6); readonly h=signal(3); readonly mode=signal<'tiles'|'edge'>('tiles');
  readonly mathCheck=signal('');
  readonly scenes=['makes a choice','speaks to someone','faces a problem'];
  readonly scene=signal(this.scenes[0]);
  readonly readingTasks=['Character clues','Retell the scene','Compare choices'] as const;
  readonly readingTask=signal<(typeof this.readingTasks)[number]>('Character clues');
  readonly readingDrafts=signal<Record<string,string>>({});
  recordReadingDraft(value:string){this.readingDrafts.update(d=>({...d,[this.readingTask()]:value}));}

  readonly evidence=signal<'detail'|'opinion'|''>('');
  readonly planPlace=signal('');
  readonly planFact=signal('');
  readonly planTip=signal('');
  readonly planCheck=signal(false);
  readonly factAnswer=signal<'fact'|'opinion'|''>('');
  readonly placeIdeas=[
    ['At the library, visitors can look for books by subject.', 'The library is the most exciting place in town.'],
    ['The playground has a slide.', 'The playground has the best slide in the world.'],
    ['The garden has paths for visitors.', 'This garden is more beautiful than every other garden.'],
  ];
  chooseStop(i:number){this.stop.set(i);this.factAnswer.set('');}

  readonly civic=[
    {situation:'You want to borrow a book.',answer:'Library',explanation:'The public library lends books and offers programs. A librarian can help you find what you need.'},
    {situation:'The swings at a city park are broken.',answer:'Parks',explanation:'The city parks department looks after city parks and playgrounds. A parent can help report broken equipment.'},
    {situation:'A pothole opens on a city street.',answer:'Street maintenance',explanation:'The city’s transportation or street maintenance team handles potholes on city-maintained streets.'},
  ];
  readonly civicChoices=this.civic.map(x=>x.answer);
  readonly issue=signal(0); readonly civicChoice=signal('');
  readonly stops=[
    {name:'Library', icon:'📚', fact:'The library lends books that visitors can take home.', tip:'Ask a librarian to help you find a book about your favorite animal.'},
    {name:'Playground', icon:'🛝', fact:'Playgrounds have equipment for climbing, sliding, and swinging.', tip:'Pick a spot to meet your grown-up before you start playing.'},
    {name:'Garden', icon:'🌻', fact:'Many gardens have paths so visitors can look at plants without stepping on them.', tip:'Look for plant labels and see how many names you recognize.'}
  ];
  readonly stop=signal(0);
  readonly thanks=[
    {label:'Explains something',action:'explaining the game to me',why:'I knew how to join in'},
    {label:'Shares something',action:'sharing your pencils with me',why:'I could finish my picture'},
    {label:'Includes someone',action:'inviting me to play',why:'I felt included'},
  ];
  readonly kind=signal(0);
  setRectangle(w:number,h:number){this.w.set(w);this.h.set(h);this.mathCheck.set('');}
  resize(axis:'w'|'h', value:string){const n=Number(value);this.setRectangle(axis==='w'?n:this.w(),axis==='h'?n:this.h());}
  tiles(){return Array.from({length:this.w()*this.h()},(_,i)=>i);}
  check(a:string,p:string){
    const w=this.w(), h=this.h();
    if(!a.trim()||!p.trim()){this.mathCheck.set('Fill in both answers first.');return;}
    if(Number(a)===w*h&&Number(p)===2*(w+h)){
      this.mathCheck.set('Both correct! Area uses square units. Perimeter uses units.');return;
    }
    if(Number(a)!==w*h){this.mode.set('tiles');this.mathCheck.set('For area, multiply the number of rows by the tiles in each row.');return;}
    this.mode.set('edge');this.mathCheck.set('Area is right. For perimeter, add all four outside sides.');
  }
  pickIssue(i:number){this.issue.set(i);this.civicChoice.set('');}
}
