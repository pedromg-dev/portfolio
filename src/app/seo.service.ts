import { Inject, Injectable } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { Meta, Title } from '@angular/platform-browser';
import { Lang, SITE_URL } from './i18n.service';
import { LOCAL_LANDINGS, LocalLandingContent } from './local-landing/local-landings.data';

export type SeoPageKind =
  | 'hub'
  | 'portfolio'
  | 'services'
  | 'local-landing'
  | 'legal-notice'
  | 'privacy'
  | 'cookies';

const JSONLD_SCRIPT_ID = 'pedromg-structured-data';

@Injectable({
  providedIn: 'root'
})
export class SeoService {
  constructor(
    private title: Title,
    private meta: Meta,
    @Inject(DOCUMENT) private document: Document
  ) {}

  resolvePageKind(url: string): SeoPageKind {
    const clean = url.split(/[?#]/)[0].toLowerCase().replace(/^\/+|\/+$/g, '');
    if (LOCAL_LANDINGS[clean]) {
      return 'local-landing';
    }
    const parts = clean.split('/').filter(Boolean);
    const slug = parts[1] ?? '';

    if (!slug) {
      return 'hub';
    }
    if (slug === 'portfolio') {
      return 'portfolio';
    }
    if (slug === 'solicitar-web' || slug === 'request-website' || slug === 'custom-websites') {
      return 'services';
    }
    if (slug === 'aviso-legal' || slug === 'legal-notice') {
      return 'legal-notice';
    }
    if (slug === 'privacidad' || slug === 'privacy-policy') {
      return 'privacy';
    }
    if (slug === 'cookies' || slug === 'cookies-policy') {
      return 'cookies';
    }
    return 'hub';
  }

  applyForRoute(lang: Lang, url: string): void {
    const clean = url.split(/[?#]/)[0].toLowerCase().replace(/^\/+|\/+$/g, '');
    const kind = this.resolvePageKind(url);
    const isEs = lang === 'es';
    const imageUrl = `${SITE_URL}/assets/images/portfolio-image-project.png`;

    this.document.documentElement.lang = lang;

    if (kind === 'local-landing') {
      const local = LOCAL_LANDINGS[clean];
      if (!local) {
        return;
      }
      const canonical = `${SITE_URL}/${local.lang}/${local.slug}`;
      const esUrl =
        local.lang === 'es'
          ? canonical
          : local.alternateEsSlug
            ? `${SITE_URL}/es/${local.alternateEsSlug}`
            : undefined;
      const enUrl =
        local.lang === 'en'
          ? canonical
          : local.alternateEnSlug
            ? `${SITE_URL}/en/${local.alternateEnSlug}`
            : undefined;
      const xDefaultUrl = esUrl ?? canonical;

      this.setCoreMeta({
        title: local.seoTitle,
        description: local.seoDescription,
        robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
        canonical,
        esUrl,
        enUrl,
        xDefaultUrl,
        ogType: 'website',
        siteName:
          local.lang === 'es'
            ? 'Pedro Moya — Diseño y Desarrollo Web en Alicante'
            : 'Pedro Moya — Web Design in Alicante & Costa Blanca',
        lang: local.lang,
        imageUrl,
        imageAlt: local.seoTitle
      });

      this.clearGeoAndKeywords();
      this.meta.updateTag({ name: 'geo.region', content: 'ES-A' });
      this.meta.updateTag({ name: 'geo.placename', content: local.geoPlacename });
      this.meta.updateTag({ name: 'geo.position', content: local.geoPosition });
      this.meta.updateTag({ name: 'ICBM', content: local.geoIcbm });

      this.setJsonLd(this.buildLocalLandingSchema(local, canonical, imageUrl));
      return;
    }

    if (kind === 'hub') {
      const pageTitle = isEs
        ? 'Pedro Antonio Moya García — Ingeniería .NET Senior & Desarrollo Web a Medida'
        : 'Pedro Antonio Moya García — Senior .NET Engineering & Custom Web Development';
      const description = isEs
        ? 'Espacio profesional de Pedro Antonio Moya García: explora mi portfolio como Desarrollador Senior Full-Stack .NET y Angular, o solicita el diseño y desarrollo de tu página web a medida en Novelda, Alicante y online.'
        : 'Professional hub of Pedro Antonio Moya García: explore my Senior Full-Stack .NET & Angular engineering portfolio, or commission a bespoke, fast, SEO-ready website for your business in Novelda, Alicante, or remotely worldwide.';
      const canonical = `${SITE_URL}/${lang}`;

      this.setCoreMeta({
        title: pageTitle,
        description,
        robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
        canonical,
        esUrl: `${SITE_URL}/es`,
        enUrl: `${SITE_URL}/en`,
        xDefaultUrl: `${SITE_URL}/es`,
        ogType: 'website',
        siteName: isEs
          ? 'Pedro Antonio Moya García — Portfolio & Desarrollo Web'
          : 'Pedro Antonio Moya García — Portfolio & Web Development',
        lang,
        imageUrl,
        imageAlt: pageTitle
      });
      this.clearGeoAndKeywords();
      this.setJsonLd(this.buildHubSchema(isEs, canonical, description, imageUrl));
      return;
    }

    if (kind === 'portfolio') {
      const pageTitle = isEs
        ? 'Portfolio de Pedro Antonio Moya García — Desarrollador Senior Full-Stack .NET & Angular'
        : 'Pedro Antonio Moya García Portfolio — Senior Full-Stack .NET & Angular Developer';
      const description = isEs
        ? 'Portfolio técnico de Pedro Antonio Moya García, Desarrollador Senior Full-Stack .NET con más de 6 años de experiencia internacional (Países Bajos, Alemania y España) en C#, .NET 10, Clean Architecture, CQRS, Microservicios, Blazor, Angular, Azure y AWS.'
        : 'Engineering portfolio of Pedro Antonio Moya García, Senior Full-Stack .NET Developer with 6+ years of international experience (Netherlands, Germany, Spain) in C#, .NET 10, Clean Architecture, CQRS, Microservices, Blazor, Angular, Azure & AWS.';
      const canonical = `${SITE_URL}/${lang}/portfolio`;

      this.setCoreMeta({
        title: pageTitle,
        description,
        robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
        canonical,
        esUrl: `${SITE_URL}/es/portfolio`,
        enUrl: `${SITE_URL}/en/portfolio`,
        xDefaultUrl: `${SITE_URL}/es/portfolio`,
        ogType: 'profile',
        siteName: isEs
          ? 'Pedro Antonio Moya García — Portfolio Senior .NET'
          : 'Pedro Antonio Moya García — Senior .NET Portfolio',
        lang,
        imageUrl,
        imageAlt: pageTitle
      });
      this.clearGeoAndKeywords();
      this.setJsonLd(this.buildPortfolioSchema(isEs, canonical, description));
      return;
    }

    if (kind === 'services') {
      const pageTitle = isEs
        ? 'Diseño Web a Medida | Alicante, Novelda y Online — Pedro Moya'
        : 'Custom Web Design & Development | Alicante, Novelda & Remote — Pedro Moya';
      const description = isEs
        ? 'Diseño web a medida y tiendas online con trato directo con ingeniero senior. Casos reales en Novelda y Alicante, velocidad máxima, SEO técnico y presupuesto cerrado en 24 h.'
        : 'Custom web design & development in Alicante, Novelda (Costa Blanca) and 100% remote worldwide. Fast business websites, bilingual ES/EN sites, e-commerce & SEO.';
      const canonical = isEs
        ? `${SITE_URL}/es/solicitar-web`
        : `${SITE_URL}/en/request-website`;

      this.setCoreMeta({
        title: pageTitle,
        description,
        robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
        canonical,
        esUrl: `${SITE_URL}/es/solicitar-web`,
        enUrl: `${SITE_URL}/en/request-website`,
        xDefaultUrl: `${SITE_URL}/es/solicitar-web`,
        ogType: 'website',
        siteName: isEs
          ? 'Pedro Moya — Diseño Web en Novelda, Alicante y Online'
          : 'Pedro Moya — Web Design Alicante, Novelda & Remote',
        lang,
        imageUrl,
        imageAlt: pageTitle
      });

      this.clearGeoAndKeywords();
      this.meta.updateTag({ name: 'geo.region', content: 'ES-A' });
      this.meta.updateTag({ name: 'geo.placename', content: 'Novelda, Alicante' });
      this.meta.updateTag({ name: 'geo.position', content: '38.3833;-0.7667' });
      this.meta.updateTag({ name: 'ICBM', content: '38.3833, -0.7667' });

      this.setJsonLd(this.buildServicesSchema(isEs, canonical, description, imageUrl));
      return;
    }

    // Legal pages
    const legalMeta: Record<'legal-notice' | 'privacy' | 'cookies', {
      esTitle: string;
      enTitle: string;
      esSlug: string;
      enSlug: string;
      esDesc: string;
      enDesc: string;
    }> = {
      'legal-notice': {
        esTitle: 'Aviso Legal (LSSI-CE) | Pedro Moya — pedromg.dev',
        enTitle: 'Legal Notice | Pedro Moya — pedromg.dev',
        esSlug: 'aviso-legal',
        enSlug: 'legal-notice',
        esDesc: 'Aviso legal e información identificativa de pedromg.dev conforme a la Ley 34/2002 (LSSI-CE).',
        enDesc: 'Legal notice and identifying information for pedromg.dev.'
      },
      'privacy': {
        esTitle: 'Política de Privacidad (RGPD) | Pedro Moya — pedromg.dev',
        enTitle: 'Privacy Policy (GDPR) | Pedro Moya — pedromg.dev',
        esSlug: 'privacidad',
        enSlug: 'privacy-policy',
        esDesc: 'Política de privacidad y tratamiento de datos personales de pedromg.dev conforme al RGPD y LOPDGDD.',
        enDesc: 'Privacy policy and personal data protection notice for pedromg.dev.'
      },
      'cookies': {
        esTitle: 'Política de Cookies | Pedro Moya — pedromg.dev',
        enTitle: 'Cookies Policy | Pedro Moya — pedromg.dev',
        esSlug: 'cookies',
        enSlug: 'cookies-policy',
        esDesc: 'Información sobre el uso de almacenamiento técnico y preferencias en pedromg.dev.',
        enDesc: 'Information about technical storage and preferences used on pedromg.dev.'
      }
    };

    const info = legalMeta[kind];
    const pageTitle = isEs ? info.esTitle : info.enTitle;
    const description = isEs ? info.esDesc : info.enDesc;
    const canonical = `${SITE_URL}/${lang}/${isEs ? info.esSlug : info.enSlug}`;

    this.setCoreMeta({
      title: pageTitle,
      description,
      robots: 'noindex, follow',
      canonical,
      esUrl: `${SITE_URL}/es/${info.esSlug}`,
      enUrl: `${SITE_URL}/en/${info.enSlug}`,
      xDefaultUrl: `${SITE_URL}/es/${info.esSlug}`,
      ogType: 'website',
      siteName: 'pedromg.dev',
      lang,
      imageUrl,
      imageAlt: pageTitle
    });
    this.clearGeoAndKeywords();
    this.removeJsonLd();
  }

  private setCoreMeta(cfg: {
    title: string;
    description: string;
    robots: string;
    canonical: string;
    esUrl?: string;
    enUrl?: string;
    xDefaultUrl: string;
    ogType: string;
    siteName: string;
    lang: Lang;
    imageUrl: string;
    imageAlt: string;
  }): void {
    this.title.setTitle(cfg.title);
    this.meta.updateTag({ name: 'description', content: cfg.description });
    this.meta.updateTag({ name: 'robots', content: cfg.robots });
    this.meta.updateTag({ name: 'author', content: 'Pedro Antonio Moya García' });

    this.meta.updateTag({ property: 'og:type', content: cfg.ogType });
    this.meta.updateTag({ property: 'og:site_name', content: cfg.siteName });
    this.meta.updateTag({ property: 'og:title', content: cfg.title });
    this.meta.updateTag({ property: 'og:description', content: cfg.description });
    this.meta.updateTag({ property: 'og:url', content: cfg.canonical });
    this.meta.updateTag({ property: 'og:locale', content: cfg.lang === 'es' ? 'es_ES' : 'en_US' });
    if (cfg.esUrl && cfg.enUrl) {
      this.meta.updateTag({ property: 'og:locale:alternate', content: cfg.lang === 'es' ? 'en_US' : 'es_ES' });
    } else {
      this.meta.removeTag('property="og:locale:alternate"');
    }
    this.meta.updateTag({ property: 'og:image', content: cfg.imageUrl });
    this.meta.updateTag({ property: 'og:image:alt', content: cfg.imageAlt });
    this.meta.updateTag({ property: 'og:image:width', content: '1200' });
    this.meta.updateTag({ property: 'og:image:height', content: '630' });

    this.meta.updateTag({ name: 'twitter:card', content: 'summary_large_image' });
    this.meta.updateTag({ name: 'twitter:title', content: cfg.title });
    this.meta.updateTag({ name: 'twitter:description', content: cfg.description });
    this.meta.updateTag({ name: 'twitter:image', content: cfg.imageUrl });
    this.meta.updateTag({ name: 'twitter:image:alt', content: cfg.imageAlt });

    this.setLink('canonical', cfg.canonical);
    if (cfg.esUrl) {
      this.setLink('alternate', cfg.esUrl, 'es');
    } else {
      this.removeLink('alternate', 'es');
    }
    if (cfg.enUrl) {
      this.setLink('alternate', cfg.enUrl, 'en');
    } else {
      this.removeLink('alternate', 'en');
    }
    this.setLink('alternate', cfg.xDefaultUrl, 'x-default');
  }

  private clearGeoAndKeywords(): void {
    for (const name of ['keywords', 'geo.region', 'geo.placename', 'geo.position', 'ICBM']) {
      this.meta.removeTag(`name="${name}"`);
    }
  }

  private setLink(rel: string, href: string, hreflang?: string): void {
    const selector = hreflang
      ? `link[rel="${rel}"][hreflang="${hreflang}"]`
      : `link[rel="${rel}"]`;
    let link = this.document.head.querySelector<HTMLLinkElement>(selector);
    if (!link) {
      link = this.document.createElement('link');
      link.setAttribute('rel', rel);
      if (hreflang) {
        link.setAttribute('hreflang', hreflang);
      }
      this.document.head.appendChild(link);
    }
    link.setAttribute('href', href);
  }

  private removeLink(rel: string, hreflang?: string): void {
    const selector = hreflang
      ? `link[rel="${rel}"][hreflang="${hreflang}"]`
      : `link[rel="${rel}"]`;
    this.document.head.querySelector(selector)?.remove();
  }

  private setJsonLd(data: object): void {
    let script = this.document.getElementById(JSONLD_SCRIPT_ID) as HTMLScriptElement | null;
    if (!script) {
      script = this.document.createElement('script');
      script.id = JSONLD_SCRIPT_ID;
      script.type = 'application/ld+json';
      this.document.head.appendChild(script);
    }
    script.text = JSON.stringify(data);
  }

  private removeJsonLd(): void {
    this.document.getElementById(JSONLD_SCRIPT_ID)?.remove();
  }

  private buildHubSchema(isEs: boolean, canonical: string, description: string, imageUrl: string): object {
    const lang = isEs ? 'es' : 'en';
    const servicesUrl = isEs ? `${SITE_URL}/es/solicitar-web` : `${SITE_URL}/en/request-website`;
    const portfolioUrl = `${SITE_URL}/${lang}/portfolio`;

    return {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebSite',
          '@id': `${SITE_URL}/#website`,
          'url': SITE_URL,
          'name': 'pedromg.dev — Pedro Antonio Moya García',
          'inLanguage': isEs ? 'es-ES' : 'en-US',
          'description': description,
          'publisher': { '@id': `${SITE_URL}/#person` }
        },
        {
          '@type': 'Person',
          '@id': `${SITE_URL}/#person`,
          'name': 'Pedro Antonio Moya García',
          'url': portfolioUrl,
          'image': `${SITE_URL}/assets/images/my-profile-picture.png`,
          'jobTitle': 'Senior Full-Stack .NET Developer',
          'sameAs': [
            'https://www.linkedin.com/in/pmoyagarcia/',
            'https://github.com/pedromg-dev'
          ]
        },
        {
          '@type': 'WebPage',
          '@id': `${canonical}#webpage`,
          'url': canonical,
          'name': isEs
            ? 'Pedro Antonio Moya García — Portfolio Técnico y Desarrollo Web a Medida'
            : 'Pedro Antonio Moya García — Engineering Portfolio & Custom Web Development',
          'isPartOf': { '@id': `${SITE_URL}/#website` },
          'about': { '@id': `${SITE_URL}/#person` },
          'primaryImageOfPage': imageUrl,
          'mainEntity': {
            '@type': 'ItemList',
            'itemListElement': [
              {
                '@type': 'ListItem',
                'position': 1,
                'name': isEs ? 'Portfolio Técnico Senior .NET' : 'Senior .NET Engineering Portfolio',
                'url': portfolioUrl
              },
              {
                '@type': 'ListItem',
                'position': 2,
                'name': isEs ? 'Solicitar Página Web a Medida' : 'Request a Custom Website',
                'url': servicesUrl
              }
            ]
          }
        }
      ]
    };
  }

  private buildPortfolioSchema(isEs: boolean, canonical: string, description: string): object {
    const lang = isEs ? 'es' : 'en';
    return {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'ProfilePage',
          '@id': `${canonical}#profilepage`,
          'url': canonical,
          'inLanguage': isEs ? 'es-ES' : 'en-US',
          'mainEntity': { '@id': `${SITE_URL}/#person` }
        },
        {
          '@type': 'Person',
          '@id': `${SITE_URL}/#person`,
          'name': 'Pedro Antonio Moya García',
          'url': canonical,
          'image': `${SITE_URL}/assets/images/my-profile-picture.png`,
          'sameAs': [
            'https://www.linkedin.com/in/pmoyagarcia/',
            'https://github.com/pedromg-dev'
          ],
          'jobTitle': 'Senior Full-Stack .NET Developer',
          'description': description,
          'worksFor': {
            '@type': 'Organization',
            'name': 'TUI'
          },
          'alumniOf': [
            { '@type': 'CollegeOrUniversity', 'name': 'University of Alicante' },
            { '@type': 'CollegeOrUniversity', 'name': 'Gdańsk University of Technology' }
          ],
          'knowsLanguage': ['es', 'en'],
          'knowsAbout': [
            '.NET 10',
            '.NET 8',
            'C#',
            'Software Architecture',
            'Clean Architecture',
            'CQRS',
            'MediatR',
            'Microservices',
            'Blazor',
            'Angular',
            'TypeScript',
            'SQL Server',
            'Oracle PL/SQL',
            'Azure CosmosDB',
            'Microsoft Azure',
            'AWS',
            'TeamCity',
            'Octopus Deploy'
          ],
          'address': {
            '@type': 'PostalAddress',
            'addressLocality': 'Novelda',
            'postalCode': '03660',
            'addressRegion': 'Alicante',
            'addressCountry': 'ES'
          },
          'nationality': 'Spanish'
        },
        {
          '@type': 'BreadcrumbList',
          'itemListElement': [
            {
              '@type': 'ListItem',
              'position': 1,
              'name': isEs ? 'Inicio' : 'Home',
              'item': `${SITE_URL}/${lang}`
            },
            {
              '@type': 'ListItem',
              'position': 2,
              'name': 'Portfolio',
              'item': canonical
            }
          ]
        }
      ]
    };
  }

