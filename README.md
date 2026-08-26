# PEPP — Landing Page

Dienstplan-Landingpage für PEPP. Standalone, vanilla HTML/CSS/JS —
kein Build-Step, kein Framework. Liegt komplett getrennt von der
PEPP-App und berührt deren Dateien nicht.

```
pepp-landing/
├── index.html   # Die Seite (Deutsch)
├── style.css    # Brand-Tokens, Typografie, Layout, responsive
├── script.js    # Mobile-Nav, Scroll-Reveal, Formular-Handling
└── README.md    # Diese Datei
```

---

## 1. In 5 Minuten live (Deploy)

Die Seite ist statisch. Zwei einfache Wege:

### Netlify Drop (am schnellsten)
1. Gehe auf <https://app.netlify.com/drop>
2. Ziehe den gesamten `pepp-landing`-Ordner per Drag & Drop dorthin.
3. Fertig — du bekommst sofort eine öffentliche URL.
   (Später: eigene Domain im Netlify-Dashboard hinterlegen.)

### Cloudflare Pages (du nutzt ja schon Cloudflare)
1. Lade den Ordner in ein neues Git-Repo (GitHub/GitLab).
2. In Cloudflare Dashboard → **Workers & Pages** → **Create application**
   → **Pages** → **Connect to git**.
3. Build command leer lassen, output directory `.` (oder den Ordner).
4. Deploy — fertig.

Jeder andere statische Hoster (Vercel, GitHub Pages, Uberspace …)
funktioniert genauso, da es nur drei Dateien sind.

---

## 2. Warteliste ans Backend anbinden (Formspree)

Das Formular ist vorbereitet, postet aktuell noch an einen Platzhalter.

1. Erstelle einen kostenlosen Account auf <https://formspree.io>.
2. Lege ein **New Form** an, z. B. mit dem Namen „PEPP Warteliste".
3. Du bekommst eine Endpunkt-URL der Form
   `https://formspree.io/f/xdoywabc` — der letzte Teil ist deine Form-ID.
4. Öffne `index.html`, suche diese Zeile (im Abschnitt **Warteliste + Kontakt**):
   ```html
   <form id="waitlist-form" class="waitlist-form"
         action="https://formspree.io/f/DEINE_FORM_ID"
   ```
5. Ersetze `DEINE_FORM_ID` durch deine echte ID, z. B.:
   ```html
   action="https://formspree.io/f/xdoywabc"
   ```
6. Speichern, deployen, fertig.

Ab jetzt landet jede Anmeldung:
- als E-Mail in deinem Postfach (Formspree benachrichtigt dich),
- im Formspree-Submission-Verlauf (Export als CSV möglich),
- inkl. Spamschutz und DSGVO-freundlicher Verarbeitung (EU-Option verfügbar).

### Alternative: Tally
Wer gar nichts konfigurieren will: <https://tally.so> — Formular
zusammenklicken, „Embed" kopieren und in `index.html` das gesamte
`<form>…</form>` durch den Embed-Code ersetzen. Vorteile: hübschere
Antwort-Übersicht, native DSGVO-Option. Nachteil: Formular sieht
etwas anders aus als der Rest der Seite.

---

## 3. Persönliche Inhalte eintragen (`TODO`s)

Alle Platzhalter sind ausgefüllt. Aktuell verbleibt nur noch eines:

| # | Ort | Status |
|---|---|---|
| 1 | **Über mich** — Name, Bio, E-Mail | ✅ ausgefüllt |
| 2 | **Portrait** (`portrait.webp`) | ✅ verdrahtet |
| 3 | **Logo** (`logo.webp`) | ✅ verdrahtet (aus Canva-Export, Weiß entfernt) |
| 4 | **Datenschutz- & Impressum-Links** | ✅ verlinkt auf `datenschutz.html` / `impressum.html` |
| 5 | **Formular-Backend** (`DEINE_FORM_ID`) | ⏳ siehe Punkt 2 — Formspree-ID eintragen |

> ⚠️ Achtung: `datenschutz.html` und `impressum.html` müssen als
> echte Dateien neben `index.html` liegen. Sie sind aktuell nur auf
> GitHub vorhanden, nicht lokal. Stell sicher, dass sie im selben
> Ordner wie der Rest der Seite deployed werden.

> Tipp: Ersetze alle „Dein Name"-Vorkommen über Suchen & Ersetzen
> deines Editors in einem Rutsch.

---

## 4. Brand-Identität — was aus Canva übernommen wurde

Aus deinem Canva-Brand-Kit wurden die Farben direkt übernommen
(sie sind im `:root` oben in `style.css` als CSS-Variablen definiert):

```css
--coral:      #EB7556;  /* Primärfarbe — Buttons, Akzente, Highlights */
--cream:      #FFF1AB;  /* Creme — Hintergrund-Akzente, Karten */
--ink:        #2B2929;  /* Anthrazit — Text, Headlines */
--bg:         #ffffff;  /* Weiß — Standard-Hintergrund */
--coral-tint: #F4B6A6;  /* Korall-Hover-Töne */
--coral-mute: #FAD9D1;  /* Sehr helles Korall */
```

