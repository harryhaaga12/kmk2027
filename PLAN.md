# PLAN.md – Annandagsenduron 2026 (KMK)

## 1. Syfte
Bygga en enkel, publik webbplats för **Annandagsenduron 2026** som arrangeras av **Kortedala Motorklubb (KMK)**. Sidan ska snabbt ge förare/gäster rätt info (när, var, hur man anmäler sig) och vara lätt att uppdatera av klubben.

## 2. Bekräftade fakta
- **Namn:** Annandagsenduron
- **Datum:** 2026-12-26 (annandag jul)
- **Plats:** Bulyckebanan, Torslanda
- **Arrangör:** Kortedala Motorklubb (KMK)
- **Kontakt:** info@kortedalamotorklubb.com
- **Föranmälan (direktlänk):** https://www.facebook.com/share/p/1DxvAE7WfV/ (riktig anmälan/betalning på plats 26/12)
- **Tider (prel.):** Anmälan på plats 09:30–10:00, förarmöte 10:15, start ca 10:45–11:00
- **Startavgift:** 100 kr medlem / 200 kr gäst (inkl. burgare), betalning på plats
- **Format (prel.):** Lättsam skojtävling/tidsträning, troligen “Triple Crown” (3 race) beroende på väder/bana. KMK:s tidtagningssystem används (transponder tillhandahålls).
- **Bana:** Till ~90% vanliga banan, fokus på lättkört/grönpilat med inslag i skogen, ev. avstickare mot folkracebanan. Mastervarv/frikörning kan tillåtas innan start.
- **Pris:** Vinnaren får den kungliga kasslern.

## 3. Målgrupp och ton
- **Målgrupp:** KMK-medlemmar, inbjudna gäster, funktionärer, sponsorer/partners.
- **Ton:** Lättsam, underfundig och välkomnande (i linje med inbjudan/PM), men med tydlig praktisk info.
- **Språk:** Svenska (`lang="sv"`), mobilanpassad och lättläst.

## 4. Teknik och principer
- **Teknik:** Statisk HTML/CSS/JS (ingen build, inget ramverk).
- **Hosting:** GitHub Pages (rekommenderat) eller annan statisk host.
- **Design:** Mörk, robust “enduro”-känsla med tydlig kontrast, mobil först.
- **JS:** Minimalt (endast mobilmeny/progressive enhancement). Innehållet ska fungera utan JS.
- **Tillgänglighet:** Semantisk HTML, tangentbordsnavigering, synlig fokus, tydliga rubriker, alt-texter.
- **Prestanda:** Lokala/optimerade bilder, inga tunga beroenden.
- **Integritet:** Ingen spårning/cookies i nuläget.

## 5. Sidstruktur

### Nuvarande MVP (publiceringsbar)
- `index.html` – Hem: hero, snabbfakta, inbjudningston, nyheter, sponsorblock, CTA till anmälan.
- `tavlingen.html` – Tävlingen: inbjudan + PM 1, tidsschema, praktisk info, banskiss, kassler-pris.
- `anmalan.html` – Anmälan: Facebook-länk, tider, avgifter, FAQ.
- `sponsorer.html` – Sponsorer/partners + kontakt för sponsring.

### Möjliga tillägg senare (vid behov)
- `nyheter.html` – löpande uppdateringar/bulletiner.
- `resultat.html` – resultat efter tävlingen.
- `galleri.html` – bilder/film från eventet.
- `404.html` – enkel felsida.

*Beslut:* Banskiss ligger på `tavlingen.html` (ingen separat kart-sida just nu) för att hålla MVP enkel.

## 6. Innehåll och tillgångar (nuläge)

### Inlagt
- Inbjudan och PM 1 (texterna från arrangör, lätt redigerade för webbformat).
- KMK-logotyp i header och som favicon (`assets/images/logo/kmk-logo-256.png`).
- Banskiss: `assets/images/bana/banskiss.jpg` (visas på tävlingssidan, klickbar för större).
- Kasslerbild: `assets/images/kassler.jpg` (visas på tävlingssidan, korrekta proportioner).
- Sponsorer (med lokala logotyper och länkar):
  - Beijer Byggmaterial – https://www.beijerbygg.se/
  - CEC Racing – https://www.cec.se/
- Kontakt/CTA uppdaterade till korrekt mejl och Facebook-grupp.

### Borttaget/ändrat efter beslut
- HH Foto togs bort som sponsor (på begäran).
- Sponsorloggor gjordes mindre för att ta mindre plats.
- Kasslerbild byttes till ny bild med korrekt proportion.
- Eventet ändrades från “vår 2027” till **annandag jul 2026**.

## 7. Filstruktur (nuvarande)
```text
kmk2027/
  index.html
  tavlingen.html
  anmalan.html
  sponsorer.html
  README.md
  PLAN.md
  AGENTS.md
  CONTENT.md
  CONTRIBUTING.md
  assets/
    css/styles.css
    js/main.js
    images/
      logo/kmk-logo.png
      logo/kmk-logo-256.png
      logo/favicon.svg
      og/og-placeholder.svg
      bana/banskiss.jpg
      kassler.jpg
      sponsors/beijerbygg.svg
      sponsors/cec.png
```

## 8. Öppna punkter / att komplettera
- [ ] Exakt vägbeskrivning/adress/pin till Bulyckebanan (och ev. parkering).
- [x] Direktlänk till anmälningstråd (föranmälan) inlagd: https://www.facebook.com/share/p/1DxvAE7WfV/
- [ ] Bekräfta slutligt körupplägg när väder/bana är bestämt.
- [ ] Ev. kontaktperson/telefon (endast om klubben vill publicera).
- [ ] Ev. fler sponsorer/logotyper.
- [x] Föranmälda förare inlagda på anmälningssidan (21 st, sorterade alfabetiskt, 85cc separat) + nyhetsnotis på startsidan.
- [ ] Ev. OG-bild med riktig foto/logga (nu placeholder).
- [ ] Publicera på GitHub Pages (Settings → Pages → Deploy from branch `main` / root).
- [ ] Ev. egen domän + CNAME/DNS.

## 9. Publicering och uppdatering
- **Förhandsgranska lokalt:** `python3 -m http.server 8000` i repo-roten.
- **Uppdatera text:** redigera relevant HTML-sida.
- **Byta sponsor:** lägg fil i `assets/images/sponsors/` och uppdatera sponsorblock i `index.html` + `sponsorer.html`.
- **Byta bild:** ersätt fil i `assets/images/` och behåll rimlig storlek/bredd/höjd-attribut.
- **Efter eventet:** lägg till resultat/bilder (ny sektion eller enkel sida) och uppdatera nyhetskortet på startsidan.

## 10. Status
- [x] Fas 1 (MVP): klarsidor, gemensam layout/CSS, mobilmeny, verkligt innehåll inlagt.
- [x] Grundläggande varumärke: KMK-logga + favicon.
- [x] Tävling-specifikt innehåll: PM/inbjudan, banskiss, kasslerbild.
- [x] Sponsorer: Beijer Byggmaterial + CEC Racing (små på startsidan, stora på sponsorsidan).
- [ ] Publicering live (GitHub Pages) – kvar att aktivera.
- [ ] Efter-event (resultat/galleri) – vid behov.