import { Component, Inject, OnDestroy, OnInit, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { NavigationEnd, Router } from '@angular/router';
import { filter, Subscription } from 'rxjs';
import { I18nService } from '../i18n.service';
import {
  ES_LOCAL_NAV_LINKS,
  LOCAL_LANDINGS,
  LocalLandingContent,
  LocalNavLink
} from './local-landings.data';

@Component({
  selector: 'app-local-landing',
  templateUrl: './local-landing.component.html',
  styleUrl: './local-landing.component.css'
})
export class LocalLandingComponent implements OnInit, OnDestroy {
  content: LocalLandingContent = LOCAL_LANDINGS['es/diseno-web-novelda'];
  relatedLinks: LocalNavLink[] = [];
  private routerSub?: Subscription;

  constructor(
    private router: Router,
    public i18n: I18nService,
    @Inject(PLATFORM_ID) private platformId: object
  ) {
    this.syncContentFromUrl(this.router.url);
  }

  ngOnInit(): void {
    this.syncContentFromUrl(this.router.url);
    if (isPlatformBrowser(this.platformId)) {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
    this.routerSub = this.router.events
      .pipe(filter((event): event is NavigationEnd => event instanceof NavigationEnd))
      .subscribe(() => {
        this.syncContentFromUrl(this.router.url);
      });
  }

  ngOnDestroy(): void {
    this.routerSub?.unsubscribe();
  }

  private syncContentFromUrl(url: string): void {
    const clean = url.split(/[?#]/)[0].toLowerCase().replace(/^\/+|\/+$/g, '');
    const matched = LOCAL_LANDINGS[clean];
    if (matched) {
      this.content = matched;
    }
    if (this.content.lang === 'es') {
      this.relatedLinks = ES_LOCAL_NAV_LINKS.filter((item) => item.key !== this.content.key);
    } else {
      this.relatedLinks = [];
    }
  }
}
