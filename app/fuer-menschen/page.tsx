import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import StillDivider from '@/components/StillDivider';
import PageHero from '@/components/PageHero';
import ContactCta from '@/components/ContactCta';
import ImpulsTeaser from '@/components/ImpulsTeaser';
import WirktSteps, { type Step } from '@/components/WirktSteps';
import banksitzen from '@/public/images/banksitzen.jpg';
import weg from '@/public/images/weg.jpg';
import kKlarheit from '@/public/images/karte-klarheit.jpg';
import kOrientierung from '@/public/images/karte-orientierung.jpg';
import kGespraech from '@/public/images/karte-gespraech.jpg';
import kAufstellung from '@/public/images/karte-aufstellung.jpg';
import kHypnose from '@/public/images/karte-hypnose.jpg';

export const metadata: Metadata = {
  title: 'Coaching für persönliche und berufliche Orientierung',
  description:
    'Klarheitsgespräch und Orientierungsprozess: Coaching für Menschen, die sich neu orientieren, eine Entscheidung klären oder ihre Richtung finden möchten. In Isen und online.',
  alternates: { canonical: '/fuer-menschen' },
};

const processSteps: Step[] = [
  ['1', 'Kostenfreies Erstgespräch', 'Telefonisch oder per Video: Worum geht es, und was brauchen Sie gerade?'],
  ['2', 'Passendes Format wählen', 'Ein Klarheitsgespräch für einen ersten klaren Blick oder der Orientierungsprozess mit drei Terminen.'],
  ['3', 'Gespräche in Isen oder online', 'In Ihrem Tempo, mit Raum zwischen den Terminen, um Neues auszuprobieren.'],
]

