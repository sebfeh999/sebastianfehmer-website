import type { Metadata } from 'next';
import PageHero from '@/components/PageHero';
import ContactCta from '@/components/ContactCta';
import steinturm from '@/public/images/steinturm.jpg';
import { impulse, bookNote } from '@/lib/impulse';

export const metadata: Metadata = {
  title: 'Impulse',
  description:
    'Kurze Impulse für den Alltag: das schnelle Ja, Verantwortung im Umbruch und Grenzen als Teamthema. Zum Lesen und Ausprobieren.',
  alternates: { canonical: '/impulse' },
};

export default function Page() {
  return (
    <>
      <PageHero
        eyebrow="Impulse"
        title={
          <>
            Gedanken für den Alltag.<span>Zum Lesen und Ausprobieren.</span>
          </>
        }
        lead="Kurze Texte zu Situationen, die viele kennen."
        copy="Sie zeigen, wie ich auf Anliegen schaue, und laden ein, es selbst zu versuchen."
        image={steinturm}
        imageAlt="Gestapelte Steine im ruhigen Abendlicht"
        still
        stillPositionMobile="20% 60%"
      />

      {impulse.map((i, n) => (
        <section key={i.slug} id={i.slug} className={`section impuls-article${n % 2 ? ' is-alt' : ''}`}>
          <div className="shell impuls-body">
            <p className="eyebrow">{i.audience}</p>
            <h2>{i.title}</h2>
            {i.intro.map((p) => (
              <p className="copy" key={p}>
                {p}
              </p>
            ))}
            {i.questions && (
              <>
                {i.questionsLead && <p className="copy">{i.questionsLead}</p>}
                <ul className="impuls-questions">
                  {i.questions.map((q) => (
                    <li key={q}>{q}</li>
                  ))}
                </ul>
              </>
            )}
            {i.outro.map((p) => (
              <p className="copy" key={p}>
                {p}
              </p>
            ))}
          </div>
        </section>
      ))}

      <section className="section-sm impuls-book">
        <div className="shell impuls-body">
          <div className="book-note">
            <p className="eyebrow">In Arbeit</p>
            <h2>{bookNote.title}</h2>
            <p className="copy">{bookNote.text}</p>
          </div>
        </div>
      </section>

      <ContactCta />
    </>
  );
}
