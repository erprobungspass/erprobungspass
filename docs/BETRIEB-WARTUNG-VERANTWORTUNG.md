<!--
SPDX-FileCopyrightText: 2026 IEI Immersive Education Ideations UG (haftungsbeschränkt)
SPDX-License-Identifier: EUPL-1.2
-->

# Betrieb, Wartung und Verantwortung

Teil des Übergabepakets zum Erprobungspass · Stand 02.12.2026

Wer neue Technik in der Verwaltung einführt, muss beantworten können, wer sie in
drei Jahren betreibt, wer sie pflegt und wer dafür einsteht. Für den
Erprobungspass fallen die Antworten auf drei Ebenen auseinander: Software,
Regelwerk, Betrieb.

## Software

Der Erprobungspass besteht nach dem Bauen ausschließlich aus statischen Dateien.
Es gibt keinen Server mit eigener Logik, keine Datenbank, keine Benutzerkonten
und keine Schnittstellen zu Fachverfahren. Alle Eingaben bleiben im Browser der
Nutzerin oder des Nutzers; Vorgänge werden als Datei gesichert und wieder
geladen.

Eine Stelle, die den Erprobungspass nutzen will, nimmt das Archiv einer
veröffentlichten Fassung oder baut es aus dem Quellcode und legt die Dateien auf
einen vorhandenen Webserver oder ins Intranet. Eine Aktualisierung besteht
darin, die Dateien durch eine neuere Fassung zu ersetzen. Technisch zu pflegen
sind die eingesetzten Bibliotheken, deren Sicherheitsupdates mit jeder neuen
Fassung übernommen werden. Weil die Anwendung nichts speichert und nichts
überträgt, ist ihre Angriffsfläche gering.

Quellcode und Fassungen:

- GitHub: https://github.com/erprobungspass/erprobungspass
- openCode: https://gitlab.opencode.de/deutschland-was-geht1/erprobungspass

Bau, Auslieferung und Fassungsschema stehen in `README.md`.

## Regelwerk

Die eigentliche Wartungsaufgabe liegt im Regelwerk. Rechtsgrundlagen ändern
sich; so hat die Verordnung (EU) 2026/1744 die Pflichten für eigenständige
Hochrisiko-Systeme nach Anhang III der KI-Verordnung auf den 2. Dezember 2027
verschoben. Jede solche Änderung muss in Fragen, Auslöser, Fundstellen und
Auflagen übertragen, als neue Regelwerksfassung datiert und veröffentlicht
werden. Das Verfahren dafür steht in `REGELWERK.md`; die Änderungen sind in
`README.md` unter „Änderungen am Regelwerk“ verzeichnet.

Bis auf Weiteres pflegt die IEI Immersive Education Ideations UG
(haftungsbeschränkt) das Regelwerk als Maintainerin. Beiträge anderer Stellen
sind über das Repository möglich, Fehler im Regelwerk können über die Issues
gemeldet werden. Langfristig sollte das Regelwerk bei einer öffentlichen
Einrichtung liegen, die es nach dem Grundsatz „Einer für alle“ für alle
nutzenden Stellen fortschreibt. Dann muss nicht jede Verwaltung die
Rechtsentwicklung selbst nachhalten.

## Betrieb

Drei Wege sind vorgesehen.

1. Zentrale Instanz: Unter https://www.erprobungspass.de betreibt die IEI eine
   Fassung bei Hetzner mit Serverstandort Deutschland, mit Erklärung zur
   Barrierefreiheit, Impressum und Datenschutzerklärung. Der Betrieb kostet rund
   38 € im Jahr und wird nach Ende der Förderung von der IEI getragen. Kontakt:
   kontakt@erprobungspass.de.
2. Eigenbetrieb: Die Stelle stellt den Erprobungspass auf ihrer vorhandenen
   Infrastruktur bereit. Der Aufwand beschränkt sich auf das Ausliefern
   statischer Dateien.
3. Bereitstellung über einen IT-Dienstleister: Ein kommunaler oder
   Landes-IT-Dienstleister stellt eine Fassung einmal für alle seine Kunden
   bereit. Weil keine Daten verarbeitet und keine Schnittstellen angebunden
   werden, fügt sich der Erprobungspass in bestehende Infrastrukturen ein, ohne
   deren Standards anpassen zu müssen.

Wer eine Fassung bereitstellt, ist für diese Fassung verantwortlich.

## Verantwortung für die Entscheidung

Die Verantwortung für die Entscheidung über eine Erprobung bleibt in jedem Fall
bei der Dienststelle, deren Leitung das Freigabedokument unterschreibt. Die
Freigabe ist ein verwaltungsinterner Organisationsakt. Datenschutzbeauftragte
und Informationssicherheitsbeauftragte geben Stellungnahmen ab; entschieden wird
von der Behördenleitung.

Der Erprobungspass macht diese Verantwortung sichtbar und zuordenbar. Er
ersetzt keine Rechtsberatung. Die IEI stellt das Regelwerk unentgeltlich bereit,
wirkt an Entscheidungen einzelner Stellen nicht mit und gibt keine Zusicherung
zur Rechtmäßigkeit im Einzelfall.
