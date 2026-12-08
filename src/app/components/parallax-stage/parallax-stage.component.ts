import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  Inject,
  Input,
  NgZone,
  OnDestroy,
  PLATFORM_ID,
  ViewChild
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

@Component({
  selector: 'app-parallax-stage',
  templateUrl: './parallax-stage.component.html',
  styleUrl: './parallax-stage.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ParallaxStageComponent implements AfterViewInit, OnDestroy {
  @Input({ required: true }) imageSrc!: string;
  @Input() imageAlt: string = '';
  @Input() headline: string = '';
  @Input() subheadline: string = '';
  @Input() caption: string = '';
  @Input() variant: 'hero' | 'interlude' = 'interlude';
  @Input() priority: boolean = false;
  @Input() headingTag: 'h2' | 'p' = 'h2';

  @ViewChild('stageRoot', { static: true }) stageRoot!: ElementRef<HTMLElement>;
  @ViewChild('sceneLayer', { static: true }) sceneLayer!: ElementRef<HTMLElement>;
  @ViewChild('midLayer', { static: true }) midLayer!: ElementRef<HTMLElement>;
  @ViewChild('nearLayer', { static: true }) nearLayer!: ElementRef<HTMLElement>;

  private rafId: number | null = null;
  private settleTimer?: number;
  private cleanupListeners?: () => void;
  private reducedMotion: boolean = false;

  private targetPx: number = 0;
  private targetPy: number = 0;
  private currentPx: number = 0;
  private currentPy: number = 0;

  constructor(
    @Inject(PLATFORM_ID) private platformId: object,
    private ngZone: NgZone
  ) {}

  ngAfterViewInit(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }
    this.reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (this.reducedMotion) {
      return;
    }

    const rootEl = this.stageRoot.nativeElement;

    this.ngZone.runOutsideAngular(() => {
      const onScrollOrResize = () => {
        this.scheduleFrame();
      };

      const isFinePointer = window.matchMedia('(pointer: fine)').matches;
      const onPointerMove = (e: PointerEvent) => {
        const rect = rootEl.getBoundingClientRect();
        if (rect.width <= 0 || rect.height <= 0) {
          return;
        }
        const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
        const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
        this.targetPx = Math.max(-1, Math.min(1, nx));
        this.targetPy = Math.max(-1, Math.min(1, ny));
        this.scheduleFrame();
      };

      const onPointerLeave = () => {
        this.targetPx = 0;
        this.targetPy = 0;
        this.scheduleFrame();
      };

      window.addEventListener('scroll', onScrollOrResize, { passive: true });
      window.addEventListener('resize', onScrollOrResize, { passive: true });

      if (isFinePointer) {
        rootEl.addEventListener('pointermove', onPointerMove, { passive: true });
        rootEl.addEventListener('pointerleave', onPointerLeave, { passive: true });
      }

      this.cleanupListeners = () => {
        window.removeEventListener('scroll', onScrollOrResize);
        window.removeEventListener('resize', onScrollOrResize);
        if (isFinePointer) {
          rootEl.removeEventListener('pointermove', onPointerMove);
          rootEl.removeEventListener('pointerleave', onPointerLeave);
        }
      };

      // Initial render alignment + post-hydration settle
      this.scheduleFrame();
      this.settleTimer = window.setTimeout(() => this.scheduleFrame(), 160);
    });
  }

  onImageLoad(): void {
    if (!isPlatformBrowser(this.platformId) || this.reducedMotion) {
      return;
    }
    this.ngZone.runOutsideAngular(() => {
      this.scheduleFrame();
    });
  }

  ngOnDestroy(): void {
    if (this.settleTimer !== undefined) {
      window.clearTimeout(this.settleTimer);
    }
    this.cleanupListeners?.();
    if (this.rafId !== null) {
      window.cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
  }

  private scheduleFrame(): void {
    if (this.rafId === null) {
      this.rafId = window.requestAnimationFrame(() => this.renderFrame());
    }
  }

  private renderFrame(): void {
    this.rafId = null;
    const rootEl = this.stageRoot.nativeElement;
    const rect = rootEl.getBoundingClientRect();
    const vh = window.innerHeight || 800;

    if (rect.bottom < -280 || rect.top > vh + 280) {
      return;
    }

    const elementCenter = rect.top + rect.height * 0.5;
    const viewportCenter = vh * 0.5;
    const progress = Math.max(-1, Math.min(1, (elementCenter - viewportCenter) / vh));

    // Lerp pointer coordinates; settle cleanly with zero idle loop
    const dx = this.targetPx - this.currentPx;
    const dy = this.targetPy - this.currentPy;
    this.currentPx += dx * 0.12;
    this.currentPy += dy * 0.12;

    // 1. Far plate (z-scene): deep fixed-window vertical glide inside 36% overscan + zoom 1.03..1.14 + edge rack-focus blur
    const safeSceneMaxY = Math.max(90, rect.height * 0.31);
    const sceneScrollY = Math.max(-safeSceneMaxY, Math.min(safeSceneMaxY, -progress * rect.height * 0.52));
    const sceneScale = 1.03 + (1 - Math.abs(progress)) * 0.11;
    const scenePtrX = this.currentPx * -18;
    const scenePtrY = this.currentPy * -14;
    const edgeFactor = Math.max(0, (Math.abs(progress) - 0.55) / 0.45);
    const blurPx = edgeFactor * 6;
    this.sceneLayer.nativeElement.style.transform =
      `translate3d(${scenePtrX.toFixed(2)}px, ${(sceneScrollY + scenePtrY).toFixed(2)}px, 0) scale(${sceneScale.toFixed(4)})`;
    this.sceneLayer.nativeElement.style.filter =
      blurPx >= 0.25 ? `blur(${blurPx.toFixed(1)}px)` : 'none';

    // 2. Midground architectural guides (z-mid): opposing intermediate depth
    const midScrollY = Math.max(-54, Math.min(54, progress * 60));
    const midPtrX = this.currentPx * 12;
    const midPtrY = this.currentPy * 9;
    this.midLayer.nativeElement.style.transform =
      `translate3d(${midPtrX.toFixed(2)}px, ${(midScrollY + midPtrY).toFixed(2)}px, 0)`;

    // 3. Foreground editorial copy (z-near): opposing foreground depth
    const nearScrollY = Math.max(-60, Math.min(60, progress * 72));
    const nearPtrX = this.currentPx * 20;
    const nearPtrY = this.currentPy * 14;
    this.nearLayer.nativeElement.style.transform =
      `translate3d(${nearPtrX.toFixed(2)}px, ${(nearScrollY + nearPtrY).toFixed(2)}px, 0)`;

    // Continue rAF only while pointer is still interpolating (> 0.05px equivalent)
    if (Math.abs(dx) * 20 > 0.05 || Math.abs(dy) * 20 > 0.05) {
      this.scheduleFrame();
    } else {
      this.currentPx = this.targetPx;
      this.currentPy = this.targetPy;
    }
  }
}
