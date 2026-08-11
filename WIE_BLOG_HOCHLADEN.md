# Blog-Einträge auf der Landingpage hochladen — Anleitung

Der Blog (`pepp-landing/`) ist **headless**: `blog.html` listet Posts,
`post.html` rendert einen. Beide holen sich Inhalte zur Laufzeit aus
`posts/manifest.json` + der jeweiligen Inhalts-Datei. Es gibt **kein CMS**.

## Zwei Arten von Beiträgen

| Art | Inhalts-Quelle | Wird genutzt für |
|---|---|---|
| **Newsletter-Ausgabe** (Standard) | `newsletter/<slug>.html` | Mail UND Blog — **eine Datei, zwei Verwendungen** |
| **Legacy / reiner Text-Post** | `posts/<slug>.md` | Nur Blog (Markdown, gerendert via marked.js) |

Der Normalfall ist die **Newsletter-Ausgabe**: Du schreibst eine HTML-Datei
einmal, importierst sie in MailerLite UND lädst sie auf GitHub — der Blog
zieht sich daraus automatisch die weiße Inhalts-Karte (`table.nl-shell`).

---

## Schnell: 5 Schritte für eine neue Newsletter-Ausgabe

### 1. Vorlage kopieren
Kopiere `newsletter/vorlage.html` → z. B. `newsletter/ausgabe-02-sommer-update.html`.
Die Vorlage enthält alle Bausteine (Callout, Stat-Reihe, Pullquote, Porträt,
Roadmap, CTA) mit `[…Platzhaltern…]` — such nach `[`, um alles zu finden.

### 2. Inhalt ausfüllen
Ersetze alle `[...]`-Platzhalter: Title-Tag, Eyebrow, Headline, Absätze,
Bausteine. Lösche Bausteine, die Du nicht brauchst. Bilder **absolut**
auf die Live-Site verweisen: `https://pepp-landing.netlify.app/portrait.webp`.

### 3. Dieselbe Datei in MailerLite importieren
MailerLite → Campaigns → New → **Import HTML** → die gleiche `.html` hochladen.
Die Mail zeigt die komplette Karte inkl. Footer/Abmelde-Link; der Blog
blendet automatisch alles außer der Inhalts-Karte ein.

### 4. Im Manifest eintragen (Pflicht!)
Hänge in `posts/manifest.json` ein Objekt ans Array an — mit `source`:

```json
[
  {
    "slug": "ausgabe-01-wie-pepp-entstand",
    "title": "Wie PEPP entstand — und warum ich es baue",
    "date": "2026-07-23",
    "excerpt": "Ein Danke an Dich, die Idee hinter PEPP und ein Blick auf das, was kommt.",
    "readingTime": 4,
    "source": "newsletter/ausgabe-01.html"
  },
  {
    "slug": "ausgabe-02-sommer-update",
    "title": "Sommer-Update — was bei PEPP neu ist",
    "date": "2026-08-10",
    "excerpt": "Kurzer Teaser für die Blog-Karte.",
    "readingTime": 3,
    "source": "newsletter/ausgabe-02-sommer-update.html"
  }
]
```

- **`slug`** = URL-Key (kebab-case, eindeutig). Taucht in der URL auf:
  `post.html?slug=…`.
- **`source`** = Pfad zur Inhalts-Datei. Bei Newsletter-Ausgaben die
  `newsletter/….html`. Ohne `source` sucht der Blog nach `posts/<slug>.md`
  (Legacy-Verhalten für alte Markdown-Posts).

Pflichtfelder: `slug`, `title`, `date` (`YYYY-MM-DD`, sortiert neueste zuerst).
Optional: `excerpt`, `readingTime`, `source`.

### 5. Deploy
Beide Dateien (`newsletter/….html` + `posts/manifest.json`) auf GitHub hochladen
→ Netlify baut automatisch (~30–60s). Fertig.

Lokal testen: im `pepp-landing/`-Ordner `python3 -m http.server 8000`,
dann `http://localhost:8000/blog.html` bzw.
`http://localhost:8000/post.html?slug=<slug>` öffnen.

---

## Felder-Referenz (manifest.json)

| Feld | Typ | Pflicht | Nutzung |
|---|---|---|---|
| `slug` | string | ja | URL-Key; Dateiname bei Legacy-`.md` |
| `title` | string | ja | Karten-Titel, `<h1>`, `<title>` |
| `date` | `YYYY-MM-DD` | ja | Sortierung (neueste zuerst), Meta-Zeile |
| `excerpt` | string | nein | Karten-Teaser, `<meta description>` |
| `readingTime` | Zahl (Min) | nein | „X Min. Lesezeit" |
| `source` | string | nein | Pfad zur Inhalts-Datei. Default: `posts/<slug>.md`. Bei Newsletter-Ausgaben: `newsletter/….html` |

---

## Wie der Blog die Newsletter-HTML rendert

`post.html` lädt die unter `source` angegebene Datei. Bei `.html`:
- Holt die Datei per `fetch` (gleiche Herkunft wie die Seite — kein CORS-Problem).
- Parst sie mit `DOMParser`.
- Extrahiert `table.nl-shell` (die weiße 600px-Karte) — **ohne** den
  Cream-Rahmen, den Vorschau-Text und den Abmelde-Footer.
- Setzt die Karte in die Blog-Seite ein.

Alle Farben & Schriften stehen inline in der Mail und gelten unverändert.
Die Responsive-Regeln für die Karte liegen in `style.css` (Abschnitt
„PULLED NEWSLETTER EMAIL"), damit die Karte auf dem Handy genauso
stapelt wie in der Mail.

---

## Häufige Stolperfallen
- **Manifest vergessen** → Post erscheint nicht in der Blog-Liste.
- **`source` falsch / Datei nicht auf GitHub** → „Beitrag konnte nicht geladen werden".
  Prüfe, dass die unter `source` angegebene Datei wirklich hochgeladen wurde.
- **Keine `table.nl-shell` in der HTML-Datei** → der Blog findet keine Karte.
  Ausgehend von `vorlage.html` ist die Karte immer da — nicht löschen.
- **Falsches Datumsformat** → Sortierung kaputt. Immer `YYYY-MM-DD`.
- **Bilder relativ** → in der Mail unsichtbar. Immer absolute URLs zur Live-Site.

---

## Hinweis zu alten Markdown-Posts
`posts/ausgabe-01-wie-pepp-entstand.md` ist seit dem Umstieg auf die
Single-Source-HTML **obsolet** (der Blog holt den Inhalt jetzt aus
`newsletter/ausgabe-01.html`). Die Datei liegt noch harmlos herum und kann
beim nächsten Aufräumen gelöscht werden. Alte `.md`-Posts ohne `source`
funktionieren weiterhin über den Default-Pfad `posts/<slug>.md`.
