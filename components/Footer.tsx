import Link from 'next/link';
import { site } from '@/lib/site';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell footer-grid">
        <div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/logo-primary-white-web.svg" alt="Sebastian Fehmer Coaching" width={310} height={84} />
          <p className="footer-note">
            Die Angebote unterstützen persönliche Orientierung, Persönlichkeitsentwicklung und Selbstreflexion. Sie ersetzen
            keine medizinische, psychotherapeutische oder heilkundliche Behandlung.
          </p>
        </div>
        <div className="footer-contact">
          <strong>Kontakt</strong>
          <a href={`mailto:${site.email}`}>{site.email}</a>
          <a href={site.phoneHref}>{site.phoneDisplay}</a>
          <span>
            {site.street}, {site.city}
          </span>
          <span>Online oder vor Ort in Isen</span>
        </div>
        <div className="footer-links">
          <strong>Seiten</strong>
          <Link href="/fuer-menschen">Für Menschen</Link>
          <Link href="/fuer-fuehrung-organisation">Für Führung & Organisation</Link>
          <Link href="/ueber-mich">Über mich</Link>
          <Link href="/arbeitsweise">Arbeitsweise</Link>
          <Link href="/impulse">Impulse</Link>
          <Link href="/kontakt">Kontakt</Link>
        </div>
      </div>
      <div className="shell footer-bottom">
        <span>© {new Date().getFullYear()} {site.name}</span>
        <span>
          <Link href="/impressum">Impressum</Link> · <Link href="/datenschutz">Datenschutz</Link>
        </span>
      </div>
    </footer>
  );
}
