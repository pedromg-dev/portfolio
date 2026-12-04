import { Inject, Injectable } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { Meta, Title } from '@angular/platform-browser';
import { Lang, SITE_URL } from './i18n.service';

export type SeoPageKind =
  | 'hub'
  | 'portfolio'
  | 'services'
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
    const clean = url.split(/[?#]/)[0].toLowerCase();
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
    const kind = this.resolvePageKind(url);
    const isEs = lang === 'es';
    const imageUrl = `${SITE_URL}/assets/images/portfolio-image-project.png`;

    this.document.documentElement.lang = lang;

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
        xDefaultUrl: `${SITE_URL}/en`,
        ogType: 'website',
        siteName: isEs
          ? 'Pedro Antonio Moya García — Portfolio & Desarrollo Web'
          : 'Pedro Antonio Moya García — Portfolio & Web Studio',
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
        xDefaultUrl: `${SITE_URL}/en/portfolio`,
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
        ? 'Páginas Web en Novelda y a Medida | Desarrollador Web — Pedro Moya'
        : 'Custom Websites in Novelda & Online | Web Developer — Pedro Moya';
      const description = isEs
        ? 'Desarrollador web en Novelda (Alicante) y online. Diseño y desarrollo de páginas web a medida para empresas, pymes y autónomos: webs rápidas, seguras y optimizadas para posicionar en Google.'
        : 'Independent web developer in Novelda (Alicante) and 100% remote. Bespoke, fast, SEO-ready websites and web applications engineered for businesses and independent professionals.';
      const keywords = isEs
        ? 'solicitar pagina web, paginas web a medida, paginas web novelda, diseño web novelda, wordpress a medida, desarrollador next.js, crear pagina web empresa, desarrollador web novelda, paginas web elda, paginas web elche, paginas web alicante, desarrollo web espana, diseno web profesional'
        : 'request custom website, bespoke website development, custom wordpress, next.js developer, custom website novelda, web developer alicante, business website development, freelance web engineer spain, seo web design';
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
          ? 'Pedro Moya — Páginas Web a Medida en Novelda y Online'
          : 'Pedro Moya — Custom Web Engineering',
        lang,
        imageUrl,
        imageAlt: pageTitle
      });

      this.meta.updateTag({ name: 'keywords', content: keywords });
      this.meta.updateTag({ name: 'geo.region', content: 'ES-A' });
      this.meta.updateTag({ name: 'geo.placename', content: 'Novelda' });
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
    esUrl: string;
    enUrl: string;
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
    this.meta.updateTag({ property: 'og:locale:alternate', content: cfg.lang === 'es' ? 'en_US' : 'es_ES' });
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
    this.setLink('alternate', cfg.esUrl, 'es');
    this.setLink('alternate', cfg.enUrl, 'en');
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
          '@type': ['LocalBusiness', 'ProfessionalService'],
          '@id': `${SITE_URL}/#localbusiness`,
          'name': isEs
            ? 'Pedro Moya — Desarrollo de Páginas Web a Medida'
            : 'Pedro Moya — Custom Website Development',
          'alternateName': [
            'Pedro Moya Desarrollo Web Novelda',
            'Páginas Web a Medida Novelda',
            'Diseño Web Novelda - Pedro Moya García'
          ],
          'url': pageUrl,
          'logo': imageUrl,
          'image': imageUrl,
          'description': pageDescription,
          'priceRange': '€€',
          'currenciesAccepted': 'EUR',
          'paymentAccepted': 'Cash, Credit Card, Bank Transfer',
          'address': {
            '@type': 'PostalAddress',
            'streetAddress': 'Novelda',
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
            { '@type': 'City', 'name': 'Novelda', 'sameAs': 'https://es.wikipedia.org/wiki/Novelda' },
            { '@type': 'City', 'name': 'Elda', 'sameAs': 'https://es.wikipedia.org/wiki/Elda' },
            { '@type': 'City', 'name': 'Petrer', 'sameAs': 'https://es.wikipedia.org/wiki/Petrer' },
            { '@type': 'City', 'name': 'Aspe', 'sameAs': 'https://es.wikipedia.org/wiki/Aspe' },
            { '@type': 'City', 'name': 'Monforte del Cid' },
            { '@type': 'City', 'name': 'Elche', 'sameAs': 'https://es.wikipedia.org/wiki/Elche' },
            { '@type': 'City', 'name': 'Alicante', 'sameAs': 'https://es.wikipedia.org/wiki/Alicante' },
            { '@type': 'AdministrativeArea', 'name': 'Comunidad Valenciana' },
            { '@type': 'Country', 'name': 'España' },
            { '@type': 'Country', 'name': 'Worldwide' }
          ],
          'founder': {
            '@type': 'Person',
            '@id': `${SITE_URL}/#person`,
            'name': 'Pedro Antonio Moya García',
            'jobTitle': 'Senior Full-Stack & Web Developer',
            'url': `${SITE_URL}/${lang}/portfolio`
          },
          'knowsAbout': [
            'Páginas web a medida',
            'Páginas web en Novelda',
            'WordPress a medida',
            'Desarrollo Next.js',
            'Diseño web profesional',
            'Desarrollo web telemático',
            'Posicionamiento SEO en Google',
            'Desarrollo frontend Angular',
            'Desarrollo backend .NET',
            'Tiendas online e-commerce',
            'Optimización Core Web Vitals'
          ],
          'hasOfferCatalog': {
            '@type': 'OfferCatalog',
            'name': isEs ? 'Servicios de Desarrollo Web' : 'Web Development Services',
            'itemListElement': [
              {
                '@type': 'Offer',
                'itemOffered': {
                  '@type': 'Service',
                  'name': isEs ? 'Páginas Web Corporativas a Medida' : 'Bespoke Corporate Websites',
                  'description': isEs
                    ? 'Sitios web profesionales multi-página para empresas y pymes en Novelda, Alicante y toda España.'
                    : 'Professional corporate websites for businesses locally and worldwide.'
                }
              },
              {
                '@type': 'Offer',
                'itemOffered': {
                  '@type': 'Service',
                  'name': isEs ? 'Landing Pages de Alta Conversión' : 'High-Converting Landing Pages',
                  'description': isEs
                    ? 'Páginas de captación optimizadas para posicionar en Google y captar clientes.'
                    : 'Lead generation landing pages optimized to rank on Google.'
                }
              },
              {
                '@type': 'Offer',
                'itemOffered': {
                  '@type': 'Service',
                  'name': isEs ? 'Tiendas Online (E-Commerce) a Medida' : 'Custom E-Commerce Stores',
                  'description': isEs
                    ? 'Comercio electrónico a medida con pasarelas de pago seguras para marcas y empresas.'
                    : 'Custom e-commerce stores with secure payment gateways.'
                }
              },
              {
                '@type': 'Offer',
                'itemOffered': {
                  '@type': 'Service',
                  'name': isEs ? 'Rediseño y Posicionamiento SEO en Google' : 'Website Redesign & Google SEO',
                  'description': isEs
                    ? 'Modernización y optimización de velocidad para salir en los primeros resultados de Google.'
                    : 'Speed optimization and technical SEO to rank effectively on Google.'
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
                ? '¿Dónde ofreces tus servicios de desarrollo web?'
                : 'Where do you offer your web development services?',
              'acceptedAnswer': {
                '@type': 'Answer',
                'text': isEs
                  ? 'Trabajo de forma 100% telemática con clientes de toda España y el extranjero, y cuento con sede y atención presencial en Novelda (Alicante) y comarca del Vinalopó (Elda, Petrer, Aspe, Monforte del Cid, Elche). Puedes gestionar todo tu proyecto cómodamente a distancia o con reuniones presenciales si estás en la zona.'
                  : 'I work 100% remotely with clients across Spain and internationally, while offering in-person collaboration in Novelda (Alicante) and the Vinalopo region (Elda, Petrer, Elche). You can manage your entire project comfortably online or meet locally.'
              }
            },
            {
              '@type': 'Question',
              'name': isEs
                ? '¿Cómo conseguir que mi página web salga la primera en Google?'
                : 'How can my website rank #1 on Google?',
              'acceptedAnswer': {
                '@type': 'Answer',
                'text': isEs
                  ? 'Implementando SEO técnico avanzado desde el primer día: arquitectura semántica limpia, datos estructurados Schema.org (con geolocalización para Novelda y Alicante y relevancia para búsquedas nacionales), tiempos de carga en milisegundos (Core Web Vitals), diseño móvil responsive y registro directo en Google Search Console.'
                  : 'By implementing advanced technical SEO from day one: clean semantic HTML, geolocated Schema.org structured data, sub-second load times (Google Core Web Vitals), 100% responsive mobile design, and Google Search Console indexing.'
              }
            },
            {
              '@type': 'Question',
              'name': isEs
                ? '¿Por qué contratar a un desarrollador web independiente en vez de una agencia?'
                : 'Why work with an independent software engineer instead of an agency?',
              'acceptedAnswer': {
                '@type': 'Answer',
                'text': isEs
                  ? 'Obtienes trato directo con el ingeniero de software que programa tu web, sin intermediarios, comerciales ni sobrecostes de agencia. Máxima agilidad, código limpio con tecnologías como Next.js, Angular, .NET, Tailwind o WordPress a medida (sin plantillas genéricas lentas), y presupuesto cerrado garantizado.'
                  : 'You communicate directly with the engineer coding your project—no middlemen, no sales reps, and no agency overhead. Fast delivery, clean code with Next.js, Angular, .NET, Tailwind, or custom WordPress instead of bloated templates, and a transparent fixed-price quote.'
              }
            },
            {
              '@type': 'Question',
              'name': isEs
                ? '¿Qué tipo de proyectos y páginas web desarrollas?'
                : 'What types of web projects do you develop?',
              'acceptedAnswer': {
                '@type': 'Answer',
                'text': isEs
                  ? 'Desarrollo desde landing pages de captación y sitios web corporativos para pymes y empresas hasta tiendas online (e-commerce) completas con pasarela de pago, aplicaciones web y portales a medida (SaaS), así como modernización completa de webs existentes.'
                  : 'From lead-generation landing pages and corporate websites to complete e-commerce stores with secure checkout, custom web apps/SaaS, and modernization of existing websites.'
              }
            },
            {
              '@type': 'Question',
              'name': isEs
                ? '¿Cómo solicitar presupuesto para mi proyecto?'
                : 'How do I request a quote for my project?',
              'acceptedAnswer': {
                '@type': 'Answer',
                'text': isEs
                  ? 'Rellena el formulario de esta página indicando el tipo de web que necesitas y los detalles del proyecto. Tanto si estás en Novelda, Alicante o en cualquier otra ciudad, te responderé en menos de 24 horas laborables con una propuesta técnica y económica detallada sin compromiso.'
                  : 'Complete the form on this page with your project goals. Whether you are located in Novelda, Alicante, or anywhere else worldwide, you will receive a comprehensive technical proposal and fixed-scope quote within 24 business hours.'
              }
            }
          ]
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
}
