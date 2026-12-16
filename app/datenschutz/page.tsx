import type { Metadata } from 'next';
import { site } from '@/lib/site';

export const metadata: Metadata = { title: 'Datenschutz', robots: { index: false }, alternates: { canonical: '/datenschutz' } };

// Auf Basis der bisherigen Datenschutzerklärung (Stand 01.09.2026), angepasst an die neue Technik:
// Hosting bei Vercel (Formularfunktion in Frankfurt), Versand über Resend, keine Cookies, kein Google Maps, Schriften lokal.
// Seit 16.12.2026: Vercel Web Analytics (cookielos, Tages-Hash, nur aggregierte Daten) laut vercel.com/docs/analytics/privacy-policy.
// Geprüft am 15.12.2026: Vercel und Resend sind unter dem EU-US Data Privacy Framework zertifiziert; beide DPAs gelten mit dem Konto.

export default function Page() {
  return (
    <section className="section">
      <div className="shell legal">
        <h1>Datenschutzerklärung</h1>
        <p>
          Diese Datenschutzerklärung informiert Sie über Art, Umfang und Zweck der Verarbeitung personenbezogener Daten im
          Rahmen meines Internetauftritts. {site.name} legt großen Wert auf den Schutz Ihrer Daten.
        </p>

        <h2>1. Verantwortlicher</h2>
        <p>
          {site.name}
          <br />
          Sebastian Fehmer
          <br />
          {site.street}
          <br />
          {site.city}
          <br />
          Deutschland
          <br />
          E-Mail: <a href={`mailto:${site.email}`}>{site.email}</a>
          <br />
          Telefon: {site.phoneDisplay}
        </p>

        <h2>2. Zwecke der Verarbeitung</h2>
        <ul>
          <li>Bearbeitung Ihrer Anfragen, die Sie über das Kontaktformular, per E-Mail oder Telefon an mich richten.</li>
          <li>Bereitstellung, Sicherheit und Stabilität dieser Website.</li>
          <li>Anonyme, zusammengefasste Besuchsstatistik zur Verbesserung dieser Website.</li>
          <li>Erfüllung rechtlicher Verpflichtungen.</li>
        </ul>

        <h2>3. Rechtsgrundlagen</h2>
        <ul>
          <li>Einwilligung: Art. 6 Abs. 1 lit. a DSGVO.</li>
          <li>Vertrag oder vorvertragliche Maßnahmen: Art. 6 Abs. 1 lit. b DSGVO.</li>
          <li>Rechtliche Verpflichtung: Art. 6 Abs. 1 lit. c DSGVO.</li>
          <li>Berechtigte Interessen: Art. 6 Abs. 1 lit. f DSGVO.</li>
        </ul>

        <h2>4. Hosting und Server-Logfiles</h2>
        <p>
          Diese Website wird bei Vercel Inc. (USA) gehostet. Beim Aufruf der Website verarbeitet Vercel technisch notwendige
          Daten, insbesondere IP-Adresse, Datum und Uhrzeit des Zugriffs, aufgerufene Seite, Referrer sowie Browser und
          Betriebssystem. Diese Daten dienen der Auslieferung, Sicherheit und Stabilität der Website. Rechtsgrundlage ist Art. 6
          Abs. 1 lit. f DSGVO; mein berechtigtes Interesse liegt in einem sicheren und zuverlässigen Betrieb.
        </p>
        <p>
          Mit Vercel besteht ein Vertrag zur Auftragsverarbeitung. Vercel ist unter dem EU-US Data Privacy Framework
          zertifiziert; eine Übermittlung in die USA erfolgt auf dieser Grundlage (Art. 45 DSGVO), ergänzend auf Grundlage von
          EU-Standardvertragsklauseln. Weitere Informationen:{' '}
          <a href="https://vercel.com/legal/privacy-policy" rel="noopener">
            Datenschutzhinweise von Vercel
          </a>
          .
        </p>

        <h2>5. Kontaktformular und E-Mail</h2>
        <p>
          Wenn Sie mir über das Kontaktformular schreiben, verarbeite ich Ihre Angaben (Name, E-Mail-Adresse, Nachricht sowie
          freiwillig Telefonnummer und Organisation), um Ihre Anfrage zu bearbeiten. Rechtsgrundlage ist Ihre Einwilligung (Art.
          6 Abs. 1 lit. a DSGVO) bzw. die Anbahnung eines Vertrags (Art. 6 Abs. 1 lit. b DSGVO). Sie können Ihre Einwilligung
          jederzeit formlos per E-Mail widerrufen.
        </p>
        <p>
          Die Formularangaben werden auf einem Server in Frankfurt am Main verarbeitet und über den E-Mail-Dienst Resend
          (Resend, Inc., USA) an mein Postfach zugestellt. Resend speichert die Nachricht dabei auch in den USA. Mein Postfach
          wird bei Microsoft (Microsoft 365) betrieben. Mit diesen Anbietern bestehen Verträge zur Auftragsverarbeitung.
          Resend und Microsoft sind unter dem EU-US Data Privacy Framework zertifiziert; Übermittlungen in die USA erfolgen
          auf dieser Grundlage, ergänzend auf Grundlage von EU-Standardvertragsklauseln. Weitere Informationen:{' '}
          <a href="https://resend.com/legal/privacy-policy" rel="noopener">
            Datenschutzhinweise von Resend
          </a>
          . Ihre Daten werden nicht zu Werbezwecken weitergegeben.
        </p>
        <p>
          Die Angabe Ihrer Daten ist freiwillig. Ohne Name, E-Mail-Adresse und Nachricht kann ich Ihre Anfrage jedoch nicht
          beantworten. Anfragen lösche ich, sobald sie erledigt sind und keine Aufbewahrungspflichten entgegenstehen.
        </p>
        <p>
          Für Coachingverhältnisse gelten zusätzlich meine gesonderten Datenschutzhinweise zum Coaching, die ich Ihnen zu
          Beginn einer Zusammenarbeit aushändige.
        </p>

        <h2>6. Cookies, Besuchsstatistik und Schriften</h2>
        <p>
          Diese Website setzt keine Cookies und verwendet keine Werbe- oder Trackingdienste, die Sie über verschiedene Websites
          hinweg verfolgen.
        </p>
        <p>
          Um zu verstehen, welche Inhalte gelesen werden, nutze ich Vercel Web Analytics, einen Statistikdienst meines
          Hosters Vercel. Dabei werden je Seitenaufruf nur folgende Angaben erfasst: Zeitpunkt, aufgerufene Seite, Referrer
          (die Seite, von der Sie kommen), ungefährer Standort (Land, Region, Stadt), Gerätetyp, Betriebssystem und Browser.
          Es werden keine Cookies gesetzt und keine Daten auf Ihrem Gerät gespeichert. Um Besuche zählen zu können, bildet
          Vercel aus der Anfrage einen Hashwert, der nach 24 Stunden verworfen wird; Ihre IP-Adresse wird dafür nicht
          gespeichert. Ich sehe nur zusammengefasste Zahlen und kann daraus keine einzelnen Personen erkennen. Rechtsgrundlage
          ist Art. 6 Abs. 1 lit. f DSGVO; mein berechtigtes Interesse liegt darin, die Website anhand anonymer Nutzungszahlen
          zu verbessern. Für die Übermittlung an Vercel gelten die Angaben unter Abschnitt 4. Weitere Informationen:{' '}
          <a href="https://vercel.com/docs/analytics/privacy-policy" rel="noopener">
            Datenschutz bei Vercel Web Analytics
          </a>
          .
        </p>
        <p>
          Die verwendeten Schriften werden von meinem eigenen Server ausgeliefert; beim Aufruf der Website findet keine
          Verbindung zu Google oder anderen Schriftanbietern statt.
        </p>

        <h2>7. Speicherdauer</h2>
        <p>
          Ich speichere personenbezogene Daten nur so lange, wie es für die genannten Zwecke erforderlich ist oder gesetzliche
          Aufbewahrungsfristen (z. B. aus Handelsgesetzbuch oder Abgabenordnung) es vorsehen. Danach werden die Daten gelöscht.
        </p>

        <h2>8. Ihre Rechte</h2>
        <p>Sie haben das Recht auf</p>
        <ul>
          <li>Auskunft über Ihre von mir verarbeiteten Daten (Art. 15 DSGVO),</li>
          <li>Berichtigung unrichtiger Daten (Art. 16 DSGVO),</li>
          <li>Löschung (Art. 17 DSGVO) und Einschränkung der Verarbeitung (Art. 18 DSGVO),</li>
          <li>Datenübertragbarkeit (Art. 20 DSGVO),</li>
          <li>Widerspruch gegen Verarbeitungen auf Grundlage berechtigter Interessen (Art. 21 DSGVO),</li>
          <li>Widerruf einer erteilten Einwilligung mit Wirkung für die Zukunft (Art. 7 Abs. 3 DSGVO),</li>
          <li>Beschwerde bei einer Datenschutz-Aufsichtsbehörde (Art. 77 DSGVO).</li>
        </ul>
        <p>
          Zuständige Aufsichtsbehörde ist das Bayerische Landesamt für Datenschutzaufsicht (BayLDA), Promenade 18, 91522
          Ansbach,{' '}
          <a href="https://www.lda.bayern.de" rel="noopener">
            www.lda.bayern.de
          </a>
          .
        </p>

        <h2>9. SSL- bzw. TLS-Verschlüsselung</h2>
        <p>
          Diese Website nutzt aus Sicherheitsgründen eine TLS-Verschlüsselung. Eine verschlüsselte Verbindung erkennen Sie an
          „https://“ und dem Schloss-Symbol in der Adresszeile Ihres Browsers.
        </p>

        <h2>10. Aktualität</h2>
        <p>
          Stand dieser Datenschutzerklärung: Dezember 2026. Durch die Weiterentwicklung der Website oder geänderte Vorgaben kann
          eine Anpassung notwendig werden. Die jeweils aktuelle Fassung finden Sie unter {site.url}/datenschutz.
        </p>
      </div>
    </section>
  );
}