  private buildServicesSchema(isEs: boolean, pageUrl: string, pageDescription: string, imageUrl: string): object {
    const lang = isEs ? 'es' : 'en';
    return {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebPage',
          '@id': `${pageUrl}#webpage`,
          'url': pageUrl,
          'name': isEs
            ? 'Diseño Web a Medida | Alicante, Novelda y Online — Pedro Moya'
            : 'Custom Web Design & Development | Alicante, Novelda & Remote — Pedro Moya',
          'description': pageDescription,
          'inLanguage': isEs ? 'es-ES' : 'en-US',
          'isPartOf': { '@id': `${SITE_URL}/#website` },
          'about': { '@id': `${SITE_URL}/#localbusiness` },
          'mainEntity': { '@id': `${SITE_URL}/#localbusiness` }
        },
        {
          '@type': 'ProfessionalService',
          '@id': `${SITE_URL}/#localbusiness`,
          'name': isEs
            ? 'Pedro Moya — Diseño y Desarrollo Web en Novelda y Alicante'
            : 'Pedro Moya — Web Design & Custom Development in Alicante & Novelda',
          'alternateName': isEs
            ? [
                'Diseño Web en Novelda — Pedro Moya',
                'Diseñador Web Freelance Alicante — Pedro Moya',
                'Diseño de Páginas Web a Medida Novelda, Alicante y Online'
              ]
            : [
                'Web Design Alicante — Pedro Moya',
                'Freelance Web Developer Alicante & Costa Blanca — Pedro Moya',
                'Custom Website Design Novelda & 100% Remote'
              ],
          'url': pageUrl,
          'sameAs': [
            'https://www.linkedin.com/in/pmoyagarcia/',
            'https://github.com/pedromg-dev'
          ],
          'logo': imageUrl,
          'image': imageUrl,
          'description': pageDescription,
          'priceRange': '€€',
          'currenciesAccepted': 'EUR',
          'paymentAccepted': 'Cash, Credit Card, Bank Transfer',
          'availableLanguage': ['Spanish', 'English'],
          'address': {
            '@type': 'PostalAddress',
            'addressLocality': 'Novelda',
            'postalCode': '03660',
            'addressRegion': 'Alicante',
            'addressCountry': 'ES'
          },
          'geo': {
            '@type': 'GeoCoordinates',
            'latitude': 38.3833,
            'longitude': -0.7667
          },
          'areaServed': [
            { '@type': 'City', 'name': 'Alicante', 'sameAs': 'https://es.wikipedia.org/wiki/Alicante' },
            { '@type': 'City', 'name': 'Novelda', 'sameAs': 'https://es.wikipedia.org/wiki/Novelda' },
            { '@type': 'City', 'name': 'Elche', 'sameAs': 'https://es.wikipedia.org/wiki/Elche' },
            { '@type': 'City', 'name': 'Elda', 'sameAs': 'https://es.wikipedia.org/wiki/Elda' },
            { '@type': 'City', 'name': 'Petrer', 'sameAs': 'https://es.wikipedia.org/wiki/Petrer' },
            { '@type': 'City', 'name': 'Villena', 'sameAs': 'https://es.wikipedia.org/wiki/Villena' },
            { '@type': 'City', 'name': 'Aspe', 'sameAs': 'https://es.wikipedia.org/wiki/Aspe' },
            { '@type': 'City', 'name': 'Monforte del Cid', 'sameAs': 'https://es.wikipedia.org/wiki/Monforte_del_Cid' },
            { '@type': 'City', 'name': 'San Vicente del Raspeig' },
            { '@type': 'City', 'name': "Sant Joan d'Alacant" },
            { '@type': 'AdministrativeArea', 'name': isEs ? 'Provincia de Alicante' : 'Alicante Province' },
            { '@type': 'Place', 'name': 'Costa Blanca' },
            { '@type': 'AdministrativeArea', 'name': isEs ? 'Comunidad Valenciana' : 'Valencian Community' },
            { '@type': 'Country', 'name': isEs ? 'España' : 'Spain' }
          ],
          'founder': {
            '@type': 'Person',
            '@id': `${SITE_URL}/#person`,
            'name': 'Pedro Antonio Moya García',
            'jobTitle': isEs
              ? 'Desarrollador Senior Full-Stack y Diseñador Web Freelance'
              : 'Senior Full-Stack & Freelance Web Developer',
            'url': `${SITE_URL}/${lang}/portfolio`
          },
          'knowsAbout': isEs
            ? [
                'Diseño web en Novelda',
                'Diseño web en Alicante',
                'Diseñador web freelance Alicante',
                'Crear página web a medida',
                'Diseño web para empresas y autónomos',
                'Crear tienda online',
                'Páginas web bilingües español inglés',
                'Páginas web 100% online',
                'WordPress a medida',
                'Desarrollo Next.js',
                'Posicionamiento SEO local en Alicante y Novelda',
                'Desarrollo frontend Angular',
                'Desarrollo backend .NET',
                'Tiendas online e-commerce',
                'Optimización Core Web Vitals'
              ]
            : [
                'Web design in Alicante',
                'Web design in Novelda',
                'Web design Costa Blanca',
                'Freelance web developer Alicante',
                'Custom website design',
                'Remote web development worldwide',
                'Bilingual Spanish English websites',
                'Custom WordPress development',
                'Next.js web development',
                'Online stores and e-commerce',
                'Local and international Google SEO',
                'Angular frontend development',
                '.NET backend development',
                'Core Web Vitals optimization'
              ],
          'hasOfferCatalog': {
            '@type': 'OfferCatalog',
            'name': isEs ? 'Servicios de Diseño y Desarrollo Web' : 'Web Design & Custom Development Services',
            'itemListElement': [
              {
                '@type': 'Offer',
                'itemOffered': {
                  '@type': 'Service',
                  'name': isEs ? 'Diseño de Páginas Web para Empresas y Autónomos' : 'Custom Business Websites in Alicante & Remote',
                  'description': isEs
                    ? 'Páginas web profesionales a medida para negocios locales en Novelda, provincia de Alicante y clientes 100% online en toda España.'
                    : 'Custom multi-page and bilingual (ES/EN) websites for businesses in Alicante, Novelda, the Costa Blanca, and 100% remote clients worldwide.'
                }
              },
              {
                '@type': 'Offer',
                'itemOffered': {
                  '@type': 'Service',
                  'name': isEs ? 'Landing Pages para Captar Clientes' : 'Lead-Generation Landing Pages',
                  'description': isEs
                    ? 'Páginas rápidas y claras pensadas para aparecer en Google y convertir visitas en contactos.'
                    : 'Fast, clear landing pages crafted to rank on Google and turn visitors into leads.'
                }
              },
              {
                '@type': 'Offer',
                'itemOffered': {
                  '@type': 'Service',
                  'name': isEs ? 'Creación de Tiendas Online (E-Commerce)' : 'Custom Online Stores (E-Commerce)',
                  'description': isEs
                    ? 'Tiendas online a medida con catálogo de productos, carrito y pagos seguros con tarjeta o transferencia.'
                    : 'Custom e-commerce stores with product catalogs, shopping carts, and secure checkout.'
                }
              },
              {
                '@type': 'Offer',
                'itemOffered': {
                  '@type': 'Service',
                  'name': isEs ? 'Rediseño Web y Posicionamiento SEO en Google' : 'Website Redesign & Google SEO',
                  'description': isEs
                    ? 'Actualización de páginas web antiguas para mejorar su velocidad, versión móvil y visibilidad en Google.'
                    : 'Modernizing outdated websites for faster speeds, seamless mobile design, and higher Google rankings.'
                }
              }
            ]
          }
        },
        {
          '@type': 'FAQPage',
          '@id': `${pageUrl}#faq`,
          'mainEntity': [
            {
              '@type': 'Question',
              'name': isEs
                ? '¿Cómo funciona el proceso para crear una página web contigo, en Novelda, Alicante o a distancia?'
                : 'How does creating a website with you work—remotely or in Alicante and Novelda?',
              'acceptedAnswer': {
                '@type': 'Answer',
                'text': isEs
                  ? 'Trabajo de forma 100% online con clientes de toda España y el extranjero mediante videollamadas y avances en directo, y también ofrezco reuniones presenciales en Alicante y alrededores (Novelda, Elda, Petrer, Villena, Aspe, Monforte del Cid, San Vicente y Elche). Tú eliges cómo te resulta más cómodo.'
                  : 'I work 100% remotely with clients across Spain and worldwide through focused video calls and live previews, and also offer in-person meetings across Alicante city, Novelda, Elche, Elda, Petrer, Villena, Aspe, and the Costa Blanca. You choose what fits you best.'
              }
            },
            {
              '@type': 'Question',
              'name': isEs
                ? '¿Cuánto cuesta y cuánto tarda hacer una página web o una tienda online?'
                : 'How much does a custom website or online store cost, and how long does it take?',
              'acceptedAnswer': {
                '@type': 'Answer',
                'text': isEs
                  ? 'El precio depende del tipo de web y de lo que necesite tu negocio (una web de presentación, una página corporativa o una tienda online con pagos). Como referencia de plazos, una landing page suele estar lista en 1–2 semanas, una web corporativa en 2–4 semanas y una tienda online en 4–6 semanas. Cuéntame tu idea en el formulario y en menos de 24 horas laborables te envío un presupuesto cerrado y sin compromiso.'
                  : 'Pricing depends on the scope your business needs (a landing page, a multi-page business site, or an e-commerce store with payments). Typical timelines are 1–2 weeks for a landing page, 2–4 weeks for a corporate website, and 4–6 weeks for an online store. Share your idea in the form and within 24 business hours I will send you a clear fixed-price quote with no obligation.'
              }
            },
            {
              '@type': 'Question',
              'name': isEs
                ? '¿Qué diferencia hay entre contratar a un creador de páginas web a medida y usar una plantilla o agencia?'
                : 'Why hire an independent website creator instead of using a template or an agency?',
              'acceptedAnswer': {
                '@type': 'Answer',
                'text': isEs
                  ? 'Hablas directamente con la persona que diseña y programa tu web, sin comerciales ni sobrecostes de agencia. Además, en lugar de usar plantillas genéricas lentas, construyo tu sitio a medida (con tecnologías modernas o WordPress optimizado) para que sea rápido, único y fácil de mantener.'
                  : 'You speak directly with the person designing and building your website—no middlemen or agency markups. Instead of slow generic templates, your site is custom-built (with modern frameworks or clean WordPress) so it is fast, distinctive, and easy to maintain.'
              }
            },
            {
              '@type': 'Question',
              'name': isEs
                ? '¿Mi página web saldrá en Google cuando busquen mi negocio?'
                : 'Will my website appear on Google when customers search for my business?',
              'acceptedAnswer': {
                '@type': 'Answer',
                'text': isEs
                  ? 'Sí. Dejo configurado el posicionamiento SEO técnico y local desde el primer día: estructura pensada para buscadores, velocidad optimizada, adaptación completa a móviles, datos estructurados para Google (Novelda, Alicante o alcance nacional/internacional) y alta en Google Search Console.'
                  : 'Yes. Technical and local SEO are built in from day one: search-friendly structure, fast Core Web Vitals, full mobile responsiveness, structured data for local (Alicante / Costa Blanca) or international searches, and Google Search Console setup.'
              }
            },
            {
              '@type': 'Question',
              'name': isEs
                ? '¿Te encargas también del dominio, el alojamiento y el correo profesional?'
                : 'Do you also handle the domain, hosting, and professional email?',
              'acceptedAnswer': {
                '@type': 'Answer',
                'text': isEs
                  ? 'Sí, si no sabes por dónde empezar me encargo de asesorarte y dejarlo todo configurado a tu nombre: dominio, alojamiento seguro con certificado SSL, correo corporativo y formación básica para que puedas editar tus textos o imágenes si lo necesitas.'
                  : 'Yes. If you don\'t know where to start, I guide you and set everything up in your name: domain, secure SSL hosting, business email, and a quick walkthrough so you can edit text or images whenever you like.'
              }
            },
            {
              '@type': 'Question',
              'name': isEs
                ? '¿Qué tipo de páginas web y proyectos puedes crear?'
                : 'What types of websites and projects can you build?',
              'acceptedAnswer': {
                '@type': 'Answer',
                'text': isEs
                  ? 'Creo páginas web para negocios locales y autónomos, webs corporativas y bilingües (ES/EN) para empresas y exportadoras, landing pages para captar clientes, tiendas online (e-commerce) con pasarela de pago, aplicaciones web a medida y rediseños completos de webs antiguas.'
                  : 'I create custom websites for local businesses and freelancers, corporate and bilingual (ES/EN) websites, lead-generation landing pages, full e-commerce stores with payment gateways, bespoke web apps, and complete redesigns of outdated websites.'
              }
            }
          ]
        },
        {
          '@type': 'WebSite',
          '@id': 'https://tech.novelda.es/#website',
          'name': 'Novelda Tech',
          'url': 'https://tech.novelda.es',
          'description': isEs
            ? 'Web oficial del evento tecnológico Novelda Tech diseñada y desarrollada a medida con reservas, agenda y SEO local.'
            : 'Official website for the Novelda Tech event engineered with custom WordPress, bookings, schedule, and local SEO.',
          'creator': { '@id': `${SITE_URL}/#localbusiness` },
          'author': { '@id': `${SITE_URL}/#person` }
        },
        {
          '@type': 'WebSite',
          '@id': 'https://www.kaiacrecerenconexion.com/#website',
          'name': 'KAIA — Crecer en Conexión',
          'url': 'https://www.kaiacrecerenconexion.com',
          'description': isEs
            ? 'Web corporativa bilingüe (ES/EN) y catálogo de servicios diseñada y desarrollada a medida en Novelda.'
            : 'Bilingual (ES/EN) corporate website and services catalog custom designed and built in Novelda.',
          'creator': { '@id': `${SITE_URL}/#localbusiness` },
          'author': { '@id': `${SITE_URL}/#person` }
        },
        {
          '@type': 'BreadcrumbList',
          'itemListElement': [
            {
              '@type': 'ListItem',
              'position': 1,
              'name': isEs ? 'Inicio' : 'Home',
              'item': `${SITE_URL}/${lang}`
            },
            {
              '@type': 'ListItem',
              'position': 2,
              'name': isEs ? 'Solicitar Web' : 'Request Website',
              'item': pageUrl
            }
          ]
        }
      ]
    };
  }

  private buildLocalLandingSchema(local: LocalLandingContent, pageUrl: string, imageUrl: string): object {
    const isEs = local.lang === 'es';
    const servicesUrl = isEs ? `${SITE_URL}/es/solicitar-web` : `${SITE_URL}/en/request-website`;
    const areaServed = local.areaServed.map((area) => ({
      '@type': area.type,
      'name': area.name,
      ...(area.sameAs ? { 'sameAs': area.sameAs } : {})
    }));

    return {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebPage',
          '@id': `${pageUrl}#webpage`,
          'url': pageUrl,
          'name': local.seoTitle,
          'description': local.seoDescription,
          'inLanguage': isEs ? 'es-ES' : 'en-US',
          'isPartOf': { '@id': `${SITE_URL}/#website` },
          'about': { '@id': `${pageUrl}#service` },
          'primaryImageOfPage': imageUrl
        },
        {
          '@type': 'ProfessionalService',
          '@id': `${SITE_URL}/#localbusiness`,
          'name': isEs
            ? 'Pedro Moya — Diseño y Desarrollo Web en Novelda y Alicante'
            : 'Pedro Moya — Web Design & Custom Development in Alicante & Novelda',
          'url': servicesUrl,
          'sameAs': [
            'https://www.linkedin.com/in/pmoyagarcia/',
            'https://github.com/pedromg-dev'
          ],
          'image': imageUrl,
          'priceRange': '€€',
          'availableLanguage': ['Spanish', 'English'],
          'address': {
            '@type': 'PostalAddress',
            'addressLocality': 'Novelda',
            'postalCode': '03660',
            'addressRegion': 'Alicante',
            'addressCountry': 'ES'
          },
          'geo': {
            '@type': 'GeoCoordinates',
            'latitude': 38.3833,
            'longitude': -0.7667
          }
        },
        {
          '@type': 'Service',
          '@id': `${pageUrl}#service`,
          'name': local.serviceName,
          'description': local.serviceDescription,
          'serviceType': isEs ? 'Diseño y desarrollo web' : 'Web design and development',
          'provider': { '@id': `${SITE_URL}/#localbusiness` },
          'areaServed': areaServed,
          'url': pageUrl
        },
        {
          '@type': 'FAQPage',
          '@id': `${pageUrl}#faq`,
          'mainEntity': local.faqs.map((faq) => ({
            '@type': 'Question',
            'name': faq.question,
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': faq.answer
            }
          }))
        },
        {
          '@type': 'BreadcrumbList',
          'itemListElement': [
            {
              '@type': 'ListItem',
              'position': 1,
              'name': local.breadcrumbHome,
              'item': `${SITE_URL}/${local.lang}`
            },
            {
              '@type': 'ListItem',
              'position': 2,
              'name': local.breadcrumbServices,
              'item': servicesUrl
            },
            {
              '@type': 'ListItem',
              'position': 3,
              'name': local.breadcrumbLabel,
              'item': pageUrl
            }
          ]
        }
      ]
    };
  }
}
