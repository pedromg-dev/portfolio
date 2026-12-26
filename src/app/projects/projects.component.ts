import { Component } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { LightboxItem, LightboxService } from '../services/lightbox.service';

@Component({
  selector: 'app-projects',
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.css'
})
export class ProjectsComponent {
  constructor(
    private lightbox: LightboxService,
    private translate: TranslateService
  ) {}

  openProjectLightbox(startIndex: number): void {
    const items: LightboxItem[] = [
      {
        src: 'assets/images/showcase/kaia-desktop-1.webp',
        mobileSrc: 'assets/images/showcase/kaia-mobile-1.webp',
        alt: 'KAIA — Crecer en Conexión (kaiacrecerenconexion.com)',
        title: this.translate.instant('ProjectKaiaTitle'),
        subtitle: this.translate.instant('ProjectKaiaBadge'),
        href: 'https://www.kaiacrecerenconexion.com',
        hrefLabel: this.translate.instant('VisitWebsite')
      },
      {
        src: 'assets/images/showcase/tech-novelda-desktop-1.webp',
        mobileSrc: 'assets/images/showcase/tech-novelda-mobile-1.webp',
        alt: 'Novelda Tech 2026 (tech.novelda.es)',
        title: this.translate.instant('ProjectTechNoveldaTitle'),
        subtitle: this.translate.instant('ProjectTechNoveldaBadge'),
        href: 'https://tech.novelda.es',
        hrefLabel: this.translate.instant('VisitWebsite')
      }
    ];

    this.lightbox.open(items, startIndex);
  }
}
