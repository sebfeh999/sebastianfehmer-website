import Link from 'next/link';
import { getImpuls } from '@/lib/impulse';

type Props = { slug: string; bookHint?: boolean };

/** Kleiner Impuls-Block vor dem Kontaktabschnitt, verlinkt auf /impulse */
export default function ImpulsTeaser({ slug, bookHint }: Props) {
  const i = getImpuls(slug);
  return (
    <section className="section-sm impuls-teaser" aria-labelledby={`teaser-${i.slug}`}>
      <div className="shell why-grid">
        <div>
          <p className="eyebrow">Impuls</p>
          <h2 id={`teaser-${i.slug}`}>{i.title}</h2>
        </div>
        <div>
          <p className="copy">{i.teaser}</p>
          {bookHint && (
            <p className="impuls-book-hint">
              Dieser Impuls stammt aus einem Buch, an dem ich gerade schreibe.
            </p>
          )}
          <Link className="text-link" href={`/impulse#${i.slug}`}>
            Ganzen Impuls lesen
          </Link>
        </div>
      </div>
    </section>
  );
}
