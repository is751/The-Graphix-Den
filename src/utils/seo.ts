import { DEFAULT_AGENCY_CONFIG } from '../config/agencyConfig';

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export interface PageSeoMeta {
  title: string;
  description: string;
  keywords?: string | string[];
  path?: string;
  ogType?: 'website' | 'article';
  image?: string;
  robots?: string;
  breadcrumbs?: BreadcrumbItem[];
  structuredData?: Record<string, unknown> | Array<Record<string, unknown>>;
}

function setMetaTag(
  selector: string,
  attrName: 'name' | 'property',
  attrValue: string,
  content: string
) {
  let el = document.querySelector(selector) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export function getSiteOrigin(): string {
  if (typeof window !== 'undefined' && window.location?.origin) {
    return window.location.origin;
  }
  return '';
}

export function buildAbsoluteUrl(path: string): string {
  const origin = getSiteOrigin();
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return origin ? `${origin}${normalized}` : normalized;
}

export function buildOrganizationSchema(): Record<string, unknown> {
  const origin = getSiteOrigin();
  return {
    '@type': 'ProfessionalService',
    '@id': `${origin}/#organization`,
    name: 'The Graphix Den',
    alternateName: 'The Graphix Den Creative Digital Agency',
    slogan: DEFAULT_AGENCY_CONFIG.tagline,
    url: origin || '/',
    logo: buildAbsoluteUrl('/assets/aistudio/WhatsApp_Image_2026-11-02_at_4.19.38_PM_6464352d.jpeg'),
    image: buildAbsoluteUrl('/assets/aistudio/WhatsApp_Image_2026-11-02_at_4.19.38_PM_6464352d.jpeg'),
    description:
      'The Graphix Den is a creative digital agency providing professional graphic design, branding, website development, motion graphics, custom digital art, and digital marketing worldwide.',
    email: DEFAULT_AGENCY_CONFIG.email,
    areaServed: [
      { '@type': 'Country', name: 'United States' },
      { '@type': 'Country', name: 'United Kingdom' },
      { '@type': 'Country', name: 'Canada' },
      { '@type': 'Country', name: 'Australia' },
      { '@type': 'Country', name: 'Pakistan' },
    ],
    sameAs: [
      DEFAULT_AGENCY_CONFIG.instagramUrl,
      DEFAULT_AGENCY_CONFIG.facebookUrl,
      DEFAULT_AGENCY_CONFIG.linkedinUrl,
    ],
    knowsAbout: [
      'Creative Digital Agency',
      'Professional Graphic Design',
      'Brand Identity Design',
      'Website Design and Development',
      'UI/UX Design',
      'Social Media Design',
      'Digital Marketing and Off-Page SEO',
      'Video Editing and Motion Graphics',
      'Digital Art and Character Design',
    ],
  };
}

export function buildWebsiteSchema(): Record<string, unknown> {
  const origin = getSiteOrigin();
  return {
    '@type': 'WebSite',
    '@id': `${origin}/#website`,
    url: origin || '/',
    name: 'The Graphix Den',
    description: 'Creative Digital Agency & Professional Graphic Design Studio',
    publisher: { '@id': `${origin}/#organization` },
    potentialAction: {
      '@type': 'SearchAction',
      target: `${origin}/blog?q={search_term_string}`,
      'query-input': 'required name=search_term_string',
    },
  };
}

export function buildBreadcrumbSchema(items: BreadcrumbItem[]): Record<string, unknown> {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: buildAbsoluteUrl(item.path),
    })),
  };
}

export function buildServiceSchema(params: {
  id: string;
  name: string;
  description: string;
  category: string;
  deliverables: string[];
  path: string;
  image?: string;
}): Record<string, unknown> {
  const origin = getSiteOrigin();
  return {
    '@type': 'Service',
    '@id': `${buildAbsoluteUrl(params.path)}#service`,
    name: params.name,
    serviceType: params.category,
    description: params.description,
    url: buildAbsoluteUrl(params.path),
    image: params.image ? buildAbsoluteUrl(params.image) : undefined,
    provider: { '@id': `${origin}/#organization` },
    areaServed: ['US', 'GB', 'CA', 'AU', 'PK'],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: `${params.name} Deliverables`,
      itemListElement: params.deliverables.map((item) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: item,
        },
      })),
    },
  };
}

