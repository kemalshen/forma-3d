import type {MetadataRoute} from 'next';
import {products} from './catalog';
import {ARTICLES} from './articles';
import {LANGS, SITEMAP_PAGES, SITE_URL} from './seo';

// Дата последнего изменения содержания: по ней Google решает, что обойти заново.
// Меняйте только при реальной правке. 2026-12-15 — новые цены и телефон на всех страницах.
const UPDATED = '2026-12-15';
const UPDATED_BY_PAGE: Record<string, string> = {
  'catalog/pla': '2026-12-24',
  'catalog/petg': '2026-12-24',
  '': '2026-12-25',
  'catalog': '2026-12-25',
  'catalog/parts': '2026-12-25',
  'delivery': '2026-12-25',
  'contacts': '2026-12-25',
  'product/petg-basic-gray-spool': '2026-12-25',
  'product/petg-basic-black-spool': '2026-12-25',
  'product/asa-black-spool': '2026-12-25',
  'product/asa-white-spool': '2026-12-25',
  'product/pla-matte-black-spool': '2026-12-25',
  'product/pla-basic-blue': '2026-12-25',
  'product/pla-matte-bone-spool': '2026-12-25',
  'product/pla-matte-lightblue-spool': '2026-12-25',
  'product/pla-matte-orange-spool': '2026-12-25',
  'product/tpu-for-ams-black-spool': '2026-12-25',
  'product/tpu-85a-black-spool': '2026-12-25',
  'product/pa6-gf-black-spool': '2026-12-25',
  'catalog/tpu': '2026-12-25',
  'product/asa-gray-spool': '2026-12-25',
  'product/asa-blue-spool': '2026-12-25',
  'catalog/abs-asa': '2026-12-25',
  'product/tpu-95a-hf-black-spool': '2026-12-25',
  'product/pet-cf-request-spool': '2026-12-25',
  'product/textured-plate': '2026-12-25',
  'product/textured-plate-h2': '2026-12-25',
  'product/heater-h2s': '2026-12-25',
  'product/heater-a1': '2026-12-25',
  'catalog/plates': '2026-12-25',
  'product/paht-cf-black-spool': '2026-12-25',
  'product/pa6-cf-request-spool': '2026-12-25',
  'product/pla-cf-black-spool': '2026-12-25',
  'catalog/engineering': '2026-12-25',
  'knowledge': '2026-12-25',
  'product/hotend-h2-04-hardened': '2026-12-25',
  'product/hotend-a1-04-hardened': '2026-12-25',
  'product/hotend-h2-06-hardened': '2026-12-25',
};

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const entry = (rest: string, priority: number, lastModified = UPDATED_BY_PAGE[rest] ?? UPDATED): MetadataRoute.Sitemap =>
    LANGS.map((lang) => ({
      url: `${SITE_URL}/${lang}${rest ? '/' + rest : ''}`,
      lastModified,
      priority,
      alternates: {languages: {ru: `${SITE_URL}/ru${rest ? '/' + rest : ''}`, uz: `${SITE_URL}/uz${rest ? '/' + rest : ''}`, 'x-default': `${SITE_URL}/ru${rest ? '/' + rest : ''}`}},
    }));
  return [
    ...SITEMAP_PAGES.flatMap((p) => entry(p, p === '' ? 1 : p.startsWith('catalog') ? 0.9 : 0.5)),
    ...products.flatMap((p) => entry(`product/${p.id}`, 0.8)),
    ...ARTICLES.flatMap((a) => entry(`knowledge/${a.slug}`, 0.6, a.modified ?? UPDATED)),
  ];
}
