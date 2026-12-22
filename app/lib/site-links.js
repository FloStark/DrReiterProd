export function isSiteLinkVisible(site, href) {
  if (!href) return false;
  if (site.showFaq) return true;

  const path = href.split(/[?#]/, 1)[0].replace(/\/+$/, '');
  const siteUrl = site.siteUrl?.replace(/\/+$/, '');
  return path !== '/faq' && path !== 'faq' && path !== `${siteUrl}/faq`;
}