export function buildArticleSchema(params: {
  title: string;
  description: string;
  category: string;
  keywords: string[];
  path: string;
}): Record<string, unknown> {
  const origin = getSiteOrigin();
  return {
    '@type': 'BlogPosting',
    '@id': `${buildAbsoluteUrl(params.path)}#article`,
    headline: params.title,
    description: params.description,
    articleSection: params.category,
    keywords: params.keywords.join(', '),
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': buildAbsoluteUrl(params.path),
    },
    author: {
      '@type': 'Organization',
      name: 'The Graphix Den Editorial',
    },
    publisher: { '@id': `${origin}/#organization` },
    image: buildAbsoluteUrl('/assets/aistudio/WhatsApp_Image_2026-11-02_at_4.19.38_PM_6464352d.jpeg'),
  };
}

export function buildFaqSchema(
  faqs: Array<{ q: string; a: string }>
): Record<string, unknown> {
  return {
    '@type': 'FAQPage',
    mainEntity: faqs.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a,
      },
    })),
  };
}

export function injectJsonLdGraph(nodes: Array<Record<string, unknown>>): void {
  if (typeof document === 'undefined') return;
  const scriptId = 'graphix-den-dynamic-jsonld';
  let script = document.getElementById(scriptId) as HTMLScriptElement | null;
  if (!script) {
    script = document.createElement('script');
    script.id = scriptId;
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }
  const payload = {
    '@context': 'https://schema.org',
    '@graph': nodes,
  };
  script.textContent = JSON.stringify(payload);
}

export function updateDocumentSeo({
  title,
  description,
  keywords,
  path,
  ogType = 'website',
  image,
  robots = 'index, follow',
  breadcrumbs,
  structuredData,
}: PageSeoMeta): void {
  if (typeof document === 'undefined') return;

  document.title = title;

  const resolvedKeywords = Array.isArray(keywords) ? keywords.join(', ') : keywords;
  const canonicalUrl = buildAbsoluteUrl(
    path ?? (typeof window !== 'undefined' ? window.location.pathname : '/')
  );
  const ogImage = buildAbsoluteUrl(
    image || '/assets/aistudio/WhatsApp_Image_2026-11-02_at_4.19.38_PM_6464352d.jpeg'
  );

  setMetaTag('meta[name="description"]', 'name', 'description', description);
  setMetaTag('meta[name="robots"]', 'name', 'robots', robots);

  setMetaTag('meta[property="og:type"]', 'property', 'og:type', ogType);
  setMetaTag('meta[property="og:site_name"]', 'property', 'og:site_name', 'The Graphix Den');
  setMetaTag('meta[property="og:title"]', 'property', 'og:title', title);
  setMetaTag('meta[property="og:description"]', 'property', 'og:description', description);
  setMetaTag('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
  setMetaTag('meta[property="og:image"]', 'property', 'og:image', ogImage);

  setMetaTag('meta[name="twitter:card"]', 'name', 'twitter:card', 'summary_large_image');
  setMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', title);
  setMetaTag('meta[name="twitter:description"]', 'name', 'twitter:description', description);
  setMetaTag('meta[name="twitter:image"]', 'name', 'twitter:image', ogImage);

  if (resolvedKeywords) {
    setMetaTag('meta[name="keywords"]', 'name', 'keywords', resolvedKeywords);
  }

  let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!canonical) {
    canonical = document.createElement('link');
    canonical.setAttribute('rel', 'canonical');
    document.head.appendChild(canonical);
  }
  canonical.setAttribute('href', canonicalUrl);

  const graphNodes: Array<Record<string, unknown>> = [
    buildOrganizationSchema(),
    buildWebsiteSchema(),
    {
      '@type': 'WebPage',
      '@id': `${canonicalUrl}#webpage`,
      url: canonicalUrl,
      name: title,
      description,
      isPartOf: { '@id': `${getSiteOrigin()}/#website` },
      about: { '@id': `${getSiteOrigin()}/#organization` },
    },
  ];

  if (breadcrumbs && breadcrumbs.length > 0) {
    graphNodes.push(buildBreadcrumbSchema(breadcrumbs));
  }

  if (structuredData) {
    if (Array.isArray(structuredData)) {
      graphNodes.push(...structuredData);
    } else {
      graphNodes.push(structuredData);
    }
  }

  injectJsonLdGraph(graphNodes);
}
