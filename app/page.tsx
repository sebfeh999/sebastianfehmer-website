import Image from 'next/image';
import Link from 'next/link';
import WirktOrbit from '@/components/WirktOrbit';
import portrait from '@/public/images/portrait.jpg';

const situations = [
  ['Ich möchte verstehen, worum es bei mir eigentlich geht.', 'Persönliche oder berufliche Klärung, wenn das Wesentliche noch unscharf ist.'],
  ['Eine Entscheidung oder neue Rolle braucht Klarheit.', 'Orientierung, Prioritäten und die eigene Position schärfen.'],
  ['Führung und Zusammenarbeit sind komplex geworden.', 'Rollen, Beziehungen, Entscheidungen und Wirkung differenziert betrachten.'],
  ['Viele Symptome sind sichtbar – aber noch kein gemeinsames Lagebild.', 'Zusammenhänge, Wirkbedingungen und erste Hebel gemeinsam sichtbar machen.'],
];

const steps = [
  ['W', 'Wahrnehmen', 'Was ist tatsächlich zu beobachten – noch bevor wir es erklären oder bewerten?'],
  ['I', 'Identifizieren', 'Welche Muster, Bedingungen, Beziehungen und Spannungen prägen die Situation?'],
  ['R', 'Reflektieren', 'Welche Perspektiven und Wirkungshypothesen sind plausibel? Was ist wesentlich?'],
  ['K', 'Konzipieren', 'Welcher Hebel und welcher nächste Schritt passen zur Situation und zur gewünschten Veränderung?'],
  ['T', 'Testen & Lernen', 'Was verändert sich tatsächlich? Was behalten, justieren oder betrachten wir neu?'],
];

const principles = [
  ['Erst verstehen', 'Wir unterscheiden Beobachtung, Interpretation und Hypothese, bevor wir handeln.'],
  ['Passend ansetzen', 'Symptom und Ursache können auf unterschiedlichen Ebenen liegen.'],
  ['Informativ handeln', 'Der nächste Schritt soll nicht nur verändern, sondern auch Erkenntnis erzeugen.'],
  ['Wirkung lernen', 'Wir betrachten Ergebnisse, Nebenwirkungen und die Frage, was weiter trägt.'],
];

