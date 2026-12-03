import { useEffect } from 'react';
import { PageSeoMeta, updateDocumentSeo } from '../utils/seo';

/**
 * Declarative SEO Head component for The Graphix Den.
 * Dynamically updates <title>, meta descriptions, keywords, Open Graph / Twitter tags,
 * canonical URLs, and Schema.org JSON-LD @graph blocks per route.
 */
export function SeoHead({
  title,
  description,
  keywords,
  path,
  ogType = 'website',
  image,
  robots = 'index, follow',
  breadcrumbs,
  structuredData,
}: PageSeoMeta) {
  const keywordsKey = Array.isArray(keywords) ? keywords.join('|') : keywords || '';
  const breadcrumbsKey = JSON.stringify(breadcrumbs || []);
  const schemaKey = JSON.stringify(structuredData || null);

  useEffect(() => {
    updateDocumentSeo({
      title,
      description,
      keywords,
      path,
      ogType,
      image,
      robots,
      breadcrumbs,
      structuredData,
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [title, description, keywordsKey, path, ogType, image, robots, breadcrumbsKey, schemaKey]);

  return null;
}
