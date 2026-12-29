'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { tinaField } from 'tinacms/dist/react';
import { TinaMarkdown } from 'tinacms/dist/rich-text';
import { isSiteLinkVisible } from '../lib/site-links';
import { Pictogram } from './StepGuide';

const servicePaths = new Set(['/rezeptbestellung', '/terminvereinbarung']);

export function Header({ site }) {
  const [open, setOpen] = useState(false);
  const [hiddenOnScroll, setHiddenOnScroll] = useState(false);
  const header = useRef(null);
  const menuButton = useRef(null);
  const pathname = usePathname().replace(/\/$/, '') || '/';
  const brandLabel = site.brandLabel || site.siteTitle;
  const [brandPrefix, ...brandName] = brandLabel.trim().split(/\s+/);
  const navigation = (site.navigation || []).filter((item) => isSiteLinkVisible(site, item.href));
  const serviceLinks = navigation.filter((item) => servicePaths.has(item.href.split(/[?#]/, 1)[0].replace(/\/+$/, '')));

  function closeMenu() {
    setOpen(false);
  }

  function navigateFromHeader(isCurrentPage) {
    closeMenu();
    if (isCurrentPage) window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function renderLink(item, isServiceLink = false) {
    const isCurrentPage = (item.href.replace(/\/$/, '') || '/') === pathname;
    const style = isServiceLink
      ? 'justify-center rounded-md bg-reiter px-4 font-bold hover:brightness-95 focus-visible:z-10'
      : 'header-nav-row px-3';
    return (
      <Link key={item.href} href={item.href} data-department={item.department} className={`flex min-h-11 items-center gap-2 py-2 text-neutral-800 decoration-2 underline-offset-[6px] aria-[current=page]:underline ${style}`} aria-current={isCurrentPage ? 'page' : undefined} onNavigate={() => navigateFromHeader(isCurrentPage)} data-tina-field={tinaField(item, 'label')}>
        {item.icon && <Pictogram icon={item.icon} halfFilled={isServiceLink} />}{item.label}
      </Link>
    );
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
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const closeOutside = (event) => {
      if (!header.current?.contains(event.target)) closeMenu();
    };
    const dismissOnEscape = (event) => {
      if (event.key !== 'Escape') return;
      closeMenu();
      menuButton.current?.focus();
    };
    document.addEventListener('pointerdown', closeOutside);
    document.addEventListener('keydown', dismissOnEscape);
    return () => {
      document.removeEventListener('pointerdown', closeOutside);
      document.removeEventListener('keydown', dismissOnEscape);
    };
  }, [open]);

  return (
    <header ref={header} className={`site-header sticky top-0 z-40 border-b border-neutral-200 bg-white motion-safe:transition-transform motion-safe:duration-200 ${hiddenOnScroll ? '-translate-y-full' : ''}`} onFocusCapture={() => setHiddenOnScroll(false)} onBlur={(event) => {
      if (!event.currentTarget.contains(event.relatedTarget)) closeMenu();
    }}>
      <div className="mx-auto flex min-h-[4.25rem] max-w-screen-2xl items-center gap-3 px-5 py-3 md:min-h-20 md:px-8 xl:gap-5">
        <Link href="/" onNavigate={() => navigateFromHeader(pathname === '/')} className="logo-title mr-auto min-w-0 text-sm font-normal uppercase tracking-[0.08em] sm:text-base" data-tina-field={tinaField(site, 'brandLabel')}>
          {site.logo ? (
            <img className="max-h-9 w-auto" src={site.logo} alt={brandLabel} data-tina-field={tinaField(site, 'logo')} />
          ) : (
            <span className="header-wordmark">
              {brandPrefix}{' '}<strong className="font-extrabold">{brandName.join(' ')}</strong>
            </span>
          )}
        </Link>
        <button ref={menuButton} className="order-last inline-flex min-h-11 shrink-0 items-center gap-2 px-2 text-sm font-bold hover:bg-neutral-100 lg:hidden" type="button" aria-expanded={open} aria-controls="main-menu" onClick={() => setOpen(!open)}>
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5"><path d={open ? 'M4 4l12 12M16 4L4 16' : 'M2 6h16M2 13h16'} /></svg>
          {open ? 'Schließen' : 'Menü'}
        </button>
        <nav id="main-menu" className={`${open ? 'block' : 'hidden'} absolute inset-x-0 top-full max-h-[75dvh] overflow-y-auto border-y border-neutral-200 bg-white px-5 py-3 shadow-lg shadow-black/5 lg:static lg:block lg:max-h-none lg:border-0 lg:p-0 lg:shadow-none`} aria-label="Hauptnavigation">
          <ul className="grid divide-y divide-neutral-100 lg:flex lg:flex-wrap lg:items-center lg:gap-1 lg:divide-y-0">
            {navigation.map((item) => {
              if (!serviceLinks.includes(item)) return <li key={item.href}>{renderLink(item)}</li>;
              if (item !== serviceLinks[0]) return null;
              return (
                <li key="online-services" className="py-2 lg:ml-2 lg:py-0">
                  <div role="group" aria-label="Online-Services" className="inline-grid max-w-full auto-cols-fr grid-flow-col gap-2 align-middle">
                    {serviceLinks.map((link) => renderLink(link, true))}
                  </div>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </header>
  );
}

export function Footer({ site }) {
  return (
    <footer className="mt-auto border-t border-black/10 bg-white px-5 py-8 text-sm md:px-8">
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
      <section className="max-h-[90dvh] w-full max-w-xl overflow-y-auto border border-black/10 bg-white p-6 shadow-2xl shadow-black/20 md:p-8" role="dialog" aria-modal="true" aria-labelledby="vacation-popup-title">
        <div className="flex items-start justify-between gap-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-black/45">Hinweis</p>
            <h2 id="vacation-popup-title" className="mt-2 font-serif text-3xl" data-tina-field={tinaField(popup, 'title')}>{popup.title}</h2>
          </div>
          <button className="grid h-11 w-11 place-items-center rounded-full bg-reiter text-2xl transition hover:bg-black hover:text-white" type="button" aria-label="Urlaubsvertretungs-Hinweis schließen" onClick={() => { window.localStorage.setItem(storageKey, 'true'); setVisible(false); }}>
            ×
          </button>
        </div>
        <div className="vacation-message mt-6 space-y-3 whitespace-pre-wrap break-words leading-7 text-black/75 [&_p:empty]:min-h-7" data-tina-field={tinaField(popup, 'message')}>
          <TinaMarkdown content={popup.message} />
        </div>
      </section>
    </div>
  );
}

export function PageFrame({ site, mainClassName, children }) {
  return (
    <div className="flex min-h-dvh flex-col">
      <Header site={site} />
      <main className={mainClassName}>{children}</main>
      <Footer site={site} />
      <VacationPopup popup={site.vacationPopup} />
    </div>
  );
}
