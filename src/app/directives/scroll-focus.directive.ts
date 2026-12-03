import { Directive, ElementRef, Inject, Input, NgZone, OnDestroy, OnInit, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

interface FocusEntry {
  el: HTMLElement;
  minOpacity: number;
}

const activeFocusEntries = new Set<FocusEntry>();
let focusListenerAttached = false;
let focusRafId: number | null = null;

function updateAllScrollFocus(): void {
  focusRafId = null;
  const vh = window.innerHeight || 800;
  // Reading focus band sits slightly above center (46% of viewport height)
  const focusCenter = vh * 0.46;
  const bandHalfHeight = vh * 0.48;

  for (const entry of activeFocusEntries) {
    const rect = entry.el.getBoundingClientRect();

    // Skip far-offscreen elements to keep 60fps
    if (rect.bottom < -160 || rect.top > vh + 160) {
      entry.el.style.opacity = entry.minOpacity.toFixed(2);
      continue;
    }

    // If the element is taller than the focus band and spans across focusCenter, keep full opacity
    if (rect.top <= focusCenter && rect.bottom >= focusCenter) {
      entry.el.style.opacity = '1';
      continue;
    }

    const nearestEdgeDist = rect.top > focusCenter
      ? rect.top - focusCenter
      : focusCenter - rect.bottom;

    const normalized = Math.min(1, Math.max(0, nearestEdgeDist / bandHalfHeight));
    // Smooth ease-out curve so items reach full readability briskly
    const eased = 1 - Math.pow(normalized, 1.35);
    const opacity = entry.minOpacity + (1 - entry.minOpacity) * eased;

    entry.el.style.opacity = opacity.toFixed(3);
  }
}

function scheduleFocusUpdate(): void {
  if (focusRafId === null) {
    focusRafId = window.requestAnimationFrame(updateAllScrollFocus);
  }
}

function ensureFocusListener(): void {
  if (focusListenerAttached) {
    return;
  }
  focusListenerAttached = true;
  window.addEventListener('scroll', scheduleFocusUpdate, { passive: true });
  window.addEventListener('resize', scheduleFocusUpdate, { passive: true });
}

function cleanupFocusListenerIfEmpty(): void {
  if (activeFocusEntries.size > 0 || !focusListenerAttached) {
    return;
  }
  window.removeEventListener('scroll', scheduleFocusUpdate);
  window.removeEventListener('resize', scheduleFocusUpdate);
  if (focusRafId !== null) {
    window.cancelAnimationFrame(focusRafId);
    focusRafId = null;
  }
  focusListenerAttached = false;
}

@Directive({
  selector: '[appScrollFocus]'
})
export class ScrollFocusDirective implements OnInit, OnDestroy {
  @Input('appScrollFocus') minOpacityInput: number | '' = 0.44;

  private entry?: FocusEntry;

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
    const parsedMin = typeof this.minOpacityInput === 'number'
      ? this.minOpacityInput
      : 0.44;

    el.style.willChange = 'opacity';
    el.style.transition = 'opacity 140ms linear';

    this.entry = {
      el,
      minOpacity: Math.min(0.85, Math.max(0.25, parsedMin))
    };

    this.ngZone.runOutsideAngular(() => {
      activeFocusEntries.add(this.entry!);
      ensureFocusListener();
      scheduleFocusUpdate();
    });
  }

  ngOnDestroy(): void {
    if (this.entry) {
      activeFocusEntries.delete(this.entry);
      this.entry.el.style.willChange = '';
      this.entry.el.style.opacity = '';
      this.entry.el.style.transition = '';
      cleanupFocusListenerIfEmpty();
    }
  }
}
