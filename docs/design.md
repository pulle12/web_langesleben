# Design

## Ausgangslage
Alte Seite: https://regional.tirol/langesleben/ (WordPress, Theme Enfold). Farben und Schriften werden übernommen, damit man den Verein wiedererkennt. Das Layout wird moderner und besser lesbar für die Zielgruppe 60+.

## Farbpalette
| Name | Wert | Verwendung |
|---|---|---|
| Grün | #5C7E38 | Hauptfarbe, Links, Logo |
| Grün dunkel | #3F5A25 | Footer, Rechner-Hintergrund, Hover |
| Grün hell | #EEF3E7 | Hintergründe, Fortschrittsbalken |
| Orange | #F7951E | Akzent, Buttons, aktiver Menüpunkt |
| Orange dunkel | #D5730C | Hover, Kicker-Texte |
| Orange hell | #FEF1E0 | Zitat- und Hinweisboxen |
| Text | #2B2B2B | Fließtext |
| Hintergrund hell | #F8F7F3 | abwechselnde Abschnitte |

Alle Werte stehen als CSS-Variablen in `src/styles/tokens.css`.

Kontrast: Orange ist auf Weiß als Textfarbe zu schwach. Deshalb steht auf orangen Buttons dunkler Text, und Links sind grün.

## Typografie
- Überschriften: Josefin Sans (600/700), H2 in Großbuchstaben wie auf der alten Seite
- Text: Open Sans (400/600)
- Grundgröße 18px statt 15px (alte Seite), weil die Zielgruppe 60+ ist
- Schriften kommen derzeit über Google Fonts (index.html). Vor dem Livegang lokal einbinden (DSGVO).

## Logo
- Dateien: `src/assets/logo-mark.svg` (Zeichen), `src/assets/logo.svg` (mit Schriftzug), `public/favicon.svg`
- Idee: Die lange, ansteigende grüne Linie steht für den Lebensweg. Die zweite, feinere Linie steht für Begleitung und das Miteinander. Die orange Sonne steht für Lebensfreude.
- Farben gleich wie die alte Seite, damit es zu regional.tirol passt
- Claim: „miteinander gesund & lebendig“ (aus dem Projekttitel)

## Gestaltungsregeln
- Große Klickflächen (Buttons mindestens 48px hoch)
- Deutlicher Fokusrahmen in Orange für Tastaturbedienung
- Karten mit runden Ecken für Downloads, Videos und Presse
- Abschnitte wechseln zwischen Weiß und Hellgrau
- Animationen werden abgeschaltet, wenn im System „Bewegung reduzieren“ aktiv ist
- Responsive: Grids werden am Handy einspaltig

## CSS-Aufbau
- `tokens.css`: Variablen (Farben, Schriften, Abstände)
- `global.css`: Grundstyles und Hilfsklassen (`container`, `section`, `kicker`, `btn`, `btn-primary`, `btn-ghost`)
- CSS Modules pro Komponente (Header, Footer, Home, Projekt, Gesundheitsrechner)
