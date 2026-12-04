# Quality-Audit

Stand: 2026-12-04

## Ausgangspunkt

Die Website wird als einzelne `index.html` ausgeliefert. Die Ansicht enthält Inline-CSS und Inline-JavaScript sowie drei externe Laufzeitabhängigkeiten: Tailwind CDN, Google Fonts und Lucide.

## Befundpriorisierung

### Kritisch

- Die Navigation wird über JavaScript-Buttons ohne echte URLs umgesetzt. Direkte Unterseitenaufrufe und Browser-Verlauf sind nicht zuverlässig.
- Das Kontaktformular bestätigt vermutlich nur einen visuellen Erfolg und besitzt keinen nachgewiesenen Server-Endpunkt.
- Die Anwendung nutzt interaktive `div`-Karten statt semantischer, tastaturbedienbarer Elemente.
- Die reduzierte Bewegungspräferenz wird nicht berücksichtigt.
- Die rechtlich relevanten modal eingeblendeten Texte benötigen eine fachliche Prüfung.

### Hoch

- Der vollständige Seiteninhalt wird ausschließlich clientseitig gerendert; ohne JavaScript ist keine nutzbare Hauptansicht verfügbar.
- Mehrere mobile und Desktop-Navigationselemente besitzen keine konsistente aktive Zustandskennzeichnung (`aria-current`).
- Der Fokus wird nach Routenwechseln nicht in eine sinnvolle Überschrift oder den Hauptinhalt verlegt.
- Dynamische Empfehlungen besitzen keine Screenreader-Live-Ankündigungen.
- Das Legal-Modul besitzt keinen Dialog-Modus, keine Fokusfalle und keine Rückführung des Fokus beim Schließen.
- Externe Fonts, Tailwind-Laufzeit-CDN und Lucide erhöhen Datenschutz-, Verfügbarkeits- und Performance-Risiken.

### Mittel

- Die Ein-Datei-Struktur erschwert Wartung, Tests und gezielte Ladeoptimierung.
- Die Kontakt- und Navigationszustände benötigen dokumentierte Lade-, Leer-, Fehler- und Erfolgszustände.
- Seitentitel und Metadaten werden bei Routenwechseln nicht aktualisiert.
- Einzelne kontrastkritische Textstufen auf Glasflächen sollten automatisiert und manuell geprüft werden.
- Touch-Ziele und Abstände müssen mit WCAG 2.2-Zielen abgeglichen werden.

### Niedrig

- Einheitliche Design-Tokens für Farben, Abstände, Radien und Typografie sollten ergänzt werden.
- Animationsnamen und Komponentenstile sollten modularisiert werden.
- Eine Entwicklerdokumentation für lokale Vorschau, Tests und Branch-/PR-Vorgehen sollte erweitert werden.

## Technische Schulden

- Ungepinntes Tailwind-CDN
- Ungepinntes Lucide-Skript
- Google Fonts als externe Datenschutzerbringer
- Inline-Event-Handler und globale Funktionen
- Keine formale SPA-URL-Struktur
- Keine Playwright-, axe-core-, Lighthouse-CI- oder Linkprüfungsbasis
- Keine Sitemap oder robots.txt
- Keine Open-Graph-/Canonical-Metadaten
- Kein dokumentierter, serverseitiger Formular-Endpunkt
- Keine Security-Header-Konfiguration im Repository

## Empfohlene Reihenfolge

1. Kritische Routing- und Formularprobleme beheben.
2. Semantik, Tastaturbedienbarkeit und Focusmanagement verbessern.
3. Modal, Live-Assistent und Fehler-/Erfolgszustände barrierefrei gestalten.
4. Externe Laufzeitabhängigkeiten entfernen oder kontrolliert pinnen.
5. Automatisierte HTML-, Browser-, Accessibility- und Linktests aufbauen.
6. SEO-, Performance- und Datenschutzmaßnahmen ergänzen.

## Manuelle Testliste

- Jede Routenansicht per Tastatur öffnen und verlassen.
- Browser-Zurück und -Vorwärts auf allen Routen prüfen.
- Direktaufruf und Reload jeder Route testen.
- Legal-Modal per Tastatur öffnen, schließen und Fokusrückgabe prüfen.
- Zoomstufe 200 % in 320 px- und 1280 px-Viewport testen.
- Tastaturreihenfolge, sichtbaren Fokus und Touch-Ziele prüfen.
- Live-Assistent und Formularstatus mit Screenreader testen.
- JavaScript-Deaktivierung und Netzwerkausfälle prüfen.
