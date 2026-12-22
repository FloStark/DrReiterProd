import { getSite } from './lib/content';

export const dynamic = 'force-static';

export default function robots() {
  const site = getSite();
  const host = (site.siteUrl || 'https://ordination-reiter.com').replace(/\/$/, '');

  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/admin']
      }
    ],
    sitemap: `${host}/sitemap.xml`,
    host
  };
}
