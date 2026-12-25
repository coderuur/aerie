import type { APIRoute } from 'astro';
import { LESSONS } from '../data/lessons';
import { ENGLISH_LESSONS } from '../data/english';
import { ARABIC_LESSONS, KOREAN_LESSONS } from '../data/languages';

const STATIC_PATHS = [
  '/',
  '/dersler/',
  '/almanca/',
  '/almanca/120-gun/',
  '/ingilizce/',
  '/arapca/',
  '/korece/',
  '/sss/',
  '/gizlilik/',
  '/kullanim-kosullari/',
  '/iletisim/',
];

export const GET: APIRoute = ({ site }) => {
  const origin = (site?.href ?? 'https://coderuur.github.io').replace(/\/$/, '');
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');

  const paths = [
    ...STATIC_PATHS,
    ...LESSONS.filter((l) => l.published).map((l) => `/almanca/${l.slug}/`),
    ...ENGLISH_LESSONS.map((l) => `/ingilizce/${l.slug}/`),
    ...ARABIC_LESSONS.map((l) => `/arapca/${l.slug}/`),
    ...KOREAN_LESSONS.map((l) => `/korece/${l.slug}/`),
  ];

  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths
    .map((p) => `  <url><loc>${origin}${base}${p}</loc></url>`)
    .join('\n')}\n</urlset>\n`;

  return new Response(body, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