Die **Logo.png** aus dem Canva-Export ist aktuell **nicht** eingebaut —
statt dessen gibt es ein saubereres CSS-Wordmark („PEPP." in Fraunces,
Korall-Punkt). Das lässt sich auf jedem Bildschirm scharf rendern und
passt sich automatisch an. Falls du später doch dein Canva-Logo
möchtest: als transparentes PNG (oder besser SVG) exportieren, in den
Ordner legen und das `<a class="wordmark">…</a>` durch ein
`<img src="logo.svg" alt="PEPP">` ersetzen — das ist eine 5-Minuten-Änderung.

### Schriften
- **Fraunces** (Headlines, Wordmark) — charaktervolle Serif mit
  optischer Skalierung, über Google Fonts geladen.
- **DM Sans** (Body, Nav, Buttons, Formular) — klare, lesefreundliche
  Grotesk, ebenfalls über Google Fonts.

Beide sind frei nutzbar und werden mit einem einzigen `<link>` geladen.

---

## 4b. Design-Tokens (3-Schichten-System, für Entwickler)

`style.css` nutzt ein durchgängiges Token-System in drei Schichten —
das macht die Seite wartbar und rebrand-fähig:

```
Schicht 1: Brand-Primitives   --coral, --cream, --ink …   (wie Farben aussehen)
Schicht 2: Semantic Tokens    --color-primary, --color-text …  (was sie bedeuten)
Schicht 3: Komponenten        nutzen nur Schicht-2-Tokens
```

**Beispiel:**
```css
/* Schicht 1 */  --coral: #EB7556;
/* Schicht 2 */  --color-primary: var(--coral);
/* Schicht 3 */  .btn-primary { background: var(--color-primary); }
```

**Rebrand in einer Zeile:** Möchtest du z. B. Korall → Terrakotta
ändern, editierst du nur Schicht 1 (`--coral: #C75B3F`) — Buttons,
Links, Highlights, Hover-Zustände und Fokus-Rahmen aktualisieren
sich automatisch.

**Vorhandene Token-Gruppen:**
- **Farben (Primitives):** `--coral`, `--coral-tint`, `--coral-mute`,
  `--coral-soft`, `--coral-deep`, `--cream`, `--cream-soft`, `--ink`,
  `--ink-soft`, `--ink-faint`, `--ink-deep`, `--ink-darkest`,
  `--white`, `--line`, `--red`, `--green` (+ Soft-Varianten).
- **Farben (Semantic):** `--color-primary(-hover/-soft)`,
  `--color-text(-muted/-faint/-on-dark/-on-primary)`,
  `--color-surface(-alt/-tint)`, `--color-overlay-dark`,
  `--color-border(-hover)`, `--color-accent`, `--color-highlight`,
  `--color-success(-soft)`, `--color-error(-soft)`, `--color-focus-ring`.
- **Spacing-Scale (4er-Basis):** `--space-1` (4px) … `--space-24` (96px).
- **Type-Scale:** `--text-hero`, `--text-h2`, `--text-h3`,
  `--text-lead`, `--text-body`, `--text-sub`, `--text-small`,
  `--text-xs`, `--text-eyebrow`.
- **Motion:** `--ease`, `--dur-fast`, `--dur`, `--dur-slow`.
- **Layout:** `--maxw`, `--maxw-narrow`, `--radius-sm/-/‑lg/-pill`,
  `--shadow-sm/-md/-lg/-primary`.

---

## 4c. Video einbinden (später, optional)

Falls du später ein kurzes Werbe- oder Erklärvideo einbauen möchtest
(z. B. im Hero als Hintergrund oder als eigene Sektion über dem
Footer), ist das ein ~10-Minuten-Einbau. Empfohlenes Muster:

```html
<!-- Autoplay-Hintergrundvideo: stumm, geloopt, kein Sound -->
<video class="hero-video" autoplay muted loop playsinline
       poster="poster.jpg" preload="metadata">
  <source src="pepp-werbung.webm" type="video/webm">
  <source src="pepp-werbung.mp4" type="video/mp4">
</video>
```

**Wichtig:**
- Immer `muted` + `playsinline`, sonst blockieren mobile Browser
  das Autoplay.
- `poster="poster.jpg"` zeigt ein Standbild vor dem Laden —
  verhindert den leeren Kasten.
- Beide Formate anbieten (WebM = kleiner, MP4 = universeller Fallback).
- Mit `<video>` den Volume-Regler auf 0, da Autoplay-Sound sowieso
  geblockt wird.
- Für Performance: Video kurz halten (≤8–10 s), klein halten
  (≤2–3 MB), `preload="metadata"` statt des ganzen Clips.

