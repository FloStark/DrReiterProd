import { DoctorClient } from '../components/PageClients';
import { getDoctor, getDoctorPageData } from '../lib/content';
import { doctorQuery, variablesFor } from '../lib/queries';
import { pageMetadata } from '../lib/seo';

export function generateMetadata() {
  return pageMetadata(getDoctor('sigrid-reiter'), '/sigrid-reiter');
}

export default function SigridReiterPage() {
  return <DoctorClient query={doctorQuery} variables={variablesFor('sigrid-reiter.json')} data={getDoctorPageData('sigrid-reiter')} />;
}
