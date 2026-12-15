import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="section">
      <div className="shell legal">
        <p className="eyebrow">Seite nicht gefunden</p>
        <h1>Hier geht es nicht weiter.</h1>
        <p>Die gesuchte Seite gibt es nicht oder nicht mehr.</p>
        <div className="button-row">
          <Link className="button button-primary" href="/">
            Zur Startseite
          </Link>
        </div>
      </div>
    </section>
  );
}
