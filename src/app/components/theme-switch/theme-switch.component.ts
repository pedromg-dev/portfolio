import { Component, ElementRef, Inject, PLATFORM_ID, ViewChild } from '@angular/core';
import { DOCUMENT, isPlatformBrowser } from '@angular/common';

interface ViewTransitionLike {
  ready: Promise<void>;
  finished: Promise<void>;
}

@Component({
  selector: 'app-theme-switch',
  templateUrl: './theme-switch.component.html',
  styleUrl: './theme-switch.component.css'
})
export class ThemeSwitchComponent {
  @ViewChild('themeBtn') themeBtn?: ElementRef<HTMLButtonElement>;

  isAnimating: boolean = false;
  private fallbackTimer?: ReturnType<typeof setTimeout>;

  constructor(
    @Inject(DOCUMENT) private document: Document,
    @Inject(PLATFORM_ID) private platformId: object
  ) {}

  get isDark(): boolean {
    return this.document.documentElement.classList.contains('dark');
  }

  get inputChecked(): boolean {
    return this.isDark;
  }

  switchTheme(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    this.isAnimating = true;
    setTimeout(() => {
      this.isAnimating = false;
    }, 560);

    const root = this.document.documentElement;
    const body = this.document.body;
    const nextIsDark = !this.isDark;

    const applyTheme = () => {
      if (nextIsDark) {
        root.classList.remove('light');
        root.classList.add('dark');
        body.classList.remove('light');
        body.classList.add('dark');
        localStorage['theme'] = 'dark';
      } else {
        root.classList.remove('dark');
        root.classList.add('light');
        body.classList.remove('dark');
        body.classList.add('light');
        localStorage['theme'] = 'light';
      }
    };

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const docWithTransition = this.document as Document & {
      startViewTransition?: (callback: () => void) => ViewTransitionLike;
    };

    if (!prefersReducedMotion && typeof docWithTransition.startViewTransition === 'function') {
      const rect = this.themeBtn?.nativeElement.getBoundingClientRect();
      const x = rect ? rect.left + rect.width / 2 : window.innerWidth / 2;
      const y = rect ? rect.top + rect.height / 2 : window.innerHeight / 2;
      const endRadius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y)
      );

      root.classList.add('theme-view-transition');
      const transition = docWithTransition.startViewTransition(() => applyTheme());

      transition.ready
        .then(() => {
          root.animate(
            {
              clipPath: [
                `circle(0px at ${x}px ${y}px)`,
                `circle(${endRadius}px at ${x}px ${y}px)`
              ]
            },
            {
              duration: 560,
              easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
              pseudoElement: '::view-transition-new(root)'
            }
          );
        })
        .catch(() => {});

      transition.finished
        .catch(() => {})
        .finally(() => {
          root.classList.remove('theme-view-transition');
        });
    } else if (!prefersReducedMotion) {
      if (this.fallbackTimer) {
        clearTimeout(this.fallbackTimer);
      }
      root.classList.add('theme-transitioning');
      applyTheme();
      this.fallbackTimer = setTimeout(() => {
        root.classList.remove('theme-transitioning');
      }, 460);
    } else {
      applyTheme();
    }
  }
}
