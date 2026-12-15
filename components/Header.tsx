'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { nav } from '@/lib/site';

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.classList.toggle('menu-open', open);
  }, [open]);

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link className="brand" href="/" aria-label="Sebastian Fehmer Coaching – Startseite">
          <picture>
            <source media="(max-width: 860px)" srcSet="/brand/logo-compact-web.svg" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/logo-primary-web.svg" alt="Sebastian Fehmer Coaching" width={310} height={84} />
          </picture>
        </Link>
        <button
          className="menu-toggle"
          type="button"
          aria-controls="main-navigation"
          aria-expanded={open}
          aria-label={open ? 'Menü schließen' : 'Menü öffnen'}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
        </button>
        <nav className="main-nav" id="main-navigation" aria-label="Hauptnavigation">
          {nav.slice(1).map((item) => (
            <Link key={item.href} href={item.href} aria-current={pathname === item.href ? 'page' : undefined}>
              {item.label}
            </Link>
          ))}
          <Link className="nav-cta" href="/kontakt" aria-current={pathname === '/kontakt' ? 'page' : undefined}>
            Kontakt
          </Link>
        </nav>
      </div>
    </header>
  );
}
