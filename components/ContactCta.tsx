import Link from 'next/link';

type Props = {
  title?: string;
  text?: string;
  note?: string;
  button?: string;
  secondary?: { href: string; label: string };
};

export default function ContactCta({
  title = 'Was ist Ihr nächster sinnvoller Schritt?',
  text = 'In einem kostenfreien, unverbindlichen Erstgespräch klären wir, was Sie gerade brauchen und ob eine Zusammenarbeit sinnvoll ist.',
  note,
  button = 'Erstgespräch anfragen',
  secondary,
}: Props) {
  return (
    <section className="contact-section">
      <div className="shell contact-inner">
        <p className="eyebrow">Kontakt</p>
        <h2>{title}</h2>
        <p className="copy">{text}</p>
        {note && <p className="cta-note">{note}</p>}
        <div className="button-row">
          <Link className="button button-primary" href="/kontakt">
            {button}
          </Link>
          {secondary && (
            <Link className="button button-secondary" href={secondary.href}>
              {secondary.label}
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
