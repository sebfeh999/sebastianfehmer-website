import type { Metadata } from 'next';
import Image from 'next/image';
import StillBackground from '@/components/StillBackground';
import steinturm from '@/public/images/steinturm.jpg';
import PageHero from '@/components/PageHero';
import ContactCta from '@/components/ContactCta';
import mandala from '@/public/images/mandala.jpg';
import WirktSteps from '@/components/WirktSteps';
import WirktOrbit from '@/components/WirktOrbit';
import kreis from '@/public/images/gespraechskreis.jpg';
import ebenen from '@/public/images/ebenen.jpg';

export const metadata: Metadata = {
  title: 'Arbeitsweise',
  description:
    'Analytische, systemische und erfahrungsorientierte Zugänge – passend zum Anliegen. Methoden dienen dem Anliegen, nicht umgekehrt.',
  alternates: { canonical: '/arbeitsweise' },
};

const methods = [
  ['Strukturierende Fragen', 'Ordnung in komplexe Situationen bringen und das Wesentliche herausarbeiten.'],
  ['Visualisierungen', 'Zusammenhänge sichtbar machen, die im Gespräch allein schwer zu greifen sind.'],
  ['Reflexionshilfen', 'Perspektiven wechseln und eigene Muster, Werte und Ressourcen erkennen.'],
  ['Aufstellungsarbeit', 'Beziehungen, Rollen und Dynamiken sichtbar machen und neue Perspektiven eröffnen.'],
  ['Hypnose-Coaching', 'Den Zugang zu inneren Bildern, Ressourcen und neuen Perspektiven unterstützen.'],
];

const principles = [
  ['Diagnose vor Methode', 'Wir klären, was tatsächlich geschieht, bevor ein vertrautes Werkzeug zum Einsatz kommt.'],
  ['Hypothesen statt Gewissheit', 'Deutungen bleiben prüfbar; bei Unsicherheit betrachten wir alternative Erklärungen.'],
  ['Passende Tiefe', 'Eine tiefere Intervention ist nicht automatisch besser. Wir setzen dort an, wo es für Ihre Situation hilft.'],
  ['Lernende Schritte', 'Ein nächster Schritt soll Entwicklung ermöglichen und zugleich zeigen, ob unsere Annahme trägt.'],
];

export default function Page() {
  return (
    <>
      <PageHero
        eyebrow="Arbeitsweise"
        title={
          <>
            Mein Arbeitsansatz.<span>Passend zum Anliegen.</span>
          </>
        }
        lead="Je nach Anliegen beziehe ich analytische, systemische, emotionale, körperbezogene und sinnorientierte Perspektiven ein."
        copy="Entscheidend ist nicht, möglichst viele Ebenen zu öffnen, sondern diejenigen, die für Ihre Situation tatsächlich hilfreich sind."
        image={ebenen}
        imageAlt="Stiller See vor gestaffelten Hügeln im Abendlicht"
        still
        stillPosition="60% 50%"
        primary={{ href: '/kontakt', label: 'Anliegen besprechen' }}
        secondary={{ href: '#methoden', label: 'Methodenauswahl' }}
      />

      <section className="section principles" id="methoden">
        <div className="shell">
          <div className="intro">
            <p className="eyebrow">Methodenauswahl</p>
            <h2>Methoden dienen dem Anliegen, nicht umgekehrt.</h2>
            <p className="copy">
              Je nach Situation arbeite ich mit systemischen, analytischen und erfahrungsorientierten Zugängen. Die von mir
              entwickelten Modelle geben dabei Orientierung, ohne den Prozess vorzugeben.
            </p>
          </div>
          <div className="method-grid">
            {methods.map(([t, d]) => (
              <article className="method-card" key={t}>
                <h3>{t}</h3>
                <p>{d}</p>
              </article>
            ))}
          </div>
          <div className="inline-photo is-wide">
            <Image src={kreis} alt="Illustration: Menschen im Gespräch, verbunden durch fließende Linien" sizes="(max-width: 860px) 92vw, 1100px" placeholder="blur" />
          </div>
        </div>
      </section>

      <section className="section wirkt-section" id="wirkt">
        <div className="shell logic-grid">
          <div>
            <p className="eyebrow">Arbeitslogik in Entwicklung</p>
            <h2>WIRKT: vom Wahrnehmen zum lernenden Handeln.</h2>
            <p className="copy">
              Meine Arbeitsweise folgt einer klaren, aber flexiblen Logik: Wir schauen zunächst genau auf die Situation,
              unterscheiden Beobachtungen von vorschnellen Erklärungen und entwickeln daraus einen passenden nächsten Schritt.
              Anschließend prüfen wir gemeinsam, was sich tatsächlich verändert und was daraus zu lernen ist.
            </p>
            <p className="copy">Diese Arbeitslogik entwickle ich unter dem Namen WIRKT weiter.</p>
            <div className="orbit-card" style={{ maxWidth: 420, marginTop: 10 }}>
              <WirktOrbit />
            </div>
          </div>
          <WirktSteps />
        </div>
      </section>

      <section className="section principles">
        <div className="shell">
          <div className="intro">
            <p className="eyebrow">Vier Leitprinzipien</p>
            <h2>Strukturiert arbeiten, ohne vorschnell zu vereinfachen.</h2>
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

      <section className="quote-section quote-still">
        <StillBackground image={steinturm} position="30% 70%" />
        <div className="shell">
          <p className="quote">Genau hinschauen. Zusammenhänge verstehen. Veränderung stimmig gestalten.</p>
        </div>
      </section>

      <section className="section-sm situations">
        <div className="shell">
          <div className="mandala-card has-image">
            <div className="mandala-img">
              <Image src={mandala} alt="Resonanz-Mandala in Gold- und Grüntönen mit leuchtendem Zentrum" sizes="(max-width: 860px) 70vw, 300px" placeholder="blur" />
            </div>
            <div>
              <span className="badge">Mein neuestes Projekt</span>
              <h2>Ein Anliegen. Eine eigene Bildsprache.</h2>
              <p className="copy">
                Manches lässt sich nicht nur in Worte fassen. Ein Resonanz-Mandala übersetzt ein persönliches Anliegen in Farbe,
                Form und Licht – und lässt Raum für die eigene Betrachtung.
              </p>
              <a className="button button-primary" href="https://mandala.sebastianfehmer.de" rel="noopener">
                Mehr erfahren
              </a>
            </div>
          </div>
        </div>
      </section>

      <ContactCta title="Sie möchten Ihre Situation unverbindlich besprechen?" button="Anliegen besprechen" />
    </>
  );
}
