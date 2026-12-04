# Quality-Roadmap

Issue: [Quality Upgrade](https://github.com/TeamGreis-Group/rmotion/issues/5)

## Arbeitsphasen

### Phase 1 – Stabilität

- Routing und Browserhistorie
- Tatsächliche Formularübermittlung
- Zentrale Fehlerbehandlung
- Konsolenfehler reduzieren

### Phase 2 – Barrierefreiheit

- Semantische Navigation
- Fokusindikatoren
- ARIA-Zustände
- Dialog-Fokusmanagement
- Reduced-Motion-Unterstützung
- Tastaturbedienbare interaktive Karten

### Phase 3 – Qualitätspipeline

- html-validate
- axe-core
- Playwright
- Linkprüfung
- Lighthouse CI
- Dependency- und Security-Prüfungen

### Phase 4 – Performance und Architektur

- Externe Laufzeitabhängigkeiten reduzieren
- CSS/JavaScript modularisieren
- Bilder und Assets optimieren
- Core Web Vitals dokumentieren

### Phase 5 – SEO und Inhalte

- Seitentitel und Meta-Descriptions
- Canonical-URLs
- Sitemap und robots.txt
- Strukturierte Daten
- Fachliche Prüfung von Inhalten und Zertifikatsangaben

## Pull-Request-Regeln

- Jede PR behandelt genau einen abgegrenzten Qualitätsbereich.
- Keine Änderung auf `main`.
- Kritische Änderungen erhalten automatisierte und manuelle Tests.
- Bestandteile der Markenidentität werden nicht ohne sachlichen Grund verändert.
