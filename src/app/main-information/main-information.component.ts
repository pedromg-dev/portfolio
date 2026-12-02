import { Component } from '@angular/core';
import { I18nService } from '../i18n.service';

@Component({
  selector: 'app-main-information',
  templateUrl: './main-information.component.html',
  styleUrl: './main-information.component.css'
})
export class MainInformationComponent {
  constructor(public i18n: I18nService) {}

  scrollToAbout(): void {
    const element = window.document.getElementById('about-me');
    if (element) {
      const top = element.getBoundingClientRect().top + window.scrollY - 112;
      window.scrollTo({
        top,
        behavior: 'smooth'
      });
    }
  }
}
