import Link from 'next/link';
import { PageFrame } from './components/Shell';
import { getSite } from './lib/content';

export default function NotFound() {
  const site = getSite();

  return (
    <PageFrame site={site}>
      <section className="mx-auto max-w-3xl px-5 py-16 text-center md:px-8 md:py-24">
        <p className="eyebrow text-neutral-700">Fehler 404</p>
        <h1 className="mt-3 text-4xl font-bold tracking-tight md:text-6xl">Seite nicht gefunden</h1>
        <svg aria-hidden="true" viewBox="0 0 560 100" className="mx-auto my-6 block w-full max-w-lg overflow-hidden bg-reiter/15 text-[#24384d]" fill="none">
          <defs><pattern id="ekg-raster" width="14" height="14" patternUnits="userSpaceOnUse"><path d="M0 14V0h14" stroke="#C3CFDB" /></pattern></defs>
          <rect width="560" height="100" fill="url(#ekg-raster)" />
          <path className="ekg-trace" d="M0 53 H145 Q151 43 157 53 H171 L177 60 L184 12 L192 81 L199 53 H208 Q219 31 230 53 H364 Q369 47 374 53 H383 L388 57 L393 33 L399 66 L404 53 H413 Q421 44 429 53 H1122" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" />
        </svg>
        <p className="text-lg leading-7 text-neutral-700">Unter dieser Adresse gibt es keine Seite.</p>
        <Link href="/" className="mt-8 inline-flex rounded-full bg-black px-6 py-3 text-sm font-semibold uppercase tracking-[0.18em] text-white">Zur Startseite</Link>
      </section>
    </PageFrame>
  );
}
