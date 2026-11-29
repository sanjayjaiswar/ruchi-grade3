import { ChangeDetectorRef, Component, inject, Input, OnChanges, OnDestroy, SimpleChanges } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AREA_ACTIVITIES, AREA_PAGE_SUPPORT } from './iready-area-lab.data';

@Component({
  selector: 'app-iready-area-lab',
  imports: [FormsModule],
  templateUrl: './iready-area-lab.html',
  styleUrl: './iready-area-lab.css',
})
export class IReadyAreaLab implements OnChanges, OnDestroy {
  @Input({required:true}) activityKey = '';
  @Input({required:true}) session = 1;
  @Input({required:true}) page = 327;
  exampleIndex = 0;
  step = 0;
  playing = false;
  private timer?: ReturnType<typeof setInterval>;
  private readonly cdr = inject(ChangeDetectorRef);
  ngOnDestroy() { this.pause(); }
  private pause() { clearInterval(this.timer); this.timer = undefined; this.playing = false; }
  go(step: number) { this.pause(); this.step = step; }
  play() {
    if(this.playing){this.pause();return;}
    if(this.step===2) this.step=0;
    this.playing=true;
    this.timer=setInterval(()=>{this.step++; if(this.step>=2) this.pause(); this.cdr.markForCheck();},3800);
  }
  across = 5;
  down = 3;
  answer = '';
  feedback = '';
  correct = false;
  readonly tiles = Array.from({length: 100}, (_, i) => i);
  readonly steps = ['Notice', 'Count the tiles', 'Explain the math'];
  get activity() { return AREA_ACTIVITIES[this.activityKey]; }
  get pageSupport() { return AREA_PAGE_SUPPORT[this.page]; }
  get examples() { return this.pageSupport?.extras ?? this.activity.examples; }
  get example() { return this.examples[this.exampleIndex]; }
  ngOnChanges(changes: SimpleChanges) {
    if (changes['activityKey'] || changes['page']) {
      this.chooseExample(this.pageSupport?.start ?? 0);
      this.answer = '';
      this.feedback = '';
      this.correct = false;
    }
  }
  chooseExample(index: number) { this.exampleIndex = index; this.go(0); }
  countBy(across: number, down: number) { return this.tiles.slice(0, down).map(i => (i + 1) * across).join(', '); }
  concealed(col: number, row: number) {
    return (this.example.mode === 'hidden' && this.step === 0 && col > 0 && row > 0) ||
      (this.example.mode === 'side' && this.step === 0) ||
      (this.step === 0 && !this.example.mode && row > 0);
  }
  check() {
    const response = this.answer.trim();
    this.correct = /^\d+$/.test(response) && Number(response) === this.activity.practice[1];
    this.feedback = this.correct ? 'Correct! ' + this.activity.practice[3] : !/^\d+$/.test(response)
      ? 'Enter a whole number first.' : 'Not yet. ' + this.activity.practice[2];
  }
}
