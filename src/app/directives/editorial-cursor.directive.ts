import { Directive, ElementRef, Inject, Input, NgZone, OnDestroy, OnInit, PLATFORM_ID } from '@angular/core';
import { DOCUMENT, isPlatformBrowser } from '@angular/common';

interface CursorController {
  badgeEl: HTMLDivElement;
  labelEl: HTMLSpanElement;
  visible: boolean;
  targetX: number;
  targetY: number;
  currentX: number;
  currentY: number;
  rafId: number | null;
  activeHost: HTMLElement | null;
}

let controller: CursorController | null = null;
let refCount = 0;

function ensureController(doc: Document): CursorController {
  if (controller) {
    return controller;
  }

  const badgeEl = doc.createElement('div');
  badgeEl.className = 'editorial-cursor-badge';
  badgeEl.setAttribute('aria-hidden', 'true');

  const labelEl = doc.createElement('span');
  badgeEl.appendChild(labelEl);
  doc.body.appendChild(badgeEl);

  controller = {
    badgeEl,
    labelEl,
    visible: false,
    targetX: -200,
    targetY: -200,
    currentX: -200,
    currentY: -200,
    rafId: null,
    activeHost: null
  };

  return controller;
}

function tickCursor(): void {
  if (!controller) {
    return;
  }
  const dx = controller.targetX - controller.currentX;
  const dy = controller.targetY - controller.currentY;
  controller.currentX += dx * 0.24;
  controller.currentY += dy * 0.24;

  controller.badgeEl.style.transform = `translate3d(${controller.currentX.toFixed(1)}px, ${controller.currentY.toFixed(1)}px, 0) translate(-50%, -50%) scale(${controller.visible ? 1 : 0.86})`;

  if (controller.visible || Math.abs(dx) > 0.2 || Math.abs(dy) > 0.2) {
    controller.rafId = window.requestAnimationFrame(tickCursor);
  } else {
    controller.rafId = null;
  }
}

function startTick(): void {
  if (controller && controller.rafId === null) {
    controller.rafId = window.requestAnimationFrame(tickCursor);
  }
}

function destroyControllerIfUnused(): void {
  if (refCount > 0 || !controller) {
    return;
  }
  if (controller.rafId !== null) {
    window.cancelAnimationFrame(controller.rafId);
  }
  controller.badgeEl.remove();
  controller = null;
}

@Directive({
  selector: '[appEditorialCursor]'
})
export class EditorialCursorDirective implements OnInit, OnDestroy {
  @Input('appEditorialCursor') label: string = 'VER ↗';

  private cleanupFns: Array<() => void> = [];
  private enabled = false;

  constructor(
    private elRef: ElementRef<HTMLElement>,
    private ngZone: NgZone,
    @Inject(DOCUMENT) private document: Document,
    @Inject(PLATFORM_ID) private platformId: object
  ) {}

  ngOnInit(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    const canUseCustomCursor =
      window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!canUseCustomCursor) {
      return;
    }

    this.enabled = true;
    refCount++;
    const ctrl = ensureController(this.document);
    const el = this.elRef.nativeElement;
    el.classList.add('has-editorial-cursor');

    this.ngZone.runOutsideAngular(() => {
      const onEnter = (e: MouseEvent) => {
        ctrl.activeHost = el;
        ctrl.labelEl.textContent = this.label || 'VER ↗';
        ctrl.targetX = e.clientX;
        ctrl.targetY = e.clientY;
        if (!ctrl.visible) {
          ctrl.currentX = e.clientX;
          ctrl.currentY = e.clientY;
        }
        ctrl.visible = true;
        ctrl.badgeEl.classList.add('is-visible');
        startTick();
      };

      const onMove = (e: MouseEvent) => {
        if (ctrl.activeHost !== el) {
          return;
        }
        ctrl.targetX = e.clientX;
        ctrl.targetY = e.clientY;
        startTick();
      };

      const onLeave = () => {
        if (ctrl.activeHost === el) {
          ctrl.activeHost = null;
          ctrl.visible = false;
          ctrl.badgeEl.classList.remove('is-visible');
          startTick();
        }
      };

      el.addEventListener('mouseenter', onEnter);
      el.addEventListener('mousemove', onMove, { passive: true });
      el.addEventListener('mouseleave', onLeave);

      this.cleanupFns.push(
        () => el.removeEventListener('mouseenter', onEnter),
        () => el.removeEventListener('mousemove', onMove),
        () => el.removeEventListener('mouseleave', onLeave)
      );
    });
  }

  ngOnDestroy(): void {
    if (!this.enabled) {
      return;
    }
    const el = this.elRef.nativeElement;
    el.classList.remove('has-editorial-cursor');
    if (controller && controller.activeHost === el) {
      controller.activeHost = null;
      controller.visible = false;
      controller.badgeEl.classList.remove('is-visible');
    }
    for (const fn of this.cleanupFns) {
      fn();
    }
    this.cleanupFns = [];
    refCount = Math.max(0, refCount - 1);
    destroyControllerIfUnused();
  }
}
