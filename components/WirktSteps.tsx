export type Step = [letter: string, title: string, text: string];

export const wirktSteps: Step[] = [
  ['W', 'Wahrnehmen', 'Was ist tatsächlich zu beobachten – noch bevor wir es erklären, bewerten oder vorschnell lösen?'],
  ['I', 'Identifizieren', 'Welche Muster, Bedingungen, Beziehungen, Spannungen und zeitlichen Verläufe prägen die Situation?'],
  ['R', 'Reflektieren', 'Welche Perspektiven und Wirkungshypothesen sind plausibel? Was ist wesentlich, und welche alternative Erklärung sollten wir mitprüfen?'],
  ['K', 'Konzipieren', 'Welcher Hebel und welcher nächste Schritt passen zur Situation, zum Ziel und zur geeigneten Veränderungsebene?'],
  ['T', 'Testen & Lernen', 'Was verändert sich tatsächlich? Welche erwarteten oder unerwarteten Wirkungen entstehen, und was behalten, justieren oder betrachten wir neu?'],
];

export default function WirktSteps({ steps = wirktSteps }: { steps?: Step[] }) {
  return (
    <div className="logic-steps">
      {steps.map(([l, t, d]) => (
        <article className="logic-step" key={l}>
          <span className="step-letter">{l}</span>
          <div>
            <h3>{t}</h3>
            <p>{d}</p>
          </div>
        </article>
      ))}
    </div>
  );
}
