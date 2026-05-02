# Visitenkarte – Alexander Weiß

## Projektübersicht

Digitale Visitenkarte und Profilseite für Alexander Weiß, Vertriebspartner Erneuerbare Energien bei kWh Plus.

Besteht aus zwei Teilen:
1. **Landingpage** (`index.html`) – One-Pager-Profilseite mit Werdegang, Referenzen und Kontakt
2. **QR-Code** (`assets/qr-code.png`) – vCard-QR-Code mit Kontaktdaten

## Projektstruktur

```
Visitenkarte/
├── CLAUDE.md              # Projektdokumentation (diese Datei)
├── index.html             # HTML-Struktur der Landingpage
├── css/
│   └── styles.css         # Alle Styles (Variablen, Layout, Komponenten)
├── js/
│   └── main.js            # Scroll-Animationen & Interaktionen
├── assets/
│   └── qr-code.png        # vCard-QR-Code
└── visitenkarte.html      # Druckbare Visitenkarte (Vorder- & Rückseite)
```

## Techstack

- Vanilla HTML/CSS/JS – keine Build-Tools, kein Framework
- Google Fonts: Playfair Display (Headings), DM Sans (Body)
- CSS Custom Properties für Theming
- IntersectionObserver für Scroll-Animationen

## Design-System

### Farbpalette

| Variable        | Wert                  | Verwendung              |
|-----------------|-----------------------|-------------------------|
| `--deep`        | `#0A1628`             | Hintergrund primär      |
| `--navy`        | `#0F2240`             | Hintergrund sekundär    |
| `--gold`        | `#C9A84C`             | Akzentfarbe primär      |
| `--gold-light`  | `#E8D48B`             | Akzentfarbe hell        |
| `--green`       | `#2ECC71`             | Akzentfarbe sekundär    |
| `--white`       | `#F5F5F0`             | Textfarbe primär        |
| `--grey`        | `#A0A8B8`             | Textfarbe sekundär      |

### Typografie

- **Display/Headings:** Playfair Display (400, 600, 700)
- **Body/UI:** DM Sans (300, 400, 500, 600)

## Kontaktdaten (vCard)

- **Name:** Alexander Weiß
- **Telefon:** +49 176 6480 2503
- **E-Mail:** Alexander.weiss30.01@gmail.com
- **Firma:** kWh Plus
- **Titel:** Vertriebspartner Erneuerbare Energien
- **LinkedIn:** https://www.linkedin.com/in/alexander-weiß-01184b211/
- **Instagram:** https://www.instagram.com/l.x.white/

## Hosting

Statische Seite – direkt über GitHub Pages deploybar:
1. Repo Settings → Pages → Source: `main` branch, root `/`
2. Seite ist dann erreichbar unter `https://av-bw.github.io/Visitenkarte/`

## Konventionen

- Dateien unter 600 Zeilen halten
- CSS-Variablen für alle Farben/Abstände verwenden
- Deutsche Kommentare im Code
- Semantic HTML (section, nav, header, footer)
- Mobile-first responsive Design
