import type { Metadata } from 'next';
import ContactForm from '@/components/ContactForm';
import { site } from '@/lib/site';
import Faq from '@/components/Faq';

export const metadata: Metadata = {
  title: 'Kontakt und Erstgespräch',
  description: 'Kostenfreies, unverbindliches Erstgespräch anfragen – per Formular, E-Mail oder Telefon. Online oder vor Ort in Isen.',
  alternates: { canonical: '/kontakt' },
};

const next = [
  ['1', 'Ich melde mich persönlich', 'Ich lese Ihre Nachricht selbst und antworte Ihnen innerhalb von zwei Werktagen, per E-Mail oder telefonisch, wie es Ihnen lieber ist.'],
  ['2', 'Kostenfreies Erstgespräch', 'Telefonisch oder per Video klären wir, worum es geht und was Sie gerade brauchen.'],
  ['3', 'Sie entscheiden in Ruhe', 'Passt es, schlage ich Ihnen Format, Umfang und Honorar vor. Passt es nicht, ist das völlig in Ordnung.'],
];

export default function Page() {
  return (
    <>
    <section className="page-hero">
      <div className="shell contact-grid">
        <div>
          <p className="eyebrow">Kontakt & Erstgespräch</p>
          <h1>
            Was ist Ihr nächster <span>sinnvoller Schritt?</span>
          </h1>
          <p className="lead">
            Schildern Sie mir kurz Ihre Situation. Im kostenfreien, unverbindlichen Erstgespräch klären wir, was Sie gerade
            brauchen und ob eine Zusammenarbeit sinnvoll ist.
          </p>
          <div className="contact-ways">
            <a className="contact-way" href={`mailto:${site.email}`}>
              <span>E-Mail</span>
              <strong>{site.email}</strong>
            </a>
            <a className="contact-way" href={site.phoneHref}>
              <span>Telefon</span>
              <strong>{site.phoneDisplay}</strong>
            </a>
            <div className="contact-way">
              <span>Ort</span>
              <strong>
                {site.street}, {site.city}
              </strong>
              <p className="muted" style={{ margin: '4px 0 0', fontSize: 14 }}>
                Termine online oder nach Vereinbarung vor Ort in Isen.
              </p>
            </div>
            <div className="contact-way">
              <span>Sprache</span>
              <strong>Deutsch oder Englisch</strong>
              <p className="muted" lang="en" style={{ margin: '4px 0 0', fontSize: 14 }}>
                Coaching is also available in English. Feel free to write to me in English.
              </p>
            </div>
          </div>
          <p className="muted" style={{ marginTop: 24, fontSize: 13 }}>
            Die Angebote dienen der persönlichen Orientierung, Persönlichkeitsentwicklung und Selbstreflexion. Sie ersetzen
            keine medizinische, psychotherapeutische oder heilkundliche Behandlung.
          </p>
        </div>
        <ContactForm />
      </div>
    </section>

    <section className="section-sm next-steps">
      <div className="shell">
        <p className="eyebrow">Was nach Ihrer Anfrage passiert</p>
        <h2>Drei Schritte, ohne Verpflichtung.</h2>
        <ol className="next-grid">
          {next.map(([n, t, d]) => (
            <li className="next-card" key={n}>
              <span className="step-letter">{n}</span>
              <strong>{t}</strong>
              <p>{d}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>

    <Faq />
    </>
  );
}
