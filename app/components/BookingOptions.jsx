import Link from 'next/link';
import { useState } from 'react';
import { tinaField } from 'tinacms/dist/react';
import { Pictogram, StepGuide } from './StepGuide';

export function BookingOptions({ page, portalUrl }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      {page.guideSteps?.length > 0 && <StepGuide page={page} />}
      <section id="terminplaner" aria-labelledby="booking-portal-title" className="space-y-5">
        <h2 id="booking-portal-title" className="text-3xl font-bold tracking-tight">Gleich hier einen Termin buchen</h2>
        <p className="max-w-2xl leading-7 text-neutral-700">Erst wenn Sie den Terminplaner laden oder den Direktlink öffnen, verbindet sich Ihr Gerät mit Quentis. Dabei wird Ihre IP-Adresse übermittelt. <Link href="/datenschutz" className="underline underline-offset-4">Datenschutzerklärung der Ordination</Link></p>
        <div className="overflow-hidden rounded-xl border border-black/10 bg-white">
          <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-l-4 border-reiter px-4 py-4 sm:px-6">
            <div>
              <p className="text-sm text-neutral-600">Allgemeinmedizin</p>
              <h3 className="text-xl font-bold">Dr. Sigrid Reiter</h3>
            </div>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
              <button type="button" aria-expanded={open} aria-controls="booking-calendar" onClick={() => setOpen(!open)} className="rounded-md bg-neutral-900 px-4 py-2.5 font-bold text-white hover:bg-neutral-700">
                {open ? 'Terminplaner schließen' : 'Terminplaner laden'}
              </button>
              <a href={portalUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 py-2 font-bold underline underline-offset-4" data-tina-field={tinaField(page, 'portalUrl')}>
                Terminplaner in neuem Tab öffnen <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
          <div id="booking-calendar" hidden={!open}>
            {open && <iframe title="Online-Terminvereinbarung über Quentis" src={portalUrl} referrerPolicy="no-referrer" className="block h-[clamp(32rem,75svh,54rem)] w-full border-0 border-t border-neutral-200" />}
          </div>
        </div>
      </section>
    </>
  );
}

export function AppointmentChecklist({ page }) {
  return (
    <section id="mitbringen" aria-labelledby="booking-checklist-title">
      <h2 id="booking-checklist-title" className="text-3xl font-bold tracking-tight" data-tina-field={tinaField(page, 'checklistHeading')}>{page.checklistHeading}</h2>
      <ul role="list" className="mt-6 grid gap-4 sm:grid-cols-2">
        {page.checklist.map((item, index) => (
          <li key={`${item.icon}-${index}`} className="flex items-start gap-4 rounded-xl border border-black/10 bg-white p-5" data-tina-field={tinaField(page, 'checklist', index)}>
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
