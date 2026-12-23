import Link from 'next/link';
import { useState } from 'react';
import { tinaField } from 'tinacms/dist/react';
import { Pictogram, StepGuide } from './StepGuide';

const legalPages = {
  Impressum: 'https://otp.quentis.at/impressum',
  Datenschutz: 'https://otp.quentis.at/datenschutz'
};
const frameClass = 'block h-[clamp(32rem,75svh,54rem)] w-full border-0 border-t border-neutral-200';

export function BookingOptions({ page, portalUrl }) {
  const [view, setView] = useState('Terminplaner');
  const legalUrl = legalPages[view];

  return (
    <>
      <section id="terminplaner" aria-labelledby="booking-portal-title" className="space-y-5">
        <h2 id="booking-portal-title" className="text-3xl font-bold tracking-tight">Gleich hier einen Termin buchen</h2>
        <p className="max-w-2xl leading-7 text-neutral-700">Der Terminplaner wird beim Aufruf dieser Seite geladen. Dabei wird Ihre IP-Adresse an Quentis übermittelt. <Link href="/datenschutz" className="underline underline-offset-4">Datenschutzerklärung der Ordination</Link></p>
        <div className="overflow-hidden border border-black/10 bg-white">
          <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-l-4 border-reiter px-4 py-4 sm:px-6">
            <div>
              <p className="text-sm text-neutral-600">Allgemeinmedizin</p>
              <h3 className="text-xl font-bold">Dr. Sigrid Reiter</h3>
            </div>
            <a href={portalUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 py-2 font-bold underline underline-offset-4" data-tina-field={tinaField(page, 'portalUrl')}>
              Terminplaner in neuem Tab öffnen <span aria-hidden="true">↗</span>
            </a>
          </div>
          <div role="group" aria-label="Ansicht im Quentis-Terminplaner" className="flex flex-wrap items-center gap-1 border-t border-neutral-200 px-4 py-2 text-sm sm:px-6">
            <span className="mr-2 font-bold">Quentis</span>
            {['Terminplaner', ...Object.keys(legalPages)].map(label => (
              <button key={label} type="button" aria-pressed={view === label} onClick={() => setView(label)} className="min-h-11 px-3 hover:bg-neutral-100 aria-pressed:bg-reiter aria-pressed:font-bold">
                {label}
              </button>
            ))}
          </div>
          {/* Keep the booking form mounted so reading a legal notice preserves the current step. */}
          <div hidden={Boolean(legalUrl)}>
            <iframe title="Online-Terminvereinbarung über Quentis" src={portalUrl} referrerPolicy="no-referrer" className={frameClass} />
          </div>
          {legalUrl && <iframe title={`${view} der Quentis GmbH`} src={legalUrl} referrerPolicy="no-referrer" className={frameClass} />}
        </div>
      </section>
      {page.guideSteps?.length > 0 && <StepGuide page={page} />}
    </>
  );
}

export function AppointmentChecklist({ page }) {
  return (
    <section id="mitbringen" aria-labelledby="booking-checklist-title">
      <h2 id="booking-checklist-title" className="text-3xl font-bold tracking-tight" data-tina-field={tinaField(page, 'checklistHeading')}>{page.checklistHeading}</h2>
      <ul role="list" className="mt-6 grid gap-4 sm:grid-cols-2">
        {page.checklist.map((item, index) => (
          <li key={`${item.icon}-${index}`} className="flex items-start gap-4 border border-black/10 bg-white p-5" data-tina-field={tinaField(page, 'checklist', index)}>
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-reiter/55"><Pictogram icon={item.icon} /></span>
            <div>
              <h3 className="text-lg font-bold" data-tina-field={tinaField(item, 'title')}>{item.title}</h3>
              <p className="mt-1 leading-6 text-neutral-700" data-tina-field={tinaField(item, 'text')}>{item.text}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
