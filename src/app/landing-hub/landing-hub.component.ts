import { Component, Inject, OnInit, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { I18nService } from '../i18n.service';

@Component({
  selector: 'app-landing-hub',
  templateUrl: './landing-hub.component.html',
  styleUrl: './landing-hub.component.css'
})
export class LandingHubComponent implements OnInit {
  constructor(
    public i18n: I18nService,
    @Inject(PLATFORM_ID) private platformId: object
  ) {}

  ngOnInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }
}
