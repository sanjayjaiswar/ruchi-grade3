import { Component, computed, effect, input, OnDestroy, signal } from '@angular/core';
import type { SocialStudiesStory } from './social-studies.stories';
import { SOCIAL_VISUAL_MODELS } from './social-studies-visuals';

@Component({
  selector: 'app-social-studies-visual',
  templateUrl: './social-studies-visual.html',
  styleUrl: './social-studies-visual.css'
})
export class SocialStudiesVisual implements OnDestroy {
  readonly code = input.required<string>();
  readonly scene = input.required<SocialStudiesStory>();
  readonly model = computed(() => SOCIAL_VISUAL_MODELS[this.code()]);
  readonly index = signal(0);
  readonly playing = signal(false);
  readonly selected = computed(() => this.scene().observations[this.index()]);
  readonly canPlay = computed(() => !['compare','choice'].includes(this.model().mode));
  readonly bounds = computed(() => {
    const parts = this.scene().observations.length;
    return (this.model().bounds?.[this.index()] ?? (parts === 2
      ? ['45 26 363 237', '455 26 363 237'][this.index()]
      : [(18 + this.index() * 288), 26, 254, 232].join(' '))).split(' ').map(Number);
  });
  readonly revealedWidth = computed(() => {
    if (this.model().mode === 'timeline' && this.scene().observations.length === 2) return this.index() === 0 ? 255 : 864;
    return Math.round(864 * (this.index() + 1) / this.scene().observations.length);
  });
  private timer: ReturnType<typeof setInterval> | undefined;
  constructor() {
    effect(() => { this.code(); this.stop(); this.index.set(0); });
  }
  stop(): void {
    clearInterval(this.timer);
    this.timer = undefined;
    this.playing.set(false);
  }
  show(index: number): void {
    if (index < 0 || index >= this.scene().observations.length) return;
    this.stop();
    this.index.set(index);
  }
  play(): void {
    if (!this.canPlay()) return;
    if (this.playing()) { this.stop(); return; }
    if (this.index() === this.scene().observations.length - 1) this.index.set(0);
    this.playing.set(true);
    this.timer = setInterval(() => {
      const next = this.index() + 1;
      if (next >= this.scene().observations.length) { this.stop(); return; }
      this.index.set(next);
    }, this.model().mode === 'river' ? 3700 : 4100);
  }
  replay(): void { this.stop(); this.index.set(0); this.play(); }
  ngOnDestroy(): void { this.stop(); }
}
