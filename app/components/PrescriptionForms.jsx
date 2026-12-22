import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';

const provider = 'https://app.rezeptblock.at';
const practices = [
  { id: 'drsigridreiter', name: 'Dr. Sigrid Reiter', specialty: 'Allgemeinmedizin', department: 'general' },
  { id: 'drlukasreiter', name: 'Dr. Lukas Reiter', specialty: 'Innere Medizin', department: 'internal' }
];

function FormLink({ practice }) {
  return (
    <a href={`${provider}/a/${practice.id}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 py-2 text-sm font-bold underline underline-offset-4">
      In neuem Tab öffnen<span className="sr-only">: {practice.name}</span> <span aria-hidden="true">↗</span>
    </a>
  );
}

export function PrescriptionMobileLinks() {
  return (
    <aside aria-labelledby="mobile-forms" className="rounded-2xl border border-reiter bg-reiter/15 p-5 sm:p-7 lg:sticky lg:top-24">
      <h2 id="mobile-forms" className="text-2xl font-bold">Am Handy weiter</h2>
      <p className="mt-2 hidden leading-6 text-neutral-700 md:block">Scannen Sie den QR-Code Ihrer Ordination mit der Handykamera. Das Bestellformular öffnet sich auf Ihrem Telefon.</p>
      <p className="mt-2 leading-6 text-neutral-700 md:hidden">Öffnen Sie das Bestellformular Ihrer Ordination direkt auf Ihrem Gerät.</p>
      <ul className="mt-3 divide-y divide-reiter">
        {practices.map((practice) => (
          <li key={practice.id} className="flex flex-wrap items-center gap-x-5 gap-y-2 py-4 last:pb-0">
            <img src={`/images/rezeptbestellung/${practice.id}.svg`} width="132" height="132" alt={`QR-Code zur Rezeptbestellung bei ${practice.name}`} className="hidden shrink-0 rounded-lg md:block" />
            <div>
              <p className="text-sm text-neutral-600">{practice.specialty}</p>
              <h3 className="text-lg font-bold">{practice.name}</h3>
              <FormLink practice={practice} />
            </div>
          </li>
        ))}
      </ul>
    </aside>
  );
}

function PrescriptionForm({ practice }) {
  const [source, setSource] = useState(null);
  const frame = useRef(null);
  const toggle = useRef(null);

  useEffect(() => {
    if (!source) return;
    function closeOnProviderRequest(event) {
      if (event.origin === provider && event.source === frame.current?.contentWindow && event.data?.typ === 'rezeptblock:schliessen') {
        setSource(null);
        toggle.current?.focus();
      }
    }
    window.addEventListener('message', closeOnProviderRequest);
    return () => window.removeEventListener('message', closeOnProviderRequest);
  }, [source]);

  function toggleForm() {
    setSource(source ? null : `${provider}/einbettung/${practice.id}?von=${encodeURIComponent(window.location.origin)}`);
  }

  return (
    <section data-department={practice.department} className="overflow-hidden rounded-xl border border-black/10 bg-white">
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-l-4 border-department-item px-4 py-4 sm:px-6">
        <div>
          <p className="text-sm text-neutral-600">{practice.specialty}</p>
          <h3 className="text-xl font-bold">{practice.name}</h3>
        </div>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
          <button ref={toggle} type="button" aria-expanded={Boolean(source)} aria-controls={practice.id} onClick={toggleForm} className="rounded-md bg-neutral-900 px-4 py-2.5 font-bold text-white hover:bg-neutral-700">
            {source ? 'Formular schließen' : 'Bestellformular laden'}<span className="sr-only">: {practice.name}</span>
          </button>
          <FormLink practice={practice} />
        </div>
      </div>
      <div id={practice.id} hidden={!source}>
        {source && <iframe ref={frame} title={`Rezeptbestellung bei ${practice.name}`} src={source} allow="camera; clipboard-write" referrerPolicy="no-referrer" className="block h-[clamp(32rem,75svh,54rem)] w-full border-0 border-t border-neutral-200" />}
      </div>
    </section>
  );
}

export function PrescriptionForms() {
  return (
    <section id="rezeptbestellung" aria-labelledby="order-title" className="space-y-5">
      <h2 id="order-title" className="text-3xl font-bold tracking-tight">Gleich hier bestellen</h2>
      <p className="max-w-2xl leading-7 text-neutral-700">Wählen Sie Ihre behandelnde Ärztin oder Ihren behandelnden Arzt. Erst wenn Sie das Formular laden oder den Direktlink öffnen, wird eine Verbindung zu Rezeptblock hergestellt und Ihre IP-Adresse übermittelt.</p>
      <p className="flex flex-wrap gap-x-4 gap-y-1 text-sm"><a href="https://rezeptblock.at/datenschutz" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">Datenschutz bei Rezeptblock ↗</a><Link href="/datenschutz" className="underline underline-offset-4">Datenschutzerklärung der Ordination</Link></p>
      <div className="space-y-3">{practices.map((practice) => <PrescriptionForm key={practice.id} practice={practice} />)}</div>
      <noscript>Bitte verwenden Sie den Link „In neuem Tab öffnen“, um ohne eingebettetes Formular zu bestellen.</noscript>
    </section>
  );
}
