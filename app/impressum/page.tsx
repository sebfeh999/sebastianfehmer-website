import type { Metadata } from 'next';
import { site } from '@/lib/site';

export const metadata: Metadata = { title: 'Impressum', robots: { index: false }, alternates: { canonical: '/impressum' } };

export default function Page() {
  return (
    <section className="section">
      <div className="shell legal">
        <h1>Impressum</h1>
        <p>Angaben gemäß § 5 DDG</p>
        <h2>Anbieter</h2>
        <p>
          {site.name}
          <br />
          Inhaber: Sebastian Fehmer
          <br />
          {site.street}
          <br />
          {site.city}
        </p>
        <h2>Kontakt</h2>
        <p>
          Telefon: <a href={site.phoneHref}>{site.phoneDisplay}</a>
          <br />
          E-Mail: <a href={`mailto:${site.email}`}>{site.email}</a>
        </p>
        <h2>Berufsbezeichnung</h2>
        <p>Coach</p>
        <h2>Haftungsausschluss</h2>
        <p>
          Die Inhalte dieser Webseite wurden mit größter Sorgfalt erstellt. Dennoch kann ich keine Gewähr für die Richtigkeit,
          Vollständigkeit und Aktualität der bereitgestellten Inhalte übernehmen. Die Nutzung der Inhalte erfolgt auf eigene
          Gefahr des Nutzers.
        </p>
      </div>
    </section>
  );
}
