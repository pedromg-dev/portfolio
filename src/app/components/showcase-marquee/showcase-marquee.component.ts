import {
  AfterViewInit,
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
import { TranslateService } from '@ngx-translate/core';
import { LightboxItem, LightboxService } from '../../services/lightbox.service';

export interface ShowcaseSlide {
  id: string;
  projectKey: string;
  captionKey: string;
  badgeKey: string;
  tags: string[];
  url: string;
  displayUrl: string;
  desktopSrc: string;
  mobileSrc: string;
  alt: string;
}

@Component({
  selector: 'app-showcase-marquee',
  templateUrl: './showcase-marquee.component.html',
  styleUrls: ['./showcase-marquee.component.css']
})
export class ShowcaseMarqueeComponent implements AfterViewInit, OnDestroy {
  @Input() items: ShowcaseSlide[] = [];
  @Input() speedPxPerSec: number = 42;

  @ViewChild('viewport') viewportRef?: ElementRef<HTMLDivElement>;
  @ViewChild('track') trackRef?: ElementRef<HTMLDivElement>;
  @ViewChild('firstGroup') firstGroupRef?: ElementRef<HTMLDivElement>;

  readonly repeatGroups = [0, 1, 2, 3];
  isDragging = false;
  reducedMotion = false;

  private rafId: number | null = null;
  private lastTs = 0;
  private offset = 0;
  private groupWidth = 0;
  private isHovered = false;
  private dragStartX = 0;
  private dragStartOffset = 0;
  private didDrag = false;
  private cleanupFns: Array<() => void> = [];

  constructor(
    private ngZone: NgZone,
    private lightbox: LightboxService,
    private translate: TranslateService,
    @Inject(PLATFORM_ID) private platformId: object
  ) {}

  ngAfterViewInit(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    this.reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (this.reducedMotion) {
      return;
    }

    this.ngZone.runOutsideAngular(() => {
      this.measure();

      const onResize = () => this.measure();
      window.addEventListener('resize', onResize, { passive: true });
      this.cleanupFns.push(() => window.removeEventListener('resize', onResize));

      const tick = (ts: number) => {
        if (!this.lastTs) {
          this.lastTs = ts;
        }
        const dt = Math.min(0.05, (ts - this.lastTs) / 1000);
        this.lastTs = ts;

        if (!this.groupWidth) {
          this.measure();
        }

        if (!this.isDragging && !this.isHovered && this.groupWidth > 0) {
          this.offset -= this.speedPxPerSec * dt;
          this.wrapOffset();
          this.applyTransform();
        }

        this.rafId = window.requestAnimationFrame(tick);
      };

      this.rafId = window.requestAnimationFrame(tick);
    });
  }

  ngOnDestroy(): void {
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    this.cleanupFns.forEach((fn) => fn());
    this.cleanupFns = [];
  }

  onMouseEnter(): void {
    this.isHovered = true;
  }

  onMouseLeave(): void {
    this.isHovered = false;
    if (this.isDragging) {
      this.isDragging = false;
    }
  }

  onPointerDown(event: PointerEvent): void {
    if (this.reducedMotion || event.button !== 0) {
      return;
    }
    const target = event.target as HTMLElement | null;
    if (target?.closest('a')) {
      return;
    }
    this.isDragging = true;
    this.didDrag = false;
    this.dragStartX = event.clientX;
    this.dragStartOffset = this.offset;
    (event.currentTarget as HTMLElement)?.setPointerCapture?.(event.pointerId);
  }

  onPointerMove(event: PointerEvent): void {
    if (!this.isDragging) {
      return;
    }
    const delta = event.clientX - this.dragStartX;
    if (Math.abs(delta) > 6) {
      this.didDrag = true;
    }
    this.offset = this.dragStartOffset + delta;
    this.wrapOffset();
    this.applyTransform();
  }

  onPointerUp(event: PointerEvent): void {
    if (!this.isDragging) {
      return;
    }
    this.isDragging = false;
    (event.currentTarget as HTMLElement)?.releasePointerCapture?.(event.pointerId);
  }

  openLightbox(index: number): void {
    if (this.didDrag) {
      this.didDrag = false;
      return;
    }
    const items: LightboxItem[] = this.items.map((slide) => ({
      src: slide.desktopSrc,
      mobileSrc: slide.mobileSrc,
      alt: slide.alt,
      title: this.translate.instant(slide.projectKey),
      subtitle: this.translate.instant(slide.captionKey),
      href: slide.url,
      hrefLabel: this.translate.instant('VisitWebsite')
    }));
    this.lightbox.open(items, index);
  }

  private measure(): void {
    const groupEl = this.firstGroupRef?.nativeElement;
    if (groupEl) {
      const rect = groupEl.getBoundingClientRect();
      if (rect.width > 0) {
        this.groupWidth = rect.width;
      }
    }
  }

  private wrapOffset(): void {
    if (this.groupWidth <= 0) {
      return;
    }
    while (this.offset <= -this.groupWidth) {
      this.offset += this.groupWidth;
    }
    while (this.offset > 0) {
      this.offset -= this.groupWidth;
    }
  }

  private applyTransform(): void {
    const track = this.trackRef?.nativeElement;
    if (track) {
      track.style.transform = `translate3d(${this.offset.toFixed(2)}px, 0, 0)`;
    }
  }
}
