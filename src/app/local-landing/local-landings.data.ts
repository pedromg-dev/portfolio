import { Lang } from '../i18n.service';

export type LocalLandingKey =
  | 'novelda'
  | 'alicante'
  | 'elda-petrer'
  | 'villena'
  | 'aspe-monforte';

export interface LocalSectorItem {
  tag: string;
  title: string;
  description: string;
}

export interface LocalServiceItem {
  title: string;
  description: string;
}

export interface LocalCaseStudy {
  id: string;
  title: string;
  subtitle: string;
  url: string;
  desktopSrc: string;
  mobileSrc: string;
  alt: string;
  challenge: string;
  solution: string;
  result: string;
}

export interface LocalFaqItem {
  question: string;
  answer: string;
}

export interface LocalAreaServed {
  type: 'City' | 'AdministrativeArea' | 'Place';
  name: string;
  sameAs?: string;
}

export interface LocalLandingContent {
  key: LocalLandingKey;
  lang: Lang;
  slug: string;
  alternateEnSlug?: string;
  alternateEsSlug?: string;
  cityShortLabel: string;
  breadcrumbLabel: string;
  seoTitle: string;
  seoDescription: string;
  geoPlacename: string;
  geoPosition: string;
  geoIcbm: string;
  serviceName: string;
  serviceDescription: string;
  areaServed: LocalAreaServed[];
  h1: string;
  heroSubtitle: string;
  heroPrimaryCta: string;
  heroSecondaryCta: string;
  breadcrumbHome: string;
  breadcrumbServices: string;
  sectorsHeading: string;
  sectorsIntro: string;
  sectors: LocalSectorItem[];
  servicesHeading: string;
  services: LocalServiceItem[];
  casesHeading: string;
  casesIntro: string;
  challengeLabel: string;
  solutionLabel: string;
  resultLabel: string;
  visitLabel: string;
  cases: LocalCaseStudy[];
  proximityHeading: string;
  proximityDistanceLabel: string;
  proximityTitle: string;
  proximityBody: string;
  proximityHighlights: string[];
  proximityCta: string;
  proximityPortfolioLink: string;
  faqHeading: string;
  faqSubtitle: string;
  faqs: LocalFaqItem[];
  relatedHeading: string;
  relatedServicesLabel: string;
  relatedPortfolioLabel: string;
}

const SHARED_CASES_ES: LocalCaseStudy[] = [
  {
    id: 'tech-novelda',
    title: 'Novelda Tech 2026',
    subtitle: 'Feria Tecnológica · WordPress a medida y reservas',
    url: 'https://tech.novelda.es',
    desktopSrc: 'assets/images/showcase/tech-novelda-desktop-1.webp',
    mobileSrc: 'assets/images/showcase/tech-novelda-mobile-1.webp',
    alt: 'Web oficial de Novelda Tech 2026 diseñada y desarrollada por Pedro Moya',
    challenge:
      'Centralizar la 7ª edición de la Feria Tecnológica de Novelda en una web rápida para móvil, capaz de gestionar reservas, agenda de ponencias y talleres escolares sin depender de plantillas pesadas.',
    solution:
      'Desarrollo en WordPress a medida con arquitectura ligera, bloques de programa claros, cuenta atrás, modo claro/oscuro y marcado técnico orientado al SEO local en Novelda.',
    result:
      'Sitio oficial en producción con navegación inmediata en móvil y escritorio, alta claridad informativa y visibilidad orgánica para búsquedas del evento en la comarca.'
  },
  {
    id: 'kaia',
    title: 'KAIA — Crecer en Conexión',
    subtitle: 'Web corporativa bilingüe (ES/EN) y tienda online · Novelda',
    url: 'https://www.kaiacrecerenconexion.com',
    desktopSrc: 'assets/images/showcase/kaia-desktop-1.webp',
    mobileSrc: 'assets/images/showcase/kaia-mobile-1.webp',
    alt: 'Web corporativa bilingüe y tienda online KAIA Crecer en Conexión en Novelda',
    challenge:
      'Dar presencia digital cálida y profesional a un espacio educativo Montessori en Novelda que necesitaba explicar sus servicios en español e inglés y vender materiales online cumpliendo el RGPD.',
    solution:
      'Diseño y desarrollo a medida con catálogo de servicios modular, tienda online integrada con carrito de compra, contenido bilingüe ES/EN y estructura SEO local desde el primer día.',
    result:
      'Plataforma bilingüe en producción, rápida y orientada a la conversión de familias y centros educativos tanto de Novelda y Alicante como de fuera de la provincia.'
  }
];

const SHARED_CASES_EN: LocalCaseStudy[] = [
  {
    id: 'tech-novelda',
    title: 'Novelda Tech 2026',
    subtitle: 'Technology Fair · Custom WordPress & attendee bookings',
    url: 'https://tech.novelda.es',
    desktopSrc: 'assets/images/showcase/tech-novelda-desktop-1.webp',
    mobileSrc: 'assets/images/showcase/tech-novelda-mobile-1.webp',
    alt: 'Official Novelda Tech 2026 website engineered by Pedro Moya',
    challenge:
      'Unify the 7th edition of Novelda’s technology fair in a fast mobile-first website handling attendee registrations, speaker schedules, and school workshops without bloated templates.',
    solution:
      'Custom lightweight WordPress architecture with structured schedule blocks, countdown, light/dark mode, and technical local SEO setup for Novelda and Alicante.',
    result:
      'Live official event platform delivering crisp performance on mobile and desktop and strong organic discovery across the local tech community.'
  },
  {
    id: 'kaia',
    title: 'KAIA — Crecer en Conexión',
    subtitle: 'Bilingual (ES/EN) corporate website & online store · Novelda',
    url: 'https://www.kaiacrecerenconexion.com',
    desktopSrc: 'assets/images/showcase/kaia-desktop-1.webp',
    mobileSrc: 'assets/images/showcase/kaia-mobile-1.webp',
    alt: 'KAIA Crecer en Conexión bilingual corporate website and online store',
    challenge:
      'Create a warm, trustworthy online presence for a Montessori educational space in Alicante province that needed bilingual ES/EN service pages and GDPR-compliant e-commerce.',
    solution:
      'Bespoke design and development featuring a modular service catalog, integrated shopping cart, bilingual ES/EN routing, and built-in local SEO fundamentals.',
    result:
      'Fast bilingual website actively serving local families, international residents on the Costa Blanca, and educational centers.'
  }
];

