'use client';

import Link from 'next/link';
import { tinaField, useTina } from 'tinacms/dist/react';
import { PageFrame } from './Shell';
import { AppointmentChecklist, BookingOptions } from './BookingOptions';
import { Pictogram, StepGuide } from './StepGuide';
import { PrescriptionForms, PrescriptionMobileLinks } from './PrescriptionForms';
import { isSiteLinkVisible } from '../lib/site-links';

function usePageTina(props) {
  return useTina({ query: props.query, variables: props.variables, data: props.data }).data;
}

function DoctorPhoto({ doctor }) {
  return doctor.photo
    ? <img src={doctor.photo} alt={doctor.name} style={{ objectPosition: doctor.photoPosition || 'center' }} data-tina-field={tinaField(doctor, 'photo')} />
    : <span data-tina-field={tinaField(doctor, 'initials')}>{doctor.initials}</span>;
}

export function HomeClient(props) {
  const data = usePageTina(props);
  const site = data.siteSettings;
  const page = data.homePage;
  const focusAreas = page.focusAreas;

  return (
    <PageFrame site={site}>
      <section id="arztprofile" aria-label="Arztprofile und Leistungen" className="bg-white px-5 py-8 md:px-8 md:py-12">
        <div className="mx-auto grid max-w-7xl md:grid-cols-2">
          {page.doctors.map((doctor) => (
            <article key={doctor.href} className="flex min-w-0 flex-col items-center justify-between gap-8 border-t border-neutral-200 py-8 text-center first:border-t-0 md:border-t-0 md:px-8 md:even:border-l">
              <div className="flex w-full flex-col items-center gap-6">
                <Link href={doctor.href} className="profile-photo" aria-label={doctor.name}>
                  <DoctorPhoto doctor={doctor} />
                </Link>
                <div>
                  <p className="text-xs uppercase tracking-[0.28em] text-black/55" data-tina-field={tinaField(doctor, 'specialty')}>{doctor.specialty}</p>
                  <h2 className="mt-3 font-serif text-4xl md:text-6xl" data-tina-field={tinaField(doctor, 'name')}>{doctor.name}</h2>
                </div>
                <div className="w-full max-w-md text-left">
                  <h3 className="text-xs font-semibold uppercase tracking-[0.24em] text-black/70" data-tina-field={tinaField(doctor, 'servicesTitle')}>{doctor.servicesTitle}</h3>
                  <ul className="mt-4 divide-y divide-neutral-200 border-y border-neutral-200">
                    {doctor.services.map((service, serviceIndex) => (
                      <li key={service} className="flex items-start gap-3 py-3" data-tina-field={tinaField(doctor, 'services', serviceIndex)}>
                        <span className="service-dot" aria-hidden="true" />
                        <span>{service}</span>
                      </li>
                    ))}
                  </ul>
                  <Link href={doctor.href} className="mt-5 inline-flex rounded-md bg-black px-5 py-3 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-neutral-700">Profil und Leistungen ansehen</Link>
                </div>
              </div>
              <div className="space-y-2 text-sm leading-7">
                <p><strong>Ordinationszeiten:</strong> <span data-tina-field={tinaField(doctor, 'openingHours')}>{doctor.openingHours}</span></p>
                <p><strong>Telefon:</strong> <a href={`tel:${doctor.phoneHref}`} data-tina-field={tinaField(doctor, 'phoneLabel')}>{doctor.phoneLabel}</a></p>
              </div>
            </article>
          ))}
        </div>
      </section>
      {focusAreas ? (
        <section className="pt-12 md:pt-16">
          <div className="page-band">
            <div className="max-w-3xl">
              <p className="eyebrow" data-tina-field={tinaField(focusAreas, 'eyebrow')}>{focusAreas.eyebrow}</p>
              <h2 className="safe-text mt-4 text-4xl font-bold leading-none tracking-[-0.04em] md:text-6xl" data-tina-field={tinaField(focusAreas, 'title')}>{focusAreas.title}</h2>
              <p className="mt-5 text-lg leading-8 text-black/65" data-tina-field={tinaField(focusAreas, 'text')}>{focusAreas.text}</p>
            </div>
          </div>
          <div className="mt-8 flex flex-wrap gap-1">
            {focusAreas.cards?.map((card, index) => (
              <article key={`${card.title}-${index}`} data-department={card.department} className="min-w-0 flex-1 basis-full bg-department px-5 py-8 md:basis-80 md:px-8 md:py-10" data-tina-field={tinaField(focusAreas, 'cards', index)}>
                <div className="mx-auto flex h-full max-w-lg flex-col justify-between">
                  <div>
                    {card.image && <img className="mb-5 h-16 w-24 object-contain object-left" src={card.image} alt="" loading="lazy" data-tina-field={tinaField(card, 'image')} />}
                    <h3 className="safe-text text-2xl font-bold leading-tight" data-tina-field={tinaField(card, 'title')}>{card.title}</h3>
                    <p className="mt-4 leading-7 text-black/65" data-tina-field={tinaField(card, 'text')}>{card.text}</p>
                  </div>
                  {isSiteLinkVisible(site, card.href) && card.linkLabel ? <Link href={card.href} className="mt-6 inline-flex self-start rounded-md bg-neutral-900 px-5 py-3 text-sm font-bold text-white hover:bg-neutral-700" data-tina-field={tinaField(card, 'linkLabel')}>{card.linkLabel}</Link> : null}
                </div>
              </article>
            ))}
          </div>
        </section>
      ) : null}
      <section id="anfahrt" className="page-band bg-[#24384d] py-12 text-white md:py-16">
        <div className="grid gap-8 md:grid-cols-[0.8fr_1.2fr] md:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-white/80" data-tina-field={tinaField(page.directions, 'eyebrow')}>{page.directions.eyebrow}</p>
            <h2 className="mt-4 text-4xl font-bold leading-none text-white md:text-6xl" data-tina-field={tinaField(page.directions, 'title')}>{page.directions.title}</h2>
            <p className="mt-6 max-w-xl leading-7 text-white/90" data-tina-field={tinaField(page.directions, 'text')}>{page.directions.text}</p>
          </div>
          <iframe className="h-80 w-full border-0" title={page.directions.mapTitle} loading="lazy" referrerPolicy="no-referrer-when-downgrade" src={`https://www.google.com/maps?q=${encodeURIComponent(page.directions.mapQuery)}&output=embed`} />
        </div>
      </section>
    </PageFrame>
  );
}

