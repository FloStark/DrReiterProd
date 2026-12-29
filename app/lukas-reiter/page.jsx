import { DoctorClient } from '../components/PageClients';
import { getDoctor, getDoctorPageData } from '../lib/content';
import { doctorQuery, variablesFor } from '../lib/queries';
import { pageMetadata } from '../lib/seo';

export function generateMetadata() {
  return pageMetadata(getDoctor('lukas-reiter'), '/lukas-reiter');
}

export default function LukasReiterPage() {
  return <DoctorClient query={doctorQuery} variables={variablesFor('lukas-reiter.json')} data={getDoctorPageData('lukas-reiter')} />;
}
