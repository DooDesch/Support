import type { Operator, PrivacyFacts } from "@/lib/legal";
import {
  LegalSection,
  OperatorAddress,
  OperatorEmail,
} from "@/components/legal/legal-page";
import { Link } from "@/i18n/navigation";

// Privacy policy of the Reflash Android app (the Play Store listing links
// here). Keep it in step with reflash-de.tsx and with what the app and the
// relay really process.
export function ReflashPrivacyEn({
  operator,
  facts,
}: {
  operator: Operator;
  facts: PrivacyFacts;
}) {
  return (
    <>
      <p>Last updated: 29 October 2026</p>

      <p>
        Reflash is an Android app. It shows the phone apps of Schedule I mods
        on your phone. For this, it connects to the Reflash mod that runs in
        the game on your own PC.
      </p>

      <LegalSection title="1. Controller">
        <OperatorAddress operator={operator} />
        <p>
          Email: <OperatorEmail operator={operator} />
        </p>
      </LegalSection>

      <LegalSection title="2. What the app collects">
        <p>
          Nothing. The app has no account, no analytics, no advertising and no
          crash reporting.
        </p>
      </LegalSection>

      <LegalSection title="3. What stays on your phone">
        <ul>
          <li>
            The network address of the last PC you connected to (for example{" "}
            <code>192.168.1.20:6180</code>), so that the app can connect again.
          </li>
          <li>
            The session cookie that the Reflash mod gives your phone when you
            pair it. It expires after 12 hours.
          </li>
          <li>
            A random device key that the app makes when it pairs for the first
            time. After you allow the phone once in the game, your PC knows
            your phone by this key.
          </li>
          <li>
            The camera image while you scan a pairing code. Google Play
            services reads the code on the phone. The app does not get or store
            the image.
          </li>
        </ul>
        <p>
          &quot;Forget&quot; in the settings of the app, or clearing the
          storage of the app, removes all of it.
        </p>
      </LegalSection>

      <LegalSection title="4. Notifications">
        <p>
          If you allow notifications, the app shows alerts from your game (for
          example &quot;Your car has arrived&quot;) while it runs in the
          background. Your phone makes these notifications. No notification
          service or server is used.
        </p>
      </LegalSection>

      <LegalSection title="5. Where data goes">
        <ul>
          <li>
            <strong>Same network:</strong> the app talks directly to the
            Reflash mod on your PC. Nothing leaves your home network. To find
            your PC, the app asks the devices on your Wi-Fi whether they run
            Reflash. To get in without a code, the app sends your PC the device
            key and the name of your phone. The game shows this name when it
            asks you to allow the phone.
          </li>
          <li>
            <strong>Other network:</strong> the app connects through{" "}
            <code>relay.doodesch.de</code>. The connection is end-to-end
            encrypted with a key that exists only in the pairing code. The
            relay forwards data that it cannot read and stores none of it.
          </li>
        </ul>
        <p>
          The game data in the app (your car, the map, places) comes from your
          own game. It goes nowhere else.
        </p>
      </LegalSection>

      <LegalSection title="6. The relay server">
        <p>
          The relay runs on my own server.
          {facts.hostingProvider && (
            <> The server is hosted by {facts.hostingProvider}.</>
          )}{" "}
          Like every server, it sees the IP address of your phone while the
          connection is open. The server log can contain the IP address, date
          and time and the requested address.{" "}
          {facts.logRetentionDays !== null
            ? `Log entries are deleted after ${facts.logRetentionDays} days.`
            : "Log entries are deleted when they are no longer necessary."}{" "}
          The legal basis is Art. 6(1)(f) GDPR. My legitimate interest is a
          secure and stable connection for the app.
        </p>
      </LegalSection>

      <LegalSection title="7. Children">
        <p>The app is not directed at children.</p>
      </LegalSection>

      <LegalSection title="8. Your rights">
        <p>
          You have the right to access, rectification, erasure, restriction of
          processing, data portability and to object (Art. 15 to 21 GDPR). You
          can also complain to a data protection supervisory authority (Art. 77
          GDPR). To use your rights, send an email to{" "}
          <OperatorEmail operator={operator} />.
        </p>
        <p>
          Help for the app: <Link href="/reflash">support.doodesch.de/reflash</Link>
          . The <Link href="/privacy">privacy policy of this website</Link>{" "}
          covers support tickets.
        </p>
      </LegalSection>
    </>
  );
}
