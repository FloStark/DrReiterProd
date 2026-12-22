import { notFound } from 'next/navigation';
import { FaqClient } from '../components/PageClients';
import { getPage, getSite } from '../lib/content';
import { faqQuery, variablesFor } from '../lib/queries';
import { metadataForPage } from '../lib/seo';

export function generateMetadata() {
  if (!getSite().showFaq) notFound();
  return metadataForPage('faq', 'faqPage', '/faq');
}

export default function FaqPage() {
  const site = getSite();
  if (!site.showFaq) notFound();
  const page = getPage('faq', 'faqPage');

  return <FaqClient query={faqQuery} variables={variablesFor('faq.json')} data={{ siteSettings: site, faqPage: page }} />;
}
