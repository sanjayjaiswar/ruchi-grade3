import { Component, Input, OnChanges } from '@angular/core';

const PART_COUNTS = [2, 3, 4, 6, 8] as const;
type PartCount = typeof PART_COUNTS[number];

@Component({
  selector: 'app-iready-fraction-lab',
  templateUrl: './iready-fraction-lab.html',
  styleUrl: './iready-fraction-lab.css',
})
export class IReadyFractionLab implements OnChanges {
  @Input() session = 1;
  @Input() page = 0;

  readonly partCounts = PART_COUNTS;
  parts: PartCount = 4;
  hops = 0;
  marks = this.makeMarks();
  target = 2;
  choices = [1, 2, 3];
  guess: number | null = null;
  checked = false;

  get phase(): string {
    if (this.session === 2) return 'Count the equal hops from zero to find the fraction.';
    if (this.session === 3) return 'Try a different number of parts. What changes about one hop?';
    return 'Split the whole. Then hop from zero, one equal space at a time.';
  }

  get atEnd(): boolean { return this.hops === this.parts; }

  get landingLabel(): string {
    return this.hops === 0 ? '0' : `${this.hops}/${this.parts}`;
  }

  get positionSummary(): string {
    return this.atEnd
      ? `${this.parts}/${this.parts} is one whole. You reached 1.`
      : `${this.hops} ${this.hops === 1 ? 'hop' : 'hops'} of 1/${this.parts}. You are at ${this.landingLabel}.`;
  }

  ngOnChanges(): void {
    this.chooseParts(this.session === 2 ? 6 : this.session === 3 ? 8 : 4);
  }

  chooseParts(parts: PartCount): void {
    this.parts = parts;
    this.hops = 0;
    this.marks = this.makeMarks();
    const seed = Math.abs(this.page || this.session);
    this.setChallenge(1 + (seed % (parts - 1)));
  }

  hop(delta: number): void {
    this.hops = Math.max(0, Math.min(this.parts, this.hops + delta));
  }

  resetHops(): void { this.hops = 0; }

  selectGuess(n: number): void {
    this.guess = n;
    this.checked = false;
  }

  check(): void {
    if (this.guess !== null) this.checked = true;
  }

  showAnswer(): void {
    if (this.checked && this.guess === this.target) this.hops = this.target;
  }

  newPrediction(): void {
    this.setChallenge(this.target === this.parts ? 1 : this.target + 1);
  }

  label(index: number): string {
    return index === 0 ? '0' : index === this.parts ? '1' : `${index}/${this.parts}`;
  }

  x(index: number): number { return 100 * index / this.parts; }

  arc(index: number): string {
    const start = this.x(index - 1);
    const width = 100 / this.parts;
    return `M ${start} 36 q ${width / 2} -31 ${width} 0`;
  }

  private makeMarks(): number[] {
    return Array.from({ length: this.parts + 1 }, (_, i) => i);
  }

  private setChallenge(target: number): void {
    this.target = target;
    const start = Math.max(0, Math.min(this.parts - 2, target - 1));
    this.choices = [start, start + 1, start + 2];
    this.guess = null;
    this.checked = false;
  }
}