function SectionDocuments({ documents }) {
  if (!documents) return null;
  const items = (documents.items || '').split('\n').map(line => line.trim()).filter(Boolean);
  if (!items.length && !documents.file) return null;

  return (
    <div className="max-w-prose space-y-4 break-words">
      {items.length > 0 && <div>
        <h3 className="text-xl font-bold">Mitzubringende Unterlagen</h3>
        <ul className="mt-2 list-disc space-y-1 pl-6 leading-7" data-tina-field={tinaField(documents, 'items')}>
          {items.map((item, index) => <li key={index}>{item}</li>)}
        </ul>
      </div>}
      {documents.file && <a href={documents.file} download className="inline-block max-w-full rounded-md bg-neutral-900 px-5 py-3 font-bold text-white hover:bg-neutral-700" data-tina-field={tinaField(documents, 'buttonLabel')}>
        {documents.buttonLabel?.trim() || 'Dokument herunterladen (PDF)'}
      </a>}
    </div>
  );
}

export function DoctorClient(props) {
  const data = usePageTina(props);
  const site = data.siteSettings;
  const doctor = data.doctorPages;
  const profile = data.homePage.doctors?.find(item => item.href?.split(/[?#]/, 1)[0].replace(/\/+$/, '') === `/${doctor.slug}`);

  return (
    <PageFrame site={site}>
      <header data-department={doctor.department} className="page-band flex flex-col-reverse gap-6 bg-department py-10 sm:flex-row sm:items-center sm:justify-between md:py-16">
        <div className="min-w-0">
          <p className="eyebrow text-neutral-700" data-tina-field={tinaField(doctor, 'subtitle')}>{doctor.subtitle}</p>
          <h1 className="mt-3 text-balance text-4xl font-bold leading-none tracking-tight sm:text-5xl lg:text-7xl" data-tina-field={tinaField(doctor, 'title')}>{doctor.title}</h1>
          {doctor.intro && <p className="mt-5 max-w-prose text-lg leading-7 text-neutral-700" data-tina-field={tinaField(doctor, 'intro')}>{doctor.intro}</p>}
          <ul aria-label="Leistungen auf dieser Seite" className="mt-6 flex flex-wrap gap-x-6 gap-y-3 font-bold">
            {doctor.sections?.map(section => <li key={section.id}><a href={`#${section.id}`} className="underline underline-offset-4">{section.title} <span aria-hidden="true">↓</span></a></li>)}
          </ul>
        </div>
        {profile && <div className="profile-photo shrink-0"><DoctorPhoto doctor={profile} /></div>}
      </header>
      {doctor.sections?.map((section, index) => (
        <section key={section.id} id={section.id} data-department={doctor.department} data-tina-field={tinaField(doctor, 'sections', index)} className={`page-band relative space-y-6 py-10 md:py-16 ${section.theme === 'accent' ? 'bg-department' : 'bg-department-light'}`}>
          <div className="flex items-center justify-between gap-4">
            {/* Preserve bookmarks to the two former internal medicine sections. */}
            {section.id === 'innere-medizin' && <span aria-hidden="true" className="absolute top-0" id="herz-kreislauf"><span id="befundbesprechung" /></span>}
            <div className="min-w-0">
              <p className="eyebrow" data-tina-field={tinaField(section, 'short')}>{section.short}</p>
              <h2 className="mt-2 hyphens-auto break-words text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl" data-tina-field={tinaField(section, 'title')}>{section.title}</h2>
            </div>
            {section.image && <img className="h-16 w-16 shrink-0 object-contain sm:h-24 sm:w-32" src={section.image} alt="" loading="lazy" data-tina-field={tinaField(section, 'image')} />}
          </div>
          <p className="max-w-prose whitespace-pre-line break-words text-lg leading-7" data-tina-field={tinaField(section, 'text')}>{section.text}</p>
          {section.details && <p className="max-w-prose whitespace-pre-line break-words leading-7 text-neutral-700" data-tina-field={tinaField(section, 'details')}>{section.details}</p>}
          <SectionDocuments documents={section.documents} />
          {section.services?.length > 0 && <ul className="max-w-3xl divide-y divide-department-item">
            {section.services.map((service, i) => (
              <li key={service.title} data-tina-field={tinaField(section, 'services', i)}>
                <details name={`leistungen-${section.id}`} open={i === 0} className="group">
                  <summary className="flex cursor-pointer items-center justify-between gap-4 py-3 text-lg font-bold hover:underline">
                    <span data-tina-field={tinaField(service, 'title')}>{service.title}</span>
                    <span aria-hidden="true" className="group-open:hidden">+</span><span aria-hidden="true" className="hidden group-open:inline">−</span>
                  </summary>
                  <p className="max-w-prose pb-4 leading-7 text-neutral-700" data-tina-field={tinaField(service, 'text')}>{service.text}</p>
                </details>
              </li>
            ))}
          </ul>}
          {section.guideSteps?.length > 0 && <StepGuide page={section} nested />}
          <div className="flex flex-wrap gap-x-6 gap-y-3 font-bold underline underline-offset-4">
            {section.linkLabel && isSiteLinkVisible(site, section.linkHref) && <Link href={section.linkHref} data-tina-field={tinaField(section, 'linkLabel')}>{section.linkLabel}</Link>}
            {section.actions && <><Link href="/terminvereinbarung">Terminvereinbarung</Link><Link href="/rezeptbestellung">Rezeptbestellung</Link></>}
          </div>
        </section>
      ))}
    </PageFrame>
  );
}

export function BookingClient(props) {
  const data = usePageTina(props);
  const site = data.siteSettings;
  const page = data.bookingPage;
  const portalUrl = page.portalUrl?.trim();
  const hasPortal = portalUrl?.startsWith('https://otp.quentis.at/');
  const hasChecklist = page.checklist?.length > 0;

  return (
    <PageFrame site={site}>
      <div className="mx-auto max-w-6xl space-y-12 px-5 py-10 md:space-y-16 md:px-8 md:py-16">
        <header>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-black/50" data-tina-field={tinaField(page, 'eyebrow')}>{page.eyebrow}</p>
          <h1 className="mt-3 max-w-3xl text-4xl font-bold leading-tight tracking-tight md:text-6xl" data-tina-field={tinaField(page, 'heading')}>{page.heading}</h1>
          <p className="mt-5 max-w-2xl leading-7 text-black/65" data-tina-field={tinaField(page, 'intro')}>{page.intro}</p>
          <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 font-bold underline underline-offset-4">
            {hasPortal && <a href="#terminplaner" data-tina-field={tinaField(page, 'bookingJumpLabel')}>{page.bookingJumpLabel} <span aria-hidden="true">↓</span></a>}
            {hasChecklist && <a href="#mitbringen" data-tina-field={tinaField(page, 'checklistJumpLabel')}>{page.checklistJumpLabel} <span aria-hidden="true">↓</span></a>}
          </div>
        </header>
        {hasPortal && page.guideSteps?.length > 0 && <StepGuide page={page} />}
        {hasPortal ? <BookingOptions key={portalUrl} page={page} portalUrl={portalUrl} /> : <p data-tina-field={tinaField(page.portal, 'unavailableText')}>{page.portal.unavailableText}</p>}
        <p className="leading-6 text-neutral-700">
          <span data-tina-field={tinaField(page.contact, 'text')}>{page.contact.text}</span>{' '}
          {page.contact.href && <Link href={page.contact.href} className="font-bold text-black underline underline-offset-4" data-tina-field={tinaField(page.contact, 'linkLabel')}>{page.contact.linkLabel}</Link>}
        </p>
        {hasChecklist && <AppointmentChecklist page={page} />}
      </div>
    </PageFrame>
  );
}

export function PrescriptionsClient(props) {
  const data = usePageTina(props);
  const site = data.siteSettings;
  const page = data.prescriptionsPage;
  const practices = [
    { ...page.generalPractice, id: 'drsigridreiter', department: 'general' },
    { ...page.internalPractice, id: 'drlukasreiter', department: 'internal' }
  ];

  return (
    <PageFrame site={site}>
      <div className="space-y-12 pt-10 md:space-y-16 md:pt-16">
        <header className="page-band">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-black/50" data-tina-field={tinaField(page, 'eyebrow')}>{page.eyebrow}</p>
          <h1 className="mt-3 max-w-3xl text-4xl font-bold leading-tight tracking-tight md:text-6xl" data-tina-field={tinaField(page, 'heading')}>{page.heading}</h1>
          <p className="mt-5 max-w-2xl leading-7 text-black/65" data-tina-field={tinaField(page, 'intro')}>{page.intro}</p>
          <a href="#rezeptbestellung" className="mt-4 inline-flex items-center gap-2 font-bold underline underline-offset-4" data-tina-field={tinaField(page, 'jumpLabel')}>{page.jumpLabel} <span aria-hidden="true">↓</span></a>
        </header>
        <div className={`page-band grid items-start gap-8 md:bg-reiter/15 md:py-10 ${page.guideSteps?.length ? 'md:grid-cols-[1.35fr_1fr] lg:gap-16' : ''}`}>
          {page.guideSteps?.length > 0 && <StepGuide page={page} />}
          <PrescriptionMobileLinks panel={page.mobilePanel} order={page.order} practices={practices} />
        </div>
        <PrescriptionForms order={page.order} practices={practices} />
        <aside aria-label={page.notesLabel} className="space-y-6" data-tina-field={tinaField(page, 'notesLabel')}>
          <div className="page-band grid gap-4 sm:grid-cols-2">
            {page.notes?.map((note, index) => (
              <div key={index} className="border border-black/10 bg-white p-5">
                <h2 className="text-lg font-bold" data-tina-field={tinaField(note, 'title')}>{note.title}</h2>
                <p className="mt-2 leading-6 text-neutral-700" data-tina-field={tinaField(note, 'text')}>{note.text}</p>
              </div>
            ))}
          </div>
          {page.consultationNote && <p className="page-band bg-reiter/20 py-6 leading-6" data-tina-field={tinaField(page, 'consultationNote')}>{page.consultationNote}</p>}
        </aside>
      </div>
    </PageFrame>
  );
}

export function ContactClient(props) {
  const data = usePageTina(props);
  const site = data.siteSettings;
  const page = data.contactPage;
  return (
    <PageFrame site={site}>
      <div className="pb-10 md:pb-16">
        <header className={`page-band grid gap-6 bg-reiter/50 py-8 md:items-center md:py-12 ${page.photo ? 'md:grid-cols-[1.15fr_1fr]' : ''}`}>
          <div className="min-w-0">
            <p className="eyebrow text-neutral-700" data-tina-field={tinaField(page, 'eyebrow')}>{page.eyebrow}</p>
            <h1 className="mt-3 text-4xl font-bold leading-none tracking-tight lg:text-6xl" data-tina-field={tinaField(page, 'heading')}>{page.heading}</h1>
            <p className="mt-4 max-w-prose leading-7" data-tina-field={tinaField(page, 'intro')}>{page.intro}</p>
            <address className="mt-6 space-y-2 not-italic">
              <p className="mb-3 font-bold">{page.addressLines?.map((line, index) => <span className="block" key={index} data-tina-field={tinaField(page, 'addressLines', index)}>{line}</span>)}</p>
              <p>Telefon: <a className="font-bold underline underline-offset-4" href={`tel:${page.phoneHref}`} data-tina-field={tinaField(page, 'phoneLabel')}>{page.phoneLabel}</a></p>
              <p>E-Mail: <a className="break-words underline underline-offset-4" href={`mailto:${page.email}`} data-tina-field={tinaField(page, 'email')}>{page.email}</a></p>
            </address>
          </div>
          {page.photo && <img className="h-48 w-full object-cover md:h-full" src={page.photo} alt={page.photoAlt || ''} width="800" height="533" data-tina-field={tinaField(page, 'photo')} />}
        </header>
        <div className="page-band grid gap-4 bg-reiter/50 pb-8 empty:hidden md:grid-cols-2 md:pb-12">
          {page.onlineServices?.filter((service) => isSiteLinkVisible(site, service.href)).map((service) => (
            <Link key={service.href} href={service.href} className="group relative block bg-white p-5 pr-12 md:p-7 md:pr-14">
              {service.icon && <span className="mb-3 inline-flex bg-reiter/40 p-2" data-tina-field={tinaField(service, 'icon')}><Pictogram icon={service.icon} halfFilled /></span>}
              <h2 className="text-2xl font-bold group-hover:underline" data-tina-field={tinaField(service, 'title')}>{service.title}</h2>
              <p className="mt-1 leading-6 text-neutral-700" data-tina-field={tinaField(service, 'text')}>{service.text}</p>
              <span aria-hidden="true" className="absolute right-5 top-5 text-2xl">→</span>
            </Link>
          ))}
        </div>
        <section className="page-band grid items-stretch pt-6 md:grid-cols-2 md:gap-6">
          <div className="py-4 md:p-6">
            <h2 className="text-3xl font-bold" data-tina-field={tinaField(page.access, 'title')}>{page.access.title}</h2>
            <p className="mt-4 leading-7" data-tina-field={tinaField(page.access, 'text')}>{page.access.text}</p>
            <ul className="mt-4 list-disc space-y-2 pl-5 leading-6 text-neutral-700 marker:text-neutral-500">
              {page.access.items?.map((item, index) => <li key={index} data-tina-field={tinaField(page.access, 'items', index)}>{item}</li>)}
            </ul>
          </div>
          <iframe className="h-full min-h-72 w-full border-0" title={page.mapTitle} loading="lazy" src={`https://www.google.com/maps?q=${encodeURIComponent(page.mapQuery)}&output=embed`} />
        </section>
      </div>
    </PageFrame>
  );
}

export function FaqClient(props) {
  const data = usePageTina(props);
  const site = data.siteSettings;
  const page = data.faqPage;

  return (
    <PageFrame site={site}>
      <section className="mx-auto max-w-5xl px-5 py-16 md:px-8 md:py-24">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-black/50" data-tina-field={tinaField(page, 'eyebrow')}>{page.eyebrow}</p>
        <h1 className="mt-4 font-serif text-5xl md:text-7xl" data-tina-field={tinaField(page, 'heading')}>{page.heading}</h1>
        <p className="mt-6 max-w-3xl text-xl leading-9 text-black/65" data-tina-field={tinaField(page, 'intro')}>{page.intro}</p>
        <div className="mt-12 divide-y divide-black/10 border border-black/10 bg-white shadow-sm">
          {page.faqs.map((faq, index) => (
            <details key={faq.question} className="group p-6" open={index === 0}>
              <summary className="cursor-pointer list-none font-serif text-2xl" data-tina-field={tinaField(faq, 'question')}>
                {faq.question}
                <span className="float-right text-base transition group-open:rotate-45">+</span>
              </summary>
              <p className="mt-4 leading-7 text-black/65" data-tina-field={tinaField(faq, 'answer')}>{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>
    </PageFrame>
  );
}

export function LegalClient(props) {
  const data = usePageTina(props);
  const site = data.siteSettings;
  const page = data.legalPages;
  return (
    <PageFrame site={site}>
      <section className="mx-auto max-w-4xl px-5 py-16 md:px-8 md:py-24">
        <h1 className="font-serif text-5xl md:text-7xl" data-tina-field={tinaField(page, 'heading')}>{page.heading}</h1>
        <div className="mt-8 space-y-4 leading-7 text-black/70">
          {page.body.map((line, index) => line.startsWith('### ') ? (
            <h2 key={`${line}-${index}`} className="pt-5 font-serif text-2xl text-black" data-tina-field={tinaField(page, 'body', index)}>{line.replace('### ', '')}</h2>
          ) : (
            <p key={`${line}-${index}`} data-tina-field={tinaField(page, 'body', index)}>{line}</p>
          ))}
        </div>
      </section>
    </PageFrame>
  );
}
