# AGENTS.md – riktlinjer för arbete i detta repo

Detta repo innehåller en enkel statisk webbplats för Annandagsenduron 2026. Målet är en tydlig, mobilvänlig och lättuppdaterad sida utan byggsteg.

## Projektöversikt

- **Typ:** Statisk webbplats (ingen bundler, ingen backend)
- **Teknik:** HTML, CSS, lite vanilla JS
- **Språk på sajten:** Svenska (`lang="sv"`)
- **Målgrupp:** Förare, funktionärer, publik, sponsorer
- **Hosting:** GitHub Pages (eller annan statisk host)

## Viktiga filer

- `index.html` – startsida
- `tavlingen.html` – tävlingsinformation/PM/kontakt
- `anmalan.html` – anmälan och startlista
- `sponsorer.html` – sponsorer/partners
- `assets/css/styles.css` – gemensam design/CSS-variabler
- `assets/js/main.js` – små förbättringar (t.ex. mobilmeny)
- `PLAN.md` – övergripande plan och innehållschecklista
- `CONTENT.md` – innehåll som måste bekräftas av klubben
- `CONTRIBUTING.md` – hur man gör ändringar säkert

## Arbetsprinciper (viktigt)

- **Håll det enkelt.** Ingen onödig komplexitet, inga ramverk utan tydlig anledning.
- **Statisk först.** Sidan ska fungera som rena filer (HTML/CSS/JS).
- **Mobil först.** Testa alltid att layouten fungerar på små skärmar.
- **Progressive enhancement.** Grundinnehåll ska fungera även utan JS.
- **Tillgänglighet är inte valfritt.** Semantisk HTML, bra kontrast, tangentbordsstöd, synliga fokusmarkeringar.
- **Inga hemligheter.** Lägg aldrig in API-nycklar, lösenord eller privata uppgifter i repo:t.
- **Var försiktig med personlig data.** Publicera bara kontaktuppgifter som klubben godkänt för webben.
- **Rör inte okänt innehåll slarvigt.** Om något ser ut att vara klubbspecifikt material, behåll det och fråga vid osäkerhet.

## Kod- och innehållskonventioner

### HTML
- Använd semantiska element (`header`, `nav`, `main`, `section`, `footer`).
- En tydlig `h1` per sida; rubriknivåer i ordning.
- Uppdatera `<title>` och meta description per sida.
- Behåll `lang="sv"` och svenska texter.
- Använd relativa länkar (så att sajten funkar både lokalt och på GitHub Pages).

### CSS
- Lägg gemensamma stilar i `assets/css/styles.css`.
- Återanvänd befintliga CSS-variabler i `:root` innan nya färger/avstånd införs.
- Följ befintligt namnmönster (enkla, beskrivande klassnamn).
- Undvik stora beroenden; inga CSS-ramverk.

### JS
- JS ska vara litet och tydligt (vanilla JS).
- Ingen JS krävs för att läsa viktig information.
- Lägg till JS-filer bara när det behövs och länka dem bara på sidor som använder dem.

### Innehåll
- Skriv kort, tydligt och praktiskt (svenska).
- Markera osäker info tydligt som `TBD`/`Bekräftas snart` tills den är bekräftad.
- Använd konsekventa datumformat och kontrollera stavning av namn/platser.

## När du gör ändringar

1. Läs relevanta filer först (sidan + `assets/css/styles.css` + ev. `assets/js/main.js`).
2. Gör minsta möjliga ändring som löser uppgiften.
3. Kontrollera att navigation/länkar fungerar mellan sidorna.
4. Kontrollera mobilvy (smal skärm) och desktop.
5. Uppdatera `README.md`/`CONTENT.md` om arbetsflödet eller innehållsbehoven ändras.

## Manuell test-checklista

- [ ] Sidorna öppnas lokalt utan fel
- [ ] Alla navigationslänkar fungerar
- [ ] Mobilmenyn öppnas/stängs (klick, Escape, klick utanför)
- [ ] Inget viktigt innehåll är dolt på mobil
- [ ] Inga brutna bildlänkar
- [ ] Kontaktuppgifter och datum är korrekt/eller tydligt markerade som TBD

## Föreslagen commit-stil

Använd korta, tydliga meddelanden, t.ex.:

- `Lägg till startsida för Annandagsenduron 2026`
- `Uppdatera anmälningsinfo och datum`
- `Lägg till sponsorlogotyper`
