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
import { DOCUMENT, isPlatformBrowser } from '@angular/common';

@Component({
  selector: 'app-parallax-hero',
  templateUrl: './parallax-hero.component.html',
  styleUrl: './parallax-hero.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ParallaxHeroComponent implements AfterViewInit, OnDestroy {
  @Input({ required: true }) imageSrc!: string;
  @Input() imageSrcSet?: string;
  @Input() imageSizes: string = '100vw';
  @Input() imageWidth?: number;
  @Input() imageHeight?: number;
  @Input() imageAlt: string = '';
  @Input() imageObjectPosition: string = 'center';
  @Input() variant: 'default' | 'editorial-portrait' = 'default';
  @Input({ required: true }) title!: string;
  @Input() subtitle: string = '';
  @Input() metaLine: string = '';
  @Input() primaryCtaLabel: string = '';
  @Input() primaryCtaRoute?: string[];
  @Input() primaryCtaFragment?: string;
  @Input() secondaryCtaLabel: string = '';
  @Input() secondaryCtaRoute?: string[];
  @Input() secondaryCtaFragment?: string;

  @ViewChild('heroRoot', { static: true }) heroRoot!: ElementRef<HTMLElement>;
  @ViewChild('bgLayer', { static: true }) bgLayer!: ElementRef<HTMLElement>;
  @ViewChild('orbLayer', { static: true }) orbLayer!: ElementRef<HTMLElement>;
  @ViewChild('contentLayer', { static: true }) contentLayer!: ElementRef<HTMLElement>;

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
    @Inject(DOCUMENT) private document: Document,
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

    const rootEl = this.heroRoot.nativeElement;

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

      this.scheduleFrame();
      this.settleTimer = window.setTimeout(() => this.scheduleFrame(), 150);
    });
  }

  onImageLoad(): void {
    if (!isPlatformBrowser(this.platformId) || this.reducedMotion) {
      return;
    }
    this.ngZone.runOutsideAngular(() => this.scheduleFrame());
  }

  scrollToTarget(sectionId: string): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }
    const target = this.document.getElementById(sectionId);
    if (target) {
      const top = target.getBoundingClientRect().top + window.scrollY - 96;
      window.scrollTo({ top, behavior: 'smooth' });
    }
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
    const rootEl = this.heroRoot.nativeElement;
    const heroH = Math.max(1, rootEl.offsetHeight || window.innerHeight || 800);
    const scrollY = window.scrollY || 0;

    if (scrollY >= heroH * 1.02) {
      rootEl.style.visibility = 'hidden';
      rootEl.style.pointerEvents = 'none';
      this.contentLayer.nativeElement.style.opacity = '0';
      return;
    }

    rootEl.style.visibility = 'visible';
    rootEl.style.pointerEvents = '';

    const heroProgress = Math.max(0, Math.min(1.1, scrollY / heroH));

    const dx = this.targetPx - this.currentPx;
    const dy = this.targetPy - this.currentPy;
    this.currentPx += dx * 0.12;
    this.currentPy += dy * 0.12;

    // 1. Far cinematic backdrop: gentler parallax for editorial-portrait so head framing stays clean
    const isPortrait = this.variant === 'editorial-portrait';
    const bgY = heroProgress * (isPortrait ? 150 : 220) + this.currentPy * (isPortrait ? -6 : -12);
    const bgX = this.currentPx * (isPortrait ? -8 : -16);
    const bgScale = (isPortrait ? 1 : 1.04) + heroProgress * (isPortrait ? 0.10 : 0.16);
    const blurPx = heroProgress * 12;
    this.bgLayer.nativeElement.style.transform =
      `translate3d(${bgX.toFixed(2)}px, ${bgY.toFixed(2)}px, 0) scale(${bgScale.toFixed(4)})`;
    this.bgLayer.nativeElement.style.filter =
      blurPx >= 0.2 ? `blur(${blurPx.toFixed(1)}px)` : 'none';

    // 2. Ambient sapphire/cyan bokeh orbs: opposing upward drift + pointer parallax
    const orbY = -heroProgress * 95 + this.currentPy * 18;
    const orbX = this.currentPx * 24;
    this.orbLayer.nativeElement.style.transform =
      `translate3d(${orbX.toFixed(2)}px, ${orbY.toFixed(2)}px, 0)`;

    // 3. Foreground display typography & CTAs: glides up & dissolves completely under curtain sheet
    const contentY = -heroProgress * 110;
    const contentScale = 1 - heroProgress * 0.05;
    const contentOpacity = Math.max(0, 1 - heroProgress * 1.25);
    this.contentLayer.nativeElement.style.transform =
      `translate3d(0, ${contentY.toFixed(2)}px, 0) scale(${contentScale.toFixed(4)})`;
    this.contentLayer.nativeElement.style.opacity = contentOpacity.toFixed(3);

    if (Math.abs(dx) * 24 > 0.05 || Math.abs(dy) * 24 > 0.05) {
      this.scheduleFrame();
    } else {
      this.currentPx = this.targetPx;
      this.currentPy = this.targetPy;
    }
  }
}
