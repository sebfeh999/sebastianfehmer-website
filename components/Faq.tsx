export type FaqItem = { q: string; a: string };

export const faqItems: FaqItem[] = [
  {
    q: 'Was kostet ein Coaching?',
    a: 'Das Erstgespräch ist kostenfrei und unverbindlich. Einzelcoaching für Privatpersonen kostet ab 95 € pro Stunde inkl. MwSt. Für Führungskräfte und Organisationen erstelle ich ein Angebot nach Umfang und Format. Den genauen Betrag kennen Sie immer, bevor Sie sich entscheiden.',
  },
  {
    q: 'Findet das Coaching online oder vor Ort statt?',
    a: 'Beides ist möglich: online per Video oder nach Vereinbarung in meinem Coachingraum in Isen (Landkreis Erding). Auch eine Kombination aus beidem ist möglich.',
  },
  {
    q: 'Ist ein Coaching auch auf Englisch möglich?',
    a: 'Ja. Ich habe viele Jahre in internationalen Zusammenhängen gearbeitet und führe Coachings auf Wunsch auch auf Englisch, online oder vor Ort in Isen. Sie können mir Ihre Anfrage gern direkt auf Englisch schreiben.',
  },
  {
    q: 'Wie läuft das Erstgespräch ab?',
    a: 'Sie schildern Ihre Situation, ich stelle Fragen, und wir klären gemeinsam, worum es im Kern geht und ob eine Zusammenarbeit sinnvoll ist. Das Gespräch findet telefonisch oder per Video statt und verpflichtet Sie zu nichts.',
  },
  {
    q: 'Wie viele Sitzungen braucht es?',
    a: 'Das hängt vom Anliegen ab. Manche Fragen klären sich in wenigen Sitzungen, andere Veränderungen brauchen mehr Zeit. Den Umfang legen wir gemeinsam fest und überprüfen ihn unterwegs.',
  },
  {
    q: 'Bleibt das Besprochene vertraulich?',
    a: 'Ja. Was Sie im Coaching besprechen, bleibt vertraulich. Beauftragt eine Organisation das Coaching, klären wir zu Beginn gemeinsam, welche Informationen, etwa zu Zielen und Rahmen, mit dem Auftraggeber geteilt werden.',
  },
  {
    q: 'Ist Coaching eine Therapie?',
    a: 'Nein. Coaching dient der Orientierung, Klärung und persönlichen Entwicklung und ersetzt keine medizinische oder psychotherapeutische Behandlung. Zeigt sich im Gespräch, dass eine therapeutische Begleitung besser passt, sage ich Ihnen das offen.',
  },
  {
    q: 'Können Unternehmen das Coaching beauftragen?',
    a: 'Ja. Für Führungssparring, Organisationsklärung und die Begleitung von Veränderung erstelle ich nach einem Vorgespräch ein Angebot, das zu Ziel, Umfang und Format passt.',
  },
];

export default function Faq({ items = faqItems, title = 'Häufige Fragen' }: { items?: FaqItem[]; title?: string }) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((i) => ({ '@type': 'Question', name: i.q, acceptedAnswer: { '@type': 'Answer', text: i.a } })),
  };
  return (
    <section className="section faq-section" aria-labelledby="faq-title">
      <div className="shell faq-grid">
        <div>
          <p className="eyebrow">Gut zu wissen</p>
          <h2 id="faq-title">{title}</h2>
          <p className="copy">Die wichtigsten Antworten vorab. Alles Weitere klären wir gern im Erstgespräch.</p>
        </div>
        <div className="faq-list">
          {items.map((i) => (
            <details className="faq-item" key={i.q}>
              <summary>{i.q}</summary>
              <p>{i.a}</p>
            </details>
          ))}
        </div>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </section>
  );
}
