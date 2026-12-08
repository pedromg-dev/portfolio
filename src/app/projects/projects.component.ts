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
        src: 'assets/images/showcase/kaia-desktop-1.png',
        mobileSrc: 'assets/images/showcase/kaia-mobile-1.png',
        alt: 'KAIA — Crecer en Conexión (kaiacrecerenconexion.com)',
        title: this.translate.instant('ProjectKaiaTitle'),
        subtitle: this.translate.instant('ProjectKaiaBadge'),
        href: 'https://www.kaiacrecerenconexion.com',
        hrefLabel: this.translate.instant('VisitWebsite')
      },
      {
        src: 'assets/images/showcase/tech-novelda-desktop-1.png',
        mobileSrc: 'assets/images/showcase/tech-novelda-mobile-1.png',
        alt: 'Novelda Tech 2026 (tech.novelda.es)',
        title: this.translate.instant('ProjectTechNoveldaTitle'),
        subtitle: this.translate.instant('ProjectTechNoveldaBadge'),
        href: 'https://tech.novelda.es',
        hrefLabel: this.translate.instant('VisitWebsite')
      },
      {
        src: 'assets/images/editorial/project-n1-platform.webp',
        alt: this.translate.instant('Parallax.ProjectN1Alt'),
        title: this.translate.instant('ProjectN1Title'),
        subtitle: this.translate.instant('ProjectN1Badge')
      },
      {
        src: 'assets/images/editorial/project-foodapet.webp',
        alt: this.translate.instant('Parallax.ProjectFoodapetAlt'),
        title: this.translate.instant('ProjectFoodapetTitle'),
        subtitle: this.translate.instant('ProjectFoodapetBadge')
      }
    ];

    this.lightbox.open(items, startIndex);
  }
}
