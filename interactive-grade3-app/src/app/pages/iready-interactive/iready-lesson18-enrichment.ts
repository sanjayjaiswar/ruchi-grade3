import { ChangeDetectionStrategy, Component, computed, ElementRef, input, OnChanges, OnDestroy, signal, viewChild } from '@angular/core';
import { Art, LESSON_18_VISUALS } from './iready-lesson18-enrichment.data';

type Parcel = { label: string; tone: string; x: number; y: number; show: boolean };
type ScaleMarker = { label: string; value: number; x: number; tone: string };
const MiniArts: Partial<Record<Art,string>> = {
  shirt:'shirt', caps:'shirt', beads:'beads', paint:'paint', money:'money', water:'water',
  plants:'plants', apple:'apple', elevator:'elevator', books:'books', stars:'stars', bike:'bike',
  surf:'money', ticket:'ticket', tools:'tools', stairs:'stairs', park:'park',
  berry:'berry', ballot:'ballot', jars:'jars'
};

@Component({
  selector: 'app-iready-lesson18-enrichment',
  templateUrl: './iready-lesson18-enrichment.html',
  styleUrl: './iready-lesson18-enrichment.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class IReadyLesson18Enrichment implements OnChanges, OnDestroy {
  readonly page = input.required<number>();
  readonly content = computed(() => LESSON_18_VISUALS[this.page()]);
  readonly choice = signal(0);
  readonly step = signal(0);
  readonly playing = signal(false);
  readonly story = computed(() => this.content()?.stories[this.choice()]);
  readonly scene = computed(() => this.story()?.frames[this.step()]);
  readonly scale = computed(() => Math.max(1, ...this.story()?.frames.flatMap(frame => frame.tracks.map(([, parts]) => parts.reduce((n, p) => n + p[0], 0))) ?? []));
  readonly counters = computed(() => {
    const model = this.story()?.counters;
    return model ? Array.from({length: model.first + model.extra}, (_, i) => i) : [];
  });
  readonly boxes = computed(() => {
    const model = this.story()?.counters;
    return model ? Array.from({length: (model.first + model.extra) / model.perGroup}, (_, i) => i) : [];
  });
  counterPosition(i: number): string {
    const model = this.story()!.counters!;
    let x: number, y: number;
    if (this.step() === 0) {
      const second = i >= model.first, n = second ? i - model.first : i;
      x = (second ? 274 : 42) + (n % 7) * 26;
      y = 49 + Math.floor(n / 7) * 26;
    } else if (model.rejoin && this.step() === 2) {
      x = 111 + (i % 8) * 36;
      y = 64 + Math.floor(i / 8) * 42;
    } else if (model.rejoin) {
      x = 164 + (i % model.perGroup) * 38;
      y = 35 + Math.floor(i / model.perGroup) * 46;
    } else {
      const box = Math.floor(i / model.perGroup), slot = i % model.perGroup;
      x = 26 + (box % 3) * 158 + slot * 20;
      y = 37 + Math.floor(box / 3) * 51;
    }
    return 'translate(' + x + 'px,' + y + 'px)';
  }
  readonly hasNumberLine = computed(() => {
    const p = this.page(), step = this.step();
    return (p === 416 && step === 3) || (p === 417 && step === 2)
      || (p === 424 && this.choice() === 1 && step === 1)
      || (p === 423 && this.choice() === 0 && step === 1);
  });
  readonly markers = computed<ScaleMarker[]>(() => {
    if (!this.hasNumberLine()) return [];
    const rows = this.scene()?.tracks.map(([label, parts], i) => ({
      label, value: parts.reduce((v,p) => v + p[0], 0),
      tone: i === 0 ? 'base' : i === 1 ? 'add' : 'used'
    })) ?? [];
    if (rows.length === 0) return [];
    const pad = Math.max(8, Math.ceil((Math.max(...rows.map(x=>x.value)) - Math.min(...rows.map(x=>x.value))) * .22));
    const min = Math.min(...rows.map(x=>x.value)) - pad, max = Math.max(...rows.map(x=>x.value)) + pad;
    return rows.map(row=>({...row,x:50+380*(row.value-min)/(max-min)}));
  });
  readonly parcelArt = computed(() => MiniArts[this.story()?.art ?? 'books'] ?? 'books');
  readonly parcelScene = computed<Parcel[]>(() => {
    const frames = this.story()?.frames ?? [];
    const frame = frames[this.step()]; if (!frame) return [];
    const toObjects = (rows: typeof frame.tracks) =>
      rows.flatMap(([label,parts], r) => parts.flatMap(([amount, text, type, groups], m) => {
        // Repeated icon cards represent equal bundles, not unlabelled one-unit dots.
        const g = groups ?? 1;
        return Array.from({length:g}, (_, j)=>({
          label:g>1 ? String(amount/g) : String(amount),
          tone:type??'base', row:r, show:true,
          hiddenLabel:text, groupIndex:m, rowLabel:label, index:j,
        }));
      }));
    const now=toObjects(frame.tracks), size=Math.max(...frames.map(f=>toObjects(f.tracks).length));
    return Array.from({length:size},(_,i) => {
      const n=now[i];
      if (!n) return {label:'',tone:'base',x:240,y:96,show:false};
      const r=now.filter(p=>p.row===n.row), j=r.indexOf(n);
      const span=Math.min(86, 370/(Math.max(r.length-1,1)));
      return {label:n.label,tone:n.tone,x:240+(j-(r.length-1)/2)*span,y:51+n.row*56,show:true};
    });
  });
  readonly done = computed(() => this.step() === (this.story()?.frames.length ?? 1) - 1);
  readonly slots = Array.from({ length: 10 }, (_, i) => i);
  readonly panel = viewChild<ElementRef<HTMLDetailsElement>>('panel');
  readonly audio = viewChild<ElementRef<HTMLAudioElement>>('audio');
  private timer: ReturnType<typeof setTimeout> | undefined;
  ngOnChanges(): void { this.stop(); this.choice.set(0); this.step.set(0); this.audio()?.nativeElement.pause(); const p=this.panel()?.nativeElement; if(p)p.open=true; }
  select(index: number): void { this.stop(); this.choice.set(index); this.step.set(0); }
  next(): void { this.stop(); if (!this.done()) this.step.update(i => i + 1); }
  back(): void { this.stop(); this.step.update(i => Math.max(0, i - 1)); }
  restart(): void { this.stop(); this.step.set(0); }
  play(): void {
    if (this.playing()) { this.stop(); return; }
    if (this.done()) this.step.set(0);
    this.playing.set(true);
    this.tick(1800);
  }
  close(open: boolean): void { if (!open) { this.stop(); this.audio()?.nativeElement.pause(); } }
  private tick(ms: number): void {
    this.timer = setTimeout(() => {
      if (!this.playing()) return;
      if (!this.done()) this.step.update(i => i + 1);
      if (this.done()) this.stop(); else this.tick(3600);
    }, ms);
  }
  private stop(): void { clearTimeout(this.timer); this.timer = undefined; this.playing.set(false); }
  ngOnDestroy(): void { this.stop(); }
}
