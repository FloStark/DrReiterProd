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

function MarginArt({ art }) {
  if (!art) return null;
  return (
    <div className="page-margin-art" aria-hidden="true">
      {['upperLeft', 'upperRight', 'lowerLeft', 'lowerRight'].map(position => art[position] && (
        <img key={position} data-position={position} src={art[position]} alt="" loading="lazy" decoding="async" data-tina-field={tinaField(art, position)} />
      ))}
    </div>
  );
}

export function HomeClient(props) {
  const data = usePageTina(props);
  const site = data.siteSettings;
  const page = data.homePage;
  const focusAreas = page.focusAreas;

  return (
    <PageFrame site={site}>
      <section className="bg-white px-5 py-8 md:px-8 md:py-12">
        <div className="mx-auto grid max-w-7xl md:grid-cols-2">
          {page.doctors.map((doctor) => (
            <article key={doctor.href} className="flex min-w-0 flex-col items-center justify-between gap-8 border-t border-neutral-200 py-8 text-center first:border-t-0 md:border-t-0 md:px-8 md:even:border-l">
              <div className="flex w-full flex-col items-center gap-6">
                <Link href={doctor.href} className="profile-photo" aria-label={doctor.name}>
                  {doctor.photo ? <img src={doctor.photo} alt={doctor.name} style={{ objectPosition: doctor.photoPosition || 'center' }} data-tina-field={tinaField(doctor, 'photo')} /> : <span data-tina-field={tinaField(doctor, 'initials')}>{doctor.initials}</span>}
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
                  <Link href={doctor.href} className="mt-5 inline-flex rounded-full bg-black px-5 py-3 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-neutral-700">Profil und Leistungen ansehen</Link>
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
        <section className="px-5 py-16 md:px-8 md:py-24">
          <div className="mx-auto max-w-7xl">
            <div className="max-w-3xl">
              <p className="eyebrow" data-tina-field={tinaField(focusAreas, 'eyebrow')}>{focusAreas.eyebrow}</p>
              <h2 className="safe-text mt-4 text-4xl font-bold leading-none tracking-[-0.04em] md:text-6xl" data-tina-field={tinaField(focusAreas, 'title')}>{focusAreas.title}</h2>
              <p className="mt-5 text-lg leading-8 text-black/65" data-tina-field={tinaField(focusAreas, 'text')}>{focusAreas.text}</p>
            </div>
            <div className="mt-10 flex flex-wrap justify-center gap-4">
              {focusAreas.cards?.map((card, index) => (
                <article key={`${card.title}-${index}`} data-department={card.department} className="premium-card flex min-h-72 w-full flex-col justify-between rounded-[2rem] border border-black/10 bg-department p-6 shadow-sm md:w-[calc((100%-1rem)/2)] lg:w-[calc((100%-3rem)/4)]" data-tina-field={tinaField(focusAreas, 'cards', index)}>
                  <div>
                    <h3 className="safe-text text-2xl font-bold leading-tight" data-tina-field={tinaField(card, 'title')}>{card.title}</h3>
                    <p className="mt-4 leading-7 text-black/65" data-tina-field={tinaField(card, 'text')}>{card.text}</p>
                  </div>
                  {isSiteLinkVisible(site, card.href) && card.linkLabel ? <Link href={card.href} className="mt-6 inline-flex text-sm font-bold underline-offset-4 hover:underline" data-tina-field={tinaField(card, 'linkLabel')}>{card.linkLabel}</Link> : null}
                </article>
              ))}
            </div>
          </div>
        </section>
      ) : null}
      <section id="anfahrt" className="px-5 py-16 md:px-8 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-8 rounded-[2.4rem] bg-[#24384d] p-5 text-white shadow-2xl shadow-black/10 md:grid-cols-[0.8fr_1.2fr] md:items-center md:rounded-[3rem] md:p-8 lg:p-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-white/80" data-tina-field={tinaField(page.directions, 'eyebrow')}>{page.directions.eyebrow}</p>
            <h2 className="mt-4 text-4xl font-bold leading-none text-white md:text-6xl" data-tina-field={tinaField(page.directions, 'title')}>{page.directions.title}</h2>
            <p className="mt-6 max-w-xl leading-7 text-white/90" data-tina-field={tinaField(page.directions, 'text')}>{page.directions.text}</p>
          </div>
          <iframe className="h-80 w-full rounded-[2rem] border-0 shadow-2xl shadow-black/20" title={page.directions.mapTitle} loading="lazy" referrerPolicy="no-referrer-when-downgrade" src={`https://www.google.com/maps?q=${encodeURIComponent(page.directions.mapQuery)}&output=embed`} />
        </div>
      </section>
    </PageFrame>
  );
}

export function DoctorClient(props) {
  const data = usePageTina(props);
  const site = data.siteSettings;
  const doctor = data.doctorPages;

  return (
    <PageFrame site={site} mainClassName={doctor.marginArt ? 'doctor-profile relative mx-auto max-w-7xl' : undefined}>
      <MarginArt art={doctor.marginArt} />
      <section data-department={doctor.department} className="doctor-heading mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-24">
        <div className="grid gap-8 rounded-[2.4rem] bg-department p-7 shadow-2xl shadow-black/5 md:grid-cols-[1fr_0.72fr] md:items-end md:rounded-[3.5rem] md:p-10 lg:p-12">
          <div>
            <p className="eyebrow" data-tina-field={tinaField(doctor, 'subtitle')}>{doctor.subtitle}</p>
            <h1 className="safe-text mt-5 text-5xl font-bold leading-[0.92] tracking-[-0.05em] md:text-8xl" data-tina-field={tinaField(doctor, 'title')}>{doctor.title}</h1>
            {doctor.intro ? <p className="mt-7 max-w-3xl text-lg leading-8 text-black/70 md:text-xl md:leading-9" data-tina-field={tinaField(doctor, 'intro')}>{doctor.intro}</p> : null}
            {doctor.credentials?.length ? (
              <div className="mt-8 flex flex-wrap gap-3">
                {doctor.credentials.map((credential, index) => <span key={credential} className="rounded-full bg-department-item px-4 py-2 text-sm font-semibold" data-tina-field={tinaField(doctor, 'credentials', index)}>{credential}</span>)}
              </div>
            ) : null}
          </div>
          <div className="overflow-hidden rounded-[2rem] border border-black/10 bg-white p-3 shadow-xl shadow-black/10">
            {doctor.portrait ? <img className="aspect-[4/5] w-full rounded-[1.5rem] object-cover" src={doctor.portrait} alt={doctor.title} style={{ objectPosition: doctor.photoPosition || 'center' }} data-tina-field={tinaField(doctor, 'portrait')} /> : null}
          </div>
        </div>
      </section>
      {doctor.sections.map((section, sectionIndex) => {
        const imageFirst = sectionIndex % 2 === 1;
        const showLink = section.linkLabel && isSiteLinkVisible(site, section.linkHref);

        return (
        <section key={section.id} id={section.id} data-department={doctor.department} className="doctor-section px-5 py-10 md:px-8 md:py-14">
          <div className={`mx-auto grid max-w-7xl gap-10 overflow-hidden rounded-[2.4rem] p-6 shadow-xl shadow-black/5 md:grid-cols-2 md:items-center md:rounded-[3rem] md:p-10 ${section.theme === 'accent' ? 'bg-department' : 'bg-department-light'}`}>
            <div className={`min-w-0 ${imageFirst ? 'md:order-2' : ''}`}>
              <p className="eyebrow !text-black/70" data-tina-field={tinaField(section, 'short')}>{section.short}</p>
              <h2 className="safe-text mt-4 text-3xl font-bold leading-none tracking-[-0.04em] sm:text-4xl md:text-6xl" data-tina-field={tinaField(section, 'title')}>{section.title}</h2>
              <p className="mt-6 text-xl leading-9 text-black/75" data-tina-field={tinaField(section, 'text')}>{section.text}</p>
              {section.details ? <p className="mt-5 leading-8 text-black/70" data-tina-field={tinaField(section, 'details')}>{section.details}</p> : null}
              <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                {section.services.map((service, index) => (
                  <li key={service} className="flex items-start gap-3 rounded-[1.5rem] bg-department-item p-5" data-tina-field={tinaField(section, 'services', index)}>
                    <span className="service-dot" aria-hidden="true" />
                    <span className="safe-text min-w-0">{service}</span>
                  </li>
                ))}
              </ul>
              {section.actions ? (
                <div className={`mt-6 grid gap-3 sm:max-w-3xl ${showLink ? 'sm:grid-cols-3' : 'sm:grid-cols-2'}`}>
                  {showLink ? <Link href={section.linkHref} className="flex items-center justify-center rounded-full bg-white px-6 py-3 text-center text-sm font-bold transition hover:bg-department-item" data-tina-field={tinaField(section, 'linkLabel')}>{section.linkLabel}</Link> : null}
                  <Link href="/terminvereinbarung" className="flex items-center justify-center rounded-full bg-black px-6 py-3 text-center text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-[#24384d]">Terminvereinbarung</Link>
                  <Link href="/rezeptbestellung" className="flex items-center justify-center rounded-full border border-black/15 bg-white px-6 py-3 text-center text-sm font-bold text-black transition hover:-translate-y-0.5 hover:border-black">Rezeptbestellung</Link>
                </div>
              ) : showLink ? (
                <Link href={section.linkHref} className="mt-6 inline-flex rounded-full bg-white px-6 py-3 text-sm font-bold transition hover:bg-department-item" data-tina-field={tinaField(section, 'linkLabel')}>{section.linkLabel}</Link>
              ) : null}
            </div>
            <div className={`min-w-0 ${imageFirst ? 'md:order-1' : ''}`}>
              <div className="overflow-hidden rounded-[2rem] bg-white p-3 shadow-xl shadow-black/5">
                {section.image ? (
                  <img className="aspect-[4/3] w-full rounded-[1.5rem] object-cover" src={section.image} alt={section.title} style={{ objectPosition: section.imagePosition || 'center' }} data-tina-field={tinaField(section, 'image')} />
                ) : (
                  <div className="grid aspect-[4/3] place-items-center rounded-[1.5rem] bg-department-light text-center text-black/70" data-tina-field={tinaField(section, 'image')}>
                    <span className="max-w-xs px-6 text-sm font-semibold uppercase tracking-[0.24em]">Bild in TinaCMS hochladen</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
        );
      })}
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
            {hasPortal && <a href="#terminplaner">Direkt zur Buchung <span aria-hidden="true">↓</span></a>}
            {hasChecklist && <a href="#mitbringen">Was soll ich mitbringen? <span aria-hidden="true">↓</span></a>}
          </div>
        </header>
        {hasPortal ? <BookingOptions key={portalUrl} page={page} portalUrl={portalUrl} /> : <p>Der Online-Terminplaner ist derzeit nicht verfügbar.</p>}
        <p className="leading-6 text-neutral-700">Sie möchten Ihren Termin persönlich vereinbaren? <Link href="/kontakt" className="font-bold text-black underline underline-offset-4">Kontakt zur Ordination</Link></p>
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
      <div className="mx-auto max-w-6xl space-y-12 px-5 py-10 md:space-y-16 md:px-8 md:py-16">
        <header>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-black/50" data-tina-field={tinaField(page, 'eyebrow')}>{page.eyebrow}</p>
          <h1 className="mt-3 max-w-3xl text-4xl font-bold leading-tight tracking-tight md:text-6xl" data-tina-field={tinaField(page, 'heading')}>{page.heading}</h1>
          <p className="mt-5 max-w-2xl leading-7 text-black/65" data-tina-field={tinaField(page, 'intro')}>{page.intro}</p>
          <a href="#rezeptbestellung" className="mt-4 inline-flex items-center gap-2 font-bold underline underline-offset-4" data-tina-field={tinaField(page, 'jumpLabel')}>{page.jumpLabel} <span aria-hidden="true">↓</span></a>
        </header>
        <div className={`grid items-start gap-8 ${page.guideSteps?.length ? 'md:grid-cols-[1.35fr_1fr] lg:gap-16' : ''}`}>
          {page.guideSteps?.length > 0 && <StepGuide page={page} />}
          <PrescriptionMobileLinks panel={page.mobilePanel} order={page.order} practices={practices} />
        </div>
        <PrescriptionForms order={page.order} practices={practices} />
        <aside aria-label={page.notesLabel} className="space-y-4" data-tina-field={tinaField(page, 'notesLabel')}>
          <div className="grid gap-4 sm:grid-cols-2">
            {page.notes?.map((note, index) => (
              <div key={index} className="rounded-xl border border-black/10 bg-white p-5">
                <h2 className="text-lg font-bold" data-tina-field={tinaField(note, 'title')}>{note.title}</h2>
                <p className="mt-2 leading-6 text-neutral-700" data-tina-field={tinaField(note, 'text')}>{note.text}</p>
              </div>
            ))}
          </div>
          {page.consultationNote && <p className="rounded-xl bg-reiter/20 p-5 leading-6" data-tina-field={tinaField(page, 'consultationNote')}>{page.consultationNote}</p>}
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
      <section className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-24">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-black/50" data-tina-field={tinaField(page, 'eyebrow')}>{page.eyebrow}</p>
        <h1 className="mt-4 font-serif text-5xl md:text-7xl" data-tina-field={tinaField(page, 'heading')}>{page.heading}</h1>
        <div className="mt-10 grid gap-8 md:grid-cols-2">
          <div className="rounded-3xl bg-reiter p-8 text-white">
            <p className="text-2xl font-serif" data-tina-field={tinaField(page, 'addressLines')}>{page.addressLines.map((line) => <span key={line}>{line}<br /></span>)}</p>
            <p className="mt-6">Telefon: <a href={`tel:${page.phoneHref}`} data-tina-field={tinaField(page, 'phoneLabel')}>{page.phoneLabel}</a></p>
            <p>E-Mail: <a href={`mailto:${page.email}`} data-tina-field={tinaField(page, 'email')}>{page.email}</a></p>
          </div>
          <div className="space-y-6">
            <iframe className="h-80 w-full rounded-3xl border-0" title={page.mapTitle} loading="lazy" src={`https://www.google.com/maps?q=${encodeURIComponent(page.mapQuery)}&output=embed`} />
            <div className="rounded-3xl border border-black/10 bg-white p-6 shadow-sm">
              <h2 className="font-serif text-3xl" data-tina-field={tinaField(page.access, 'title')}>{page.access.title}</h2>
              <p className="mt-4 leading-7 text-black/65" data-tina-field={tinaField(page.access, 'text')}>{page.access.text}</p>
              <ul className="mt-5 grid gap-3">
                {page.access.items.map((item, index) => (
                  <li key={item} className="flex gap-3 rounded-2xl bg-reiter/30 px-4 py-3" data-tina-field={tinaField(page.access, 'items', index)}>
                    <span className="service-dot mt-2" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </PageFrame>
  );
}

export function ServicesClient(props) {
  const { siteSettings: site, infoPages: page } = usePageTina(props);
  return (
    <PageFrame site={site}>
      <section data-department={page.department} className="services-overview relative mx-auto max-w-5xl px-5 pb-16 pt-12 sm:px-8 md:pb-24 md:pt-20">
        <MarginArt art={page.marginArt} />
        <header className="mb-8 border-b border-[#24384d]/25 pb-8 text-[#24384d] md:mb-12 md:grid md:grid-cols-2 md:items-end md:gap-x-10 md:pb-10">
          <div>
            {page.eyebrow && <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] before:h-px before:w-8 before:bg-current" data-tina-field={tinaField(page, 'eyebrow')}>{page.eyebrow}</p>}
            <h1 className="mt-4 text-balance text-5xl font-bold leading-none tracking-[-0.045em] sm:text-6xl lg:text-7xl" data-tina-field={tinaField(page, page.heading ? 'heading' : 'title')}>{page.heading || page.title}</h1>
          </div>
          {page.intro && <p className="mt-5 max-w-prose text-lg leading-7 text-neutral-700 md:mt-0" data-tina-field={tinaField(page, 'intro')}>{page.intro}</p>}
        </header>
        <div className="grid gap-7 md:grid-cols-2 lg:gap-8">
          {page.sections?.map((section, index) => (
            <article key={`${section.title}-${index}`} data-department={section.department} className="flex min-w-0 flex-col overflow-hidden rounded-[1.75rem] border border-black/10 bg-white shadow-sm" data-tina-field={tinaField(page, 'sections', index)}>
              {section.image && <img src={section.image} alt={section.imageAlt || ''} loading={index === 0 ? 'eager' : 'lazy'} decoding="async" className="aspect-[8/5] w-full object-cover" style={{ objectPosition: section.imagePosition || 'center' }} data-tina-field={tinaField(section, 'image')} />}
              <div className="flex flex-1 flex-col border-t-4 border-department-item bg-gradient-to-b from-department-light to-white px-5 pb-6 sm:px-7 sm:pb-8">
                {section.icon && <span className={`relative mb-1 grid h-10 w-10 place-items-center rounded-full border border-black/10 bg-white text-[#24384d] ${section.image ? '-mt-5' : 'mt-5'}`} data-tina-field={tinaField(section, 'icon')}><Pictogram icon={section.icon} /></span>}
                <h2 className="mt-4 hyphens-auto break-words text-3xl font-bold leading-tight tracking-tight text-[#24384d] lg:text-4xl" data-tina-field={tinaField(section, 'title')}>{section.title}</h2>
                {section.text && <p className="mt-3 leading-7 text-neutral-700" data-tina-field={tinaField(section, 'text')}>{section.text}</p>}
                {section.items?.length > 0 && (
                  <ul className="my-5 grid grid-cols-[repeat(auto-fit,minmax(min(100%,10rem),1fr))] gap-x-3 gap-y-2 border-t border-black/10 pt-4 text-sm leading-5 text-neutral-700">
                    {section.items.map((item, i) => <li key={`${item}-${i}`} className="flex items-baseline gap-2 before:h-1.5 before:w-1.5 before:shrink-0 before:rounded-full before:bg-department-item" data-tina-field={tinaField(section, 'items', i)}>{item}</li>)}
                  </ul>
                )}
                {isSiteLinkVisible(site, section.href) && (
                  <div className="mt-auto pt-3">
                    <Link href={section.href} className="inline-flex items-center gap-4 rounded-full bg-[#24384d] px-5 py-3 font-bold text-white transition-colors hover:bg-black" data-tina-field={tinaField(section, 'linkLabel')}>
                      {section.linkLabel || 'Mehr erfahren'}<span className="sr-only">: {section.title}</span><span aria-hidden="true">→</span>
                    </Link>
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>
    </PageFrame>
  );
}

export function InfoPageClient({ stepByStep = false, ...props }) {
  const data = usePageTina(props);
  const site = data.siteSettings;
  const page = data.infoPages;
  const SectionList = stepByStep ? 'ol' : 'div';
  const SectionItem = stepByStep ? 'li' : 'article';

  return (
    <PageFrame site={site}>
      <section data-department={page.department} className={`relative mx-auto px-5 py-16 md:px-8 md:py-24 ${stepByStep ? 'max-w-4xl' : 'max-w-7xl'}`}>
        <MarginArt art={page.marginArt} />
        {page.heading ? (
          <header className="mb-12">
            {page.eyebrow && <p className="text-xs font-semibold uppercase tracking-[0.3em] text-black/50" data-tina-field={tinaField(page, 'eyebrow')}>{page.eyebrow}</p>}
            <h1 className={`safe-text mt-4 max-w-4xl font-serif md:text-7xl ${stepByStep ? 'text-3xl sm:text-4xl' : 'text-4xl'}`} data-tina-field={tinaField(page, 'heading')}>{page.heading}</h1>
            {page.intro && <p className="mt-6 max-w-3xl text-xl leading-9 text-black/65" data-tina-field={tinaField(page, 'intro')}>{page.intro}</p>}
          </header>
        ) : <h1 className="sr-only" data-tina-field={tinaField(page, 'title')}>{page.title}</h1>}
        <SectionList role={stepByStep ? 'list' : undefined} className={stepByStep ? 'space-y-5' : 'grid gap-6 md:grid-cols-2'}>
          {page.sections?.map((section, index) => (
            <SectionItem key={`${section.title}-${index}`} data-department={section.department} className={`premium-card min-w-0 overflow-hidden rounded-[2rem] border border-black/10 bg-department p-6 shadow-sm ${section.image ? 'grid items-center gap-5 md:grid-cols-[minmax(0,1fr)_32%]' : ''}`}>
              <div>
                {(stepByStep || section.icon) && (
                  <span className="mb-3 inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-sm font-bold">
                    {section.icon && <span data-tina-field={tinaField(section, 'icon')}><Pictogram icon={section.icon} /></span>}
                    {stepByStep && `Schritt ${index + 1}`}
                  </span>
                )}
                <h2 className="safe-text font-serif text-2xl sm:text-3xl" data-tina-field={tinaField(section, 'title')}>{section.title}</h2>
                {section.text && <p className="mt-4 leading-7 text-black/65" data-tina-field={tinaField(section, 'text')}>{section.text}</p>}
                {section.items?.length > 0 && (
                  <ul className="mt-5 grid gap-3">
                    {section.items.map((item, itemIndex) => (
                      <li key={item} className="flex gap-3 rounded-2xl bg-department-item px-4 py-3" data-tina-field={tinaField(section, 'items', itemIndex)}>
                        <span className="service-dot mt-2" aria-hidden="true" />
                        <span className="safe-text min-w-0">{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {isSiteLinkVisible(site, section.href) && (
                  <Link href={section.href} className="mt-6 inline-flex rounded-full bg-black px-5 py-3 text-sm font-semibold uppercase tracking-[0.16em] text-white" data-tina-field={tinaField(section, 'linkLabel')}>
                    {section.linkLabel}
                  </Link>
                )}
              </div>
              {section.image && (
                <img src={section.image} alt={section.imageAlt || ''} loading="lazy" decoding="async" className="aspect-[4/3] w-full rounded-2xl object-cover" style={{ objectPosition: section.imagePosition || 'center' }} data-tina-field={tinaField(section, 'image')} />
              )}
            </SectionItem>
          ))}
        </SectionList>
      </section>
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
        <div className="mt-12 divide-y divide-black/10 rounded-[2rem] border border-black/10 bg-white shadow-sm">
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
