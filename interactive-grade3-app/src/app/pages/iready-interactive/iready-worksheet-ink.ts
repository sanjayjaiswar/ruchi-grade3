import { AfterViewInit, ChangeDetectorRef, Component, ElementRef, Input, OnChanges, QueryList, ViewChildren } from '@angular/core';
import { InkRegion, worksheetInkFor } from './iready-worksheet-ink.data';

type InkPoint = readonly [x: number, y: number];
type InkStroke = { region: number; color: string; points: InkPoint[] };
const colors = [
  { name: 'Black', value: '#111827' }, { name: 'Blue', value: '#1d4ed8' },
  { name: 'Green', value: '#047857' }, { name: 'Red', value: '#be123c' },
  { name: 'Purple', value: '#6d28d9' }, { name: 'Orange', value: '#c2410c' },
] as const;

@Component({
  selector: 'app-iready-worksheet-ink',
  template: `
    <section class="worksheet" [attr.aria-label]="'Writable Student Worktext page ' + page">
      <div class="worksheet-tools" aria-label="Worksheet pen controls">
        @if (regions.length) {
          <div class="ink-colors" role="group" aria-label="Pen color">
            @for (option of palette; track option.name) {
              <button class="ink-color" type="button" [attr.aria-label]="option.name + ' pen'" [title]="option.name"
                [attr.aria-pressed]="color === option.value" [style.--ink-color]="option.value"
                (click)="color = option.value"></button>
            }
          </div>
          <button type="button" (click)="undo()" [disabled]="!canUndo">Undo</button>
          <button type="button" (click)="clear()" [disabled]="!strokes.length">Clear page ink</button>
          <span class="worksheet-tip">Write inside the blue outlines. Scroll outside them.</span>
        } @else {
          <span class="worksheet-tip">Read the worked model on this page. There is no answer space to fill in.</span>
        }
        <div class="worksheet-save">
          <span class="save-status" role="status">{{ downloadMessage || saveMessage }}</span>
          @if (regions.length) {
            <button type="button" (click)="save()" [disabled]="isWriting">Save</button>
          }
          <button class="worksheet-download" type="button" (click)="download()" [disabled]="downloading || isWriting">Download</button>
        </div>
      </div>
      <figure>
        <div class="worksheet-paper" [style.aspect-ratio]="'1268 / ' + imageHeight" [attr.data-worksheet-page]="page">
          <img [src]="image" width="1268" [attr.height]="imageHeight" [alt]="'Original Student Worktext, Lesson ' + lesson + ', page ' + page" draggable="false">
          @for (region of regions; track page + ':' + $index; let i = $index) {
            <canvas #ink [attr.data-ink-region]="i" [attr.aria-label]="region[0]" [title]="region[0]"
              [attr.width]="Math.round(region[3] * 4)" [attr.height]="Math.round(region[4] * 4)"
              [style.left.%]="region[1] / 3.75" [style.top.%]="region[2] / 4.8"
              [style.width.%]="region[3] / 3.75" [style.height.%]="region[4] / 4.8"
              (pointerdown)="start($event, ink, i)" (pointermove)="move($event, ink)"
              (pointerup)="end($event)" (pointercancel)="end($event)" (lostpointercapture)="end($event)"></canvas>
          }
        </div>
        <figcaption>Student Worktext · page {{ page }} · work is saved in this browser on this device</figcaption>
      </figure>
    </section>
  `,
  styleUrl: './iready-worksheet-ink.css'
})
export class IReadyWorksheetInk implements OnChanges, AfterViewInit {
  @Input({ required: true }) lesson!: number;
  @Input({ required: true }) session!: number;
  @Input({ required: true }) page!: number;
  @Input({ required: true }) image!: string;
  @Input() volume: 1 | 2 = 1;
  @ViewChildren('ink') private canvases?: QueryList<ElementRef<HTMLCanvasElement>>;
  readonly palette = colors;
  readonly Math = Math;
  color: string = colors[0].value;
  strokes: InkStroke[] = [];
  private cleared: InkStroke[] | null = null;
  saveMessage = '';
  downloadMessage = '';
  downloading = false;

  constructor(private readonly changeDetector: ChangeDetectorRef) {}
  private active: { pointer: number; stroke: InkStroke; page: number } | null = null;

  get imageHeight(): number { return this.volume === 2 ? 1628 : 1623; }
  get regions(): readonly InkRegion[] { return worksheetInkFor(this.lesson, this.page) ?? []; }
  get isWriting(): boolean { return this.active !== null; }
  get canUndo(): boolean { return this.strokes.length > 0 || this.cleared !== null; }
  private get storageKey(): string { return 'grade3:iready:worksheet-ink:v' + this.volume + ':l' + this.lesson + ':p' + this.page; }

  ngOnChanges(): void {
    this.active = null;
    this.cleared = null;
    this.strokes = [];
    this.saveMessage = '';
    this.downloadMessage = '';
    try {
      const raw: unknown = JSON.parse(localStorage.getItem(this.storageKey) ?? '[]');
      if (Array.isArray(raw)) this.strokes = raw.filter((s): s is InkStroke =>
        !!s && Number.isInteger(s.region) && s.region >= 0 && s.region < this.regions.length &&
        colors.some(c => c.value === s.color) && Array.isArray(s.points) &&
        s.points.length > 0 && s.points.every((p: unknown) =>
          Array.isArray(p) && p.length === 2 && p.every(Number.isFinite)));
      if (this.strokes.length) this.saveMessage = 'Saved work restored';
    } catch { this.saveMessage = 'Saved work is unavailable'; }
    requestAnimationFrame(() => this.redraw());
  }

