import { Component, Inject, OnInit, PLATFORM_ID } from '@angular/core';
import { Router } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { isPlatformBrowser } from '@angular/common';
import { I18nService } from '../i18n.service';
import { SeoService } from '../seo.service';

export type LegalTab = 'legal' | 'privacy' | 'cookies';

@Component({
  selector: 'app-legal',
  templateUrl: './legal.component.html',
  styleUrl: './legal.component.css'
})
export class LegalComponent implements OnInit {
  activeTab: LegalTab = 'privacy';

  constructor(
    private router: Router,
    public translate: TranslateService,
    public i18n: I18nService,
    private seo: SeoService,
    @Inject(PLATFORM_ID) private platformId: object
  ) {}

  ngOnInit(): void {
    const url = this.router.url;
    if (url.includes('aviso-legal') || url.includes('legal-notice')) {
      this.activeTab = 'legal';
    } else if (url.includes('cookies')) {
      this.activeTab = 'cookies';
    } else {
      this.activeTab = 'privacy';
    }

    if (isPlatformBrowser(this.platformId)) {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }

  setTab(tab: LegalTab): void {
    this.activeTab = tab;
    const route = this.i18n.legalRoute(tab);

    this.router.navigate(route, { replaceUrl: true }).then(() => {
      this.seo.applyForRoute(this.i18n.currentLang, this.router.url);
    });
    if (isPlatformBrowser(this.platformId)) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  goBackToHome(): void {
    this.router.navigate(this.i18n.hubRoute).then(() => {
      if (isPlatformBrowser(this.platformId)) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });
  }

  openCookieBanner(): void {
    if (isPlatformBrowser(this.platformId)) {
      window.dispatchEvent(new Event('openCookieBanner'));
    }
  }
}
