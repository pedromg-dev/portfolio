import { ChangeDetectorRef, Component, ElementRef, Inject, OnInit, PLATFORM_ID, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { TranslateService } from '@ngx-translate/core';
import { firstValueFrom } from 'rxjs';
import { ActivatedRoute } from '@angular/router';
import { I18nService } from '../i18n.service';

export interface ShowcaseSlide {
  id: string;
  projectKey: string;
  captionKey: string;
  badgeKey: string;
  challengeKey: string;
  solutionKey: string;
  resultKey: string;
  tags: string[];
  url: string;
  displayUrl: string;
  desktopSrc: string;
  mobileSrc: string;
  alt: string;
}

@Component({
  selector: 'app-custom-websites',
  templateUrl: './custom-websites.component.html',
  styleUrl: './custom-websites.component.css'
})
export class CustomWebsitesComponent implements OnInit {
  @ViewChild('showcaseTrack') showcaseTrack?: ElementRef<HTMLDivElement>;

  formLoadedAt: number = Date.now();
  activeSlideIndex: number = 0;

  readonly showcaseSlides: ShowcaseSlide[] = [
    {
      id: 'tech-novelda',
      projectKey: 'ProjectTechNoveldaTitle',
      captionKey: 'Showcase.NoveldaSlide1',
      badgeKey: 'ProjectTechNoveldaBadge',
      challengeKey: 'Showcase.NoveldaChallenge',
      solutionKey: 'Showcase.NoveldaSolution',
      resultKey: 'Showcase.NoveldaResult',
      tags: ['WordPress', 'Reservas', 'SEO Local'],
      url: 'https://tech.novelda.es',
      displayUrl: 'tech.novelda.es',
      desktopSrc: 'assets/images/showcase/tech-novelda-desktop-1.webp',
      mobileSrc: 'assets/images/showcase/tech-novelda-mobile-1.webp',
      alt: 'Novelda Tech 2026 — web oficial desarrollada por Pedro Moya en Novelda'
    },
    {
      id: 'kaia',
      projectKey: 'ProjectKaiaTitle',
      captionKey: 'Showcase.KaiaSlide1',
      badgeKey: 'ProjectKaiaBadge',
      challengeKey: 'Showcase.KaiaChallenge',
      solutionKey: 'Showcase.KaiaSolution',
      resultKey: 'Showcase.KaiaResult',
      tags: ['Web Corporativa', 'E-Commerce', 'ES / EN'],
      url: 'https://www.kaiacrecerenconexion.com',
      displayUrl: 'kaiacrecerenconexion.com',
      desktopSrc: 'assets/images/showcase/kaia-desktop-1.webp',
      mobileSrc: 'assets/images/showcase/kaia-mobile-1.webp',
      alt: 'KAIA — Crecer en Conexión, web bilingüe y tienda online en Novelda'
    }
  ];

  requestForm: FormGroup = this.fb.group({
    projectType: ['business', Validators.required],
    details: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(3000)]],
    name: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(100)]],
    email: ['', [Validators.required, Validators.email, Validators.maxLength(150)]],
    phone: ['', [Validators.maxLength(40)]],
    company: ['', [Validators.maxLength(120)]],
    privacyPolicy: [false, Validators.requiredTrue],
    website: [''] // Honeypot field (hidden from real users, must stay empty)
  });

  readonly projectTypeOptions = [
    {
      value: 'landing',
      id: 'project-type-landing',
      titleKey: 'CustomWebTypeLanding',
      descKey: 'CustomWebTypeLandingDesc'
    },
    {
      value: 'business',
      id: 'project-type-business',
      titleKey: 'CustomWebTypeBusiness',
      descKey: 'CustomWebTypeBusinessDesc'
    },
    {
      value: 'ecommerce',
      id: 'project-type-ecommerce',
      titleKey: 'CustomWebTypeEcommerce',
      descKey: 'CustomWebTypeEcommerceDesc'
    },
    {
      value: 'webapp',
      id: 'project-type-webapp',
      titleKey: 'CustomWebTypeApp',
      descKey: 'CustomWebTypeAppDesc'
    },
    {
      value: 'redesign',
      id: 'project-type-redesign',
      titleKey: 'CustomWebTypeRedesign',
      descKey: 'CustomWebTypeRedesignDesc'
    }
  ] as const;

  isSubmitting: boolean = false;
  submitSuccess: boolean = false;
  errorMessage: string = '';

  constructor(
    private fb: FormBuilder,
    private http: HttpClient,
    private route: ActivatedRoute,
    public translate: TranslateService,
    public i18n: I18nService,
    private cdr: ChangeDetectorRef,
    @Inject(DOCUMENT) private document: Document,
    @Inject(PLATFORM_ID) private platformId: object
  ) {}

  ngOnInit(): void {
    this.formLoadedAt = Date.now();
    if (isPlatformBrowser(this.platformId)) {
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
  }

  get formattedSlideIndex(): string {
    return String(this.activeSlideIndex + 1).padStart(2, '0');
  }

  get formattedSlideTotal(): string {
    return String(this.showcaseSlides.length).padStart(2, '0');
  }

  onShowcaseScroll(): void {
    const track = this.showcaseTrack?.nativeElement;
    if (!track) {
      return;
    }
    const slides = track.querySelectorAll<HTMLElement>('.showcase-slide');
    if (!slides.length) {
      return;
    }
    const trackCenter = track.scrollLeft + track.clientWidth * 0.5;
    let closestIdx = 0;
    let closestDist = Number.POSITIVE_INFINITY;

    slides.forEach((slide, idx) => {
      const slideCenter = slide.offsetLeft + slide.offsetWidth * 0.5;
      const dist = Math.abs(slideCenter - trackCenter);
      if (dist < closestDist) {
        closestDist = dist;
        closestIdx = idx;
      }
    });

    if (closestIdx !== this.activeSlideIndex) {
      this.activeSlideIndex = closestIdx;
    }
  }

  scrollToShowcaseSlide(index: number): void {
    const track = this.showcaseTrack?.nativeElement;
    if (!track) {
      return;
    }
    const bounded = Math.max(0, Math.min(this.showcaseSlides.length - 1, index));
    const slides = track.querySelectorAll<HTMLElement>('.showcase-slide');
    const target = slides[bounded];
    if (!target) {
      return;
    }
    const left = target.offsetLeft - (track.clientWidth - target.offsetWidth) * 0.5;
    track.scrollTo({ left: Math.max(0, left), behavior: 'smooth' });
    this.activeSlideIndex = bounded;
  }

  stepShowcase(delta: number): void {
    const next = (this.activeSlideIndex + delta + this.showcaseSlides.length) % this.showcaseSlides.length;
    this.scrollToShowcaseSlide(next);
  }

  openFaqIndices = new Set<number>([0]);

  toggleFaq(index: number): void {
    if (this.openFaqIndices.has(index)) {
      this.openFaqIndices.delete(index);
    } else {
      this.openFaqIndices.add(index);
    }
  }

  isFaqOpen(index: number): boolean {
    return this.openFaqIndices.has(index);
  }

  setProjectType(type: string): void {
    this.requestForm.patchValue({ projectType: type });
  }

  get selectedProjectTypeTitleKey(): string {
    const val = this.requestForm.get('projectType')?.value;
    return this.projectTypeOptions.find((o) => o.value === val)?.titleKey ?? 'CustomWebTypeBusiness';
  }

  get isStep2Valid(): boolean {
    return Boolean(this.requestForm.get('details')?.valid);
  }

  get isStep3Valid(): boolean {
    return Boolean(this.requestForm.get('name')?.valid && this.requestForm.get('email')?.valid);
  }

  get detailsLength(): number {
    return String(this.requestForm.get('details')?.value ?? '').length;
  }

  scrollToSection(sectionId: string): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }
    const element = this.document.getElementById(sectionId);
    if (element) {
      const top = Math.max(0, element.getBoundingClientRect().top + window.scrollY - 112);
      window.scrollTo({ top, behavior: 'smooth' });
    }
  }

  async onSubmit(e: Event): Promise<void> {
    e.preventDefault();

    if (this.requestForm.invalid) {
      this.requestForm.markAllAsTouched();
      this.cdr.detectChanges();
      this.focusFirstInvalidField();
      return;
    }

    if (this.isSubmitting) {
      return;
    }

    this.isSubmitting = true;
    this.errorMessage = '';
    this.submitSuccess = false;
    this.cdr.detectChanges();

    const raw = this.requestForm.value;
    const projectTypeName = this.getProjectTypeName(raw.projectType);

    const subject = `[Solicitud Web a Medida] ${projectTypeName} - ${raw.name}`;

    const formattedMessage = [
      '==============================================',
      'NUEVA SOLICITUD DE PÁGINA WEB A MEDIDA',
      '==============================================',
      `Nombre: ${raw.name}`,
      `Email: ${raw.email}`,
      `Teléfono: ${raw.phone || 'No especificado'}`,
      `Empresa / Web actual: ${raw.company || 'No especificado'}`,
      `Tipo de proyecto: ${projectTypeName}`,
      '',
      'REQUERIMIENTOS Y OBJETIVOS:',
      '----------------------------------------------',
      raw.details,
      '=============================================='
    ].join('\n');

    const payload = {
      email: raw.email,
      name: raw.name,
      phone: raw.phone,
      company: raw.company,
      projectType: projectTypeName,
      subject,
      message: formattedMessage,
      website: raw.website || '',
      _timestamp: this.formLoadedAt
    };

    try {
      await firstValueFrom(this.http.post('/api/send-email', payload));
      this.submitSuccess = true;
      this.requestForm.reset({
        projectType: 'business',
        website: '',
        privacyPolicy: false
      });
      this.formLoadedAt = Date.now();
      this.scrollToSection('solicitud');
    } catch (err: any) {
      console.error('Error sending custom website request:', err);
      const rawErr = err?.error?.details || err?.error?.error || err?.message;
      let msg = '';
      if (typeof rawErr === 'string') {
        msg = rawErr;
      } else if (rawErr && typeof rawErr === 'object') {
        msg = rawErr.message || rawErr.text || JSON.stringify(rawErr);
      } else {
        msg = 'Error al enviar la solicitud';
      }
      this.errorMessage = msg;
    } finally {
      this.isSubmitting = false;
      this.cdr.detectChanges();
    }
  }

  private getProjectTypeName(type: string): string {
    const map: Record<string, string> = {
      landing: 'Landing Page / Captación',
      business: 'Web Corporativa / Empresa',
      ecommerce: 'Tienda Online (E-Commerce)',
      webapp: 'Aplicación Web / SaaS',
      redesign: 'Rediseño / Modernización'
    };
    return map[type] || type;
  }

  getPrivacyLink(): string[] {
    return this.i18n.legalRoute('privacy');
  }

  private focusFirstInvalidField(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }
    const order: Array<{ key: string; id: string }> = [
      { key: 'details', id: 'custom-web-details' },
      { key: 'name', id: 'custom-web-name' },
      { key: 'email', id: 'custom-web-email' },
      { key: 'privacyPolicy', id: 'custom-web-privacy' }
    ];
    for (const item of order) {
      if (this.requestForm.get(item.key)?.invalid) {
        const el = this.document.getElementById(item.id);
        if (el) {
          const top = el.getBoundingClientRect().top + window.scrollY - 140;
          window.scrollTo({ top, behavior: 'smooth' });
          el.focus({ preventScroll: true });
        }
        break;
      }
    }
  }
}