  ngAfterViewInit(): void { this.redraw(); }

  start(event: PointerEvent, canvas: HTMLCanvasElement, region: number): void {
    if (!event.isPrimary || event.button !== 0 || this.active) return;
    event.preventDefault();
    const point = this.point(event, canvas);
    if (!point) return;
    const stroke: InkStroke = { region, color: this.color, points: [point] };
    canvas.setPointerCapture(event.pointerId);
    this.active = { pointer: event.pointerId, stroke, page: this.page };
    this.strokes.push(stroke);
    this.downloadMessage = '';
    this.saveMessage = '';
    this.draw(canvas, stroke, 0);
  }

  move(event: PointerEvent, canvas: HTMLCanvasElement): void {
    const active = this.active;
    if (!active || event.pointerId !== active.pointer || active.page !== this.page) return;
    const point = this.point(event, canvas);
    if (!point) return;
    if (active.stroke.points.length >= 12000) return;
    active.stroke.points.push(point);
    this.draw(canvas, active.stroke, active.stroke.points.length - 2);
  }

  end(event: PointerEvent): void {
    if (this.active?.pointer !== event.pointerId) return;
    this.active = null;
    this.save(false);
  }

  undo(): void {
    this.active = null;
    if (this.strokes.length) this.strokes.pop();
    else if (this.cleared) { this.strokes = this.cleared; this.cleared = null; }
    this.redraw();
    this.save(false);
  }

  clear(): void {
    this.active = null;
    this.cleared = this.strokes;
    this.strokes = [];
    this.redraw();
    this.save(false);
  }

  save(confirm = true): void {
    if (confirm) this.downloadMessage = '';
    try {
      if (this.strokes.length) localStorage.setItem(this.storageKey, JSON.stringify(this.strokes));
      else localStorage.removeItem(this.storageKey);
      this.saveMessage = confirm ? 'Saved on this device' : '';
    } catch {
      this.saveMessage = 'Not saved. Browser storage is unavailable or full.';
    }
  }

  async download(): Promise<void> {
    if (this.downloading || this.isWriting) return;
    const { lesson, session, page, image } = this;
    const filename = `iReady-Grade3-Lesson-${lesson}-Session-${session}-Page-${page}.png`;
    const regions = this.regions;
    // Capture this page and its marks before an asynchronous image load can change the view.
    const strokes = this.strokes.map(stroke => ({ ...stroke, points: [...stroke.points] }));
    this.downloading = true;
    this.downloadMessage = '';
    try {
      const source = await new Promise<HTMLImageElement>((resolve, reject) => {
        const paper = new Image();
        paper.crossOrigin = 'anonymous';
        paper.onload = () => resolve(paper);
        paper.onerror = () => reject(new Error('Could not load the original page'));
        paper.src = image;
      });
      const output = document.createElement('canvas');
      output.width = source.naturalWidth;
      output.height = source.naturalHeight;
      const context = output.getContext('2d');
      if (!context) throw new Error('Image export is unavailable');
      context.drawImage(source, 0, 0);
      for (const [index, [, x, y, width, height]] of regions.entries()) {
        const ink = strokes.filter(stroke => stroke.region === index);
        if (!ink.length) continue;
        const layer = document.createElement('canvas');
        layer.width = Math.round(width * 4);
        layer.height = Math.round(height * 4);
        for (const stroke of ink) this.draw(layer, stroke);
        context.drawImage(layer, output.width * x / 375, output.height * y / 480,
          output.width * width / 375, output.height * height / 480);
      }
      const blob = await new Promise<Blob>((resolve, reject) =>
        output.toBlob(file => file ? resolve(file) : reject(new Error('Could not create the PNG')), 'image/png'));
      const url = URL.createObjectURL(blob);
      try {
        const link = document.createElement('a');
        link.href = url;
        link.download = filename;
        document.body.append(link);
        try { link.click(); } finally { link.remove(); }
      } finally {
        window.setTimeout(() => URL.revokeObjectURL(url), 30000);
      }
      if (lesson === this.lesson && session === this.session && page === this.page) {
        this.downloadMessage = 'Download started';
      }
    } catch {
      if (lesson === this.lesson && session === this.session && page === this.page) {
        this.downloadMessage = 'Could not download this page. Try again.';
      }
    } finally {
      this.downloading = false;
      this.changeDetector.markForCheck();
    }
  }

  private point(event: PointerEvent, canvas: HTMLCanvasElement): InkPoint | null {
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return null;
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;
    return [x, y];
  }

  private redraw(): void {
    this.canvases?.forEach((ref, i) => {
      const c = ref.nativeElement;
      c.getContext('2d')?.clearRect(0, 0, c.width, c.height);
      for (const stroke of this.strokes) if (stroke.region === i) this.draw(c, stroke);
    });
  }

  private draw(canvas: HTMLCanvasElement, stroke: InkStroke, from = 0): void {
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.strokeStyle = ctx.fillStyle = stroke.color;
    ctx.lineWidth = 6;
    ctx.lineCap = ctx.lineJoin = 'round';
    const pts = stroke.points.slice(from);
    if (pts.length === 1) {
      ctx.beginPath();
      ctx.arc(pts[0][0] * canvas.width, pts[0][1] * canvas.height, 3, 0, 2 * Math.PI);
      ctx.fill();
    } else if (pts.length) {
      ctx.beginPath();
      ctx.moveTo(pts[0][0] * canvas.width, pts[0][1] * canvas.height);
      for (const [x, y] of pts.slice(1)) ctx.lineTo(x * canvas.width, y * canvas.height);
      ctx.stroke();
    }
  }
}
