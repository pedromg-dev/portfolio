import { Component, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { I18nService } from '../../i18n.service';

@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.css'
})
export class FooterComponent {
  currentYear: number = new Date().getFullYear();

  constructor(
    @Inject(PLATFORM_ID) private platformId: object,
    public i18n: I18nService
  ) {}

  openCookiePreferences(): void {
    if (isPlatformBrowser(this.platformId)) {
      window.dispatchEvent(new Event('openCookieBanner'));
    }
  }
}
