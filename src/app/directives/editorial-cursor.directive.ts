import { Directive, ElementRef, Inject, Input, NgZone, OnDestroy, OnInit, PLATFORM_ID } from '@angular/core';
import { DOCUMENT, isPlatformBrowser } from '@angular/common';

interface CursorController {
  badgeEl: HTMLDivElement;
  labelEl: HTMLSpanElement;
  visible: boolean;
  hasPointer: boolean;
  lastX: number;
  lastY: number;
  targetX: number;
  targetY: number;
  currentX: number;
  currentY: number;
  rafId: number | null;
  verifyRafId: number | null;
  activeHost: HTMLElement | null;
  registeredHosts: Map<HTMLElement, () => string>;
  cleanupGlobal: () => void;
}

let controller: CursorController | null = null;
let refCount = 0;

function findRegisteredHost(node: Element | null, hosts: Map<HTMLElement, () => string>): HTMLElement | null {
  let curr: HTMLElement | null = node instanceof HTMLElement ? node : node?.parentElement ?? null;
  while (curr) {
    if (hosts.has(curr)) {
      return curr;
    }
    curr = curr.parentElement;
  }
  return null;
}

function tickCursor(): void {
  if (!controller) {
    return;
  }
  const dx = controller.targetX - controller.currentX;
  const dy = controller.targetY - controller.currentY;
  controller.currentX += dx * 0.28;
  controller.currentY += dy * 0.28;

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

function hideCursor(): void {
  if (!controller) {
    return;
  }
  if (controller.activeHost) {
    controller.activeHost.classList.remove('has-editorial-cursor');
    controller.activeHost = null;
  }
  if (controller.visible || controller.badgeEl.classList.contains('is-visible')) {
    controller.visible = false;
    controller.badgeEl.classList.remove('is-visible');
    startTick();
  }
}

function showCursor(host: HTMLElement, x: number, y: number): void {
  if (!controller) {
    return;
  }
  if (controller.activeHost && controller.activeHost !== host) {
    controller.activeHost.classList.remove('has-editorial-cursor');
  }
  controller.activeHost = host;
  host.classList.add('has-editorial-cursor');

  const label = controller.registeredHosts.get(host)?.() || 'VER';
  if (controller.labelEl.textContent !== label) {
    controller.labelEl.textContent = label;
  }

  controller.targetX = x;
  controller.targetY = y;
  if (!controller.visible) {
    controller.currentX = x;
    controller.currentY = y;
  }
  controller.visible = true;
  controller.badgeEl.classList.add('is-visible');
  startTick();
}

function verifyActiveHost(doc: Document): void {
  if (!controller || !controller.activeHost || !controller.hasPointer) {
    return;
  }
  const { lastX, lastY, activeHost, registeredHosts } = controller;
  if (lastX < 0 || lastY < 0 || lastX >= window.innerWidth || lastY >= window.innerHeight) {
    hideCursor();
    return;
  }
  const topEl = doc.elementFromPoint(lastX, lastY);
  const hitHost = findRegisteredHost(topEl, registeredHosts);
  if (!hitHost || hitHost !== activeHost) {
    if (hitHost) {
      showCursor(hitHost, lastX, lastY);
    } else {
      hideCursor();
    }
  }
}

function ensureController(doc: Document, ngZone: NgZone): CursorController {
  if (controller) {
    return controller;
  }

  const badgeEl = doc.createElement('div');
  badgeEl.className = 'editorial-cursor-badge';
  badgeEl.setAttribute('aria-hidden', 'true');

  const labelEl = doc.createElement('span');
  badgeEl.appendChild(labelEl);
  doc.body.appendChild(badgeEl);

  const registeredHosts = new Map<HTMLElement, () => string>();

  const onPointerMove = (e: PointerEvent) => {
    if (!controller) {
      return;
    }
    if (e.pointerType !== 'mouse') {
      controller.hasPointer = false;
      hideCursor();
      return;
    }
    controller.lastX = e.clientX;
    controller.lastY = e.clientY;
    controller.hasPointer = true;

    const topEl = doc.elementFromPoint(e.clientX, e.clientY);
    const host = findRegisteredHost(topEl, registeredHosts);
    if (host) {
      showCursor(host, e.clientX, e.clientY);
    } else {
      hideCursor();
    }
  };

  const scheduleVerify = () => {
    if (!controller || !controller.activeHost || controller.verifyRafId !== null) {
      return;
    }
    controller.verifyRafId = window.requestAnimationFrame(() => {
      if (controller) {
        controller.verifyRafId = null;
        verifyActiveHost(doc);
      }
    });
  };

  const onHideEvent = () => {
    hideCursor();
  };

  const onVisibilityChange = () => {
    if (doc.hidden) {
      hideCursor();
    }
  };

  ngZone.runOutsideAngular(() => {
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('scroll', scheduleVerify, { passive: true, capture: true });
    window.addEventListener('wheel', scheduleVerify, { passive: true });
    window.addEventListener('resize', scheduleVerify, { passive: true });
    window.addEventListener('click', onHideEvent, { capture: true });
    window.addEventListener('blur', onHideEvent);
    doc.addEventListener('mouseleave', onHideEvent);
    doc.addEventListener('visibilitychange', onVisibilityChange);
  });

  const cleanupGlobal = () => {
    window.removeEventListener('pointermove', onPointerMove);
    window.removeEventListener('scroll', scheduleVerify, { capture: true });
    window.removeEventListener('wheel', scheduleVerify);
    window.removeEventListener('resize', scheduleVerify);
    window.removeEventListener('click', onHideEvent, { capture: true });
    window.removeEventListener('blur', onHideEvent);
    doc.removeEventListener('mouseleave', onHideEvent);
    doc.removeEventListener('visibilitychange', onVisibilityChange);
  };

  controller = {
    badgeEl,
    labelEl,
    visible: false,
    hasPointer: false,
    lastX: -200,
    lastY: -200,
    targetX: -200,
    targetY: -200,
    currentX: -200,
    currentY: -200,
    rafId: null,
    verifyRafId: null,
    activeHost: null,
    registeredHosts,
    cleanupGlobal
  };

  return controller;
}

function destroyControllerIfUnused(): void {
  if (refCount > 0 || !controller) {
    return;
  }
  controller.cleanupGlobal();
  if (controller.rafId !== null) {
    window.cancelAnimationFrame(controller.rafId);
  }
  if (controller.verifyRafId !== null) {
    window.cancelAnimationFrame(controller.verifyRafId);
  }
  if (controller.activeHost) {
    controller.activeHost.classList.remove('has-editorial-cursor');
  }
  controller.badgeEl.remove();
  controller = null;
}

@Directive({
  selector: '[appEditorialCursor]'
})
export class EditorialCursorDirective implements OnInit, OnDestroy {
  @Input('appEditorialCursor') label: string = 'VER';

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
    const ctrl = ensureController(this.document, this.ngZone);
    ctrl.registeredHosts.set(this.elRef.nativeElement, () => this.label || 'VER');
  }

  ngOnDestroy(): void {
    if (!this.enabled) {
      return;
    }
    const el = this.elRef.nativeElement;
    el.classList.remove('has-editorial-cursor');
    if (controller) {
      controller.registeredHosts.delete(el);
      if (controller.activeHost === el) {
        hideCursor();
      }
    }
    refCount = Math.max(0, refCount - 1);
    destroyControllerIfUnused();
  }
}
