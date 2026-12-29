import { tinaField } from 'tinacms/dist/react';

const pictograms = {
  blood: 'M12 2C10 6 5 10.5 5 15a7 7 0 0 0 14 0c0-4.5-5-9-7-13z M8 15a4 4 0 0 0 4 4',
  sample: 'M4 4h16v3H4z M6 7l1.5 14h9L18 7 M7 14h10 M14 10h3',
  test: 'M4 6h16a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z M5 10h7v4H5z M9 10v4 M19 12a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0z',
  scale: 'M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z M6 9a8 8 0 0 1 12 0l-3 4H9z M12 12l2-4',
  scan: 'M3 3h6v6H3z M15 3h6v6h-6z M3 15h6v6H3z M15 14v3h3v4h3v-4 M12 11v2h2 M20 12h1 M12 20v1',
  request: 'M4 3h10a2 2 0 0 1 2 2v5 M16 18v2a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z M7 6h4 M8 19h2 M10 14h12 M18 10l4 4-4 4',
  prescription: 'M5 2h9l5 5v14a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1z M14 2v5h5 M11.5 10v6 M8.5 13h6 M8 19h7',
  review: 'M4 3H2v5a5 5 0 0 0 10 0V3h-2 M4 2v3 M10 2v3 M7 13v1a7 7 0 0 0 14 0v-2 M21 12a2 2 0 1 1 0-4 2 2 0 0 1 0 4z',
  calendar: 'M5 5h14a2 2 0 0 1 2 2v13a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V7a2 2 0 0 1 2-2z M7 3v4 M17 3v4 M3 10h18 M8 15l3 3 5-5',
  confirm: 'M8 4H5v17h14V4h-3 M9 2h6v4H9z M8 13l3 3 5-6',
  conversation: 'M3 3h13v10H8l-5 4z M19 8h2v13l-5-4h-5v-1 M6 7h7 M6 10h4',
  card: 'M4 5h16a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z M6 9h4v5H6z M13 10h5 M13 14h3',
  reports: 'M4 6v15h12 M7 3h9l4 4v11H7z M15 3v5h5 M9 13h2l1-3 2 5 1-2h3',
  referral: 'M13 3H5v18h13v-6 M8 8h4 M8 12h3 M14 10l7-7 M16 3h5v5'
};

export function Pictogram({ icon, halfFilled = false }) {
  return (
    <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      {icon === 'medication' ? (
        <g transform="rotate(-45 12 12)">
          <rect x="2" y="7" width="20" height="10" rx="5" />
          {halfFilled ? <path d="M12 7H7a5 5 0 0 0 0 10h5Z" fill="currentColor" stroke="none" /> : <path d="M12 7v10" />}
        </g>
      ) : <path d={pictograms[icon]} />}
    </svg>
  );
}

export function StepGuide({ page, nested = false }) {
  const Heading = nested ? 'h3' : 'h2';
  const StepTitle = nested ? 'h4' : 'h3';
  return (
    <section>
      <Heading className="text-3xl font-bold tracking-tight" data-tina-field={tinaField(page, 'guideHeading')}>{page.guideHeading}</Heading>
      <ol className="mt-6 space-y-6" role="list">
        {page.guideSteps.map((step, index) => (
          <li key={`${step.title}-${index}`} className="relative flex gap-5 before:absolute before:-bottom-6 before:left-[1.375rem] before:top-11 before:border-l before:border-reiter last:before:hidden" data-tina-field={tinaField(page, 'guideSteps', index)}>
            <span className="relative grid h-11 w-11 shrink-0 place-items-center rounded-full bg-reiter/55 font-bold" aria-hidden="true">
              {nested ? index + 1 : (
                <>
                  <Pictogram icon={step.icon} />
                  <span className="absolute -bottom-1 -right-1 grid h-5 w-5 place-items-center rounded-full bg-neutral-800 text-xs font-bold text-white">{index + 1}</span>
                </>
              )}
            </span>
            <div className="min-w-0 max-w-prose">
              <StepTitle className="text-lg font-bold leading-snug"><span className="sr-only">{index + 1}. </span><span data-tina-field={tinaField(step, 'title')}>{step.title}</span></StepTitle>
              <p className="mt-1 max-w-prose leading-6 text-neutral-700" data-tina-field={tinaField(step, 'text')}>{step.text}</p>
              {step.items?.length > 0 && (
                <ul className="mt-3 list-disc space-y-2 pl-5 leading-6 text-neutral-700">
                  {step.items.map((item, i) => <li key={i} data-tina-field={tinaField(step, 'items', i)}>{item}</li>)}
                </ul>
              )}
              {step.accordionItems?.length > 0 && (
                <ul className="mt-3 divide-y divide-department-item border-y border-department-item">
                  {step.accordionItems.map((item, i) => (
                    <li key={i} data-tina-field={tinaField(step, 'accordionItems', i)}>
                      <details className="group">
                        <summary className="flex min-h-11 cursor-pointer items-center gap-3 py-2 font-bold hover:underline">
                          <span className="shrink-0" data-tina-field={tinaField(item, 'icon')}><Pictogram icon={item.icon} /></span>
                          <span className="flex-1" data-tina-field={tinaField(item, 'title')}>{item.title}</span>
                          <span aria-hidden="true" className="group-open:hidden">+</span><span aria-hidden="true" className="hidden group-open:inline">−</span>
                        </summary>
                        <p className="whitespace-pre-line pb-3 leading-6 text-neutral-700" data-tina-field={tinaField(item, 'text')}>{item.text}</p>
                      </details>
                    </li>
                  ))}
                </ul>
              )}
              {step.linkHref && step.linkLabel && (
                <a href={step.linkHref} className="mt-3 inline-block font-bold underline underline-offset-4" data-tina-field={tinaField(step, 'linkLabel')}>{step.linkLabel}</a>
              )}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
