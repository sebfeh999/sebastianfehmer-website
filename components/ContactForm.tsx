'use client';

import { useEffect, useRef, useState } from 'react';
import { site } from '@/lib/site';

const topics: Record<string, string> = {
  klarheitsgespraech: 'Klarheitsgespräch',
  orientierungsprozess: 'Orientierungsprozess',
  fuehrungssparring: 'Führungssparring',
  'organisations-check': 'Organisations-Check',
  fuehrung: 'Führung & Organisation',
};

type Status = { kind: 'idle' | 'sending' | 'ok' | 'err'; text?: string };

export default function ContactForm() {
  const [status, setStatus] = useState<Status>({ kind: 'idle' });
  const [route, setRoute] = useState<'person' | 'organisation'>('person');
  const [topic, setTopic] = useState('');
  const started = useRef<number>(Date.now());

  useEffect(() => {
    const key = new URLSearchParams(window.location.search).get('anliegen') ?? '';
    if (topics[key]) {
      setTopic(topics[key]);
      if (['fuehrungssparring', 'organisations-check', 'fuehrung'].includes(key)) setRoute('organisation');
    }
  }, []);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    setStatus({ kind: 'sending' });
    try {
      const res = await fetch('/api/kontakt', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, elapsed: Date.now() - started.current }),
      });
      const json = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) throw new Error(json.error || 'Senden fehlgeschlagen');
      form.reset();
      setStatus({ kind: 'ok', text: 'Danke für Ihre Nachricht. Ich melde mich in der Regel innerhalb von zwei Werktagen.' });
    } catch {
      setStatus({
        kind: 'err',
        text: `Die Nachricht konnte gerade nicht gesendet werden. Bitte schreiben Sie mir direkt an ${site.email}.`,
      });
    }
  }

  return (
    <form className="form-card" onSubmit={onSubmit} noValidate={false}>
      <h2>Nachricht senden</h2>
      <p className="muted" style={{ fontSize: 14, margin: 0 }}>
        Ein paar Sätze genügen. Alles, was Sie schreiben, bleibt vertraulich.
      </p>

      <fieldset className="field" style={{ border: 0, padding: 0, margin: '18px 0 0' }}>
        <legend>Es geht um</legend>
        <div className="choice-row">
          <label>
            <input type="radio" name="bereich" value="Für mich persönlich" checked={route === 'person'} onChange={() => setRoute('person')} />
            mich persönlich
          </label>
          <label>
            <input
              type="radio"
              name="bereich"
              value="Führung & Organisation"
              checked={route === 'organisation'}
              onChange={() => setRoute('organisation')}
            />
            Führung oder Organisation
          </label>
        </div>
      </fieldset>

      <div className="field">
        <label htmlFor="name">Name *</label>
        <input id="name" name="name" autoComplete="name" required maxLength={120} />
      </div>
      {route === 'organisation' && (
        <div className="field">
          <label htmlFor="organisation">Organisation (optional)</label>
          <input id="organisation" name="organisation" autoComplete="organization" maxLength={160} />
        </div>
      )}
      <div className="field">
        <label htmlFor="email">E-Mail-Adresse *</label>
        <input id="email" name="email" type="email" autoComplete="email" required maxLength={200} />
      </div>
      <div className="field">
        <label htmlFor="telefon">Telefon (optional, für einen Rückruf)</label>
        <input id="telefon" name="telefon" type="tel" autoComplete="tel" maxLength={60} />
      </div>
      <div className="field">
        <label htmlFor="nachricht">Ihr Anliegen *</label>
        <textarea
          id="nachricht"
          name="nachricht"
          required
          maxLength={5000}
          defaultValue={topic ? `Ich interessiere mich für: ${topic}\n\n` : undefined}
          key={topic}
          placeholder={
            route === 'organisation'
              ? 'Worum geht es, wer ist beteiligt und was soll sich verändern?'
              : 'Was beschäftigt Sie gerade? Was wäre ein gutes Ergebnis?'
          }
        />
      </div>

      <div className="hp" aria-hidden="true">
        <label htmlFor="website">Bitte leer lassen</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <label className="check">
        <input type="checkbox" name="einwilligung" value="ja" required />
        <span>
          Ich bin einverstanden, dass meine Angaben zur Bearbeitung meiner Anfrage verwendet werden. Details in der{' '}
          <a href="/datenschutz">Datenschutzerklärung</a>. *
        </span>
      </label>

      <button className="button button-primary" type="submit" disabled={status.kind === 'sending'}>
        {status.kind === 'sending' ? 'Wird gesendet …' : 'Nachricht senden'}
      </button>

      {status.text && (
        <p className={`form-status ${status.kind === 'ok' ? 'ok' : 'err'}`} role="status">
          {status.text}
        </p>
      )}
    </form>
  );
}
