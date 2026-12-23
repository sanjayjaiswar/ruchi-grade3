import { ChangeDetectionStrategy, Component, computed, OnDestroy, signal } from '@angular/core';

const ROW_SIZE = 5;
const SMALL_COUNT = 12;
const OTHER_COUNT = 3;
const CANS = Array.from({ length: SMALL_COUNT + OTHER_COUNT }, (_, index) => index);
const ROW_COUNT = CANS.length / ROW_SIZE;
type Position = readonly [number, number];

@Component({
  selector: 'app-iready-paint-cans',
  templateUrl: './iready-paint-cans.html',
  styleUrl: './iready-paint-cans.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class IReadyPaintCans implements OnDestroy {
  readonly cans = CANS;
  readonly rows = Array.from({ length: ROW_COUNT }, (_, index) => index);
  readonly stage = signal(0);
  readonly playing = signal(false);
  readonly maxStage = 1 + ROW_COUNT;
  readonly complete = computed(() => this.stage() === this.maxStage);
  readonly filledRows = computed(() => Math.max(0, this.stage() - 1));
  readonly title = computed(() => this.stage() === 0 ? 'Start with two sets'
    : this.stage() === 1 ? 'Bring the cans together' : this.complete() ? 'Count the equal rows' : 'Move five cans at a time');
  readonly directions = computed(() => this.stage() === 0 ? 'There are 12 small cans in the box and 3 other cans on the table. Bring them together first.'
    : this.stage() === 1 ? 'All the cans are together. Count the whole set, then put exactly five cans in one row.'
    : this.complete() ? 'Each filled row has five cans. Count the rows and show your two equations on the worksheet.'
    : 'That row is full. Five more cans make the next row.');
  readonly nextLabel = computed(() => this.stage() === 0 ? 'Combine the cans' : 'Fill a row of 5');

  private timer: ReturnType<typeof setTimeout> | undefined;

  private position(index: number, stage: number): Position {
    if (stage === 0) {
      if (index < SMALL_COUNT) return [91 + index % 4 * 54, 166 + Math.floor(index / 4) * 46];
      return [389 + (index - SMALL_COUNT) * 56, 213];
    }
    const grouped = (stage - 1) * ROW_SIZE;
    if (index < grouped) return [201 + index % ROW_SIZE * 49, this.rowY(Math.floor(index / ROW_SIZE))];
    return [70 + index % 8 * 65, 131 + Math.floor(index / 8) * 42];
  }
  rowY(index: number): number { return 226 + index * 42; }
  rowIndex(index: number): number { return Math.floor(index / ROW_SIZE); }
  isOther(index: number): boolean { return index >= SMALL_COUNT; }
  transform(index: number): string {
    const [x, y] = this.position(index, this.stage());
    return 'translate(' + x + 'px, ' + y + 'px)';
  }

  next(): void {
    this.pause();
    if (!this.complete()) this.stage.update(stage => stage + 1);
  }
  reset(): void {
    this.pause();
    this.stage.set(0);
  }
  togglePlay(): void {
    if (this.playing()) { this.pause(); return; }
    if (this.complete()) this.stage.set(0);
    this.playing.set(true);
    this.schedule(this.stage() === 0 ? 320 : 700);
  }
  private schedule(delay: number): void {
    this.timer = setTimeout(() => {
      if (!this.playing()) return;
      this.stage.update(stage => Math.min(this.maxStage, stage + 1));
      if (this.complete()) this.pause();
      else this.schedule(this.stage() === 1 ? 1700 : 1250);
    }, delay);
  }
  onPanelToggle(open: boolean): void { if (!open) this.pause(); }
  private pause(): void {
    if (this.timer !== undefined) clearTimeout(this.timer);
    this.timer = undefined;
    this.playing.set(false);
  }
  ngOnDestroy(): void { this.pause(); }
}
