import { Directive, ElementRef, Inject, Input, NgZone, OnDestroy, OnInit, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

interface ParallaxEntry {
  el: HTMLElement;
  speed: number;
  maxOffset: number;
  scale: number;
  zoom: number;
  driftX: number;
  desktopOnly: boolean;
}

const activeEntries = new Set<ParallaxEntry>();
let listenerAttached = false;
let rafId: number | null = null;

function updateAllParallax(): void {
  rafId = null;
  const vh = window.innerHeight || 800;
  const isDesktop = window.innerWidth >= 1024;

  for (const entry of activeEntries) {
    if (entry.desktopOnly && !isDesktop) {
      entry.el.style.transform = entry.scale !== 1 ? `scale(${entry.scale})` : '';
      continue;
    }

    const rect = entry.el.getBoundingClientRect();
    if (rect.bottom < -120 || rect.top > vh + 120) {
      continue;
    }

    const elementCenter = rect.top + rect.height * 0.5;
    const viewportCenter = vh * 0.5;
    const progress = Math.max(-1, Math.min(1, (elementCenter - viewportCenter) / vh));
    const baseH = entry.el.parentElement?.clientHeight || entry.el.offsetHeight || rect.height;
    const rawOffset = -progress * entry.speed * Math.max(baseH, vh * 0.55);

    const currentScale = entry.scale + (entry.zoom ? (1 - Math.abs(progress)) * entry.zoom : 0);
    let maxAllowedY = entry.maxOffset;
    if (currentScale > 1) {
      const safeOverscan = Math.max(12, ((currentScale - 1) * baseH) * 0.46);
      maxAllowedY = Math.min(entry.maxOffset, safeOverscan);
    }

    const clampedY = Math.max(-maxAllowedY, Math.min(maxAllowedY, rawOffset));
    const tx = entry.driftX ? progress * entry.driftX : 0;

    entry.el.style.transform =
      currentScale !== 1
        ? `translate3d(${tx.toFixed(2)}px, ${clampedY.toFixed(2)}px, 0) scale(${currentScale.toFixed(4)})`
        : `translate3d(${tx.toFixed(2)}px, ${clampedY.toFixed(2)}px, 0)`;
  }
}

function scheduleUpdate(): void {
  if (rafId === null) {
    rafId = window.requestAnimationFrame(updateAllParallax);
  }
}

function ensureGlobalListener(): void {
  if (listenerAttached) {
    return;
  }
  listenerAttached = true;
  window.addEventListener('scroll', scheduleUpdate, { passive: true });
  window.addEventListener('resize', scheduleUpdate, { passive: true });
}

function cleanupGlobalListenerIfEmpty(): void {
  if (activeEntries.size > 0 || !listenerAttached) {
    return;
  }
  window.removeEventListener('scroll', scheduleUpdate);
  window.removeEventListener('resize', scheduleUpdate);
  if (rafId !== null) {
    window.cancelAnimationFrame(rafId);
    rafId = null;
  }
  listenerAttached = false;
}

@Directive({
  selector: '[appParallax]'
})
export class ParallaxDirective implements OnInit, OnDestroy {
  @Input('appParallax') speed: number = 0.28;
  @Input() parallaxMax: number = 120;
  @Input() parallaxScale: number = 1;
  @Input() parallaxZoom: number = 0;
  @Input() parallaxX: number = 0;
  @Input() parallaxDesktopOnly: boolean = false;

  private entry?: ParallaxEntry;
  private settleTimer?: number;

  constructor(
    private elRef: ElementRef<HTMLElement>,
    private ngZone: NgZone,
    @Inject(PLATFORM_ID) private platformId: object
  ) {}

  ngOnInit(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const el = this.elRef.nativeElement;
    el.style.willChange = 'transform';

    const parsedSpeed = Number(this.speed);
    const parsedMax = Number(this.parallaxMax);
    const parsedScale = Number(this.parallaxScale);
    const parsedZoom = Number(this.parallaxZoom);
    const parsedX = Number(this.parallaxX);

    this.entry = {
      el,
      speed: Number.isFinite(parsedSpeed) ? parsedSpeed : 0.28,
      maxOffset: Number.isFinite(parsedMax) && parsedMax > 0 ? parsedMax : 120,
      scale: Number.isFinite(parsedScale) && parsedScale > 0 ? parsedScale : 1,
      zoom: Number.isFinite(parsedZoom) ? parsedZoom : 0,
      driftX: Number.isFinite(parsedX) ? parsedX : 0,
      desktopOnly: Boolean(this.parallaxDesktopOnly)
    };

    this.ngZone.runOutsideAngular(() => {
      activeEntries.add(this.entry!);
      ensureGlobalListener();
      scheduleUpdate();
      this.settleTimer = window.setTimeout(() => scheduleUpdate(), 150);
    });
  }

  ngOnDestroy(): void {
    if (this.settleTimer !== undefined) {
      window.clearTimeout(this.settleTimer);
    }
    if (this.entry) {
      activeEntries.delete(this.entry);
      this.entry.el.style.willChange = '';
      this.entry.el.style.transform = '';
      cleanupGlobalListenerIfEmpty();
    }
  }
}
