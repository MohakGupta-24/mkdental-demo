import type { APIRoute } from 'astro';
import { branches, treatments } from '../content';
import { articles } from '../patient-content';
import { publicOrigin } from '../site-mode';

const legacyTreatments = {
  'root-canal-treatment-in-hyderabad': 'root-canal',
  'crowns-and-bridges-services-in-hyderabad': 'crowns-and-bridges',
  'braces-and-aligners-treatment-in-hyderabad': 'braces-and-aligners',
  'dental-implants-service-in-hyderabad': 'dental-implants',
  'tooth-extraction-service-in-hyderabad': 'tooth-extraction',
  'complete-dentures-service-in-hyderabad': 'dentures',
  'smile-designing-treatment-in-hyderabad': 'smile-designing',
  'teeth-filling-treatment-in-hyderabad': 'teeth-filling',
  'scaling-and-teeth-whitening-treatment-in-hyderabad': 'scaling-and-whitening',
  'gum-surgeries-treatment-in-hyderabad': 'gum-care',
  'kids-dentistry-treatment-in-hyderabad': 'kids-dentistry',
};

const locationPaths = branches.map(branch => `/branches/${branch.id}/`);
const articlePaths = articles.map(article => `/resources/${article.slug}/`);
const sitemapPaths = [
  '/', '/about/', '/book/', '/branches/', '/treatments/', '/resources/',
  ...locationPaths, ...articlePaths, ...treatments.map(treatment => `/treatments/${treatment.id}/`),
];

export function getStaticPaths() {
  const manifests = publicOrigin ? ['robots.txt', 'sitemap.xml', '_redirects'] : ['robots.txt'];
  return manifests.map(manifest => ({ params: { manifest } }));
}

export const GET: APIRoute = ({ params }) => {
  if (params.manifest === 'robots.txt') {
    return new Response(publicOrigin
      ? `User-agent: *\nAllow: /\nSitemap: ${publicOrigin}/sitemap.xml\n`
      : 'User-agent: *\nDisallow: /\n');
  }
  if (params.manifest === 'sitemap.xml') {
    const entries = sitemapPaths.map(path => `  <url><loc>${new URL(path, publicOrigin).href}</loc></url>`).join('\n');
    return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>\n`, {
      headers: { 'Content-Type': 'application/xml; charset=utf-8' },
    });
  }
  const redirects = [
    ['/about-us/', '/about/'],
    ['/contact-us/', '/branches/'],
    ['/blog/', '/resources/'],
    ['/gallery/', '/resources/'],
    ['/best-implantologist-in-hyderabad/', '/about/'],
    ...branches.map((branch, idx) => [new URL(branch.original).pathname, locationPaths[idx]]),
    ...articles.map((article, idx) => [`/${article.slug}/`, articlePaths[idx]]),
    ...Object.entries(legacyTreatments).map(([old, current]) => [`/${old}/`, `/treatments/${current}/`]),
  ];
  return new Response(redirects.map(([old, current]) => `${old} ${current} 301`).join('\n') + '\n');
};
