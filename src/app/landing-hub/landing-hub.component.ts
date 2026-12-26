import { Component, Inject, OnInit, PLATFORM_ID } from '@angular/core';
import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { I18nService } from '../i18n.service';

export interface StudioCaseStudy {
  id: string;
  projectKey: string;
  badgeKey: string;
  challengeKey: string;
  solutionKey: string;
  resultKey: string;
  url: string;
  desktopSrc: string;
  mobileSrc: string;
  altEs: string;
  altEn: string;
}

@Component({
  selector: 'app-landing-hub',
  templateUrl: './landing-hub.component.html',
  styleUrl: './landing-hub.component.css'
})
export class LandingHubComponent implements OnInit {
  readonly caseStudies: StudioCaseStudy[] = [
    {
      id: 'tech-novelda',
      projectKey: 'ProjectTechNoveldaTitle',
      badgeKey: 'ProjectTechNoveldaBadge',
      challengeKey: 'Showcase.NoveldaChallenge',
      solutionKey: 'Showcase.NoveldaSolution',
      resultKey: 'Showcase.NoveldaResult',
      url: 'https://tech.novelda.es',
      desktopSrc: 'assets/images/showcase/tech-novelda-desktop-1.webp',
      mobileSrc: 'assets/images/showcase/tech-novelda-mobile-1.webp',
      altEs: 'Web oficial de Novelda Tech 2026 diseñada y desarrollada por PedroMG',
      altEn: 'Official Novelda Tech 2026 website designed and developed by PedroMG'
    },
    {
      id: 'kaia',
      projectKey: 'ProjectKaiaTitle',
      badgeKey: 'ProjectKaiaBadge',
      challengeKey: 'Showcase.KaiaChallenge',
      solutionKey: 'Showcase.KaiaSolution',
      resultKey: 'Showcase.KaiaResult',
      url: 'https://www.kaiacrecerenconexion.com',
      desktopSrc: 'assets/images/showcase/kaia-desktop-1.webp',
      mobileSrc: 'assets/images/showcase/kaia-mobile-1.webp',
      altEs: 'Web bilingüe y tienda online KAIA Crecer en Conexión desarrollada por PedroMG en Novelda',
      altEn: 'Bilingual website and online store KAIA Crecer en Conexión developed by PedroMG in Novelda'
    }
  ];

  readonly servicePillars = [
    { num: '01', titleKey: 'HomeStudio.Service1Title', descKey: 'HomeStudio.Service1Desc' },
    { num: '02', titleKey: 'HomeStudio.Service2Title', descKey: 'HomeStudio.Service2Desc' },
    { num: '03', titleKey: 'HomeStudio.Service3Title', descKey: 'HomeStudio.Service3Desc' },
    { num: '04', titleKey: 'HomeStudio.Service4Title', descKey: 'HomeStudio.Service4Desc' }
  ] as const;

  readonly localZonesEs = [
    { slug: 'diseno-web-novelda', labelKey: 'LocalNav.Novelda', descKey: 'HomeStudio.ZoneNoveldaDesc' },
    { slug: 'diseno-web-alicante', labelKey: 'LocalNav.Alicante', descKey: 'HomeStudio.ZoneAlicanteDesc' },
    { slug: 'diseno-web-elda-petrer', labelKey: 'LocalNav.EldaPetrer', descKey: 'HomeStudio.ZoneEldaPetrerDesc' },
    { slug: 'diseno-web-villena', labelKey: 'LocalNav.Villena', descKey: 'HomeStudio.ZoneVillenaDesc' },
    { slug: 'diseno-web-aspe-monforte', labelKey: 'LocalNav.AspeMonforte', descKey: 'HomeStudio.ZoneAspeMonforteDesc' }
  ] as const;

  constructor(
    public i18n: I18nService,
    private route: ActivatedRoute,
    @Inject(DOCUMENT) private document: Document,
    @Inject(PLATFORM_ID) private platformId: object
  ) {}

  ngOnInit(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }
    const fragment =
      this.route.snapshot.fragment ||
      this.document.location?.hash?.replace(/^#/, '') ||
      '';
    if (fragment) {
      window.requestAnimationFrame(() => {
        window.setTimeout(() => this.scrollToSection(fragment), 120);
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }

  private scrollToSection(sectionId: string): void {
    const target = this.document.getElementById(sectionId);
    if (target) {
      const top = Math.max(0, target.getBoundingClientRect().top + window.scrollY - 112);
      window.scrollTo({ top, behavior: 'smooth' });
    }
  }
}
