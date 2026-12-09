import { PrescriptionsClient } from '../components/PageClients';
import { getPage, getSite } from '../lib/content';
import { prescriptionsQuery, variablesFor } from '../lib/queries';
import { metadataForPage } from '../lib/seo';

export function generateMetadata() {
  return metadataForPage('prescriptions', 'prescriptionsPage', '/rezeptbestellung');
}

export default function PrescriptionsPage() {
  const site = getSite();
  const page = getPage('prescriptions', 'prescriptionsPage');

  return <PrescriptionsClient query={prescriptionsQuery} variables={variablesFor('prescriptions.json')} data={{ siteSettings: site, prescriptionsPage: page }} />;
}
