# Marion Schmelzer · Onepage

Eigenständige, schlanke Onepage für **Marion Schmelzer** — freie Rednerin für
Hochzeiten, Beerdigungen und Taufen.

## Struktur

```
marion-schmelzer/
├── index.html
├── css/styles.css
├── js/script.js
└── assets/images/
    ├── logo.svg          ← Platzhalter (Visitenkarten-Logo ersetzen)
    ├── bni.svg           ← Platzhalter BNI-Logo
    ├── hero-portrait.jpg     (folgt)
    ├── about-portrait.jpg    (folgt)
    ├── closing-portrait.jpg  (folgt)
    └── … weitere Bilder
```

## Lokal starten

```bash
cd marion-schmelzer
python3 -m http.server 8080
# → http://localhost:8080
```

## Kontaktdaten (übernommen aus Visitenkarte)

- **Name:** Marion Schmelzer
- **Tagline:** Freie Rednerin für Trauungen & Trauerfeiern
- **Adresse:** Turmweg 35 · 78628 Rottweil
- **Telefon / WhatsApp:** +49 176 21613527
- **E-Mail:** hallo@marionschmelzer.com

## Noch offen (von dir)

- **Logo** ist als SVG nachgebaut (Schriftzug + MS). Falls du die
  Original-Vektordatei hast, einfach `assets/images/logo.svg` ersetzen.
- **Portraits**: `hero-portrait.jpg`, `about-portrait.jpg`,
  `closing-portrait.jpg` in `assets/images/`
- **Section-Bilder** für die 4 Karten unter „Warum eine freie Zeremonie":
  Paar / Hände mit Ringen / See oder Welle / Taufe
  → derzeit als Verlauf-Platzhalter mit „Bild folgt".
  Sobald du JPGs hast: in CSS bei `.feature-card__media--*` als
  `background-image: url(...)` setzen.
- **Testimonials**: drei Platzhalter sind gesetzt — schick mir die echten
  Stimmen, dann ersetze ich sie 1:1.
- **Impressum / Datenschutz** anlegen.

## Design-Sprache

- Hintergrund: weicher Rosé (`#F6E6DE`) mit warmem Schimmer
- Cards: Cream (`#FDF8F4`) mit weichem Schatten
- Headlines: DM Serif Display (Italic-Variante für Akzente)
- Body: Inter
- Akzent: Gold (`#8C7250`) aus dem Logo
- CTAs: schwarze Pill-Buttons
