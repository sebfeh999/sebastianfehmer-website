import { NextResponse } from 'next/server';

// Formularverarbeitung in Frankfurt (EU) statt im US-Standardstandort
export const preferredRegion = 'fra1';

// Versand über Resend (https://resend.com). Benötigte Umgebungsvariablen in Vercel:
//   RESEND_API_KEY   – API-Schlüssel
//   CONTACT_TO       – Empfänger, z. B. info@sebastianfehmer.de
//   CONTACT_FROM     – Absender einer bei Resend verifizierten Domain, z. B. "Website <kontakt@sebastianfehmer.de>"
// Ohne Konfiguration antwortet die Route mit 503 und das Formular zeigt die E-Mail-Adresse als Ausweg.

const clean = (v: unknown, max: number) => (typeof v === 'string' ? v.trim().slice(0, max) : '');
const escape = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Ungültige Anfrage' }, { status: 400 });
  }

  // Spam-Schutz: verstecktes Feld und Mindestdauer
  if (clean(body.website, 200) || Number(body.elapsed) < 2500) {
    return NextResponse.json({ ok: true });
  }

  const name = clean(body.name, 120);
  const email = clean(body.email, 200);
  const nachricht = clean(body.nachricht, 5000);
  const telefon = clean(body.telefon, 60);
  const organisation = clean(body.organisation, 160);
  const bereich = clean(body.bereich, 60);

  if (!name || !nachricht || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || body.einwilligung !== 'ja') {
    return NextResponse.json({ error: 'Bitte füllen Sie alle Pflichtfelder aus.' }, { status: 422 });
  }

  const key = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO;
  const from = process.env.CONTACT_FROM;
  if (!key || !to || !from) {
    return NextResponse.json({ error: 'Versand nicht konfiguriert' }, { status: 503 });
  }

  const lines = [
    ['Bereich', bereich],
    ['Name', name],
    ['Organisation', organisation],
    ['E-Mail', email],
    ['Telefon', telefon],
  ].filter(([, v]) => v);

  const text = `${lines.map(([k, v]) => `${k}: ${v}`).join('\n')}\n\n${nachricht}`;
  const html = `<table>${lines.map(([k, v]) => `<tr><td><b>${k}</b></td><td>${escape(v)}</td></tr>`).join('')}</table><p style="white-space:pre-wrap">${escape(nachricht)}</p>`;

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: email,
      subject: `Website-Anfrage: ${name}${bereich ? ` (${bereich})` : ''}`,
      text,
      html,
    }),
  });

  if (!res.ok) {
    return NextResponse.json({ error: 'Senden fehlgeschlagen' }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