Platzhalter ist nicht eingebaut — sag einfach Bescheid, wenn du
das Video hast, dann wire ich es ein.

---

## 5. PEPP-talk — Blog & Newsletter

Das Blog lebt in `blog.html` (Übersicht) und `post.html` (Einzelbeitrag).
Beiträge sind einfache Markdown-Dateien (`.md`) im Ordner `posts/`.
Beim Laden der Seiten wird `posts/manifest.json` gelesen und der
passende Markdown-Text über `marked.js` (via CDN) gerendert.

**Struktur:**
```
pepp-landing/
├── blog.html              # Übersichtsseite
├── post.html              # Einzelbeitrag-Template (liest ?slug=…)
└── posts/
    ├── manifest.json      # Liste aller Beiträge (Titel, Datum, …)
    └── <slug>.md          # je Beitrag eine Datei
```

### Einen neuen Beitrag schreiben (3 Schritte)

**1. Markdown-Datei anlegen** — z. B. `posts/mein-erster-monat.md`:

```markdown
---
title: Mein erster Monat mit PEPP
date: 2026-08-15
excerpt: Was ich gelernt habe, seit ich PEPP im Test betreibe.
---

Hier schreibst Du deinen Text. **Fett**, *kursiv*, [Links](https://…),
Listen, Zitate und Überschriften funktionieren wie gewohnt.

## Eine Zwischenüberschrift

Mehr Text…
```

> Der Teil zwischen den `---` heißt „Frontmatter" und enthält Titel,
> Datum (Format `YYYY-MM-DD`) und einen kurzen Teaser-Text.

**2. In `posts/manifest.json` eintragen** — füge einen neuen Block
im Array hinzu (Komma nach dem vorherigen Eintrag nicht vergessen):

```json
[
  {
    "slug": "willkommen-bei-pepp-talk",
    "title": "Willkommen bei PEPP-talk",
    "date": "2026-07-23",
    "excerpt": "Worum es hier geht …",
    "readingTime": 2
  },
  {
    "slug": "mein-erster-monat",
    "title": "Mein erster Monat mit PEPP",
    "date": "2026-08-15",
    "excerpt": "Was ich gelernt habe …",
    "readingTime": 4
  }
]
```

> `slug` muss exakt zum Dateinamen passen (ohne `.md`).
> `readingTime` ist optional (ganze Minuten).

**3. Pushen / deployen** — fertig. Der Beitrag erscheint automatisch
auf der Blog-Übersicht und ist unter `post.html?slug=mein-erster-monat`
verfügbar.

### Tipp: Newsletter spiegeln
Schreibst Du eine Newsletter-Ausgabe, speichere den Inhalt einfach
zusätzlich als `.md` und trägt ihn ins Manifest ein. So sind Blog
und Newsletter automatisch synchron — kein Doppelpflegeaufwand.

---

## 6. Logo & Favicon

- **Logo:** `logo.webp` (1700×446, ~7 KB) — Korall-Wortmark mit
  transparentem Hintergrund. Erzeugt aus dem Canva-Export
  (`PEPP-logo/3.png`), indem der weiße Hintergrund entfernt und
  das Wortzeichen auf seinen Rand beschnitten wurde.
  Eingebunden im Header (`.logo`) und Footer (`.logo-footer`).
- **Favicon:** inline SVG (Lucide „sparkles" in Korall), kein
  extra Datei nötig. Taucht im Browser-Tab auf.

**Logo später austauschen:** Neue Datei als `logo.webp` in diesen
Ordner legen — die Seite übernimmt sie automatisch. Ideal wäre ein
transparenter SVG-Export aus Canva (Download → SVG). Für SVG müsste
das `<img src="logo.webp">` durch `<img src="logo.svg">` ersetzt
werden — sag Bescheid, dann mache ich das.

---

## 5. Was diese Seite **nicht** tut

- Sie berührt die PEPP-App (`admin.html`, `geschaeftsfuehrung.html`,
  `persoenlicher_plan.html` …) nicht — komplett getrennt.
- Sie schreibt nichts in Supabase oder deine Datenbank.
- Sie löst keines der offenen Security-Themen aus dem Handoff
  (RLS, Auth, Multi-Tenancy) — die bleiben, wie sie sind.
- Sie enthält keine echten App-Screenshots (die Hero-Karte ist
  reines CSS). Echte Screenshots lassen sich später problemlos
  ergänzen.

---

## 6. Kurztests vor dem Publish

- [ ] Seite auf dem Handy öffnen (Nav wird zum Hamburger)
- [ ] Formular ohne / mit falschen Eingaben abschicken
  → Fehlermeldungen erscheinen unter den Feldern
- [ ] Nachdem Form-ID eingetragen: Test-Anmeldung schicken und
  in Formspree prüfen
- [ ] Datenschutz- und Impressum-Links funktionieren
- [ ] Dein Name, Foto, Bio und E-Mail sind ausgefüllt

Viel Erfolg mit dem Pilot! 🎉
