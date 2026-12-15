# sebastianfehmer.de

Website von Sebastian Fehmer Coaching. Next.js 15 (App Router), React 19, TypeScript. Hosting: Vercel.

## Lokal starten

```bash
npm install
npm run dev
```

## Grundlagen

- Gestaltung nach Brand-System v1.1: Markengrün `#495A58`, Markengold `#E19B1E` (nur Akzent),
  Deep Green `#2E3736`, Off-White `#F5F4F0`; Schriften EB Garamond (Überschriften) und Inter (Text).
- Schriften werden beim Build lokal eingebunden (`next/font`), es gibt keine Anfragen an Google beim Seitenaufruf.
- Inhalt und Aufbau der Startseite folgen dem Mockup v0.5 „WIRKT im Zentrum“.
- Kein Tracking, keine Cookies.

## Kontaktformular (Resend)

Umgebungsvariablen in Vercel (Production und Preview):

| Variable | Beispiel |
| --- | --- |
| `RESEND_API_KEY` | API-Schlüssel aus Resend |
| `CONTACT_TO` | `sebastian@sebastianfehmer.de` |
| `CONTACT_FROM` | vorerst `Website <onboarding@resend.dev>`, nach Domain-Verifizierung `Website <kontakt@sebastianfehmer.de>` |

Mit dem Testabsender `onboarding@resend.dev` stellt Resend nur an die E-Mail-Adresse des Resend-Kontos zu.
Die Formularfunktion läuft in Frankfurt (`fra1`).
