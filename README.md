
# Modern Smart Home Website

Marketing-Landingpage für smarte Gebäudeautomation auf Basis von React und Vite. Das Design lehnt sich an den ursprünglichen Figma-Entwurf an: https://www.figma.com/design/6BqAt6k6WuQhqGzyytnQJi/Modern-Smart-Home-Website.

## Inhalt & Features
- Hero-Bereich mit CTA für Beratung und Leistungsübersicht
- Interaktives Haus-Modell mit klickbaren Hotspots (Sicherheit, Licht, Klima, Energie)
- Technologie- und Testimonials-Sektion sowie Kontaktformular
- Komponentenbasierte Struktur mit Tailwind-Styles und Radix-/Lucide-Icons

## Projektstruktur
```
src/
  App.tsx            // Seitengerüst
  components/        // UI-Abschnitte (Hero, InteractiveHouse, Contact, etc.)
  styles/            // Farb- und Typo-Variablen
  index.css          // Globale Styles inkl. Tailwind-Direktiven
  main.tsx           // React-Entry-Point
  Attributions.md    // Quellenhinweise für Assets
```

## Voraussetzungen
- Node.js >= 18
- npm (oder ein kompatibler Paketmanager)

## Lokale Entwicklung
```bash
npm install
npm run dev
```
Der Dev-Server läuft standardmäßig unter `http://localhost:5173`.

## Produktion-Build
```bash
npm run build
```
Der optimierte Output liegt danach im `dist/`-Ordner.

## Assets & Credits
Bild- und Icon-Quellen sind in `src/Attributions.md` dokumentiert. Bitte beachten, wenn weitere Assets ergänzt werden.