export default function Page() {
  return (
    <>
      <PageHero
        eyebrow="Für Menschen"
        title={
          <>
            Klarheit, Orientierung<span>und Entwicklung.</span>
          </>
        }
        lead="Wenn Sie spüren, dass etwas nicht mehr passt, eine Entscheidung ansteht oder Sie sich neu orientieren möchten, schaffen wir zunächst ein klares Bild Ihrer Situation."
        image={weg}
        still
        stillPosition="70% 70%"
        stillPositionMobile="85% 70%"
        imageAlt="Waldweg, der ins Abendlicht führt"
        primary={{ href: '/kontakt', label: 'Erstgespräch anfragen' }}
        secondary={{ href: '#angebote', label: 'Angebote ansehen' }}
      />

      <section className="section situations" id="angebote">
        <div className="shell">
          <div className="section-head">
            <p className="eyebrow">Zwei Einstiege</p>
            <h2>Ein Format, das zu Ihrem Anliegen passt.</h2>
          </div>
          <div className="offer-grid">
            <article className="offer-card">
              <div className="card-img"><Image src={kKlarheit} alt="Wassertropfen über ruhiger Wasseroberfläche im Abendlicht" sizes="(max-width: 860px) 92vw, 560px" placeholder="blur" /></div>
              <span className="offer-meta">Einzelgespräch · 60–90 Min.</span>
              <h3>Klarheitsgespräch</h3>
              <q>Ich möchte erst einmal verstehen, worum es bei mir eigentlich geht.</q>
              <p>Ein einzelnes Gespräch, um ein Thema zu fokussieren, Zusammenhänge zu sortieren und einen konkreten nächsten Schritt zu bestimmen.</p>
              <ul>
                <li>Situation klären</li>
                <li>Thema fokussieren</li>
                <li>Nächsten Schritt bestimmen</li>
              </ul>
              <Link className="text-link" href="/kontakt?anliegen=klarheitsgespraech">
                Klarheitsgespräch anfragen
              </Link>
            </article>
            <article className="offer-card">
              <div className="card-img"><Image src={kOrientierung} alt="Trittsteine im stillen Wasser, die zu einem Steinturm führen" sizes="(max-width: 860px) 92vw, 560px" placeholder="blur" /></div>
              <span className="offer-meta">3 Gespräche · je 60–90 Min.</span>
              <h3>Orientierungsprozess</h3>
              <q>Ich weiß, dass sich etwas verändern soll, und möchte eine tragfähige Richtung entwickeln.</q>
              <p>Drei Gespräche, wenn nicht nur eine Frage, sondern eine tragfähige persönliche oder berufliche Richtung entstehen soll.</p>
              <ul>
                <li>Prioritäten klären</li>
                <li>Richtung entwickeln</li>
                <li>Nächste Schritte planen</li>
              </ul>
              <Link className="text-link" href="/kontakt?anliegen=orientierungsprozess">
                Orientierungsprozess anfragen
              </Link>
            </article>
          </div>
          <p className="price-line">
            <strong>Honorar: ab 95 € pro Stunde inkl. MwSt.</strong> Das Erstgespräch ist kostenfrei. Den genauen Betrag für Ihr Format
            nenne ich Ihnen vorab.
          </p>
        </div>
      </section>

      <section className="section wirkt-section">
        <div className="shell wirkt-grid">
          <div className="wirkt-intro">
            <p className="eyebrow">So beginnt die Begleitung</p>
            <h2>Vom ersten Gespräch zum passenden Format.</h2>
            <p className="copy">
              Sie müssen vorab nichts festlegen. Wir beginnen mit einem Gespräch und entscheiden dann gemeinsam, was Ihnen
              jetzt hilft.
            </p>
            <Link className="text-link" href="/arbeitsweise">
              Mehr zu meiner Arbeitsweise
            </Link>
          </div>
          <WirktSteps steps={processSteps} />
        </div>
      </section>

      <StillDivider />

      <section className="section principles">
        <div className="shell">
          <div className="intro">
            <p className="eyebrow">Zugänge in der Begleitung</p>
            <h2>Die Methode folgt dem Anliegen.</h2>
            <p className="copy">
              Entscheidend ist nicht der Methodenname, sondern ob der Zugang zur Situation, zum Ziel und zu Ihnen passt.
            </p>
          </div>
          <div className="method-grid">
            <article className="method-card">
              <div className="card-img"><Image src={kGespraech} alt="Zwei Sessel in einem hellen, ruhigen Raum" sizes="(max-width: 860px) 92vw, 560px" placeholder="blur" /></div>
              <h3>Gespräch und Reflexion</h3>
              <p>Oft entsteht Klarheit bereits im sorgfältig geführten Gespräch – durch strukturierende Fragen, Perspektivwechsel und das gemeinsame Sortieren Ihrer Situation.</p>
            </article>
            <article className="method-card">
              <div className="card-img"><Image src={kAufstellung} alt="Steine in geharktem Sand, verbunden durch Kreise" sizes="(max-width: 860px) 92vw, 560px" placeholder="blur" /></div>
              <h3>Aufstellungsarbeit</h3>
              <p>Aufstellungsarbeit kann Beziehungen, Rollen und Dynamiken sichtbar machen und neue Perspektiven auf ein Anliegen eröffnen.</p>
            </article>
            <article className="method-card">
              <div className="card-img"><Image src={kHypnose} alt="Sonnenlicht scheint durch helles Laub" sizes="(max-width: 860px) 92vw, 560px" placeholder="blur" /></div>
              <h3>Hypnose-Coaching</h3>
              <p>Hypnose-Coaching kann den Zugang zu inneren Bildern, Ressourcen und neuen Perspektiven unterstützen.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="section about">
        <div className="shell about-grid">
          <div className="portrait-frame">
            <Image src={banksitzen} style={{ objectPosition: "50% 0%" }} alt="Sebastian Fehmer sitzt entspannt auf einer Holzbank im Grünen" sizes="(max-width: 860px) 90vw, 420px" placeholder="blur" />
          </div>
          <figure className="testimonial" style={{ textAlign: 'left', margin: 0 }}>
            <blockquote>
              Die positive Wirkung der Hypnose bei Sebastian ließ mich gleich leichter, klarer und gestärkter fühlen. Die
              vertrauensvolle Atmosphäre hat mir sehr geholfen. Ich empfehle die Sitzung von Herzen weiter.
            </blockquote>
            <figcaption>Mirka S.</figcaption>
          </figure>
        </div>
      </section>

      <ImpulsTeaser slug="das-schnelle-ja" />

      <ContactCta
        title="Welcher Einstieg passt zu Ihrer Situation?"
        text="In einem kostenfreien, unverbindlichen Erstgespräch klären wir, ob ein Klarheitsgespräch, ein Orientierungsprozess oder ein anderer Rahmen sinnvoll ist."
        note="Einzelcoaching ab 95 € pro Stunde inkl. MwSt. Den genauen Betrag für Ihr Format nenne ich Ihnen vorab."
      />
    </>
  );
}
