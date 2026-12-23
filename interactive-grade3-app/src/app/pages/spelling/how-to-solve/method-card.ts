import { afterNextRender, ChangeDetectorRef, Component, DestroyRef, ElementRef, Injector, input, inject } from '@angular/core';
import { Method } from './lesson-methods';

@Component({
  selector: 'app-spelling-method-card',
  templateUrl: './method-card.html',
  styleUrl: './how-to-solve.css',
})
export class SpellingMethodCard {
  readonly method = input.required<Method>();
  readonly label = input.required<string>();
  readonly lead = input(false);
  revealed = false;
  chosen = '';
  draft = '';
  search = new Set<number>();
  searchChecked = false;
  readonly hunt = ['t','f','o','r','k','p','r','a','f','s','c','o','p','o','r','k','a','r'];
  get isHunt() { return this.method().title.includes('across a grid'); }
  get isCross() { return this.method().title.includes('cross'); }
  get isRight() {
    if (!this.chosen) return false;
    const words = (value: string) => value.toLowerCase().replace(/[\[\]]/g, '').split(/[^\p{L}’']+/u).filter(Boolean).join(' ');
    return (' ' + words(this.method().after) + ' ').includes(' ' + words(this.chosen) + ' ');
  }
  get caption() {
    return ({sound: 'Listen & look', clue: 'Find the clue', change: 'Build the word', sort: 'Compare the pieces', plan: 'Plan your writing', tiles: 'Letter lab'})[this.method().kind];
  }
  get revealText() {
    return ({sound: 'Show the sound pattern', clue: 'Show the clue', change: 'Make the change', sort: 'Show how it fits', plan: 'See a plan', tiles: 'Try the tiles'})[this.method().kind];
  }
  mark(i: number) {
    const next = new Set(this.search);
    if (next.has(i)) next.delete(i); else next.add(i);
    this.search = next;
    this.searchChecked = false;
  }
  get searchCorrect() { return this.search.size === 4 && [1,2,3,4].every(i => this.search.has(i)); }
  groups(value: string) {
    return value.split(/\s+[·/]\s+/).map(chunk => chunk.split(/(\[[^\]]+\])/).filter(Boolean).map(text => ({
      focus: text.startsWith('['), text: text.replace(/^\[|\]$/g,'')
    })));
  }
}

type Tile = { id: number; letter: string };
const SPRING_STEPS = [
  { label: 'Find the vowel', word: '', note: 'Say spring. I is the vowel here. S, p, r, n and g are consonants.' },
  { label: 'Pick & rearrange', word: 'sip', note: 'Choose s, i and p in that order. I comes before p in sip, even though it comes after p in spring.' },
  { label: 'Swap a letter', word: 'rip', note: 'Put s back. Start with r instead. The ending ip stays the same.' },
  { label: 'Add a letter', word: 'grip', note: 'Slide g in front of rip. You made a longer word without borrowing a letter.' }
] as const;
@Component({
  selector: 'app-spelling-tile-lab',
  templateUrl: './tile-lab.html',
  styleUrl: './how-to-solve.css',
})
export class SpellingTileLab {
  readonly method = input.required<Method>();
  built: number[] = [];
  step = 0;
  playing = false;
  picked: number | null = null;
  last = -1;
  feedback = '';
  dragId: number | null = null;
  private timer: ReturnType<typeof setInterval> | undefined;
  private readonly cdr = inject(ChangeDetectorRef);
  private readonly host = inject(ElementRef<HTMLElement>);
  private readonly injector = inject(Injector);
  constructor() { inject(DestroyRef).onDestroy(() => this.pause()); }
  private animateTiles() {
    if (typeof window === 'undefined' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const read = () => [...(this.host.nativeElement as HTMLElement).querySelectorAll<HTMLElement>('[data-tile]')];
    const previous = new Map(read().map(el => [el.dataset['tile'], el.getBoundingClientRect()]));
    afterNextRender(() => {
      for (const el of read()) {
        const from = previous.get(el.dataset['tile']);
        if (!from) continue;
        const to = el.getBoundingClientRect();
        const x = from.left-to.left, y = from.top-to.top;
        if (Math.abs(x)+Math.abs(y)>5) el.animate([{transform: 'translate('+x+'px,'+y+'px)'}, {transform: 'translate(0,0)'}],
          {duration: 370, easing: 'cubic-bezier(.24,.62,.25,1)'});
      }
    }, {injector: this.injector});
  }
  get spring() { return this.method().before === 'spring'; }
  get minimum() { return this.spring ? 3 : 2; }
  get steps(): readonly { label: string; word: string; note: string }[] {
    if (this.spring) return SPRING_STEPS;
    return [
      { label: 'Find the vowels', word: '', note: 'Point to o and e. They are the vowels in other.' },
      { label: 'Choose only what you need', word: 'or', note: 'Use o and r. Leave the other letters in the bank.' },
      { label: 'Reorder the tiles', word: 'roe', note: 'Use r first, then o, then e. Roe is another word for fish eggs.' }
    ];
  }
  get letters(): Tile[] { return [...this.method().before].map((letter,id) => ({letter,id})); }
  get tray() { return this.letters.filter(tile => !this.built.includes(tile.id)); }
  get word() { return this.built.map(id => this.letters[id].letter).join(''); }
  vowel(letter: string) { return 'aeiou'.includes(letter); }
  go(i: number) {
    if (i < 0 || i >= this.steps.length) return;
    this.picked = null;
    this.feedback = '';
    this.last = -1;
    this.step = i;
    this.animateTiles();
    const used: number[] = [];
    for (const c of this.steps[i].word) {
      const tile = this.letters.find(l => l.letter === c && !used.includes(l.id));
      if (tile) used.push(tile.id);
    }
    this.built = used;
    this.cdr.markForCheck();
  }
  manualStep(i: number) { this.pause(); this.go(i); }
  play() {
    if (this.playing) { this.pause(); return; }
    if (this.step === this.steps.length - 1 || this.step < 0) this.go(0);
    this.playing = true;
    this.timer = setInterval(() => {
      this.go(this.step+1);
      if (this.step === this.steps.length-1) this.pause();
    }, 3300);
  }
  pause() { clearInterval(this.timer); this.playing = false; }
  private editing() { this.pause(); this.step = -1; this.feedback = ''; }
  add(id: number, index = this.built.length) {
    if (id < 0 || id >= this.letters.length) return;
    this.editing();
    this.animateTiles();
    const next = [...this.built];
    const from = next.indexOf(id);
    if (from >= 0) next.splice(from,1);
    next.splice(index,0,id);
    this.built = next;
    this.last = id;
    this.picked = null;
  }
  select(id: number) { this.editing(); this.picked = this.picked === id ? null : id; }
  returnTile(id: number) { this.animateTiles(); this.editing(); this.built = this.built.filter(t => t !== id); this.picked = null; this.last = -1; }
  move(delta: number) {
    if (this.picked === null) return;
    const id = this.picked, from = this.built.indexOf(id), index = from + delta;
    if (from < 0 || index < 0 || index >= this.built.length) return;
    this.add(id,index);
    this.picked = id;
  }
  keyMove(id: number, delta: number) { this.picked = id; this.move(delta); }
  get pickedIndex() { return this.picked === null ? -1 : this.built.indexOf(this.picked); }
  startDrag(event: DragEvent, id: number) {
    this.dragId = id;
    event.dataTransfer?.setData('text/plain', this.letters[id].letter);
  }
  drop(event: DragEvent, target?: number) {
    event.preventDefault();
    event.stopPropagation();
    if (this.dragId === null) return;
    const old = this.built.indexOf(this.dragId);
    const at = target === undefined ? this.built.length - (old >= 0 ? 1 : 0) : target;
    this.add(this.dragId,at);
    this.dragId = null;
  }
  reset() { this.animateTiles(); this.editing(); this.built = []; this.picked = null; this.last = -1; }
  check() {
    this.feedback = this.built.length < this.minimum ?
      'Try a word with at least ' + this.minimum + ' letters.' :
      'You used ' + this.built.length + ' tiles, with no tile used twice. Say “' + this.word + '” and tell what it means. If you aren’t sure it’s a word, check a dictionary.';
  }
}
