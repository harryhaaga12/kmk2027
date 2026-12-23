# CONTRIBUTING.md – så gör du ändringar

Tack för att du hjälper till med KMK Enduro 2027-sajten. Det här är en liten statisk webbplats, så håll ändringar enkla och tydliga.

## Grundregler

- Gör små, fokuserade ändringar.
- Ändra inte design/struktur i onödan.
- Behåll svenska texter och `lang="sv"`.
- Lägg inte in hemligheter eller privata personuppgifter som inte ska publiceras.
- Om en uppgift är oklar (datum, avgift, kontakt), använd `TBD`/`Bekräftas snart` istället för att gissa.

## Lokal förhandsgranskning

Kör en lokal server från repo-roten:

```sh
python3 -m http.server 8000
```

Öppna sedan `http://localhost:8000`.

## Vanliga uppgifter

### Uppdatera tävlingsinfo
- Redigera rätt HTML-sida (`index.html`, `tavlingen.html`, `anmalan.html`, `sponsorer.html`).
- Håll samma ton och struktur som befintliga sektioner.

### Lägg till dokument (PM/resultat)
- Lägg filer i `assets/docs/` (gärna i undermapp).
- Länka med relativa sökvägar.
- Använd tydliga filnamn, t.ex. `pm-1-2027.pdf`.

### Lägg till bilder/logotyper
- Lägg filer i lämplig mapp under `assets/images/`.
- Optimera bilder (rimlig filstorlek).
- Ange `alt`-text för meningsbärande bilder.
- Ange `width` och `height` när det är möjligt.

### Ändra styling
- Utgå från variablerna i `assets/css/styles.css`.
- Testa på mobilbredd och desktopbredd.
- Kontrollera att fokusmarkeringar och kontrast fortfarande är bra.

## Checklista innan commit

- [ ] Sidan fungerar lokalt
- [ ] Länkar i menyn/footer fungerar
- [ ] Inga brutna bild-/dokumentlänkar
- [ ] Mobilmenyn fungerar
- [ ] Texten är korrekt och på svenska
- [ ] Inga tillfälliga/felaktiga filer inkluderade

## Commit-meddelanden

Föredra tydliga meddelanden:

- `Uppdatera datum och plats för tävlingen`
- `Publicera PM 1`
- `Lägg till sponsorlogotyper`
