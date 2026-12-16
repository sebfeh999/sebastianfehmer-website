export type Impuls = {
  slug: string;
  audience: string;
  title: string;
  teaser: string;
  /** Absätze vor der Frageliste */
  intro: string[];
  questionsLead?: string;
  questions?: string[];
  /** Absätze nach der Frageliste */
  outro: string[];
};

export const impulse: Impuls[] = [
  {
    slug: 'das-schnelle-ja',
    audience: 'Für Menschen',
    title: 'Das schnelle Ja',
    teaser:
      'Eine Nachricht am späten Nachmittag, der Tag ist voll, und trotzdem tippen die Finger schon „Ja“. Zwischen dem, was geschieht, und dem, was wir daraus machen, liegt ein Raum. Vier Fragen helfen, ihn zu öffnen.',
    intro: [
      'Eine Nachricht am späten Nachmittag: „Kannst du das bis morgen noch übernehmen?“ Der Tag ist voll, der Abend verplant. Der Bauch zieht sich zusammen, und trotzdem tippen die Finger schon „Ja“.',
      'Epiktet hat es vor fast zweitausend Jahren so gesagt: Nicht die Dinge beunruhigen uns, sondern unsere Urteile über die Dinge. Zwischen dem, was geschieht, und dem, was wir daraus machen, liegt ein Raum. Dort wird eine andere Antwort möglich.',
    ],
    questionsLead: 'Vier Fragen helfen, diesen Raum zu öffnen:',
    questions: [
      'Was ist tatsächlich geschehen?',
      'Was habe ich sofort daraus gemacht?',
      'Was fühle ich, und wo spüre ich es im Körper?',
      'Welche Antwort wird heute mir und der Situation gerecht?',
    ],
    outro: [
      'Vielleicht lautet sie dann: „Heute schaffe ich es nicht mehr. Morgen habe ich eine halbe Stunde. Hilft das?“ Klar in der Sache. Freundlich im Kontakt.',
    ],
  },
  {
    slug: 'verantwortung',
    audience: 'Für Menschen im Umbruch',
    title: 'In Verantwortung steckt die Antwort',
    teaser:
      'Wenn eine Stelle wegfällt oder etwas zerbricht, liegen zwei Wege nahe: sich als Opfer der Umstände zu sehen oder sich selbst die Schuld zu geben. Beide führen nicht weiter. Das Wort Verantwortung zeigt einen dritten.',
    intro: [
      'Eine Stelle fällt weg. Wut, Sorge und vielleicht sogar Erleichterung wechseln sich ab. In solchen Momenten liegen zwei Wege nahe: sich als Opfer der Umstände zu sehen oder sich selbst die Schuld zu geben. Beide führen nicht weiter.',
      'Das Wort Verantwortung sagt es schon: Darin steckt die Antwort. Verantwortung heißt, auf das zu antworten, was mir begegnet. Ich frage nach meinem Anteil, ohne mich klein zu machen. Und ich stehe zugleich für meine Interessen ein.',
      'Oft hilft zuerst etwas ganz Nüchternes: Fristen kennen, Geld überblicken, mit einem vertrauten Menschen sprechen. Danach wird die leisere Frage hörbar: Was möchte in meinem Leben jetzt mehr Raum bekommen?',
    ],
    outro: [
      'Ich muss am Anfang nicht wissen, welche Entscheidung mein ganzes Leben trägt. Ein stimmiger Schritt genügt, um weiter zu sehen.',
    ],
  },
  {
    slug: 'grenze-als-teamthema',
    audience: 'Für Führung & Teams',
    title: 'Aus einer Grenze wird ein Teamthema',
    teaser:
      'Wenn jemand im Team immer wieder kurzfristig einspringt, ist das selten nur eine persönliche Frage. Oft zeigt es, wie Arbeit verteilt wird. Drei Fragen für das nächste Teamgespräch.',
    intro: [
      'Wenn jemand im Team immer wieder kurzfristig einspringt, ist das selten nur eine persönliche Frage. Oft zeigt es, wie Arbeit verteilt wird.',
    ],
    questionsLead: 'Hilfreiche Fragen für das nächste Teamgespräch:',
    questions: [
      'Wie werden kurzfristige Aufgaben verteilt?',
      'Welche Zusagen gelten tatsächlich?',
      'Wie kann jemand eine Grenze benennen, ohne dass Arbeit einfach liegen bleibt?',
    ],
    outro: [
      'Für Führung heißt das: Verantwortung auch für die Bedingungen der Arbeit übernehmen. Entscheidungen nachvollziehbar machen, Beteiligung ermöglichen. Und für alle im Team: deutlich sagen, was man braucht, um verlässlich beizutragen.',
      'So wird aus einer persönlichen Klärung eine gemeinsame Verbesserung.',
    ],
  },
];

export const bookNote = {
  title: 'Ein Buch, an dem ich schreibe.',
  text: 'Diese Impulse stammen aus einem Buch, an dem ich gerade schreibe. Es beschreibt mein Weltbild: Bewusstsein als Grundlage von Wirklichkeit, und was daraus für ein bewusstes Leben folgt. Es ist ein persönliches und spirituelles Buch. Wenn es erscheint, finden Sie hier mehr dazu.',
};

export function getImpuls(slug: string): Impuls {
  const i = impulse.find((x) => x.slug === slug);
  if (!i) throw new Error(`Impuls ${slug} fehlt`);
  return i;
}
