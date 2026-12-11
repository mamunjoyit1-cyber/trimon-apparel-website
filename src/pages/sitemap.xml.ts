import type { APIRoute } from 'astro';
import { getLangs, withBase } from '../i18n/utils';
import { pageSlugs } from '../data/nav';

export const GET: APIRoute = ({ site }) => {
  const slugs = ['', ...pageSlugs];
  const url = (l: string, s: string) => new URL(withBase(`/${l}/${s ? s + '/' : ''}`), site).href;
  const entries = getLangs().flatMap((l) => slugs.map((s) => {
    const alts = getLangs().map((a) => `<xhtml:link rel="alternate" hreflang="${a}" href="${url(a, s)}"/>`).join('');
    return `<url><loc>${url(l, s)}</loc>${alts}</url>`;
  }));
  const xml = `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${entries.join('')}</urlset>`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml' } });
};
