import { ChangeDetectorRef, Component, HostListener, Inject, NgZone, OnDestroy, OnInit, PLATFORM_ID } from '@angular/core';
import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { NavigationEnd, Router } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { filter, Subscription } from 'rxjs';
import { I18nService } from '../i18n.service';
import { SeoService } from '../seo.service';

export type ActiveArea = 'hub' | 'portfolio' | 'services' | 'local' | 'legal';

const PORTFOLIO_SECTIONS = ['about-me', 'skills', 'work-experience', 'projects', 'contact'];
const SERVICES_SECTIONS = ['trabajos', 'servicios-beneficios', 'solicitud', 'proceso', 'faq'];
const LOCAL_SECTIONS = ['sectores', 'servicios-locales', 'casos-reales', 'cercania', 'faq-local'];

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.css']
})
export class SidebarComponent implements OnInit, OnDestroy {
  isOpen: boolean = false;
  isCompactMenuOpen: boolean = false;
  isScrolled: boolean = false;
  activeArea: ActiveArea = 'hub';
  activeSection: string = '';

  private cleanupScroll?: () => void;
  private routerSub?: Subscription;
  private scrollSpyLockUntil: number = 0;

  constructor(
    public translate: TranslateService,
    public i18n: I18nService,
    private seo: SeoService,
    private router: Router,
    @Inject(DOCUMENT) private document: Document,
    @Inject(PLATFORM_ID) private platformId: object,
    private ngZone: NgZone,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.syncActiveArea();
    this.routerSub = this.router.events
      .pipe(filter((event): event is NavigationEnd => event instanceof NavigationEnd))
      .subscribe(() => {
        this.isOpen = false;
        this.isCompactMenuOpen = false;
        this.activeSection = '';
        this.syncActiveArea();
        this.cdr.markForCheck();
        if (isPlatformBrowser(this.platformId)) {
          setTimeout(() => this.updateActiveSectionFromScroll(), 80);
        }
      });

    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    this.isScrolled = window.scrollY > 64;
    this.updateActiveSectionFromScroll();

    this.ngZone.runOutsideAngular(() => {
      let ticking = false;
      const onScroll = () => {
        if (!ticking) {
          window.requestAnimationFrame(() => {
            const nextScrolled = this.isScrolled ? window.scrollY > 36 : window.scrollY > 72;
            const prevSection = this.activeSection;

            if (Date.now() >= this.scrollSpyLockUntil) {
              this.computeActiveSection();
            }

            if (this.isScrolled !== nextScrolled || prevSection !== this.activeSection) {
              this.isScrolled = nextScrolled;
              if (!nextScrolled && this.isCompactMenuOpen) {
                this.isCompactMenuOpen = false;
              }
              this.cdr.detectChanges();
            }
            ticking = false;
          });
          ticking = true;
        }
      };

      window.addEventListener('scroll', onScroll, { passive: true });
      this.cleanupScroll = () => window.removeEventListener('scroll', onScroll);
    });
  }

  ngOnDestroy(): void {
    this.cleanupScroll?.();
    this.routerSub?.unsubscribe();
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (this.isCompactMenuOpen || this.isOpen) {
      this.isCompactMenuOpen = false;
      this.isOpen = false;
    }
  }

  toggleMenu(): void {
    this.isOpen = !this.isOpen;
  }

  toggleCompactMenu(): void {
    this.isCompactMenuOpen = !this.isCompactMenuOpen;
  }

  closeMenu(): void {
    this.isOpen = false;
    this.isCompactMenuOpen = false;
  }

  scrollToSection(sectionId: string): void {
    this.isOpen = false;
    this.isCompactMenuOpen = false;
    this.activeSection = sectionId;
    this.scrollSpyLockUntil = Date.now() + 700;

    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    const element = this.document.getElementById(sectionId);
    if (element) {
      const offset =
        this.activeArea === 'portfolio' || this.activeArea === 'services' || this.activeArea === 'local'
          ? 112
          : 80;
      const top = element.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  }

  private getSectionIdsForArea(): string[] {
    if (this.activeArea === 'portfolio') {
      return PORTFOLIO_SECTIONS;
    }
    if (this.activeArea === 'services') {
      return SERVICES_SECTIONS;
    }
    if (this.activeArea === 'local') {
      return LOCAL_SECTIONS;
    }
    return [];
  }

  private updateActiveSectionFromScroll(): void {
    const prev = this.activeSection;
    this.computeActiveSection();
    if (prev !== this.activeSection) {
      this.cdr.detectChanges();
    }
  }

  private computeActiveSection(): void {
    const ids = this.getSectionIdsForArea();
    if (ids.length === 0) {
      this.activeSection = '';
      return;
    }

    // If scrolled to the very bottom of the document, highlight the last section
    const docEl = this.document.documentElement;
    if (window.innerHeight + window.scrollY >= docEl.scrollHeight - 40) {
      this.activeSection = ids[ids.length - 1];
      return;
    }

    const threshold = 165;
    let current = '';

    for (const id of ids) {
      const el = this.document.getElementById(id);
      if (!el) {
        continue;
      }
      const rect = el.getBoundingClientRect();
      if (rect.top <= threshold) {
        current = id;
      }
    }

    this.activeSection = current;
  }

  private syncActiveArea(): void {
    const kind = this.seo.resolvePageKind(this.router.url);
    if (kind === 'portfolio') {
      this.activeArea = 'portfolio';
    } else if (kind === 'services') {
      this.activeArea = 'services';
    } else if (kind === 'local-landing') {
      this.activeArea = 'local';
    } else if (kind === 'hub') {
      this.activeArea = 'hub';
    } else {
      this.activeArea = 'legal';
    }
  }
}
