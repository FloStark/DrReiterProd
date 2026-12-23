import Link from 'next/link';
import { useState } from 'react';
import { tinaField } from 'tinacms/dist/react';
import { Pictogram, StepGuide } from './StepGuide';

const frameClass = 'block h-[clamp(32rem,75svh,54rem)] w-full border-0 border-t border-neutral-200';

export function BookingOptions({ page, portalUrl }) {
  const { portal } = page;
  const [view, setView] = useState('calendar');
  const views = [
    { id: 'calendar', labelField: 'calendarLabel', url: portalUrl },
    { id: 'imprint', labelField: 'imprintLabel', url: portal.imprintUrl?.trim() },
    { id: 'privacy', labelField: 'privacyLabel', url: portal.privacyUrl?.trim() }
  ].filter((item) => item.url?.startsWith('https://otp.quentis.at/'));
  const active = views.find((item) => item.id === view) || views[0];

  return (
    <>
      <section id="terminplaner" aria-labelledby="booking-portal-title" className="space-y-5">
        <h2 id="booking-portal-title" className="text-3xl font-bold tracking-tight" data-tina-field={tinaField(portal, 'heading')}>{portal.heading}</h2>
        <p className="max-w-2xl leading-7 text-neutral-700">
          <span data-tina-field={tinaField(portal, 'notice')}>{portal.notice}</span>{' '}
          {portal.privacyLinkHref && <Link href={portal.privacyLinkHref} className="underline underline-offset-4" data-tina-field={tinaField(portal, 'privacyLinkLabel')}>{portal.privacyLinkLabel}</Link>}
        </p>
        <div className="overflow-hidden border border-black/10 bg-white">
          <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-l-4 border-reiter px-4 py-4 sm:px-6">
            <div>
              <p className="text-sm text-neutral-600" data-tina-field={tinaField(portal, 'specialty')}>{portal.specialty}</p>
              <h3 className="text-xl font-bold" data-tina-field={tinaField(portal, 'doctorName')}>{portal.doctorName}</h3>
            </div>
            <a href={portalUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 py-2 font-bold underline underline-offset-4" data-tina-field={tinaField(portal, 'openLabel')}>
              {portal.openLabel} <span aria-hidden="true">↗</span>
            </a>
          </div>
          <div role="group" aria-label={portal.viewsLabel} className="flex flex-wrap items-center gap-1 border-t border-neutral-200 px-4 py-2 text-sm sm:px-6">
            <span className="mr-2 font-bold" data-tina-field={tinaField(portal, 'provider')}>{portal.provider}</span>
            {views.map(({ id, labelField }) => (
              <button key={id} type="button" aria-pressed={active.id === id} onClick={() => setView(id)} className="min-h-11 px-3 hover:bg-neutral-100 aria-pressed:bg-reiter aria-pressed:font-bold" data-tina-field={tinaField(portal, labelField)}>
                {portal[labelField]}
              </button>
            ))}
          </div>
          {/* Keep the booking form mounted so reading a legal notice preserves the current step. */}
          <div hidden={active.id !== 'calendar'}>
            <iframe title={portal.calendarTitle} src={portalUrl} referrerPolicy="no-referrer" className={frameClass} />
          </div>
          {active.id !== 'calendar' && <iframe title={`${portal.provider}: ${portal[active.labelField]}`} src={active.url} referrerPolicy="no-referrer" className={frameClass} />}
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
