import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import StillDivider from '@/components/StillDivider';
import PageHero from '@/components/PageHero';
import ContactCta from '@/components/ContactCta';
import ImpulsTeaser from '@/components/ImpulsTeaser';
import WirktSteps, { type Step } from '@/components/WirktSteps';
import gespraech from '@/public/images/gespraech-augenhoehe.jpg';
import bruecke from '@/public/images/bruecke.jpg';
import kSparring from '@/public/images/karte-sparring.jpg';
import kOrganisation from '@/public/images/karte-organisation.jpg';
import flusslauf from '@/public/images/flusslauf.jpg';

export const metadata: Metadata = {
  title: 'Führungssparring und Organisationsentwicklung',
  description:
    'Vertrauliches Führungssparring und Organisations-Check: Klarheit und Handlungsfähigkeit in komplexen Führungs- und Organisationssituationen, mit 30 Jahren eigener Führungs- und Organisationspraxis.',
  alternates: { canonical: '/fuer-fuehrung-organisation' },
};

const processSteps: Step[] = [
  ['1', 'Vertrauliches Vorgespräch', 'Anliegen, Beteiligte und Rahmen klären – unverbindlich und kostenfrei.'],
  ['2', 'Angebot und Auftrag', 'Format, Umfang und Honorar schriftlich festhalten: Sparring, Organisations-Check oder eine Kombination.'],
  ['3', 'Sparring oder Check', 'Gespräche mit Ihnen oder den Beteiligten, vertraulich und mit klarem Fokus.'],
  ['4', 'Ergebnis und nächste Schritte', 'Ein verständliches Lagebild und konkrete Empfehlungen, was zuerst angegangen werden sollte.'],
]

export default function Page() {
  return (
    <>
      <PageHero
        eyebrow="Für Führung & Organisation"
        title={
          <>
            Klarheit und Handlungsfähigkeit<span>in komplexen Situationen.</span>
          </>
        }
        lead="Wenn Rollen, Entscheidungen, Zusammenarbeit oder Veränderung einen unabhängigen Blick von außen brauchen, verbinde ich vertrauliches Sparring mit strukturierter Wirkungsanalyse und klarer Umsetzung."
        image={bruecke}
        imageAlt="Holzsteg über einem stillen See im Morgenlicht"
        still
        stillPosition="70% 50%"
        primary={{ href: '/kontakt?anliegen=fuehrung', label: 'Vorgespräch vereinbaren' }}
        secondary={{ href: '#angebote', label: 'Angebote ansehen' }}
      />

      <section className="section situations" id="angebote">
        <div className="shell">
          <div className="section-head">
            <p className="eyebrow">Zwei Einstiege</p>
            <h2>Konkret beginnen, gezielt vertiefen.</h2>
          </div>
          <div className="offer-grid">
            <article className="offer-card">
              <div className="card-img"><Image src={kSparring} alt="Zwei Flusssteine nebeneinander am Ufer eines stillen Sees im Morgenlicht" sizes="(max-width: 860px) 92vw, 560px" placeholder="blur" /></div>
              <span className="offer-meta">Einzelsparring · 60–90 Min.</span>
              <h3>Führungssparring</h3>
              <q>Eine konkrete Führungssituation beschäftigt mich.</q>
              <p>Eine konkrete Situation einordnen, die eigene Rolle schärfen, Optionen prüfen und das nächste Gespräch oder die nächste Entscheidung gezielt vorbereiten.</p>
              <ul>
                <li>Situation einordnen</li>
                <li>Rolle schärfen</li>
                <li>Handlungsfähig werden</li>
              </ul>
              <Link className="text-link" href="/kontakt?anliegen=fuehrungssparring">
                Führungssparring anfragen
              </Link>
            </article>
            <article className="offer-card">
              <div className="card-img"><Image src={kOrganisation} alt="Alte Eiche mit weit verzweigten Wurzeln im goldenen Waldlicht" sizes="(max-width: 860px) 92vw, 560px" placeholder="blur" /></div>
              <span className="offer-meta">Lagebild · 0,5–1 Tag</span>
              <h3>Organisations-Check</h3>
              <q>Wir wissen, dass etwas nicht mehr richtig trägt.</q>
              <p>Ein kompaktes Lagebild: Wo entstehen Reibung, Unklarheit oder Wirkungslücken? Welche Ebene ist betroffen, und was sollte zuerst bearbeitet werden?</p>
              <ul>
                <li>Reibungen sichtbar machen</li>
                <li>Betroffene Ebene bestimmen</li>
                <li>Ersten Hebel festlegen</li>
              </ul>
              <Link className="text-link" href="/kontakt?anliegen=organisations-check">
                Organisations-Check besprechen
              </Link>
            </article>
          </div>
        </div>
      </section>

      <section className="section wirkt-section">
        <div className="shell wirkt-grid">
          <div className="wirkt-intro">
            <p className="eyebrow">So läuft ein Auftrag</p>
            <h2>Vom vertraulichen Vorgespräch zum klaren Ergebnis.</h2>
            <p className="copy">
              Jeder Auftrag beginnt mit einem Gespräch auf Augenhöhe. Umfang und Format richten sich nach Ihrer Situation,
              nicht nach einem Standardpaket.
            </p>
            <Link className="text-link" href="/arbeitsweise">
              Mehr zu meiner Arbeitsweise
            </Link>
          </div>
          <div className="wirkt-side">
            <WirktSteps steps={processSteps} />
            <div className="inline-photo is-band">
              <Image src={gespraech} alt="Sebastian Fehmer im vertraulichen Gespräch an einem Tisch" sizes="(max-width: 860px) 92vw, 660px" placeholder="blur" />
            </div>
          </div>
        </div>
      </section>

      <StillDivider image={flusslauf} position="50% 55%" />

      <section className="section dark-section">
        <div className="shell">
          <div className="section-head">
            <p className="eyebrow">Warum ich</p>
            <h2>Führungserfahrung aus erster Hand.</h2>
            <p className="copy">
              30 Jahre in Organisationen, davon 9 Jahre als Vice President Kundendienst mit rund 250 Mitarbeitenden weltweit und
              Ergebnisverantwortung.
            </p>
          </div>
          <div className="trust-grid">
            <article className="trust-card">
              <h3>Aus der Praxis</h3>
              <p>
                Ich habe selbst geführt, Reorganisationen gestaltet und wirtschaftliche Verantwortung getragen. Dadurch kenne
                ich den Unterschied zwischen einer theoretisch guten Idee und einer Lösung, die unter realen Bedingungen tragen
                muss.
              </p>
            </article>
            <article className="trust-card">
              <h3>Analytisch, systemisch, umsetzungsbezogen</h3>
              <p>
                Mein Physikstudium schärft den Blick für komplexe Zusammenhänge. Meine Führungspraxis, Change-Erfahrung und
                systemische Ausbildung helfen, Menschen, Beziehungen und Strukturen gemeinsam zu betrachten.
              </p>
            </article>
          </div>
        </div>
      </section>

      <ImpulsTeaser slug="grenze-als-teamthema" />

      <ContactCta
        title="Vertrauliches Vorgespräch"
        text="In einem kostenfreien, vertraulichen Vorgespräch klären wir Anlass, Beteiligte, Ziel und einen sinnvollen Rahmen."
        note="Leistungsumfang, Format und Honorar vereinbaren wir transparent nach dem Vorgespräch. Sie erhalten vor Beginn ein Angebot."
        button="Vorgespräch vereinbaren"
      />
    </>
  );
}
