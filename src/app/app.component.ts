import { Component, ElementRef, Inject, NgZone, OnDestroy, OnInit, PLATFORM_ID, ViewChild } from '@angular/core';
import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { I18nService } from './i18n.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent implements OnInit, OnDestroy {
  title = 'portfolio';
  private isBrowser: boolean;
  private cleanupProgress?: () => void;

  @ViewChild('scrollProgress', { static: true }) scrollProgress?: ElementRef<HTMLElement>;

  constructor(
    private i18n: I18nService,
    private ngZone: NgZone,
    @Inject(DOCUMENT) private document: Document,
    @Inject(PLATFORM_ID) platformId: object
  ) {
    this.isBrowser = isPlatformBrowser(platformId);
    this.i18n.init();

    if (this.isBrowser) {
      const prefersDark = localStorage['theme'] !== 'light';
      const root = this.document.documentElement;
      const body = this.document.body;
      root.classList.remove(prefersDark ? 'light' : 'dark');
      root.classList.add(prefersDark ? 'dark' : 'light');
      body.classList.remove(prefersDark ? 'light' : 'dark');
      body.classList.add(prefersDark ? 'dark' : 'light');
    }
  }

  async ngOnInit(): Promise<void> {
    if (!this.isBrowser) {
      return;
    }

    this.ngZone.runOutsideAngular(() => {
      let rafId: number | null = null;
      const updateBar = () => {
        rafId = null;
        const bar = this.scrollProgress?.nativeElement;
        if (!bar) {
          return;
        }
        const docEl = this.document.documentElement;
        const maxScroll = Math.max(1, docEl.scrollHeight - window.innerHeight);
        const progress = Math.max(0, Math.min(1, window.scrollY / maxScroll));
        bar.style.transform = `scaleX(${progress.toFixed(4)})`;
      };

      const scheduleBar = () => {
        if (rafId === null) {
          rafId = window.requestAnimationFrame(updateBar);
        }
      };

      window.addEventListener('scroll', scheduleBar, { passive: true });
      window.addEventListener('resize', scheduleBar, { passive: true });
      scheduleBar();

      this.cleanupProgress = () => {
        window.removeEventListener('scroll', scheduleBar);
        window.removeEventListener('resize', scheduleBar);
        if (rafId !== null) {
          window.cancelAnimationFrame(rafId);
        }
      };
    });

    const [aosModule, flowbite] = await Promise.all([import('aos'), import('flowbite')]);
    const AOS = (aosModule as any).default ?? aosModule;

    // Run AOS and Flowbite listeners outside NgZone so they don't capture scroll gestures
    // or trigger Angular Change Detection ticks on every scroll frame.
    this.ngZone.runOutsideAngular(() => {
      AOS.init({
        once: true,
        duration: 400,
        easing: 'ease-out-cubic',
        throttleDelay: 99,
        offset: 60,
        disableMutationObserver: true
      });
      AOS.refresh();
      flowbite.initFlowbite();
    });
  }

  ngOnDestroy(): void {
    this.cleanupProgress?.();
  }
}
