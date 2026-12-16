import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import StillDivider from '@/components/StillDivider';
import PageHero from '@/components/PageHero';
import ContactCta from '@/components/ContactCta';
import ImpulsTeaser from '@/components/ImpulsTeaser';
import torbogen from '@/public/images/torbogen.jpg';
import raum from '@/public/images/coachingraum.jpg';
import buchenbogen from '@/public/images/buchenbogen.jpg';

export const metadata: Metadata = {
  title: 'Über mich – Coach mit Führungs- und Veränderungserfahrung',
  description:
    'Sebastian Fehmer: Diplom-Physiker, 30 Jahre Organisationspraxis, zuletzt 9 Jahre Vice President bei Bosch, systemisch ausgebildeter Coach und Hypnose-Coach.',
  alternates: { canonical: '/ueber-mich' },
};

const facts = [
  ['Rund 30 Jahre', 'Erfahrung in Organisationen'],
  ['Führung', 'Verantwortung für Menschen und Bereiche'],
  ['Veränderung', 'Reorganisation und Entwicklung'],
  ['Praxisnähe', 'analytisch, systemisch und umsetzungsbezogen'],
];

const career: { when: string; title: string; text: string; gold?: boolean }[] = [
  { when: 'Heute', title: 'Coach und Organisationsentwickler', text: 'Sebastian Fehmer Coaching in Isen und online – für Menschen, Führungskräfte und Organisationen.', gold: true },
  { when: 'Bosch · 9 Jahre', title: 'Vice President Kundendienst', text: 'Rund 250 Mitarbeitende weltweit, Ergebnisverantwortung (P&L).' },
  { when: 'Bosch · 3 Jahre', title: 'Reorganisationsprojekte und Abteilungsleitung', text: 'Im Bereich Kundendienst.' },
  { when: 'Bosch · 11 Jahre', title: 'Fachreferent und Gruppenleiter', text: 'Qualitätsmanagement für Hard- und Softwareentwicklung.' },
  { when: 'Accenture · 6 Jahre', title: 'IT-Beratung', text: '' },
  { when: 'Studium', title: 'Diplom-Physiker', text: '' },
];

const qualifications = [
  ['Systemisch-therapeutische Ausbildung (2006–2008)', 'Zwei Jahre bei Mechthild Felkel: Einzel- und Gruppenarbeit, Aufstellungsarbeit, Reflexion und Supervision. Seitdem rund 20 Jahre Anwendungserfahrung.'],
  ['Hypnose-Coach (2024)', 'Ausbildung bei Franziska Wegmann (Nöbauer).'],
  ['Führung und Management', 'Bosch MDP-Führungskräftecurriculum, weiterführende Managementprogramme, Change Management und Führungsmethoden.'],
  ['Methoden', 'Projektmanagement, Strategie und Qualitätsmethoden wie Six Sigma.'],
];

export default function Page() {
  return (
    <>
      <PageHero
        eyebrow="Über mich"
        title={
          <>
            Klar in der Sache.<span>Menschlich im Kontakt.</span>
          </>
        }
        lead="Ich kenne Veränderung nicht nur aus der Perspektive des Coaches. Über viele Jahre habe ich in Organisationen gearbeitet, geführt, Reorganisationen gestaltet und wirtschaftliche Verantwortung getragen."
        image={torbogen}
        imagePortrait
        still
        stillImage={buchenbogen}
        stillPosition="70% 50%"
        imageAlt="Sebastian Fehmer geht durch einen hellen Torbogen, dahinter Wald"
        primary={{ href: '/kontakt', label: 'Erstgespräch anfragen' }}
        secondary={{ href: '/arbeitsweise', label: 'Meine Arbeitsweise' }}
      />

      <section className="section-sm situations">
        <div className="shell">
          <div className="fact-grid fact-grid-4">
            {facts.map(([t, d]) => (
              <div className="fact" key={t}>
                <strong>{t}</strong>
                <span>{d}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section why-section">
        <div className="shell why-grid">
          <div>
            <p className="eyebrow">Warum ich Coach bin</p>
            <h2>Vom Lösen komplexer Probleme zur Begleitung von Menschen.</h2>
          </div>
          <div>
            <p className="lead">
              Mein Weg begann in Naturwissenschaft und Technik: Physik, Digitalisierung und die Frage, wie sich komplexe
              Probleme mit guten Methoden lösen lassen.
            </p>
            <p className="copy">
              In meinen Führungsaufgaben habe ich dann entdeckt, wie viel Freude mir die Arbeit mit Menschen macht.
              Kommunikation und Empathie wurden zu meinen wichtigsten Werkzeugen, in kooperativer Führung ebenso wie im
              Coaching. Vertieft habe ich diese Erfahrung in rund 20 Jahren Aufstellungsarbeit.
            </p>
            <p className="copy">
              Heute stelle ich in den Mittelpunkt, was ich als besonders sinnstiftend erlebe: Menschen zu begleiten, wenn es
              darauf ankommt.
            </p>
          </div>
        </div>
      </section>

      <section className="section about">
        <div className="shell split is-sticky">
          <div>
            <p className="eyebrow">Werdegang</p>
            <h2>Beide Seiten der Veränderung.</h2>
            <p className="copy">
              Ich habe Veränderung gestaltet und selbst erlebt: als Berater, als Führungskraft mit Ergebnisverantwortung und als
              Mensch in eigenen Entwicklungsprozessen. Diese Erfahrung bringe ich heute in die Begleitung ein.
            </p>
            <div className="keywords">
              <span>Authentisch</span>
              <span>Ruhig</span>
              <span>Empathisch</span>
              <span>Coaching auch auf Englisch</span>
            </div>
          </div>
          <div className="timeline">
            {career.map((c) => (
              <div className={`timeline-item${c.gold ? ' is-gold' : ''}`} key={c.title}>
                <span className="when">{c.when}</span>
                <h3>{c.title}</h3>
                {c.text && <p>{c.text}</p>}
              </div>
            ))}
          </div>
        </div>
      </section>

      <StillDivider />

      <section className="section wirkt-section">
        <div className="shell about-grid is-bottom">
          <div className="portrait-frame">
            <Image src={raum} alt="Sebastian Fehmer in seinem Coachingraum" sizes="(max-width: 860px) 90vw, 420px" placeholder="blur" />
          </div>
          <div>
            <p className="eyebrow">Qualifikation als Coach</p>
            <h2>Methodisch fundiert, in der Praxis erprobt.</h2>
            <ul className="qual-list">
              {qualifications.map(([t, d]) => (
                <li key={t}>
                  <strong>{t}</strong>
                  {d}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <ImpulsTeaser slug="verantwortung" bookHint />

      <section className="section why-section" id="english" lang="en">
        <div className="shell why-grid">
          <div>
            <p className="eyebrow">In English</p>
            <h2>Coaching in English.</h2>
          </div>
          <div>
            <p className="lead">
              I also offer coaching and leadership sparring in English, online or in person in Isen, east of Munich.
            </p>
            <p className="copy">
              With a background in physics, around 30 years in organisations and nine years as Vice President at Bosch with
              about 250 employees worldwide, I am used to working in English and in international teams. Feel free to write to
              me in English. The first conversation is free of charge and without obligation.
            </p>
            <Link className="text-link" href="/kontakt">
              Get in touch
            </Link>
          </div>
        </div>
      </section>

      <ContactCta />
    </>
  );
}