const facts = [
  ['30 Jahre', 'Erfahrung in Organisationen'],
  ['9 Jahre Vice President', 'Kundendienst weltweit, rund 250 Mitarbeitende'],
  ['Systemisch ausgebildet', 'seit 2008, ergänzt um Hypnose-Coaching'],
  ['Praxisnähe', 'analytisch, systemisch, umsetzungsbezogen'],
];

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="shell hero-grid">
          <div>
            <p className="eyebrow">Coaching · Führungssparring · Organisationsentwicklung</p>
            <h1>
              Klarheit und Orientierung.<span>Für das, was wirkt.</span>
            </h1>
            <p className="lead">
              Manche Situationen lassen sich nicht mit einer schnellen Antwort lösen. Es braucht einen ruhigen Blick auf das, was
              tatsächlich geschieht, was die Dynamik aufrechterhält und welcher nächste Schritt wirklich trägt.
            </p>
            <p className="copy">
              Ich begleite Menschen, Führungskräfte und Organisationen dabei, komplexe Situationen zu sortieren,
              Zusammenhänge sichtbar zu machen und handlungsfähige nächste Schritte zu entwickeln. Persönlich, strukturiert
              und auf Augenhöhe – in Isen und online.
            </p>
            <div className="button-row">
              <Link className="button button-primary" href="/kontakt">
                Erstgespräch anfragen
              </Link>
              <Link className="button button-secondary" href="/arbeitsweise">
                Wie ich arbeite
              </Link>
            </div>
            <div className="trust-line" aria-label="Merkmale der Zusammenarbeit">
              <span>Persönlich</span>
              <span>Vertraulich</span>
              <span>Strukturiert</span>
              <span>Umsetzungsnah</span>
            </div>
          </div>
          <div className="orbit-card">
            <WirktOrbit />
            <div className="orbit-note">
              <strong>WIRKT verbindet.</strong> Ein gemeinsamer Prozesskern – mit passender Sprache, Tiefe und Form für das
              jeweilige Anliegen.
            </div>
          </div>
        </div>
      </section>

      <div className="route-wrap">
        <div className="shell route-bar">
          <div className="route-label">Direkt zu Ihrem Anliegen</div>
          <Link className="route-item" href="/fuer-menschen">
            <div>
              <strong>Für Menschen</strong>
              <span>Persönliche und berufliche Klärung</span>
            </div>
          </Link>
          <Link className="route-item" href="/fuer-fuehrung-organisation">
            <div>
              <strong>Für Führung & Organisation</strong>
              <span>Sparring, Lagebild und Veränderung</span>
            </div>
          </Link>
        </div>
      </div>

      <section className="section situations">
        <div className="shell split">
          <div>
            <p className="eyebrow">Typische Ausgangslagen</p>
            <h2>Wenn der erste Eindruck nicht ausreicht.</h2>
            <p className="copy">
              Veränderung wird oft dort spürbar, wo Entscheidungen stocken, Rollen unklar werden, Zusammenarbeit an Kraft
              verliert oder die eigene Richtung nicht mehr trägt. Entscheidend ist, nicht nur auf das sichtbare Symptom zu
              reagieren.
            </p>
          </div>
          <div className="situation-list">
            {situations.map(([q, p], i) => (
              <div className="situation-row" key={q}>
                <span className="situation-no">{String(i + 1).padStart(2, '0')}</span>
                <div>
                  <q>{q}</q>
                  <p>{p}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section wirkt-section" id="wirkt">
        <div className="shell wirkt-grid">
          <div className="wirkt-intro">
            <p className="eyebrow">Gemeinsame Arbeitslogik</p>
            <h2>WIRKT: vom Wahrnehmen zum lernenden Handeln.</h2>
            <p className="copy">
              WIRKT ist die übergreifende Arbeitslogik meiner Begleitung. Sie hilft, Beobachtungen von Deutungen zu trennen,
              relevante Wirkbedingungen zu erkennen und einen nächsten Schritt so zu gestalten, dass seine Wirkung
              überprüfbar wird.
            </p>
            <div className="insight-card">
              <strong>Nicht die schnellste Lösung steht im Mittelpunkt.</strong> Wir suchen einen stimmigen, überprüfbaren
              Entwicklungsweg – auf der Ebene, auf der Veränderung tatsächlich ansetzen kann.
            </div>
            <div className="button-row">
              <Link className="button button-secondary" href="/arbeitsweise">
                WIRKT näher kennenlernen
              </Link>
            </div>
          </div>
          <div className="step-list">
            {steps.map(([l, t, d]) => (
              <div className="step-card" key={l}>
                <span className="step-letter">{l}</span>
                <div>
                  <strong>{t}</strong>
                  <span>{d}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section principles">
        <div className="shell">
          <div className="intro">
            <p className="eyebrow">Was mir in der Zusammenarbeit wichtig ist</p>
            <h2>Klarheit entsteht nicht durch Vereinfachung, sondern durch die passende Tiefe.</h2>
            <p className="copy">Die Arbeitsweise bleibt strukturiert, ohne Menschen oder Organisationen auf ein Schema zu reduzieren.</p>
          </div>
          <div className="principle-grid">
            {principles.map(([t, d], i) => (
              <article className="principle-card" key={t}>
                <em>{String(i + 1).padStart(2, '0')}</em>
                <h3>{t}</h3>
                <p>{d}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section journey-section">
        <div className="shell journey-panel">
          <div>
            <p className="eyebrow">Ein gemeinsamer Ansatz</p>
            <h2>Unterschiedliche Anliegen brauchen ihre eigene Vertiefung.</h2>
            <p className="muted">Die Arbeitslogik bleibt dieselbe. Sprache, Tiefe und Format richten sich nach Ihrer Situation.</p>
          </div>
          <div className="journey-links">
            <Link className="journey-link" href="/fuer-menschen">
              <div>
                <strong>Für Menschen</strong>
                <span>Persönliche und berufliche Klärung, Neuorientierung und Entwicklungsbegleitung.</span>
              </div>
              <b>Zur Seite für Menschen →</b>
            </Link>
            <Link className="journey-link" href="/fuer-fuehrung-organisation">
              <div>
                <strong>Für Führung & Organisation</strong>
                <span>Vertrauliches Führungssparring, Organisationsklärung und Begleitung von Veränderung.</span>
              </div>
              <b>Zur Organisationsseite →</b>
            </Link>
          </div>
        </div>
      </section>

      <section className="section about">
        <div className="shell about-grid">
          <div className="portrait-frame">
            <Image
              src={portrait}
              alt="Sebastian Fehmer im Freien, lächelnd"
              sizes="(max-width: 860px) 90vw, 420px"
              placeholder="blur"
            />
            <div className="portrait-caption">
              <strong>Sebastian Fehmer</strong>Klar · persönlich · mit Erfahrung aus Führung und Veränderung
            </div>
          </div>
          <div className="about-copy">
            <p className="eyebrow">Erfahrung und Haltung</p>
            <h2>Klar in der Sache. Menschlich im Kontakt.</h2>
            <p className="copy">
              Ich kenne Veränderung aus unterschiedlichen Rollen: als Mensch in eigenen Entwicklungsprozessen, als
              Führungskraft mit Verantwortung für Menschen und Ergebnisse und als Gestalter von Reorganisationen. Heute
              verbinde ich strategisches Denken, systemische Perspektive und persönliche Begleitung.
            </p>
            <p className="copy">
              Wichtig ist mir ein Raum, in dem differenziertes Hinschauen möglich wird – ohne vorschnelle Bewertung, aber mit
              Klarheit darüber, was als Nächstes konkret an der Reihe ist.
            </p>
            <div className="fact-grid">
              {facts.map(([t, d]) => (
                <div className="fact" key={t}>
                  <strong>{t}</strong>
                  <span>{d}</span>
                </div>
              ))}
            </div>
            <Link className="text-link" href="/ueber-mich">
              Mehr über mich
            </Link>
          </div>
        </div>
      </section>

      <section className="quote-section">
        <div className="shell">
          <p className="quote">Nicht die schnelle Antwort steht im Mittelpunkt, sondern ein genaueres gemeinsames Hinschauen.</p>
        </div>
      </section>

      <section className="contact-section">
        <div className="shell contact-inner">
          <p className="eyebrow">Kontakt</p>
          <h2>Was ist Ihr nächster sinnvoller Schritt?</h2>
          <p className="copy">
            Vielleicht ist bereits klar, worum es geht. Vielleicht auch noch nicht. Beides ist ein guter Ausgangspunkt. In
            einem kostenfreien, unverbindlichen Erstgespräch klären wir, was Sie gerade brauchen und ob eine Zusammenarbeit
            sinnvoll ist.
          </p>
          <div className="button-row">
            <Link className="button button-primary" href="/kontakt">
              Erstgespräch anfragen
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
