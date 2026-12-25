# Annandagsenduron 2026 – webbplats

En enkel, statisk webbplats för **Annandagsenduron 2026** hos Kortedala Motorklubb (KMK). Sidan är byggd med vanlig **HTML/CSS/JS** (ingen build, inget ramverk).

## Fakta (nuvarande)
- **Datum:** 2026-12-26 (annandag jul)
- **Plats:** Bulyckebanan, Torslanda
- **Arrangör:** Kortedala Motorklubb (KMK)
- **Kontakt:** info@kortedalamotorklubb.com
- **Föranmälan (Facebook-tråd):** https://www.facebook.com/share/p/1DxvAE7WfV/ (riktig anmälan på plats 26/12)

## Sidor (MVP)
- `index.html` – startsida med snabbfakta, inbjudan och CTA
- `tavlingen.html` – PM 2, inbjudan + PM 1 + tidsschema
- `anmalan.html` – anmälan, avgifter och tider
- `sponsorer.html` – sponsorer/partners
- `assets/css/styles.css` – gemensam styling
- `assets/js/main.js` – liten mobilmeny

## Förhandsgranska lokalt
```sh
cd /Users/harryhaaga/git/kmk2027
python3 -m http.server 8000
```
Öppna sedan: http://localhost:8000

## Uppdatera innehåll
- Startsida: `index.html`
- Inbjudan/PM/schema: `tavlingen.html`
- Anmälan/avgifter: `anmalan.html`
- Sponsorer: `sponsorer.html`

Sök efter `TBD`, `Bekräftas snart` eller `platshållare` om något behöver kompletteras.

## Publicering (GitHub Pages)
1. Pusha till `main`.
2. GitHub → **Settings → Pages**.
3. **Deploy from a branch** → `main` / `/ (root)`.

Se `PLAN.md` och `CONTENT.md` för mer.
