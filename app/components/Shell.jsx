'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { tinaField } from 'tinacms/dist/react';
import { isSiteLinkVisible } from '../lib/site-links';

export function Header({ site }) {
  const [open, setOpen] = useState(false);
  const [submenu, setSubmenu] = useState(null);
  const [hiddenOnScroll, setHiddenOnScroll] = useState(false);
  const header = useRef(null);
  const menuButton = useRef(null);
  const pathname = usePathname().replace(/\/$/, '') || '/';
  const brandLabel = site.brandLabel || site.siteTitle;
  const [brandPrefix, ...brandName] = brandLabel.trim().split(/\s+/);
  const navigation = site.navigation?.filter((item) => isSiteLinkVisible(site, item.href)).map((item) => ({
    ...item,
    children: item.children?.filter((child) => isSiteLinkVisible(site, child.href))
  }));
  const appointmentLink = navigation?.find((item) => item.href === '/terminvereinbarung' && !item.children?.length);

  function closeMenus() {
    setOpen(false);
    setSubmenu(null);
  }

  useEffect(() => {
    let previousY = window.scrollY;
    const onScroll = () => {
      const maxY = document.documentElement.scrollHeight - window.innerHeight;
      const y = Math.max(0, Math.min(window.scrollY, maxY));
      if (y > 0 && Math.abs(y - previousY) < 6) return;
      const scrollingDown = y > previousY;
      previousY = y;

      const bar = header.current;
      const shouldHide = scrollingDown && y > bar.offsetHeight && !open && !bar.querySelector(':focus-visible');
      setHiddenOnScroll(shouldHide);
      if (shouldHide) setSubmenu(null);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [open]);

  useEffect(() => {
    if (!open && submenu === null) return;
    const closeOutside = (event) => {
      if (!header.current?.contains(event.target)) closeMenus();
    };
    const dismissOnEscape = (event) => {
      if (event.key !== 'Escape') return;
      if (submenu !== null) {
        setSubmenu(null);
      } else {
        setOpen(false);
        menuButton.current?.focus();
      }
    };
    document.addEventListener('pointerdown', closeOutside);
    document.addEventListener('keydown', dismissOnEscape);
    return () => {
      document.removeEventListener('pointerdown', closeOutside);
      document.removeEventListener('keydown', dismissOnEscape);
    };
  }, [open, submenu]);

  return (
    <header ref={header} className={`site-header sticky top-0 z-40 border-b border-neutral-200 bg-white motion-safe:transition-transform motion-safe:duration-200 ${hiddenOnScroll ? '-translate-y-full' : ''}`} onFocusCapture={() => setHiddenOnScroll(false)} onBlur={(event) => {
      if (!event.currentTarget.contains(event.relatedTarget)) closeMenus();
    }}>
      <div className="mx-auto flex min-h-[4.25rem] max-w-screen-2xl items-center gap-3 px-5 py-3 md:min-h-20 md:px-8 xl:gap-5">
        <Link href="/" onClick={closeMenus} className="logo-title mr-auto min-w-0 text-sm font-normal uppercase tracking-[0.08em] sm:text-base" data-tina-field={tinaField(site, 'brandLabel')}>
          {site.logo ? (
            <img className="max-h-9 w-auto" src={site.logo} alt={brandLabel} data-tina-field={tinaField(site, 'logo')} />
          ) : (
            <span className="header-wordmark">
              {brandPrefix}{' '}<strong className="font-extrabold">{brandName.join(' ')}</strong>
            </span>
          )}
        </Link>
        <button ref={menuButton} className="order-last inline-flex min-h-11 shrink-0 items-center gap-2 rounded-md px-2 text-sm font-bold hover:bg-neutral-100 xl:hidden" type="button" aria-expanded={open} aria-controls="main-menu" onClick={() => { setOpen(!open); setSubmenu(null); }}>
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5"><path d={open ? 'M4 4l12 12M16 4L4 16' : 'M2 6h16M2 13h16'} /></svg>
          {open ? 'Schließen' : 'Menü'}
        </button>
        <nav id="main-menu" className={`${open ? 'block' : 'hidden'} absolute inset-x-0 top-full max-h-[75dvh] overflow-y-auto border-y border-neutral-200 bg-white px-5 py-3 shadow-lg shadow-black/5 xl:static xl:block xl:max-h-none xl:overflow-visible xl:border-0 xl:p-0 xl:shadow-none`} aria-label="Hauptnavigation">
          <ul className="grid divide-y divide-neutral-100 xl:flex xl:flex-wrap xl:items-center xl:gap-1 xl:divide-y-0">
            {navigation?.map((item, index) => (
              <li key={item.href} className={`relative ${item === appointmentLink ? 'sm:hidden' : ''}`} data-department={item.department} onPointerEnter={(event) => {
                if (event.pointerType === 'mouse' && item.children?.length && window.matchMedia('(min-width: 1280px)').matches) setSubmenu(item.href);
              }} onPointerLeave={(event) => {
                if (event.pointerType === 'mouse' && submenu === item.href && !event.currentTarget.contains(document.activeElement)) setSubmenu(null);
              }} onBlur={(event) => {
                if (submenu === item.href && !event.currentTarget.contains(event.relatedTarget)) setSubmenu(null);
              }} onKeyDown={(event) => {
                if (event.key === 'Escape' && submenu === item.href) {
                  event.stopPropagation();
                  setSubmenu(null);
                  event.currentTarget.querySelector('button')?.focus();
                }
              }}>
                <div className="header-nav-row flex items-center rounded-md">
                  <Link href={item.href} className="flex-1 px-2.5 py-3 text-neutral-800 decoration-2 underline-offset-[6px] aria-[current=page]:underline xl:py-2.5 xl:text-[0.95rem]" aria-current={pathname === item.href ? 'page' : undefined} onClick={closeMenus} data-tina-field={tinaField(item, 'label')}>{item.label}</Link>
                  {item.children?.length > 0 && (
                    <button type="button" className="grid min-w-11 self-stretch place-items-center rounded-md xl:min-w-7" aria-label={`${item.label}: Unterpunkte`} aria-expanded={submenu === item.href} aria-controls={`subnav-${index}`} onClick={() => setSubmenu(submenu === item.href ? null : item.href)}>
                      <svg aria-hidden="true" width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5" className={`transition-transform ${submenu === item.href ? 'rotate-180' : ''}`}><path d="m2 4 4 4 4-4" /></svg>
                    </button>
                  )}
                </div>
                {item.children?.length > 0 && (
                  <ul hidden={submenu !== item.href} id={`subnav-${index}`} className="mb-3 ml-3 border-l border-neutral-200 bg-white pl-2 xl:absolute xl:top-full xl:z-10 xl:m-0 xl:w-max xl:min-w-52 xl:max-w-xs xl:rounded-lg xl:border xl:p-1.5 xl:shadow-lg xl:shadow-black/10">
                    {item.children.map((child) => (
                      <li key={child.href}><Link className="header-sub-link block rounded px-3 py-2.5 text-[0.95rem] text-neutral-800" href={child.href} onClick={closeMenus} data-tina-field={tinaField(child, 'label')}>{child.label}</Link></li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </nav>
        <Link href="/terminvereinbarung" onClick={closeMenus} aria-current={pathname === '/terminvereinbarung' ? 'page' : undefined} data-tina-field={appointmentLink && tinaField(appointmentLink, 'label')} className="hidden shrink-0 items-center gap-3 rounded-md bg-neutral-900 px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-neutral-700 sm:inline-flex">
          {appointmentLink?.label || 'Termin buchen'} <span aria-hidden="true">→</span>
        </Link>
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

export function PageFrame({ site, mainClassName, children }) {
  return (
    <>
      <Header site={site} />
      <main className={mainClassName}>{children}</main>
      <Footer site={site} />
      <VacationPopup popup={site.vacationPopup} />
    </>
  );
}
