import { Component, EventEmitter, Input, OnChanges, Output } from '@angular/core';
import { PAGE_WORKSHOPS } from './iready-page-workshop.data';

@Component({
  selector: 'app-iready-page-workshop',
  templateUrl: './iready-page-workshop.html',
  styleUrl: './iready-page-workshop.css',
})
export class IReadyPageWorkshop implements OnChanges {
  @Input({required:true}) page = 359;
  @Input({required:true}) mode: 'lab' | 'story' = 'lab';
  @Input({required:true}) exerciseIndex = 0;
  @Input() studentUrl = '';
  @Input() teacherUrl = '';
  @Output() pageChange = new EventEmitter<number>();
  @Output() exerciseIndexChange = new EventEmitter<number>();
  readonly pages = [359,360,361,362,363,364];
  readonly colors = ['#66c8ff','#ffbc63','#6ddd9b','#c3a2ff','#f49bc0'];
  stage = 0;
  cut = 0;
  counted = 0;
  feedback = '';
  correct = false;
  get chapter() { return PAGE_WORKSHOPS[this.page]!; }
  get exercise() { return this.chapter.exercises[this.exerciseIndex] ?? this.chapter.exercises[0]; }
  get map() { return this.exercise.maps[this.cut]; }
  get w() { return this.map[0].length; }
  get h() { return this.map.length; }
  get scale() { return Math.min(36,228 / this.w,210 / this.h); }
  get x0() { return (280 - this.scale * this.w) / 2; }
  get y0() { return (250 - this.scale * this.h) / 2; }
  get tiles() {
    let n = 0;
    const result = [];
    for (const [y,row] of this.map.entries()) {
      for (const [x,part] of [...row].entries()) if (part !== '.') result.push({x,y,part,n:++n});
    }
    return result;
  }
  get parts() {
    const tiles = this.tiles;
    return [...new Set(tiles.map(t=>t.part))].map(letter=>{
      const cells = tiles.filter(t=>t.part === letter);
      const x = Math.min(...cells.map(t=>t.x)), y = Math.min(...cells.map(t=>t.y));
      return {letter,x,y,w:1+Math.max(...cells.map(t=>t.x))-x,h:1+Math.max(...cells.map(t=>t.y))-y,area:cells.length};
    });
  }
  get moment() {
    return this.stage === 0 ? this.exercise.look : this.stage === 1 ? this.exercise.move : this.exercise.explain;
  }
  get canCheckTotal() {
    return this.page === 359 || this.page === 362
      || (this.page === 363 && this.exerciseIndex === 3)
      || (this.page === 364 && this.exerciseIndex > 0);
  }
  get unitName() { return {in:'square inches',cm:'square centimeters',m:'square meters',ft:'square feet'}[this.exercise.unit]; }
  get drawingLabel() {
    if (!this.stage) return this.exercise.title + ': the original outline, before the model is revealed.';
    if (this.exercise.countTiles) return this.exercise.title + ': counted squares are numbered from left to right in each row.';
    return 'The same shape split into ' + this.parts.length + ' labeled rectangles.';
  }
  color(letter: string) { return this.colors[letter.charCodeAt(0)-65]; }
  ngOnChanges() { this.stage = 0; this.cut = 0; this.counted = 0; this.feedback = ''; this.correct = false; }
  countNextRow() {
    const next = this.tiles[this.counted];
    if (next) this.counted += this.tiles.filter(tile => tile.y === next.y).length;
  }
  check(value: string) {
    this.correct = /^\d+$/.test(value.trim()) && Number(value) === this.tiles.length;
    this.feedback = this.correct ? 'Yes. Your total matches the model.'
      : value.trim() ? 'Not yet. Count the covered squares or add the areas of the pieces.' : 'Enter your total area first.';
  }
  chooseCut(index: number) { this.cut = index; this.stage = Math.max(1,this.stage); }
}
