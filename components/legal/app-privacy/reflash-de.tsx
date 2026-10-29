import type { Operator, PrivacyFacts } from "@/lib/legal";
import {
  LegalSection,
  OperatorAddress,
  OperatorEmail,
} from "@/components/legal/legal-page";
import { Link } from "@/i18n/navigation";

// German privacy policy of the Reflash Android app (Datenschutzerklärung; the
// Play Store listing links here). Keep it in step with reflash-en.tsx and with
// what the app and the relay really process.
export function ReflashPrivacyDe({
  operator,
  facts,
}: {
  operator: Operator;
  facts: PrivacyFacts;
}) {
  return (
    <>
      <p>Stand: 29. Oktober 2026</p>

      <p>
        Reflash ist eine Android-App. Sie zeigt die Handy-Apps von Schedule-I-Mods
        auf deinem Handy. Dafür verbindet sie sich mit der Reflash-Mod, die im
        Spiel auf deinem eigenen PC läuft.
      </p>

      <LegalSection title="1. Verantwortlicher">
        <OperatorAddress operator={operator} />
        <p>
          E-Mail: <OperatorEmail operator={operator} />
        </p>
      </LegalSection>

      <LegalSection title="2. Was die App erhebt">
        <p>
          Nichts. Die App hat kein Konto, keine Analyse, keine Werbung und keine
          Absturzberichte.
        </p>
      </LegalSection>

      <LegalSection title="3. Was auf deinem Handy bleibt">
        <ul>
          <li>
            Die Netzwerkadresse des letzten PCs, mit dem du verbunden warst
            (zum Beispiel <code>192.168.1.20:6180</code>), damit sich die App
            wieder verbinden kann.
          </li>
          <li>
            Das Sitzungs-Cookie, das die Reflash-Mod deinem Handy beim Koppeln
            gibt. Es läuft nach 12 Stunden ab.
          </li>
          <li>
            Ein zufälliger Geräteschlüssel, den die App beim ersten Koppeln
            erzeugt. Nachdem du das Handy einmal im Spiel erlaubt hast, erkennt
            dein PC dein Handy an diesem Schlüssel.
          </li>
          <li>
            Das Kamerabild, während du einen Kopplungscode scannst. Die
            Google-Play-Dienste lesen den Code auf dem Handy. Die App bekommt
            und speichert das Bild nicht.
          </li>
        </ul>
        <p>
          &quot;Vergessen&quot; in den Einstellungen der App oder das Löschen
          des App-Speichers entfernt alles davon.
        </p>
      </LegalSection>

      <LegalSection title="4. Benachrichtigungen">
        <p>
          Wenn du Benachrichtigungen erlaubst, zeigt die App Meldungen aus
          deinem Spiel (zum Beispiel &quot;Dein Auto ist angekommen&quot;),
          während sie im Hintergrund läuft. Dein Handy erzeugt diese
          Benachrichtigungen. Es wird kein Benachrichtigungsdienst und kein
          Server benutzt.
        </p>
      </LegalSection>

      <LegalSection title="5. Wohin Daten gehen">
        <ul>
          <li>
            <strong>Gleiches Netzwerk:</strong> Die App spricht direkt mit der
            Reflash-Mod auf deinem PC. Nichts verlässt dein Heimnetz. Um deinen
            PC zu finden, fragt die App die Geräte in deinem WLAN, ob sie
            Reflash ausführen. Um ohne Code hineinzukommen, schickt die App
            deinem PC den Geräteschlüssel und den Namen deines Handys. Das
            Spiel zeigt diesen Namen, wenn es dich fragt, ob du das Handy
            erlaubst.
          </li>
          <li>
            <strong>Anderes Netzwerk:</strong> Die App verbindet sich über{" "}
            <code>relay.doodesch.de</code>. Die Verbindung ist Ende-zu-Ende
            verschlüsselt, mit einem Schlüssel, den es nur im Kopplungscode
            gibt. Das Relay leitet Daten weiter, die es nicht lesen kann, und
            speichert nichts davon.
          </li>
        </ul>
        <p>
          Die Spieldaten in der App (dein Auto, die Karte, Orte) kommen aus
          deinem eigenen Spiel. Sie gehen nirgendwo sonst hin.
        </p>
      </LegalSection>

      <LegalSection title="6. Der Relay-Server">
        <p>
          Das Relay läuft auf meinem eigenen Server.
          {facts.hostingProvider && (
            <> Der Server steht bei {facts.hostingProvider}.</>
          )}{" "}
          Wie jeder Server sieht er die IP-Adresse deines Handys, solange die
          Verbindung besteht. Im Server-Log können IP-Adresse, Datum und
          Uhrzeit und die aufgerufene Adresse stehen.{" "}
          {facts.logRetentionDays !== null
            ? `Log-Einträge werden nach ${facts.logRetentionDays} Tagen gelöscht.`
            : "Log-Einträge werden gelöscht, sobald sie nicht mehr nötig sind."}{" "}
          Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO. Mein berechtigtes
          Interesse ist eine sichere und stabile Verbindung für die App.
        </p>
      </LegalSection>

      <LegalSection title="7. Kinder">
        <p>Die App richtet sich nicht an Kinder.</p>
      </LegalSection>

      <LegalSection title="8. Deine Rechte">
        <p>
          Du hast das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung
          der Verarbeitung, Datenübertragbarkeit und Widerspruch (Art. 15 bis
          21 DSGVO). Du kannst dich auch bei einer Datenschutz-Aufsichtsbehörde
          beschweren (Art. 77 DSGVO). Für deine Rechte genügt eine E-Mail an{" "}
          <OperatorEmail operator={operator} />.
        </p>
        <p>
          Hilfe zur App: <Link href="/reflash">support.doodesch.de/reflash</Link>
          . Für Support-Tickets gilt die{" "}
          <Link href="/privacy">Datenschutzerklärung dieser Website</Link>.
        </p>
      </LegalSection>
    </>
  );
}
