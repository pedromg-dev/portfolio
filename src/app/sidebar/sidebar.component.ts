import { ChangeDetectorRef, Component, Inject, NgZone, OnDestroy, OnInit, PLATFORM_ID } from '@angular/core';
import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { NavigationEnd, Router } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { filter, Subscription } from 'rxjs';
import { I18nService } from '../i18n.service';
import { SeoService } from '../seo.service';

export type ActiveArea = 'hub' | 'portfolio' | 'services' | 'legal';

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.css']
})
export class SidebarComponent implements OnInit, OnDestroy {
  isOpen: boolean = false;
  isScrolled: boolean = false;
  activeArea: ActiveArea = 'hub';
  private cleanupScroll?: () => void;
  private routerSub?: Subscription;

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
        this.syncActiveArea();
        this.cdr.markForCheck();
      });

    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    this.isScrolled = window.scrollY > 30;

    this.ngZone.runOutsideAngular(() => {
      let ticking = false;
      const onScroll = () => {
        if (!ticking) {
          window.requestAnimationFrame(() => {
            const nextScrolled = this.isScrolled ? window.scrollY > 16 : window.scrollY > 36;
            if (this.isScrolled !== nextScrolled) {
              this.isScrolled = nextScrolled;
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

  toggleMenu(): void {
    this.isOpen = !this.isOpen;
  }

  closeMenu(): void {
    this.isOpen = false;
  }

  scrollToSection(sectionId: string): void {
    this.isOpen = false;
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }
    const element = this.document.getElementById(sectionId);
    if (element) {
      const offset = this.activeArea === 'portfolio' || this.activeArea === 'services' ? 112 : 80;
      const top = element.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  }

  private syncActiveArea(): void {
    const kind = this.seo.resolvePageKind(this.router.url);
    if (kind === 'portfolio') {
      this.activeArea = 'portfolio';
    } else if (kind === 'services') {
      this.activeArea = 'services';
    } else if (kind === 'hub') {
      this.activeArea = 'hub';
    } else {
      this.activeArea = 'legal';
    }
  }
}
