import { Component, DestroyRef, inject, input, signal } from '@angular/core';
import { Method } from './lesson-methods';

type Frame = { method: Method; phase: number; ordinal: number; name: string; caption: string; hold: number; word?: string };
const teachingFrames: Record<Method['kind'], readonly [string, string, string]> = {
  sound: ['Say the words', 'Look at the sound pattern', 'Check what stayed the same'],
  clue: ['Read the whole clue', 'Watch the clue connect', 'Read it back'],
  change: ['Look at the starting pieces', 'Watch the spelling change', 'Check the new spelling'],
  sort: ['Read both parts', 'See how the pieces fit', 'Use the same check'],
  plan: ['Pick what your writing needs', 'Put ideas in order', 'Make your own plan'],
  tiles: ['Find the vowels', 'Move the tiles', 'Build another word'],
};
function split(value: string) {
  return value.split(/\s+[·/]\s+/).map(chunk => chunk.split(/(\[[^\]]+\])/).filter(Boolean).map(text => ({
    mark: text.startsWith('['), text: text.replace(/^\[|\]$/g,'')
  })));
}
export function playFrames(methods: readonly Method[]): Frame[] {
  return methods.flatMap((method,ordinal) => {
    if (method.kind === 'tiles') {
      const spring = method.before === 'spring';
      return (spring ? [
        ['Find the vowel', '', 'I is the vowel. Say spring and hear i between the consonant sounds.'],
        ['Pick and rearrange', 'sip', 'Move s, then i, then p. The i and p are in a new order.'],
        ['Replace one letter', 'rip', 'Return s to the bank and bring r down. The ending ip stays put.'],
        ['Make a longer word', 'grip', 'Put g in front of rip. Use each letter just once. Now try making a word of your own.'],
      ] : [
        ['Find the vowels', '', 'O and e are the vowels in other. Use only the tiles you need.'],
        ['Pick two letters', 'or', 'Bring down o and r. Leave the other letters in the bank.'],
        ['Change the order and add one', 'roe', 'Put r first, then o, then e. Roe is a word for fish eggs.'],
      ]).map(([name,word,caption],phase)=>({method,ordinal,phase,name,word,caption,hold:phase===0?3000:4100}));
    }
    const [start,move,check]=teachingFrames[method.kind];
    return [
      {method,ordinal,phase:0,name:start,caption:method.action,hold:Math.max(2700,method.action.length*36)},
      {method,ordinal,phase:1,name:move,caption:'',hold:method.kind==='plan'?4200:2900},
      {method,ordinal,phase:2,name:check,caption:method.why,hold:Math.max(4000,method.why.length*38)}
    ];
  });
}

@Component({
  selector: 'app-spelling-method-player',
  templateUrl: './method-player.html', styleUrl: './method-player.css',
})
export class SpellingMethodPlayer {
  readonly methods = input.required<readonly Method[]>();
  readonly page = input.required<number>();
  readonly frameNumber = signal(0);
  readonly status = signal<'start'|'running'|'paused'|'finished'>('start');
  split = split;
  private timer?: ReturnType<typeof setTimeout>;
  constructor(){ inject(DestroyRef).onDestroy(() => this.stopTimer()); }
  get frames(){return playFrames(this.methods());}
  get frame(){return this.frames[this.frameNumber()];}
  get last(){return this.frameNumber()===this.frames.length-1;}
  get playLabel(){
    return { start:'Play demonstration', running:'Pause', paused:'Resume', finished:'Replay demonstration' }[this.status()];
  }
  private stopTimer(){clearTimeout(this.timer);}
  private schedule(){
    this.stopTimer();
    this.timer=setTimeout(()=>{
      if(this.status()!=='running')return;
      if(this.last){this.status.set('finished'); return;}
      this.frameNumber.update(i=>i+1);
      this.schedule();
    },this.frame.hold);
  }
  toggle(){
    if(this.status()==='running'){this.stopTimer(); this.status.set('paused'); return;}
    if(this.status()==='finished')this.frameNumber.set(0);
    this.status.set('running');
    this.schedule();
  }
  seek(delta:number){
    const next=Math.min(this.frames.length-1,Math.max(0,this.frameNumber()+delta));
    this.stopTimer();
    this.frameNumber.set(next);
    this.status.set('paused');
  }
  syllableTiles(frame:Frame){
    const source=[...frame.method.before];
    const word=[...(frame.word??'')];
    const tray=source.filter(c=>!word.includes(c));
    return source.map(c=>({letter:c,vowel:'aeiou'.includes(c),bank:!word.includes(c),index:word.includes(c)?word.indexOf(c):tray.indexOf(c)}));
  }
  get gridKind(){
    const t=this.frame.method.title;
    return t.includes('across a grid')?'hunt':t.includes('crossword')||t.includes('crossing')?(this.frame.method.before.startsWith('t ·')?'tea':'joke'):'';
  }
  readonly hunt='t f o r k p r a f s c o p o r k a r'.split(' ');
  fits(option:string,frame:Frame){
    const words=(value:string)=>value.toLowerCase().replace(/[\[\]]/g,'').split(/[^\p{L}’']+/u).filter(Boolean).join(' ');
    return (' '+words(frame.method.after)+' ').includes(' '+words(option)+' ');
  }
  vowelGroup(frame:Frame,after=false){
    return this.split(after?frame.method.after:frame.method.before);
  }
}
