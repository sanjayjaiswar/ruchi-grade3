import { Component, input } from '@angular/core';
import type { WritingGuide } from './writing-guides';

@Component({
  selector: 'app-spelling-writing-guide',
  templateUrl: './writing-guide.html',
  styleUrl: './writing-guide.css',
})
export class SpellingWritingGuide {
  readonly guide = input.required<WritingGuide>();
  readonly prompt = input.required<string>();
  readonly lineLimit = input.required<number>();
}
