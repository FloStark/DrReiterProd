'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { tinaField } from 'tinacms/dist/react';

export function Header({ site }) {
  const [open, setOpen] = useState(false);
  const [submenu, setSubmenu] = useState(null);
  const header = useRef(null);
  const menuButton = useRef(null);
  const pathname = usePathname().replace(/\/$/, '') || '/';

  function closeMenus() {
    setOpen(false);
    setSubmenu(null);
  }

  useEffect(() => {
    if (!open && submenu === null) return;
    const closeOutside = (event) => {
      if (!header.current?.contains(event.target)) closeMenus();
    };
    document.addEventListener('pointerdown', closeOutside);
    return () => document.removeEventListener('pointerdown', closeOutside);
  }, [open, submenu]);

  return (
    <header ref={header} className="sticky top-0 z-40 border-b border-black/10 bg-white shadow-sm" onBlur={(event) => {
      if (!event.currentTarget.contains(event.relatedTarget)) closeMenus();
    }} onKeyDown={(event) => {
      if (event.key === 'Escape' && open) {
        closeMenus();
        menuButton.current?.focus();
      }
    }}>
      <div className="mx-auto flex min-h-16 max-w-7xl items-center gap-3 px-5 py-2 md:min-h-20 md:px-8 xl:gap-2">
        <Link href="/" onClick={closeMenus} className="logo-title mr-auto min-w-0 text-sm font-bold tracking-wide md:text-base" data-tina-field={tinaField(site, 'brandLabel')}>
          {site.logo ? (
            <img className="max-h-9 w-auto" src={site.logo} alt={site.brandLabel} data-tina-field={tinaField(site, 'logo')} />
          ) : (
            <span className="header-wordmark">{site.brandLabel}</span>
          )}
        </Link>
        <button ref={menuButton} className="order-last rounded border border-black/20 px-3 py-2 font-semibold xl:hidden" type="button" aria-expanded={open} aria-controls="main-menu" onClick={() => { setOpen(!open); setSubmenu(null); }}>
          {open ? 'Schließen' : 'Menü'}
        </button>
        <nav id="main-menu" className={`${open ? 'block' : 'hidden'} absolute inset-x-0 top-full max-h-[75dvh] overflow-y-auto border-b bg-white p-4 shadow-md xl:static xl:block xl:max-h-none xl:overflow-visible xl:border-0 xl:p-0 xl:shadow-none`} aria-label="Hauptnavigation">
          <ul className="grid gap-1 text-base font-semibold xl:flex xl:flex-wrap xl:items-center xl:text-sm">
            {site.navigation?.map((item, index) => (
              <li key={item.href} className="relative" data-department={item.department} onBlur={(event) => {
                if (submenu === item.href && !event.currentTarget.contains(event.relatedTarget)) setSubmenu(null);
              }} onKeyDown={(event) => {
                if (event.key === 'Escape' && submenu === item.href) {
                  event.stopPropagation();
                  setSubmenu(null);
                  event.currentTarget.querySelector('button')?.focus();
                }
              }}>
                <div className="flex items-center rounded bg-department">
                  <Link href={item.href} className="flex-1 px-2 py-2.5 underline-offset-4 hover:underline aria-[current=page]:underline" aria-current={pathname === item.href ? 'page' : undefined} onClick={closeMenus} data-tina-field={tinaField(item, 'label')}>{item.label}</Link>
                  {item.children?.length > 0 && (
                    <button type="button" className="self-stretch rounded px-3 hover:bg-department-item xl:px-2" aria-label={`${item.label}: Unterpunkte`} aria-expanded={submenu === item.href} aria-controls={`subnav-${index}`} onClick={() => setSubmenu(submenu === item.href ? null : item.href)}>
                      <span aria-hidden="true" className={`inline-block h-2 w-2 border-b-2 border-r-2 ${submenu === item.href ? 'rotate-[225deg]' : 'rotate-45'}`} />
                    </button>
                  )}
                </div>
                {item.children?.length > 0 && (
                  <ul hidden={submenu !== item.href} id={`subnav-${index}`} className="rounded bg-department-item p-1 xl:absolute xl:top-full xl:z-10 xl:min-w-48 xl:shadow-md">
                    {item.children.map((child) => (
                      <li key={child.href}><Link className="block px-3 py-2 underline-offset-4 hover:underline" href={child.href} onClick={closeMenus} data-tina-field={tinaField(child, 'label')}>{child.label}</Link></li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </nav>
        <Link href="/terminvereinbarung" onClick={closeMenus} className="hidden shrink-0 rounded bg-[#24384d] px-4 py-2.5 text-sm font-bold text-white hover:bg-black sm:block">Termin buchen</Link>
      </div>
    </header>
  );
}

export function Footer({ site }) {
  return (
    <footer className="border-t border-black/10 bg-white px-5 py-8 text-sm md:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <p>
          © {new Date().getFullYear()} <span data-tina-field={tinaField(site, 'siteTitle')}>{site.siteTitle}</span>
        </p>
        <div className="flex gap-5">
          <Link className="underline-offset-4 hover:underline" href="/impressum">Impressum</Link>
          <Link className="underline-offset-4 hover:underline" href="/datenschutz">Datenschutz</Link>
        </div>
      </div>
    </footer>
  );
}

function VacationPopup({ popup }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!popup?.enabled) return;

    const endDate = popup.endDate ? new Date(popup.endDate) : null;
    if (endDate) endDate.setHours(23, 59, 59, 999);
    if (endDate && endDate < new Date()) return;

    const storageKey = `vacation-popup-dismissed-${popup.endDate || 'open'}-${popup.title || ''}`;
    if (window.localStorage.getItem(storageKey) === 'true') return;

    setVisible(true);
  }, [popup]);

  if (!visible || !popup?.enabled) return null;

  const storageKey = `vacation-popup-dismissed-${popup.endDate || 'open'}-${popup.title || ''}`;

  return (
    <div className="fixed inset-0 z-[70] grid place-items-center bg-black/35 px-5 backdrop-blur-sm" role="presentation">
      <section className="w-full max-w-xl rounded-[2rem] border border-black/10 bg-white p-6 shadow-2xl shadow-black/20 md:p-8" role="dialog" aria-modal="true" aria-labelledby="vacation-popup-title">
        <div className="flex items-start justify-between gap-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-black/45">Hinweis</p>
            <h2 id="vacation-popup-title" className="mt-2 font-serif text-3xl" data-tina-field={tinaField(popup, 'title')}>{popup.title}</h2>
          </div>
          <button className="grid h-11 w-11 place-items-center rounded-full bg-reiter text-2xl transition hover:bg-black hover:text-white" type="button" aria-label="Urlaubsvertretungs-Hinweis schließen" onClick={() => { window.localStorage.setItem(storageKey, 'true'); setVisible(false); }}>
            ×
          </button>
        </div>
        <div className="mt-6 space-y-3 leading-7 text-black/75">
          {popup.lines?.map((line, lineIndex) => (
            <p key={`popup-line-${lineIndex}`} data-tina-field={tinaField(popup, 'lines', lineIndex)}>
              {line.segments?.map((segment, segmentIndex) => (
                <span key={`popup-segment-${lineIndex}-${segmentIndex}`} className={`${segment.bold ? 'font-bold' : ''} ${segment.red ? 'text-red-700' : ''}`} data-tina-field={tinaField(segment, 'text')}>
                  {segment.text}
                </span>
              ))}
            </p>
          ))}
        </div>
      </section>
    </div>
  );
}

export function PageFrame({ site, children }) {
  return (
    <>
      <Header site={site} />
      <main>{children}</main>
      <Footer site={site} />
      <VacationPopup popup={site.vacationPopup} />
    </>
  );
}
