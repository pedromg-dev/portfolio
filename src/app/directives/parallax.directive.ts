import { Directive, ElementRef, Inject, Input, NgZone, OnDestroy, OnInit, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

interface ParallaxEntry {
  el: HTMLElement;
  speed: number;
  maxOffset: number;
  scale: number;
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
    const progress = (elementCenter - viewportCenter) / vh; // -1..1
    const rawOffset = progress * entry.speed * 180;
    const clamped = Math.max(-entry.maxOffset, Math.min(entry.maxOffset, rawOffset));

    entry.el.style.transform =
      entry.scale !== 1
        ? `translate3d(0, ${clamped.toFixed(2)}px, 0) scale(${entry.scale})`
        : `translate3d(0, ${clamped.toFixed(2)}px, 0)`;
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
  @Input('appParallax') speed: number = 0.14;
  @Input() parallaxMax: number = 34;
  @Input() parallaxScale: number = 1;
  @Input() parallaxDesktopOnly: boolean = false;

  private entry?: ParallaxEntry;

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

    this.entry = {
      el,
      speed: Number(this.speed) || 0.14,
      maxOffset: Number(this.parallaxMax) || 34,
      scale: Number(this.parallaxScale) || 1,
      desktopOnly: Boolean(this.parallaxDesktopOnly)
    };

    this.ngZone.runOutsideAngular(() => {
      activeEntries.add(this.entry!);
      ensureGlobalListener();
      scheduleUpdate();
    });
  }

  ngOnDestroy(): void {
    if (this.entry) {
      activeEntries.delete(this.entry);
      this.entry.el.style.willChange = '';
      this.entry.el.style.transform = '';
      cleanupGlobalListenerIfEmpty();
    }
  }
}