export const LOCAL_LANDINGS: Record<string, LocalLandingContent> = {
  'es/diseno-web-novelda': {
    key: 'novelda',
    lang: 'es',
    slug: 'diseno-web-novelda',
    cityShortLabel: 'Novelda',
    breadcrumbLabel: 'Novelda',
    seoTitle: 'Diseño Web en Novelda | Páginas Web a Medida — Pedro Moya',
    seoDescription:
      'Diseñador web e ingeniero de software en Novelda (Alicante). Webs corporativas, tiendas online y SEO local para empresas de mármol, especias y comercio. Presupuesto en 24 h.',
    geoPlacename: 'Novelda, Alicante',
    geoPosition: '38.3833;-0.7667',
    geoIcbm: '38.3833, -0.7667',
    serviceName: 'Diseño y desarrollo web en Novelda',
    serviceDescription:
      'Creación de páginas web a medida, tiendas online, webs bilingües de exportación y posicionamiento SEO local para empresas y autónomos de Novelda (03660, Alicante).',
    areaServed: [
      { type: 'City', name: 'Novelda', sameAs: 'https://es.wikipedia.org/wiki/Novelda' },
      { type: 'AdministrativeArea', name: 'Medio Vinalopó' },
      { type: 'AdministrativeArea', name: 'Provincia de Alicante' }
    ],
    h1: 'Diseño web en Novelda',
    heroSubtitle:
      'Ingeniero de software y diseñador web con base en Novelda (03660). Creo páginas web rápidas, tiendas online y catálogos bilingües para empresas de mármol, especias, comercio y servicios — con reuniones presenciales en el municipio y presupuesto cerrado en 24 h.',
    heroPrimaryCta: 'Pedir presupuesto',
    heroSecondaryCta: 'Ver webs en Novelda',
    breadcrumbHome: 'Inicio',
    breadcrumbServices: 'Diseño web a medida',
    sectorsHeading: 'Webs pensadas para las empresas de Novelda',
    sectorsIntro:
      'No uso la misma plantilla para todo el mundo: conozco de cerca el tejido empresarial de Novelda y adapto cada estructura al tipo de cliente que buscas atraer, tanto local como internacional.',
    sectors: [
      {
        tag: 'Industria exportadora',
        title: 'Mármol, piedra natural y catálogos técnicos',
        description:
          'Webs corporativas sólidas y bilingües (ES/EN) para fábricas y comercializadoras de piedra natural: fichas de materiales, galerías de obra de carga rápida, descargas de catálogos y formularios para compradores B2B.'
      },
      {
        tag: 'Agroalimentación',
        title: 'Especias, azafrán y comercio de proximidad',
        description:
          'Páginas corporativas y tiendas online preparadas para vender tanto a distribuidores como a cliente final, con fichas claras, pasarela de pago segura y optimización para aparecer en Google.'
      },
      {
        tag: 'Servicios locales',
        title: 'Clínicas, despachos, academias y comercios',
        description:
          'Diseños claros y fiables para que un vecino de Novelda te encuentre al buscar en Google desde el móvil, entienda qué ofreces en segundos y te contacte por teléfono, WhatsApp o formulario.'
      },
      {
        tag: 'Cultura y eventos',
        title: 'Asociaciones, ferias e iniciativas locales',
        description:
          'Webs autogestionables con agenda, inscripciones o venta de entradas, ligeras y preparadas para soportar picos de visitas durante campañas y fechas clave.'
      }
    ],
    servicesHeading: 'Qué puedo crear para tu negocio en Novelda',
    services: [
      {
        title: 'Web corporativa a medida',
        description:
          'Páginas rápidas y claras diseñadas desde cero o en WordPress ligero, pensadas para transmitir confianza y posicionar en búsquedas de Novelda y la provincia de Alicante.'
      },
      {
        title: 'Tienda online (e-commerce)',
        description:
          'Catálogos de producto, carrito, pagos con tarjeta o transferencia, gestión sencilla de pedidos y arquitectura preparada para SEO y compras desde móvil.'
      },
      {
        title: 'Webs bilingües ES / EN',
        description:
          'Imprescindible para empresas de Novelda que exportan piedra, especias o uva. Estructura multilenguaje real con etiquetas hreflang para posicionar en España y en el extranjero.'
      },
      {
        title: 'Rediseño y SEO local',
        description:
          'Modernizo webs antiguas y lentas para mejorar su velocidad (Core Web Vitals), adaptarlas al móvil y dejar configurado Search Console y los datos estructurados.'
      }
    ],
    casesHeading: 'Proyectos reales en producción en Novelda',
    casesIntro:
      'A diferencia de agencias que publican páginas automáticas desde otra provincia, trabajo directamente desde Novelda y tengo webs locales reales funcionando hoy.',
    challengeLabel: 'Reto',
    solutionLabel: 'Solución',
    resultLabel: 'Resultado',
    visitLabel: 'Visitar web',
    cases: SHARED_CASES_ES,
    proximityHeading: 'Trato directo en Novelda, sin comerciales ni agencias',
    proximityDistanceLabel: 'Base en Novelda · 03660',
    proximityTitle: 'Nos vemos en persona cuando lo necesites',
    proximityBody:
      'Hablas directamente con la persona que diseña, programa y posiciona tu web. Combino más de 6 años de experiencia como ingeniero senior Full-Stack (.NET, Angular y arquitectura web) con un trato cercano para pymes y autónomos de Novelda.',
    proximityHighlights: [
      'Reunión presencial en Novelda para definir alcance y objetivos',
      'Presupuesto cerrado por escrito en menos de 24 horas laborables',
      'Entorno privado de pruebas para ver avances reales desde tu móvil',
      'Dominio, alojamiento SSL, correo profesional y alta en Google Search Console'
    ],
    proximityCta: 'Solicitar propuesta para Novelda',
    proximityPortfolioLink: 'Ver mi trayectoria técnica (.NET & Angular)',
    faqHeading: 'Preguntas frecuentes sobre diseño web en Novelda',
    faqSubtitle: 'Dudas habituales de negocios, autónomos y empresas locales antes de empezar.',
    faqs: [
      {
        question: '¿Podemos reunirnos en persona en Novelda para hablar de mi página web?',
        answer:
          'Sí. Resido y desarrollo mi actividad en Novelda (03660), así que podemos quedar presencialmente para revisar tu negocio, resolver dudas y definir la web paso a paso — o hacerlo por videollamada si prefieres ahorrar tiempo.'
      },
      {
        question: '¿Cuánto cuesta hacer una página web en Novelda?',
        answer:
          'Depende del alcance: una landing page de captación requiere menos inversión que una web corporativa bilingüe o una tienda online con catálogo y pagos. Cuéntame qué necesitas en el formulario y en menos de 24 horas laborables te envío un presupuesto cerrado y sin compromiso.'
      },
      {
        question: '¿Cuánto tarda en estar publicada la web?',
        answer:
          'Como referencia habitual, una landing page suele estar lista en 1–2 semanas, una web corporativa en 2–4 semanas y una tienda online o aplicación web a medida en 4–6 semanas, siempre con entregas intermedias para que revises los avances.'
      },
      {
        question: '¿Mi negocio aparecerá cuando busquen mis servicios en Google en Novelda?',
        answer:
          'Dejo la base técnica preparada desde el primer día: velocidad de carga optimizada, arquitectura semántica, adaptación total a móvil, datos estructurados locales para Novelda, sitemap y alta en Google Search Console. También te oriento para optimizar tu ficha de Google Business Profile.'
      },
      {
        question: '¿Trabajas solo con WordPress o también con desarrollo a medida?',
        answer:
          'Elijo la herramienta según tu proyecto: WordPress ligero a medida cuando necesitas editar contenidos con autonomía (como en Novelda Tech 2026) o desarrollo moderno a medida (Angular, Next.js o .NET) cuando prima la velocidad máxima, las integraciones o la lógica propia.'
      }
    ],
    relatedHeading: 'También diseño páginas web en municipios cercanos',
    relatedServicesLabel: 'Ver todos los servicios y formulario',
    relatedPortfolioLabel: 'Portfolio técnico'
  },

  'es/diseno-web-alicante': {
    key: 'alicante',
    lang: 'es',
    slug: 'diseno-web-alicante',
    alternateEnSlug: 'web-design-alicante',
    cityShortLabel: 'Alicante',
    breadcrumbLabel: 'Alicante',
    seoTitle: 'Diseño Web en Alicante | Desarrollo Web a Medida — Pedro Moya',
    seoDescription:
      'Diseño y desarrollo web en Alicante, Elche y provincia. Webs corporativas bilingües ES/EN, tiendas online y aplicaciones a medida con ingeniero senior. Presupuesto en 24 h.',
    geoPlacename: 'Alicante, España',
    geoPosition: '38.3452;-0.4810',
    geoIcbm: '38.3452, -0.4810',
    serviceName: 'Diseño y desarrollo web en Alicante',
    serviceDescription:
      'Diseño de páginas web corporativas, sitios bilingües ES/EN, tiendas online y aplicaciones web a medida para pymes y empresas en Alicante capital, Elche, San Vicente del Raspeig, Sant Joan y toda la provincia.',
    areaServed: [
      { type: 'City', name: 'Alicante', sameAs: 'https://es.wikipedia.org/wiki/Alicante' },
      { type: 'City', name: 'Elche', sameAs: 'https://es.wikipedia.org/wiki/Elche' },
      { type: 'City', name: 'San Vicente del Raspeig' },
      { type: 'City', name: "Sant Joan d'Alacant" },
      { type: 'Place', name: 'Costa Blanca' },
      { type: 'AdministrativeArea', name: 'Provincia de Alicante' }
    ],
    h1: 'Diseño web en Alicante',
    heroSubtitle:
      'Desarrollo de páginas web a medida, tiendas online y software web para empresas de Alicante capital, Elche, San Vicente, Sant Joan y la Costa Blanca. Calidad técnica de ingeniero senior y trato directo, sin sobrecostes de agencia.',
    heroPrimaryCta: 'Solicitar presupuesto',
    heroSecondaryCta: 'Ver casos reales',
    breadcrumbHome: 'Inicio',
    breadcrumbServices: 'Diseño web a medida',
    sectorsHeading: 'Soluciones web para empresas de la provincia de Alicante',
    sectorsIntro:
      'Trabajo tanto con negocios de Alicante capital y Elche como con empresas de servicios, turismo e industria de la Costa Blanca que necesitan una web rápida, creíble y bien posicionada.',
    sectors: [
      {
        tag: 'Servicios B2B y pymes',
        title: 'Despachos, clínicas, consultoras y empresas de servicios',
        description:
          'Arquitectura web orientada a transmitir autoridad y convertir visitas en contactos cualificados, con formularios protegidos, cumplimiento RGPD y velocidad óptima en móvil.'
      },
      {
        tag: 'Costa Blanca internacional',
        title: 'Webs bilingües ES / EN para inmobiliaria, turismo y exportación',
        description:
          'Sitios pensados desde el inicio para público nacional y extranjero: rutas diferenciadas por idioma, etiquetas hreflang correctas y redacción clara en español e inglés profesional.'
      },
      {
        tag: 'Comercio y venta directa',
        title: 'Tiendas online rápidas y fáciles de gestionar',
        description:
          'E-commerce a medida o sobre base ligera, con fichas de producto orientadas a SEO, checkout seguro y estructura lista para campañas en Google o redes.'
      },
      {
        tag: 'Ingeniería web',
        title: 'Portales de clientes y aplicaciones web a medida',
        description:
          'Cuando una web informativa se queda corta, desarrollo aplicaciones web completas con backend en .NET, APIs y frontend moderno en Angular o Next.js.'
      }
    ],
    servicesHeading: 'Qué incluye trabajar conmigo en Alicante',
    services: [
      {
        title: 'Diseño y código limpio',
        description:
          'Sin temas reciclados ni constructores lentos que lastran tu posicionamiento. Cada proyecto se maqueta para cargar rápido en conexiones móviles reales.'
      },
      {
        title: 'SEO técnico y local',
        description:
          'Jerarquía de encabezados, metadatos, sitemap, datos estructurados Schema.org y alta en Google Search Console para empezar a captar tráfico orgánico.'
      },
      {
        title: 'Multilenguaje real (ES/EN)',
        description:
          'Experiencia profesional diaria trabajando en inglés en equipos europeos (Países Bajos y Alemania), clave para empresas de Alicante orientadas a clientes internacionales.'
      },
      {
        title: 'Acompañamiento completo',
        description:
          'Te asesoro con el dominio, el alojamiento SSL, el correo profesional y la puesta en producción para que la web sea 100 % tuya y fácil de mantener.'
      }
    ],
    casesHeading: 'Proyectos web reales en la provincia de Alicante',
    casesIntro:
      'Dos ejemplos recientes desarrollados para clientes reales en la provincia, con código limpio, soporte bilingüe y SEO local integrado.',
    challengeLabel: 'Reto',
    solutionLabel: 'Solución',
    resultLabel: 'Resultado',
    visitLabel: 'Visitar web',
    cases: SHARED_CASES_ES,
    proximityHeading: 'A 25 minutos de Alicante capital y 100 % online',
    proximityDistanceLabel: 'Alicante · Elche · Costa Blanca',
    proximityTitle: 'Flexibilidad presencial o remota según prefieras',
    proximityBody:
      'Desde Novelda me desplazo fácilmente para reuniones presenciales en Alicante capital, Elche, San Vicente del Raspeig o Sant Joan d’Alacant. Si lo prefieres, gestionamos todo el proyecto mediante videollamadas breves y vistas previas en directo.',
    proximityHighlights: [
      'Trato directo con ingeniero senior Full-Stack (.NET, Angular y WordPress a medida)',
      'Presupuesto cerrado en menos de 24 horas laborables, sin intermediarios',
      'Experiencia bilingüe real para proyectos en español e inglés',
      'Optimización Core Web Vitals y SEO técnico incluidos de serie'
    ],
    proximityCta: 'Pedir propuesta para Alicante',
    proximityPortfolioLink: 'Ver portfolio técnico completo',
    faqHeading: 'Preguntas frecuentes sobre diseño web en Alicante',
    faqSubtitle: 'Información directa sobre metodología, plazos y alcance en la provincia de Alicante.',
    faqs: [
      {
        question: '¿Ofreces reuniones presenciales en Alicante capital y Elche?',
        answer:
          'Sí. Estoy a unos 25 minutos de Alicante y Elche, por lo que podemos reunirnos presencialmente al inicio del proyecto o en hitos clave, y combinarlo con seguimiento rápido online para no perder tiempo en desplazamientos.'
      },
      {
        question: '¿Qué ventaja tiene contratar a un desarrollador independiente frente a una agencia de Alicante?',
        answer:
          'Hablas directamente con quien diseña y programa tu web, sin capas comerciales ni costes de oficina repercutidos en tu factura. Además, aporto experiencia de más de 6 años en ingeniería de software internacional, lo que se traduce en webs más rápidas, mantenibles y preparadas para crecer.'
      },
      {
        question: '¿Puedes crear una página web en español e inglés para clientes extranjeros en la Costa Blanca?',
        answer:
          'Sí. Es una de mis especialidades: configuro URLs independientes por idioma, etiquetas hreflang, contenido redactado con naturalidad en ambos idiomas y SEO orientado tanto a búsquedas en español como en inglés.'
      },
      {
        question: '¿Cuánto tarda y cuánto cuesta una página web en Alicante?',
        answer:
          'Una landing page suele entregarse en 1–2 semanas, una web corporativa en 2–4 semanas y una tienda online en 4–6 semanas. El presupuesto es siempre cerrado tras revisar tus objetivos y te lo envío en menos de 24 horas laborables.'
      },
      {
        question: '¿También rediseñas páginas web antiguas que no posicionan en Google?',
        answer:
          'Sí. Analizo los problemas actuales de velocidad, arquitectura, estructura móvil y rastreo en Search Console, y planteo una migración ordenada con redirecciones 301 para no perder el tráfico existente.'
      }
    ],
    relatedHeading: 'Páginas de diseño web por localidades de Alicante',
    relatedServicesLabel: 'Ver servicios generales y formulario',
    relatedPortfolioLabel: 'Portfolio técnico'
  },

  'en/web-design-alicante': {
    key: 'alicante',
    lang: 'en',
    slug: 'web-design-alicante',
    alternateEsSlug: 'diseno-web-alicante',
    cityShortLabel: 'Alicante',
    breadcrumbLabel: 'Alicante & Costa Blanca',
    seoTitle: 'Web Design in Alicante & Costa Blanca | Custom Websites — Pedro Moya',
    seoDescription:
      'Freelance web designer and senior software engineer serving Alicante, Novelda, Elche & Costa Blanca. Fast bilingual ES/EN websites, e-commerce and SEO. Quote in 24 h.',
    geoPlacename: 'Alicante, Spain',
    geoPosition: '38.3452;-0.4810',
    geoIcbm: '38.3452, -0.4810',
    serviceName: 'Web Design & Custom Development in Alicante',
    serviceDescription:
      'Bespoke business websites, bilingual ES/EN sites, online stores, and custom web applications for companies in Alicante, Novelda, Elche, and across the Costa Blanca.',
    areaServed: [
      { type: 'City', name: 'Alicante', sameAs: 'https://es.wikipedia.org/wiki/Alicante' },
      { type: 'City', name: 'Novelda', sameAs: 'https://es.wikipedia.org/wiki/Novelda' },
      { type: 'City', name: 'Elche', sameAs: 'https://es.wikipedia.org/wiki/Elche' },
      { type: 'Place', name: 'Costa Blanca' },
      { type: 'AdministrativeArea', name: 'Alicante Province' }
    ],
    h1: 'Web design in Alicante & Costa Blanca',
    heroSubtitle:
      'Fast, bespoke websites, bilingual ES/EN platforms, and online stores built directly by a Senior Full-Stack Engineer based in Alicante province. In-person meetings across the Costa Blanca or 100% remote collaboration.',
    heroPrimaryCta: 'Request a quote',
    heroSecondaryCta: 'View live projects',
    breadcrumbHome: 'Home',
    breadcrumbServices: 'Custom websites',
    sectorsHeading: 'Websites built for Alicante & Costa Blanca businesses',
    sectorsIntro:
      'Whether you run a local company targeting international residents or an export-focused business in Alicante province, your website needs clean bilingual architecture and reliable speed.',
    sectors: [
      {
        tag: 'Bilingual ES / EN',
        title: 'Real estate, hospitality & international services',
        description:
          'Proper multi-language routing, natural Spanish and English copy, hreflang setup, and clear enquiry flows tailored for European buyers and Costa Blanca residents.'
      },
      {
        tag: 'Export & B2B',
        title: 'Industry, manufacturing & technical catalogs',
        description:
          'Structured product catalogs, downloadable specs, and fast mobile browsing for stone, wine, agri-food, and footwear exporters across Alicante and the Vinalopó corridor.'
      },
      {
        tag: 'E-commerce',
        title: 'Online stores engineered to convert',
        description:
          'Fast product browsing, secure checkout, GDPR compliance, and technical SEO foundations without bloated page-builder overhead.'
      },
      {
        tag: 'Custom software',
        title: 'Client portals & bespoke web apps',
        description:
          'End-to-end engineering with .NET, Angular, or modern SSR frameworks when standard brochure websites cannot cover your workflow.'
      }
    ],
    servicesHeading: 'What is included in your project',
    services: [
      {
        title: 'Clean custom engineering',
        description:
          'Every site is hand-built for fast loading on real mobile networks—either with modern frameworks or lightweight custom WordPress.'
      },
      {
        title: 'Technical & local SEO',
        description:
          'Semantic headings, structured data, XML sitemap, Core Web Vitals tuning, and Google Search Console setup from launch day.'
      },
      {
        title: 'Native Spanish & fluent English',
        description:
          'With 6+ years working in English across the Netherlands and Germany, I handle bilingual projects seamlessly with no lost-in-translation friction.'
      },
      {
        title: 'Transparent fixed quote',
        description:
          'Clear deliverables, milestone previews in a private staging link, and a written fixed-price proposal within 24 business hours.'
      }
    ],
    casesHeading: 'Live client websites in Alicante province',
    casesIntro:
      'Real projects launched for local clients, featuring bilingual support, custom architecture, and local SEO.',
    challengeLabel: 'Challenge',
    solutionLabel: 'Solution',
    resultLabel: 'Outcome',
    visitLabel: 'Visit website',
    cases: SHARED_CASES_EN,
    proximityHeading: 'Local presence on the Costa Blanca, remote-ready worldwide',
    proximityDistanceLabel: 'Novelda · Alicante · Remote',
    proximityTitle: 'Direct collaboration with the engineer building your site',
    proximityBody:
      'No account managers or agency markups. Meet in person across Alicante city, Elche, Novelda, and nearby towns, or run the entire project smoothly through focused video calls and live staging previews.',
    proximityHighlights: [
      'Direct contact with a Senior Full-Stack Engineer (6+ years international)',
      'Written fixed-price quote within 24 business hours',
      'Full bilingual ES/EN SEO architecture and hreflang implementation',
      'Domain, SSL hosting, business email guidance, and Search Console setup'
    ],
    proximityCta: 'Request a custom quote',
    proximityPortfolioLink: 'View senior engineering portfolio',
    faqHeading: 'Frequently asked questions',
    faqSubtitle: 'Clear answers for businesses in Alicante, the Costa Blanca, and remote clients.',
    faqs: [
      {
        question: 'Can we work together in English and meet in Alicante?',
        answer:
          'Yes. I speak fluent English professionally (having worked for years in the Netherlands and Germany) and I am based in Novelda, 25 minutes from Alicante city and Elche. We can meet in person or work 100% online.'
      },
      {
        question: 'How long does it take to launch a website?',
        answer:
          'Typical timelines are 1–2 weeks for a landing page, 2–4 weeks for a corporate or bilingual business website, and 4–6 weeks for an e-commerce store or custom web app.'
      },
      {
        question: 'Will my site be ready to rank on Google in both Spanish and English?',
        answer:
          'Yes. I set up dedicated language URLs, canonical and hreflang tags, structured data, fast Core Web Vitals, clean heading hierarchies, and Google Search Console registration.'
      },
      {
        question: 'Do you redesign outdated WordPress or agency websites?',
        answer:
          'Yes. I audit load speed, mobile usability, and indexing issues, then rebuild or streamline your site with proper 301 redirects so you keep existing search rankings.'
      }
    ],
    relatedHeading: 'Explore more',
    relatedServicesLabel: 'All web development services & quote form',
    relatedPortfolioLabel: 'Engineering portfolio'
  },

  'es/diseno-web-elda-petrer': {
    key: 'elda-petrer',
    lang: 'es',
    slug: 'diseno-web-elda-petrer',
    cityShortLabel: 'Elda y Petrer',
    breadcrumbLabel: 'Elda y Petrer',
    seoTitle: 'Diseño Web en Elda y Petrer | Páginas Web a Medida — Pedro Moya',
    seoDescription:
      'Diseño y desarrollo web para empresas de Elda y Petrer (a 10 min de Novelda). Catálogos de calzado, tiendas online, webs industriales y SEO local. Presupuesto en 24 h.',
    geoPlacename: 'Elda y Petrer, Alicante',
    geoPosition: '38.4778;-0.7955',
    geoIcbm: '38.4778, -0.7955',
    serviceName: 'Diseño y desarrollo web en Elda y Petrer',
    serviceDescription:
      'Creación de páginas web a medida, catálogos B2B para calzado y marroquinería, tiendas online y posicionamiento SEO local para empresas de Elda y Petrer.',
    areaServed: [
      { type: 'City', name: 'Elda', sameAs: 'https://es.wikipedia.org/wiki/Elda' },
      { type: 'City', name: 'Petrer', sameAs: 'https://es.wikipedia.org/wiki/Petrer' },
      { type: 'AdministrativeArea', name: 'Medio Vinalopó' },
      { type: 'AdministrativeArea', name: 'Provincia de Alicante' }
    ],
    h1: 'Diseño web en Elda y Petrer',
    heroSubtitle:
      'A solo 10 minutos por la A-31. Diseño páginas web rápidas, catálogos B2B de calzado y componentes, y tiendas online para pymes y comercios de Elda y Petrer — con atención presencial y trato directo sin intermediarios.',
    heroPrimaryCta: 'Pedir presupuesto',
    heroSecondaryCta: 'Ver proyectos reales',
    breadcrumbHome: 'Inicio',
    breadcrumbServices: 'Diseño web a medida',
    sectorsHeading: 'Webs adaptadas al motor industrial y comercial de Elda–Petrer',
    sectorsIntro:
      'Elda y Petrer comparten un ecosistema único de calzado, industria auxiliar y comercio activo. Tu web tiene que reflejar la calidad real de tu producto y cargar rápido en el móvil de quien te compara.',
    sectors: [
      {
        tag: 'Calzado y piel',
        title: 'Marcas de calzado, marroquinería y componentes',
        description:
          'Catálogos visuales de colecciones que cargan al instante sin sacrificar nitidez, áreas B2B para distribuidores y showrooms, soporte bilingüe ES/EN para ferias internacionales y tiendas online de venta directa.'
      },
      {
        tag: 'Polígonos industriales',
        title: 'Empresas de Campo Alto, Finca Lacy y Salinetas',
        description:
          'Webs industriales serias y actualizadas para proveedores, talleres y fabricantes: servicios bien estructurados, certificaciones visibles, contacto rápido para presupuestos y buena imagen ante clientes europeos.'
      },
      {
        tag: 'Comercio y servicios',
        title: 'Negocios locales, clínicas, centros y autónomos',
        description:
          'Páginas orientadas a captar clientes de Elda, Petrer y el resto del valle cuando buscan tu servicio en Google, con mapa, horario, teléfono directo y formulario sencillo.'
      },
      {
        tag: 'Modernización',
        title: 'Rediseño de webs antiguas o lentas',
        description:
          'Renuevo páginas desactualizadas en WordPress o plantillas pesadas que tardan en abrir o se ven mal en móvil, manteniendo tus URLs bien posicionadas con redirecciones limpias.'
      }
    ],
    servicesHeading: 'Servicios web disponibles para Elda y Petrer',
    services: [
      {
        title: 'Catálogos y webs de marca',
        description:
          'Presentación cuidada de colecciones, materiales y servicios industriales, preparada para destacar tanto en ferias como en búsquedas online.'
      },
      {
        title: 'Tiendas online rápidas',
        description:
          'E-commerce con tallas, variantes, gestión sencilla de stock, pasarela de pago segura y estructura SEO orientada a producto.'
      },
      {
        title: 'Desarrollo a medida',
        description:
          'Integraciones con ERP, áreas privadas para clientes o distribuidores y aplicaciones web con arquitectura limpia y escalable.'
      },
      {
        title: 'SEO local Elda y Petrer',
        description:
          'Optimización técnica desde el lanzamiento para empezar a posicionarte frente a agencias genéricas en las búsquedas reales de la zona.'
      }
    ],
    casesHeading: 'Webs reales creadas en la comarca del Vinalopó',
    casesIntro:
      'Proyectos recientes desarrollados para clientes de la zona vecina, con velocidad real y foco en posicionamiento local.',
    challengeLabel: 'Reto',
    solutionLabel: 'Solución',
    resultLabel: 'Resultado',
    visitLabel: 'Visitar web',
    cases: SHARED_CASES_ES,
    proximityHeading: 'A 10 minutos de Elda y Petrer por la A-31',
    proximityDistanceLabel: 'A 10 min · Medio Vinalopó',
    proximityTitle: 'Cercanía real de comarca, nivel técnico senior',
    proximityBody:
      'Trabajo desde Novelda, a un paso de Campo Alto, Finca Lacy, el centro de Elda y Petrer. Podemos reunirnos en tu empresa o taller para entender tu catálogo y procesos, o avanzar por videollamada con prototipos visibles en tu teléfono.',
    proximityHighlights: [
      'Desplazamiento rápido y presencial en Elda y Petrer',
      'Experiencia creando catálogos, tiendas online y webs bilingües ES/EN',
      'Presupuesto cerrado en menos de 24 horas laborables',
      'Código limpio, rápido en móvil y preparado para Google Search Console'
    ],
    proximityCta: 'Solicitar presupuesto para Elda–Petrer',
    proximityPortfolioLink: 'Ver mi experiencia como ingeniero senior',
    faqHeading: 'Preguntas frecuentes sobre diseño web en Elda y Petrer',
    faqSubtitle: 'Respuestas claras para fábricas, marcas de calzado, comercios y autónomos de la zona.',
    faqs: [
      {
        question: '¿Trabajas presencialmente con empresas de Elda y Petrer?',
        answer:
          'Sí. Estoy en Novelda, a unos 10 minutos por la A-31 de Elda, Petrer y sus polígonos industriales (Campo Alto, Finca Lacy y Salinetas). Podemos vernos en persona o llevar todo el seguimiento online.'
      },
      {
        question: '¿Hacéis tiendas online de calzado con tallas y colores o catálogos B2B?',
        answer:
          'Sí. Desarrollo tiendas online con variaciones de talla y color, gestión cómoda de inventario y pagos seguros, además de catálogos bilingües (español/inglés) para marcas que venden a distribuidores internacionales.'
      },
      {
        question: '¿Puedo mejorar mi web actual sin perder las visitas que ya tengo en Google?',
        answer:
          'Sí. Planifico el rediseño revisando qué páginas posicionan mejor, optimizo la velocidad móvil y aplico redirecciones 301 exactas para proteger tu posicionamiento al publicar la nueva versión.'
      },
      {
        question: '¿Cuánto cuesta y qué plazo tiene una página web en Elda o Petrer?',
        answer:
          'Las landing pages suelen estar listas en 1–2 semanas, las webs corporativas en 2–4 semanas y las tiendas online en 4–6 semanas. Te envío un presupuesto cerrado por escrito en menos de 24 horas laborables tras conocer tu idea.'
      }
    ],
    relatedHeading: 'Otras localidades donde desarrollo webs',
    relatedServicesLabel: 'Ver todos los servicios y formulario',
    relatedPortfolioLabel: 'Portfolio técnico'
  },

  'es/diseno-web-villena': {
    key: 'villena',
    lang: 'es',
    slug: 'diseno-web-villena',
    cityShortLabel: 'Villena',
    breadcrumbLabel: 'Villena',
    seoTitle: 'Diseño Web en Villena | Páginas Web y Tiendas Online — Pedro Moya',
    seoDescription:
      'Diseño web y tiendas online en Villena y Alto Vinalopó (a 20 min por la A-31). Webs para bodegas, enoturismo, industria, agroalimentación y comercio. Presupuesto en 24 h.',
    geoPlacename: 'Villena, Alicante',
    geoPosition: '38.6366;-0.8655',
    geoIcbm: '38.6366, -0.8655',
    serviceName: 'Diseño y desarrollo web en Villena',
    serviceDescription:
      'Diseño y desarrollo de páginas web corporativas, tiendas online, reservas de enoturismo y SEO local para bodegas, industria, cooperativas y comercios en Villena y Alto Vinalopó.',
    areaServed: [
      { type: 'City', name: 'Villena', sameAs: 'https://es.wikipedia.org/wiki/Villena' },
      { type: 'AdministrativeArea', name: 'Alto Vinalopó' },
      { type: 'AdministrativeArea', name: 'Provincia de Alicante' }
    ],
    h1: 'Diseño web en Villena',
    heroSubtitle:
      'Diseño páginas web a medida, tiendas online y webs bilingües para bodegas, industria, empresas de logística y comercio en Villena y el Alto Vinalopó. Trato cercano presencial (a 20 min por la A-31) o 100 % online.',
    heroPrimaryCta: 'Pedir presupuesto',
    heroSecondaryCta: 'Ver trabajos reales',
    breadcrumbHome: 'Inicio',
    breadcrumbServices: 'Diseño web a medida',
    sectorsHeading: 'Páginas web pensadas para los sectores clave de Villena',
    sectorsIntro:
      'Villena combina tradición vitivinícola y agrícola con un potente eje industrial y logístico en la A-31. Cada sector necesita una web distinta: desde vender vino online hasta captar presupuestos B2B.',
    sectors: [
      {
        tag: 'Vino y enoturismo',
        title: 'Bodegas, catas y venta directa D.O. Alicante',
        description:
          'Webs editoriales que transmiten identidad de bodega, reservas ágiles de visitas y catas desde el móvil, fichas de vino optimizadas para Google y tienda online bilingüe ES/EN para clientes europeos.'
      },
      {
        tag: 'Industria y logística',
        title: 'Empresas manufactureras, construcción y transporte',
        description:
          'Sitios corporativos robustos para empresas ubicadas en el eje industrial de Villena y la A-31: presentación clara de capacidades, certificaciones, flota o instalaciones y captación directa de clientes profesionales.'
      },
      {
        tag: 'Agroalimentación',
        title: 'Cooperativas, productos de proximidad y exportación',
        description:
          'Catálogos de temporada, información de trazabilidad y páginas preparadas en español e inglés para conectar con distribuidores nacionales e internacionales.'
      },
      {
        tag: 'Comercio local',
        title: 'Tiendas, clínicas, hostelería y autónomos',
        description:
          'Webs claras y rápidas pensadas para aparecer en las búsquedas locales de Villena y alrededores, facilitar el contacto inmediato y generar confianza desde el primer segundo.'
      }
    ],
    servicesHeading: 'Cómo te ayudo con tu web en Villena',
    services: [
      {
        title: 'Web corporativa profesional',
        description:
          'Estructura enfocada a negocio, textos claros, diseño limpio y velocidad real para destacar frente a competidores con webs anticuadas.'
      },
      {
        title: 'Tiendas online y reservas',
        description:
          'E-commerce completo para venta de vino, alimentación o comercio, y sistemas sencillos de reserva de visitas, citas o talleres.'
      },
      {
        title: 'Webs bilingües y SEO',
        description:
          'Configuración multilenguaje ES/EN para exportación o turismo, datos estructurados locales y alta en Google Search Console desde el lanzamiento.'
      },
      {
        title: 'Mantenimiento y evolución',
        description:
          'Código propio o WordPress limpio sin plugins superfluos, para que actualizar contenidos sea rápido y no tengas costes ocultos cada mes.'
      }
    ],
    casesHeading: 'Proyectos reales desarrollados en la provincia',
    casesIntro:
      'Aunque aún sumo nuevos clientes en el Alto Vinalopó, estos proyectos reales en producción muestran mi estándar de diseño, reservas y SEO local.',
    challengeLabel: 'Reto',
    solutionLabel: 'Solución',
    resultLabel: 'Resultado',
    visitLabel: 'Visitar web',
    cases: SHARED_CASES_ES,
    proximityHeading: 'A 20 minutos de Villena, trato directo de ingeniero',
    proximityDistanceLabel: 'A 20 min · Alto Vinalopó',
    proximityTitle: 'Reunión en Villena o avance cómodo por videollamada',
    proximityBody:
      'Trabajo desde Novelda, comunicado en línea recta con Villena por la A-31. No hay comerciales ni agencias en medio: diseñas y decides directamente con el ingeniero que programa tu sitio web.',
    proximityHighlights: [
      'Disponibilidad presencial en Villena y todo el Alto Vinalopó',
      'Especialización en webs de empresa, venta online y sistemas de reservas',
      'Entregas visibles en un enlace privado de pruebas durante todo el proyecto',
      'Presupuesto cerrado en menos de 24 horas laborables'
    ],
    proximityCta: 'Solicitar propuesta para Villena',
    proximityPortfolioLink: 'Ver portfolio técnico (.NET & Angular)',
    faqHeading: 'Preguntas frecuentes sobre diseño web en Villena',
    faqSubtitle: 'Lo que suelen preguntarme bodegas, pymes y negocios de Villena antes de contratar su web.',
    faqs: [
      {
        question: '¿Te desplazas a Villena para reunirnos o todo se hace online?',
        answer:
          'Ambas opciones están disponibles. Estoy a unos 20 minutos de Villena por la A-31, así que podemos reunirnos presencialmente al empezar o gestionar todo mediante videollamadas breves y vistas previas en directo.'
      },
      {
        question: '¿Puedes crear una web con tienda de vinos o reservas de catas para una bodega?',
        answer:
          'Sí. Integro venta online con gestión de cajas/botellas, envíos y pago seguro, junto con formularios o calendarios de reserva de enoturismo y soporte bilingüe español/inglés para turistas extranjeros.'
      },
      {
        question: '¿Qué necesito preparar antes de pedir presupuesto?',
        answer:
          'Con una breve descripción de tu negocio, qué quieres conseguir (más contactos, ventas online o renovar tu imagen) y si ya tienes dominio o web actual es suficiente. Te preparo una propuesta cerrada en menos de 24 horas laborables.'
      },
      {
        question: '¿Las webs quedan optimizadas para aparecer en Google en Villena?',
        answer:
          'Sí. Entrego la web con velocidad optimizada, diseño adaptado a móvil, datos estructurados locales, sitemap XML y alta en Google Search Console, además de recomendarte cómo reforzar tu ficha de Google Business Profile.'
      }
    ],
    relatedHeading: 'Otras localidades donde desarrollo webs',
    relatedServicesLabel: 'Ver todos los servicios y formulario',
    relatedPortfolioLabel: 'Portfolio técnico'
  },

  'es/diseno-web-aspe-monforte': {
    key: 'aspe-monforte',
    lang: 'es',
    slug: 'diseno-web-aspe-monforte',
    cityShortLabel: 'Aspe y Monforte del Cid',
    breadcrumbLabel: 'Aspe y Monforte del Cid',
    seoTitle: 'Diseño Web en Aspe y Monforte del Cid | Páginas Web — Pedro Moya',
    seoDescription:
      'Diseñador web a 5 min de Aspe y Monforte del Cid. Webs para cooperativas agrícolas, uva embolsada, polígonos Las Norias y Tres Hermanas, bodegas y comercio. Presupuesto en 24 h.',
    geoPlacename: 'Aspe y Monforte del Cid, Alicante',
    geoPosition: '38.3458;-0.7689',
    geoIcbm: '38.3458, -0.7689',
    serviceName: 'Diseño y desarrollo web en Aspe y Monforte del Cid',
    serviceDescription:
      'Diseño de páginas web a medida, tiendas online y SEO local para empresas agrícolas, polígonos industriales, bodegas, autónomos y comercios de Aspe y Monforte del Cid.',
    areaServed: [
      { type: 'City', name: 'Aspe', sameAs: 'https://es.wikipedia.org/wiki/Aspe' },
      { type: 'City', name: 'Monforte del Cid', sameAs: 'https://es.wikipedia.org/wiki/Monforte_del_Cid' },
      { type: 'AdministrativeArea', name: 'Medio Vinalopó' },
      { type: 'AdministrativeArea', name: 'Provincia de Alicante' }
    ],
    h1: 'Diseño web en Aspe y Monforte del Cid',
    heroSubtitle:
      'A solo 5 minutos de Aspe y Monforte del Cid. Creo páginas web rápidas, catálogos de exportación y tiendas online para empresas de uva y agricultura, negocios en Las Norias y Tres Hermanas, comercios y autónomos.',
    heroPrimaryCta: 'Pedir presupuesto',
    heroSecondaryCta: 'Ver casos reales',
    breadcrumbHome: 'Inicio',
    breadcrumbServices: 'Diseño web a medida',
    sectorsHeading: 'Webs a medida para empresas de Aspe y Monforte del Cid',
    sectorsIntro:
      'Al ser municipios pegados a Novelda, conozco de primera mano la actividad diaria del entorno: desde la exportación de uva de mesa hasta las naves de los polígonos industriales y el comercio de proximidad.',
    sectors: [
      {
        tag: 'Agricultura y exportación',
        title: 'Uva de mesa D.O.P. y cooperativas agrícolas',
        description:
          'Páginas corporativas y bilingües (ES/EN) para productores, almacenes y exportadoras de uva embolsada y producto agrícola: variedades, calendario de campaña, certificaciones de calidad y contacto directo para compradores.'
      },
      {
        tag: 'Polígonos industriales',
        title: 'Negocios en Las Norias y Tres Hermanas',
        description:
          'Webs profesionales orientadas a captación B2B para logística, talleres, distribución e industria: carga rápida, estructura clara de servicios y formularios ágiles de solicitud de presupuesto.'
      },
      {
        tag: 'Turismo y hostelería',
        title: 'Bodegas, restaurantes y servicios en Aspe, Monforte y Orito',
        description:
          'Diseños cálidos y cuidados en móvil para bodegas, casas rurales, restauración y eventos, con cartas o catálogos actualizables y ubicación clara en Google.'
      },
      {
        tag: 'Autónomos y comercio',
        title: 'Negocios locales que quieren visibilidad real en Google',
        description:
          'Desde reformas y servicios técnicos hasta clínicas, academias o tiendas locales: una web sin complicaciones técnicas que transmite seriedad y trae contactos.'
      }
    ],
    servicesHeading: 'Servicios de diseño web cerca de ti',
    services: [
      {
        title: 'Webs corporativas rápidas',
        description:
          'Diseño cuidado, textos enfocados a clientes reales y arquitectura técnica limpia para cargar al instante en móvil y ordenador.'
      },
      {
        title: 'Webs bilingües ES / EN',
        description:
          'Fundamentales para almacenes exportadores y servicios que atienden a residentes internacionales en el entorno de Monforte y Aspe.'
      },
      {
        title: 'Tiendas online a medida',
        description:
          'Venta directa de productos locales o catálogos de negocio con carrito, pagos seguros y cumplimiento RGPD.'
      },
      {
        title: 'SEO local y rediseños',
        description:
          'Actualización de webs antiguas o lentas y configuración completa de datos estructurados y Google Search Console.'
      }
    ],
    casesHeading: 'Proyectos reales justo al lado, en la comarca',
    casesIntro:
      'Dos sitios web reales desarrollados en el municipio vecino de Novelda, con enfoque en velocidad, reservas, bilingüismo y posicionamiento local.',
    challengeLabel: 'Reto',
    solutionLabel: 'Solución',
    resultLabel: 'Resultado',
    visitLabel: 'Visitar web',
    cases: SHARED_CASES_ES,
    proximityHeading: 'A 5 minutos de Aspe y de Monforte del Cid',
    proximityDistanceLabel: 'A 5–7 min · Municipios colindantes',
    proximityTitle: 'Un desarrollador vecino, sin burocracia de agencia',
    proximityBody:
      'Desde Novelda llego en apenas cinco minutos tanto a Aspe como a Monforte del Cid. Si prefieres vernos en persona en tu local, nave o cafetería, lo organizamos rápido; si prefieres hacerlo online, te voy enseñando avances en directo.',
    proximityHighlights: [
      'Cercanía real para reuniones presenciales en Aspe, Monforte y Orito',
      'Presupuesto cerrado en menos de 24 horas laborables',
      'Asesoramiento incluido en dominio, alojamiento SSL y correo corporativo',
      'Entrega optimizada para móvil, Core Web Vitals y Google Search Console'
    ],
    proximityCta: 'Solicitar presupuesto para Aspe / Monforte',
    proximityPortfolioLink: 'Ver portfolio técnico (.NET & Angular)',
    faqHeading: 'Preguntas frecuentes en Aspe y Monforte del Cid',
    faqSubtitle: 'Respuestas rápidas sobre cercanía, plazos y qué incluye tu página web.',
    faqs: [
      {
        question: '¿Ofreces atención presencial en Aspe y Monforte del Cid?',
        answer:
          'Sí. Resido en Novelda, a 5–7 minutos en coche tanto de Aspe como de Monforte del Cid y sus polígonos industriales (Las Norias y Tres Hermanas). Podemos reunirnos en persona o gestionar el proyecto de forma telemática.'
      },
      {
        question: '¿Hacéis páginas web bilingües para empresas de uva y exportación agrícola?',
        answer:
          'Sí. Diseño sitios en español e inglés con estructura SEO multilenguaje real (hreflang), perfectos para mostrar certificaciones, variedades, calendario de campaña y facilitar pedidos de clientes europeos.'
      },
      {
        question: '¿Cuánto cuesta y en cuánto tiempo está lista una web?',
        answer:
          'Una landing page suele estar terminada en 1–2 semanas, una web corporativa en 2–4 semanas y una tienda online en 4–6 semanas. El precio depende de lo que necesite tu negocio y siempre lo envío cerrado por escrito en menos de 24 horas laborables.'
      },
      {
        question: '¿Te encargas de dejar la web visible en Google y lista para usar?',
        answer:
          'Sí. Dejo configurado el dominio, certificado SSL, correo profesional (si lo necesitas), SEO técnico y local, sitemap XML y alta en Google Search Console para que no tengas que preocuparte de la parte técnica.'
      }
    ],
    relatedHeading: 'Otras localidades donde desarrollo webs',
    relatedServicesLabel: 'Ver todos los servicios y formulario',
    relatedPortfolioLabel: 'Portfolio técnico'
  }
};

export interface LocalNavLink {
  key: LocalLandingKey;
  slug: string;
  label: string;
}

export const ES_LOCAL_NAV_LINKS: LocalNavLink[] = [
  { key: 'novelda', slug: 'diseno-web-novelda', label: 'Diseño web en Novelda' },
  { key: 'alicante', slug: 'diseno-web-alicante', label: 'Diseño web en Alicante' },
  { key: 'elda-petrer', slug: 'diseno-web-elda-petrer', label: 'Diseño web en Elda y Petrer' },
  { key: 'villena', slug: 'diseno-web-villena', label: 'Diseño web en Villena' },
  { key: 'aspe-monforte', slug: 'diseno-web-aspe-monforte', label: 'Diseño web en Aspe y Monforte' }
];
