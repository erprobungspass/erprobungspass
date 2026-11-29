// SPDX-FileCopyrightText: 2026 IEI Immersive Education Ideations UG (haftungsbeschränkt)
// SPDX-License-Identifier: EUPL-1.2

import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/impressum")({
  head: () => ({
    meta: [
      { title: "Impressum — Erprobungspass" },
      {
        name: "description",
        content: "Anbieterkennzeichnung des Erprobungspasses nach § 5 Digitale-Dienste-Gesetz.",
      },
      { property: "og:title", content: "Impressum — Erprobungspass" },
      {
        property: "og:description",
        content: "Anbieterkennzeichnung des Erprobungspasses.",
      },
    ],
  }),
  component: Impressum,
});

function Impressum() {
  return (
    <main id="hauptinhalt" className="mx-auto max-w-3xl px-4 py-12">
      <p className="text-sm">
        <Link to="/" className="underline">
          Zurück zur Startseite
        </Link>
      </p>

      <h1 className="mt-6 text-3xl font-semibold tracking-tight">Impressum</h1>

      <section className="mt-8 space-y-3">
        <h2 className="text-xl font-semibold">Angaben gemäß § 5 DDG</h2>
        <p>
          IEI Immersive Education Ideations UG (haftungsbeschränkt)
          <br />
          Otto-Lilienthal-Straße 1
          <br />
          90411 Nürnberg
        </p>
        <p>Vertreten durch die Geschäftsführerin Simone Pfliegel</p>
        <p>
          Eintragung im Handelsregister
          <br />
          Registergericht: Amtsgericht Nürnberg
          <br />
          Registernummer: HRB 42310
        </p>
      </section>

      <section className="mt-8 space-y-3">
        <h2 className="text-xl font-semibold">Kontakt</h2>
        <p>
          E-Mail:{" "}
          <a href="mailto:kontakt@erprobungspass.de" className="underline">
            kontakt@erprobungspass.de
          </a>
        </p>
      </section>

      <section className="mt-8 space-y-3">
        <h2 className="text-xl font-semibold">Verantwortlich für den Inhalt</h2>
        <p>Verantwortlich nach § 18 Abs. 2 MStV: Simone Pfliegel, Anschrift wie oben.</p>
      </section>

      <section className="mt-8 space-y-3">
        <h2 className="text-xl font-semibold">Verbraucherstreitbeilegung</h2>
        <p>
          Wir sind nicht bereit und nicht verpflichtet, an Streitbeilegungsverfahren vor einer
          Verbraucherschlichtungsstelle teilzunehmen.
        </p>
      </section>
    </main>
  );
}
