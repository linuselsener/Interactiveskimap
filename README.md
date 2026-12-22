# Interactiveskimap

Übersicht über interaktive Pistenpläne der grossen Schweizer Skigebiete, inkl. Magic Pass und AlpsPass.

- Daten: `data/resorts.js` (Titel, Kanton, Koordinaten, Pässe, Links, Logo)
- Übersichtskarte: `images/skigebiete-schweiz.png`, neu erzeugen mit
  `npm i swiss-maps topojson-client playwright && node tools/build-overview-map.js`
- «Skimap» führt immer zu einer interaktiven Karte: infosnow, Intermaps, SisControl oder die eigene Karte des Gebiets.
  Nur für Nax, Les Marécottes, Les Paccots, Schwarzsee, Jaun, Elm, Brigels und Splügen wurde keine gefunden,
  dort OpenSkiMap (Lifte und Pisten, ohne Live-Betrieb).
