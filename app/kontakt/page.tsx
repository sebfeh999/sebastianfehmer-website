import type { Metadata } from 'next';
import ContactForm from '@/components/ContactForm';
import { site } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Kontakt und Erstgespräch',
  description: 'Kostenfreies, unverbindliches Erstgespräch anfragen – per Formular, E-Mail oder Telefon. Online oder vor Ort in Isen.',
  alternates: { canonical: '/kontakt' },
};

export default function Page() {
  return (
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
          </div>
          <p className="muted" style={{ marginTop: 24, fontSize: 13 }}>
            Die Angebote dienen der persönlichen Orientierung, Persönlichkeitsentwicklung und Selbstreflexion. Sie ersetzen
            keine medizinische, psychotherapeutische oder heilkundliche Behandlung.
          </p>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
