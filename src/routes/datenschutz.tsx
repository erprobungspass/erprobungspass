// SPDX-FileCopyrightText: 2026 IEI Immersive Education Ideations UG (haftungsbeschränkt)
// SPDX-License-Identifier: EUPL-1.2

import { createFileRoute, Link } from "@tanstack/react-router";

const STAND = "29. November 2026";

export const Route = createFileRoute("/datenschutz")({
  head: () => ({
    meta: [
      { title: "Datenschutzerklärung — Erprobungspass" },
      {
        name: "description",
        content:
          "Welche Daten beim Erprobungspass anfallen: Eingaben bleiben im Browser, der Server protokolliert nur Abrufe.",
      },
      { property: "og:title", content: "Datenschutzerklärung — Erprobungspass" },
      {
        property: "og:description",
        content: "Eingaben bleiben im Browser; keine Cookies, kein Tracking.",
      },
    ],
  }),
  component: Datenschutz,
});

function Datenschutz() {
  return (
    <main id="hauptinhalt" className="mx-auto max-w-3xl px-4 py-12">
      <p className="text-sm">
        <Link to="/" className="underline">
          Zurück zur Startseite
        </Link>
      </p>

      <h1 className="mt-6 text-3xl font-semibold tracking-tight">Datenschutzerklärung</h1>
      <p className="mt-2 text-sm text-muted-foreground">Stand: {STAND}</p>

      <section className="mt-8 space-y-3">
        <h2 className="text-xl font-semibold">Verantwortliche</h2>
        <p>
          IEI Immersive Education Ideations UG (haftungsbeschränkt), Otto-Lilienthal-Straße 1, 90411
          Nürnberg, vertreten durch die Geschäftsführerin Simone Pfliegel. E-Mail:{" "}
          <a href="mailto:kontakt@erprobungspass.de" className="underline">
            kontakt@erprobungspass.de
          </a>
        </p>
      </section>

      <section className="mt-8 space-y-3">
        <h2 className="text-xl font-semibold">Ihre Eingaben bleiben in Ihrem Browser</h2>
        <p>
          Der Erprobungspass läuft vollständig in Ihrem Browser. Was Sie eingeben oder als Datei
          laden, wird nicht an uns oder an Dritte übertragen. Damit Sie später weiterarbeiten
          können, legt die Anwendung Ihre Vorhaben und Ihr Einrichtungsprofil im lokalen Speicher
          Ihres Browsers ab. Dieses Speichern ist für die von Ihnen genutzte Funktion unbedingt
          erforderlich (§ 25 Abs. 2 Nr. 2 TDDDG). Wir haben auf diese Daten keinen Zugriff. Sie
          können sie jederzeit in der Anwendung oder über die Einstellungen Ihres Browsers löschen.
        </p>
        <p>
          Es werden keine Cookies gesetzt, keine Analyse- oder Trackingdienste eingesetzt und keine
          Inhalte von fremden Servern geladen.
        </p>
      </section>

      <section className="mt-8 space-y-3">
        <h2 className="text-xl font-semibold">Hosting und Server-Protokolle</h2>
        <p>
          Die Website wird bei der Hetzner Online GmbH, Industriestr. 25, 91710 Gunzenhausen, auf
          Servern in Deutschland betrieben. Mit Hetzner besteht ein Vertrag über die
          Auftragsverarbeitung nach Art. 28 DSGVO. Die Verbindung zur Website ist per TLS
          verschlüsselt.
        </p>
        <p>
          Beim Aufruf einer Seite verarbeitet der Server technisch notwendige Daten: IP-Adresse,
          Datum und Uhrzeit, aufgerufene Adresse, Statuscode, übertragene Datenmenge, die zuvor
          besuchte Seite sowie Browser und Betriebssystem. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f
          DSGVO; unser berechtigtes Interesse ist der sichere und stabile Betrieb der Website. Die
          Protokolle dienen allein diesem Zweck und werden nach der beim Hosting-Anbieter
          eingestellten Frist automatisch gelöscht.
        </p>
      </section>

      <section className="mt-8 space-y-3">
        <h2 className="text-xl font-semibold">Kontakt per E-Mail</h2>
        <p>
          Wenn Sie uns schreiben, verarbeiten wir Ihre Angaben, um Ihre Anfrage zu beantworten (Art.
          6 Abs. 1 lit. f DSGVO, bei Anfragen zu einem Vertrag lit. b). Nachrichten an
          kontakt@erprobungspass.de werden über den Mailserver von Hetzner an ein Postfach der
          Geschäftsführerin beim E-Mail-Dienst Outlook.com der Microsoft Corporation weitergeleitet.
          Microsoft kann die Daten auch in den USA verarbeiten und stützt sich dafür auf das EU-US
          Data Privacy Framework. Wir löschen Nachrichten, sobald sie nicht mehr benötigt werden und
          keine gesetzlichen Aufbewahrungspflichten bestehen.
        </p>
      </section>

      <section className="mt-8 space-y-3">
        <h2 className="text-xl font-semibold">Ihre Rechte</h2>
        <p>
          Sie haben das Recht auf Auskunft (Art. 15 DSGVO), Berichtigung (Art. 16 DSGVO), Löschung
          (Art. 17 DSGVO), Einschränkung der Verarbeitung (Art. 18 DSGVO) und Datenübertragbarkeit
          (Art. 20 DSGVO). Wenden Sie sich dafür an kontakt@erprobungspass.de.
        </p>
        <p>
          Sie können sich außerdem bei einer Datenschutzaufsichtsbehörde beschweren (Art. 77 DSGVO),
          zum Beispiel beim Bayerischen Landesamt für Datenschutzaufsicht, Promenade 18, 91522
          Ansbach.
        </p>
      </section>

      <section className="mt-8 space-y-3">
        <h2 className="text-xl font-semibold">Widerspruchsrecht</h2>
        <p>
          Soweit wir Daten auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO verarbeiten, können Sie
          dieser Verarbeitung aus Gründen, die sich aus Ihrer besonderen Situation ergeben,
          jederzeit widersprechen (Art. 21 DSGVO).
        </p>
      </section>

      <section className="mt-8 space-y-3">
        <h2 className="text-xl font-semibold">Weitere Hinweise</h2>
        <p>
          Sie sind nicht verpflichtet, uns personenbezogene Daten bereitzustellen. Ohne die
          technisch notwendigen Verbindungsdaten kann die Website jedoch nicht angezeigt werden.
          Eine automatisierte Entscheidungsfindung einschließlich Profiling findet nicht statt.
        </p>
      </section>
    </main>
  );
}
