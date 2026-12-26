import { Injectable } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { filter } from 'rxjs';
import { SeoService } from './seo.service';

export const SUPPORTED_LANGS = ['es', 'en'] as const;
export type Lang = (typeof SUPPORTED_LANGS)[number];
export const SITE_URL = 'https://www.pedromg.dev';

export function isLang(value: string | null | undefined): value is Lang {
  return value === 'es' || value === 'en';
}

export function detectLang(): Lang {
  if (typeof window === 'undefined') {
    return 'es';
  }
  if (typeof localStorage !== 'undefined') {
    const saved = localStorage.getItem('lang');
    if (isLang(saved)) {
      return saved;
    }
  }
  return 'es';
}

export function getServicesSlug(lang: Lang): string {
  return lang === 'es' ? 'solicitar-web' : 'request-website';
}

export function getLegalSlug(page: 'legal' | 'privacy' | 'cookies', lang: Lang): string {
  if (page === 'legal') {
    return lang === 'es' ? 'aviso-legal' : 'legal-notice';
  }
  if (page === 'privacy') {
    return lang === 'es' ? 'privacidad' : 'privacy-policy';
  }
  return lang === 'es' ? 'cookies' : 'cookies-policy';
}

const SLUG_TRANSLATIONS: Record<string, { es: string; en: string }> = {
  'portfolio': { es: 'portfolio', en: 'portfolio' },
  'solicitar-web': { es: 'solicitar-web', en: 'request-website' },
  'request-website': { es: 'solicitar-web', en: 'request-website' },
  'custom-websites': { es: 'solicitar-web', en: 'request-website' },
  'diseno-web-novelda': { es: 'diseno-web-novelda', en: 'request-website' },
  'diseno-web-alicante': { es: 'diseno-web-alicante', en: 'web-design-alicante' },
  'web-design-alicante': { es: 'diseno-web-alicante', en: 'web-design-alicante' },
  'diseno-web-elda-petrer': { es: 'diseno-web-elda-petrer', en: 'request-website' },
  'diseno-web-villena': { es: 'diseno-web-villena', en: 'request-website' },
  'diseno-web-aspe-monforte': { es: 'diseno-web-aspe-monforte', en: 'request-website' },
  'aviso-legal': { es: 'aviso-legal', en: 'legal-notice' },
  'legal-notice': { es: 'aviso-legal', en: 'legal-notice' },
  'privacidad': { es: 'privacidad', en: 'privacy-policy' },
  'privacy-policy': { es: 'privacidad', en: 'privacy-policy' },
  'cookies': { es: 'cookies', en: 'cookies-policy' },
  'cookies-policy': { es: 'cookies', en: 'cookies-policy' }
};

@Injectable({
  providedIn: 'root'
})
export class I18nService {
  constructor(
    private router: Router,
    private translate: TranslateService,
    private seo: SeoService
  ) {}

  init(): void {
    this.translate.addLangs([...SUPPORTED_LANGS]);
    this.translate.setDefaultLang('es');

    this.applyFromUrl();
    this.router.events
      .pipe(filter((event): event is NavigationEnd => event instanceof NavigationEnd))
      .subscribe(() => this.applyFromUrl());
  }

  get currentLang(): Lang {
    const fromUrl = this.langFromUrl();
    if (fromUrl) {
      return fromUrl;
    }
    return isLang(this.translate.currentLang) ? this.translate.currentLang : detectLang();
  }

  get hubRoute(): string[] {
    return ['/', this.currentLang];
  }

  get portfolioRoute(): string[] {
    return ['/', this.currentLang, 'portfolio'];
  }

  get servicesRoute(): string[] {
    return ['/', this.currentLang, getServicesSlug(this.currentLang)];
  }

  localRoute(slug: string, lang: Lang = this.currentLang): string[] {
    return ['/', lang, slug];
  }

  legalRoute(page: 'legal' | 'privacy' | 'cookies'): string[] {
    return ['/', this.currentLang, getLegalSlug(page, this.currentLang)];
  }

  switchTo(lang: Lang): void {
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem('lang', lang);
    }
    const currentUrl = this.router.url;
    const parts = currentUrl.split(/[?#]/)[0].split('/').filter(Boolean);
    if (parts.length > 0 && isLang(parts[0])) {
      parts[0] = lang;
      if (parts[1]) {
        const mapped = SLUG_TRANSLATIONS[parts[1].toLowerCase()];
        if (mapped) {
          parts[1] = mapped[lang];
        }
      }
      this.router.navigate(['/', ...parts]);
    } else {
      this.router.navigate(['/', lang]);
    }
  }

  private langFromUrl(): Lang | null {
    const segment = this.router.url.split(/[/?#]/)[1];
    return isLang(segment) ? segment : null;
  }

  private applyFromUrl(): void {
    const lang = this.langFromUrl();
    if (lang) {
      this.apply(lang);
    }
  }

  private apply(lang: Lang): void {
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem('lang', lang);
    }
    this.translate.use(lang).subscribe(() => {
      this.seo.applyForRoute(lang, this.router.url);
    });
  }
}
