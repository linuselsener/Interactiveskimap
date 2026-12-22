/*
 * Skigebiete der Interactive Skimaps.
 * passes: 'magic' = Magic Pass, 'alps' = AlpsPass (unbeschränkt),
 *         'alpsbonus' = AlpsPass-Partner mit 3 Gratis-Skitagen.
 * lat/lon = ungefähre Lage (für die Übersichtskarte images/skigebiete-schweiz.png).
 * Pass-Zugehörigkeit: Stand Saison 2026/27, ohne Gewähr.
 */
const BF = slug => `https://www.bergfex.ch/${slug}/`;
/* Interaktive Karten (geprüft am 22.12.2026). BF_MAP gibt es nicht mehr: Das ist nur ein Panoramabild. */
const INFOSNOW = id => `https://www.infosnow.ch/~apgmontagne/?lang=de&id=${id}&tab=map-wi`;
const INTERMAPS = slug => `https://winter.intermaps.com/${slug}`;
const SISMAP = path => `https://www.siscontrol.ch/${path}/2`;
/* Ohne eigene Karte des Gebiets: OpenSkiMap (Lifte und Pisten, aber kein Live-Betrieb). */
const OSKI = (zoom, lat, lon) => `https://openskimap.org/#${zoom}/${lat}/${lon}`;

const RESORTS = [
  // --- Wallis ---
  { title: 'Saastal', canton: 'VS', lat: 46.11, lon: 7.93, passes: ['magic'], url: 'https://winter.intermaps.com/saastal', url2: 'https://www.bergfex.ch/sommer/saastal/', logo: 'images/logos/saastal.png' },
  { title: 'Saas-Fee', canton: 'VS', lat: 46.10, lon: 7.92, passes: ['magic'], url: 'https://winter.intermaps.com/saas_fee', url2: BF('saas-fee'), logo: 'images/logos/saas-fee.png' },
  { title: 'Saas Grund - Hohsaas', canton: 'VS', lat: 46.12, lon: 7.96, passes: ['magic'], url: 'https://infosnow.ch/~apgmontagne/?id=206&tab=map-wi&fit=2&lang=de', url2: BF('hohsaas-saas-grund'), logo: 'images/logos/saas-grund-hohsaas.png' },
  { title: 'Zermatt', canton: 'VS', lat: 46.00, lon: 7.73, passes: [], url: INFOSNOW(174), url2: BF('zermatt'), logo: 'images/logos/zermatt.png' },
  { title: '4 Vallées (Verbier, Nendaz, Veysonnaz, Thyon)', canton: 'VS', lat: 46.10, lon: 7.25, passes: ['alpsbonus'], url: INFOSNOW(45), url2: BF('verbier'), logo: 'images/logos/4-vallees-verbier-nendaz-veysonnaz-thyon.png' },
  { title: 'Belalp', canton: 'VS', lat: 46.38, lon: 7.97, passes: ['magic'], url: 'https://www.infosnow.ch/~apgmontagne/?lang=de&id=54&tab=map-wi', url2: BF('belalp'), logo: 'images/logos/belalp.png' },
  { title: 'Lauchernalp', canton: 'VS', lat: 46.42, lon: 7.78, passes: ['magic'], url: 'https://www.infosnow.ch/~apgmontagne/?lang=de&pid=43&tab=map-wi', url2: BF('lauchernalp'), logo: 'images/logos/lauchernalp.png' },
  { title: 'Aletsch Arena', canton: 'VS', lat: 46.40, lon: 8.05, passes: ['alps'], url: 'https://www.infosnow.ch/~apgmontagne/?lang=de&id=51&tab=map-wi', url2: BF('aletsch-arena'), logo: 'images/logos/aletsch-arena.png' },
  { title: 'Crans-Montana', canton: 'VS', lat: 46.33, lon: 7.48, passes: ['magic'], url: 'https://www.infosnow.ch/~apgmontagne/?id=141&tab=map-wi2&lng=de', url2: BF('crans-montana'), logo: 'images/logos/crans-montana.png' },
  { title: 'Grimentz-Zinal', canton: 'VS', lat: 46.15, lon: 7.59, passes: ['magic'], url: INFOSNOW(169), url2: BF('grimentz-zinal'), logo: 'images/logos/grimentz-zinal.png' },
  { title: 'St-Luc / Chandolin', canton: 'VS', lat: 46.24, lon: 7.62, passes: ['magic'], url: INFOSNOW(176), url2: BF('funiluc'), logo: 'images/logos/st-luc-chandolin.png' },
  { title: 'Vercorin', canton: 'VS', lat: 46.25, lon: 7.54, passes: ['magic'], url: INFOSNOW(169), url2: BF('vercorin'), logo: 'images/logos/vercorin.png' },
  { title: 'Anzère', canton: 'VS', lat: 46.30, lon: 7.40, passes: ['magic'], url: INFOSNOW(212), url2: BF('anzere'), logo: 'images/logos/anzere.png' },
  { title: 'Nax', canton: 'VS', lat: 46.22, lon: 7.44, passes: ['magic'], url: OSKI(13, 46.215, 7.475), url2: BF('mont-noble-nax'), logo: 'images/logos/nax.png' },
  { title: 'Evolène', canton: 'VS', lat: 46.11, lon: 7.50, passes: ['magic'], url: INFOSNOW(63), url2: BF('evolene'), logo: 'images/logos/evolene.png' },
  { title: 'Arolla', canton: 'VS', lat: 46.03, lon: 7.48, passes: ['magic'], url: INFOSNOW(63), url2: BF('arolla'), logo: 'images/logos/arolla.png' },
  { title: 'Leukerbad', canton: 'VS', lat: 46.39, lon: 7.65, passes: ['magic'], url: INFOSNOW(48), url2: BF('leukerbad'), logo: 'images/logos/leukerbad.png' },
  { title: 'Grächen', canton: 'VS', lat: 46.19, lon: 7.82, passes: ['magic'], url: INTERMAPS('graechen'), url2: BF('graechen'), logo: 'images/logos/graechen.png' },
  { title: 'Moosalp (Bürchen-Törbel)', canton: 'VS', lat: 46.26, lon: 7.82, passes: ['magic'], url: INFOSNOW(268), url2: BF('moosalpregion'), logo: 'images/logos/moosalp.png' },
  { title: 'Rosswald', canton: 'VS', lat: 46.31, lon: 8.04, passes: ['magic'], url: INFOSNOW(224), url2: BF('rosswald'), logo: 'images/logos/rosswald.png' },
  { title: 'Bellwald', canton: 'VS', lat: 46.43, lon: 8.16, passes: ['magic'], url: INFOSNOW(184), url2: BF('bellwald'), logo: 'images/logos/bellwald.png' },
  { title: 'Ovronnaz', canton: 'VS', lat: 46.20, lon: 7.17, passes: ['magic'], url: INFOSNOW(180), url2: BF('ovronnaz'), logo: 'images/logos/ovronnaz.png' },
  { title: 'Bruson', canton: 'VS', lat: 46.06, lon: 7.23, passes: ['magic'], url: INFOSNOW(45), url2: BF('bruson'), logo: 'images/logos/bruson.png' },
  { title: 'Champex-Lac', canton: 'VS', lat: 46.03, lon: 7.11, passes: ['magic'], url: INFOSNOW(83), url2: BF('champex'), logo: 'images/logos/champex-lac.png' },
  { title: 'La Fouly', canton: 'VS', lat: 45.93, lon: 7.10, passes: ['magic'], url: INFOSNOW(83), url2: BF('la-fouly'), logo: 'images/logos/la-fouly.png' },
  { title: 'Les Marécottes', canton: 'VS', lat: 46.11, lon: 7.01, passes: ['magic'], url: OSKI(13, 46.12, 6.993), url2: BF('les-marecottes'), logo: 'images/logos/les-marecottes.png' },
  { title: 'Les Portes du Soleil (Champéry, Morgins)', canton: 'VS', lat: 46.18, lon: 6.85, passes: ['alpsbonus'], url: 'https://winter.intermaps.com/portes_du_soleil', url2: 'https://www.bergfex.at/skiregionen/les-portes-du-soleil/', logo: 'images/logos/les-portes-du-soleil-champery-morgins.png' },

  // --- Waadt / Freiburg ---
  { title: 'Villars-Gryon-Les Diablerets', canton: 'VD', lat: 46.30, lon: 7.08, passes: ['magic'], url: INFOSNOW(60), url2: BF('villars'), logo: 'images/logos/villars.png' },
  { title: 'Glacier 3000', canton: 'VD', lat: 46.33, lon: 7.21, passes: ['magic'], url: INFOSNOW(104), url2: BF('diablerets'), logo: 'images/logos/glacier-3000.png' },
  { title: 'Leysin - Les Mosses', canton: 'VD', lat: 46.35, lon: 7.01, passes: ['magic'], url: INFOSNOW(32), url2: BF('leysin-mosses-lecherette'), logo: 'images/logos/leysin.png' },
  { title: 'Moléson', canton: 'FR', lat: 46.55, lon: 7.02, passes: ['magic'], url: INFOSNOW(244), url2: BF('moleson-la-gruyere'), logo: 'images/logos/moleson.png' },
  { title: 'Les Paccots', canton: 'FR', lat: 46.52, lon: 6.94, passes: ['magic'], url: OSKI(13, 46.514, 6.949), url2: BF('les-paccots-chatel-saint-denis'), logo: 'images/logos/les-paccots.png' },
  { title: 'Charmey', canton: 'FR', lat: 46.62, lon: 7.16, passes: ['magic'], url: INFOSNOW(247), url2: BF('charmey'), logo: 'images/logos/charmey.png' },
  { title: 'La Berra', canton: 'FR', lat: 46.68, lon: 7.18, passes: ['magic'], url: INFOSNOW(213), url2: BF('la-berra'), logo: 'images/logos/la-berra.png' },
  { title: 'Schwarzsee', canton: 'FR', lat: 46.67, lon: 7.29, passes: ['magic'], url: OSKI(13, 46.661, 7.297), url2: BF('schwarzsee'), logo: 'images/logos/schwarzsee.png' },
  { title: 'Jaun', canton: 'FR', lat: 46.61, lon: 7.28, passes: ['magic'], url: OSKI(13, 46.602, 7.287), url2: BF('jaun'), logo: 'images/logos/jaun.png' },

  // --- Bern ---
  { title: 'Grindelwald-Wengen', canton: 'BE', lat: 46.59, lon: 7.96, passes: ['alps'], url: 'https://maps.jungfrau.ch/winter/grindelwald-wengen/', url2: BF('jungfrau-grindelwald-wengen'), logo: 'images/logos/grindelwald-wengen.png' },
  { title: 'Grindelwald-First', canton: 'BE', lat: 46.66, lon: 8.06, passes: ['alps'], url: 'https://maps.jungfrau.ch/winter/grindelwald-first', url2: BF('jungfrau-grindelwald-wengen'), logo: 'images/logos/grindelwald-first.png' },
  { title: 'Mürren-Schilthorn', canton: 'BE', lat: 46.56, lon: 7.88, passes: ['alps'], url: 'https://maps.jungfrau.ch/winter/muerren-schilthorn', url2: BF('muerren-schilthorn'), logo: 'images/logos/murren-schilthorn.png' },
  { title: 'Adelboden-Lenk', canton: 'BE', lat: 46.47, lon: 7.53, passes: ['alps'], url: 'https://www.infosnow.ch/~apgmontagne/?id=62&tab=map-wi&', url2: BF('adelboden'), logo: 'images/logos/adelboden-lenk.png' },
  { title: 'Gstaad', canton: 'BE', lat: 46.47, lon: 7.29, passes: ['magic'], url: 'https://winter.intermaps.com/gstaad', url2: BF('gstaad'), logo: 'images/logos/gstaad.png' },
  { title: 'Meiringen-Hasliberg', canton: 'BE', lat: 46.75, lon: 8.20, passes: ['magic'], url: SISMAP('m007/sismap/meiringen'), url2: BF('meiringen-hasliberg'), logo: 'images/logos/meiringen-hasliberg.png' },

  // --- Zentralschweiz ---
  { title: 'Engelberg-Titlis', canton: 'OW', lat: 46.80, lon: 8.42, passes: ['alps'], url: INTERMAPS('engelberg'), url2: BF('engelberg'), logo: 'images/logos/engelberg-titlis.png' },
  { title: 'Melchsee-Frutt', canton: 'OW', lat: 46.77, lon: 8.27, passes: ['magic'], url: INFOSNOW(117), url2: BF('melchsee-frutt'), logo: 'images/logos/melchsee-frutt.png' },
  { title: 'Sörenberg', canton: 'LU', lat: 46.82, lon: 8.03, passes: ['magic'], url: SISMAP('s088/sismap/soerenberg'), url2: BF('soerenberg'), logo: 'images/logos/soerenberg.png' },
  { title: 'Andermatt-Sedrun-Disentis', canton: 'UR', lat: 46.65, lon: 8.65, passes: [], url: SISMAP('a005/sismap/andermatt'), url2: BF('andermatt-oberalp-sedrun'), logo: 'images/logos/andermatt-sedrun-disentis.png' },
  { title: 'Stoos', canton: 'SZ', lat: 46.98, lon: 8.66, passes: [], url: SISMAP('s051/sismap/stoos'), url2: BF('stoos'), logo: 'images/logos/stoos.png' },
  { title: 'Hoch-Ybrig', canton: 'SZ', lat: 47.03, lon: 8.80, passes: [], url: INTERMAPS('hoch_ybrig'), url2: BF('ybrig'), logo: 'images/logos/hoch-ybrig.png' },
  { title: 'Sattel-Hochstuckli', canton: 'SZ', lat: 47.08, lon: 8.64, passes: ['magic'], url: SISMAP('s042/sismap/sattel'), url2: BF('sattel-hochstuckli'), logo: 'images/logos/sattel-hochstuckli.png' },

  // --- Ostschweiz ---
  { title: 'Flumserberg', canton: 'SG', lat: 47.09, lon: 9.28, passes: [], url: INFOSNOW(37), url2: BF('flumserberg'), logo: 'images/logos/flumserberg.png' },
  { title: 'Pizol', canton: 'SG', lat: 46.98, lon: 9.44, passes: [], url: INFOSNOW(47), url2: BF('pizol'), logo: 'images/logos/pizol.png' },
  { title: 'Toggenburg (Wildhaus - Unterwasser)', canton: 'SG', lat: 47.19, lon: 9.32, passes: [], url: INFOSNOW(154), url2: BF('toggenburg'), logo: 'images/logos/toggenburg.png' },
  { title: 'Elm', canton: 'GL', lat: 46.91, lon: 9.17, passes: [], url: OSKI(13, 46.923, 9.146), url2: BF('elm'), logo: 'images/logos/elm.png' },
  { title: 'Braunwald', canton: 'GL', lat: 46.94, lon: 8.99, passes: [], url: INTERMAPS('braunwald'), url2: BF('braunwald'), logo: 'images/logos/braunwald.png' },

  // --- Graubünden ---
  { title: 'Flims Laax Falera', canton: 'GR', lat: 46.84, lon: 9.23, passes: ['alpsbonus'], url: 'https://www.laax.com/map', url2: BF('laax'), logo: 'images/logos/flims-laax-falera.png' },
  { title: 'Arosa Lenzerheide', canton: 'GR', lat: 46.75, lon: 9.60, passes: ['alpsbonus'], url: 'https://winter.intermaps.com/arosa_lenzerheide', url2: BF('arosa-lenzerheide'), logo: 'images/logos/arosa-lenzerheide.png' },
  { title: 'Davos Klosters Parsenn', canton: 'GR', lat: 46.83, lon: 9.81, passes: ['alpsbonus'], url: SISMAP('d001/sismap/davos-nord'), url2: BF('davos-parsenn'), logo: 'images/logos/davos-klosters-parsenn.png' },
  { title: 'Davos Pischa', canton: 'GR', lat: 46.81, lon: 9.89, passes: ['alpsbonus'], url: SISMAP('d001/sismap/davos-sued'), url2: BF('davos-pischa'), logo: 'images/logos/davos-pischa.png' },
  { title: 'Davos Rinerhorn', canton: 'GR', lat: 46.74, lon: 9.83, passes: ['alpsbonus'], url: SISMAP('d001/sismap/davos-sued'), url2: BF('rinerhorn'), logo: 'images/logos/davos-rinerhorn.png' },
  { title: 'Davos Jakobshorn', canton: 'GR', lat: 46.77, lon: 9.85, passes: ['alpsbonus'], url: SISMAP('d001/sismap/davos-sued'), url2: BF('davos-jakobshorn'), logo: 'images/logos/davos-jakobshorn.png' },
  { title: 'Klosters Madrisa', canton: 'GR', lat: 46.89, lon: 9.89, passes: ['alpsbonus'], url: SISMAP('d001/sismap/davos-nord'), url2: BF('klosters-madrisa'), logo: 'images/logos/klosters-madrisa.png' },
  { title: 'Scuol Motta Naluns', canton: 'GR', lat: 46.79, lon: 10.29, passes: ['alpsbonus'], url: 'https://www.infosnow.ch/~apgmontagne/?id=178&tab=map-wi', url2: BF('scuol'), logo: 'images/logos/scuol-motta-naluns.png' },
  { title: 'Silvretta Arena Samnaun / Ischgl', canton: 'GR', lat: 46.95, lon: 10.36, passes: [], url: 'https://winter.intermaps.com/samnaun', url2: BF('samnaun'), logo: 'images/logos/silvretta-arena-samnaun-ischgl.png' },
  { title: 'Corviglia / St. Moritz', canton: 'GR', lat: 46.51, lon: 9.82, passes: [], url: 'https://infosnow.ch/~apgmontagne/?id=41&tab=map-wi', url2: BF('st-moritz-corviglia'), logo: 'images/logos/corviglia-st-moritz.png' },
  { title: 'Corvatsch - Furtschellas', canton: 'GR', lat: 46.43, lon: 9.80, passes: [], url: 'https://www.infosnow.ch/~apgmontagne/?id=42&tab=map-wi&lang=de', url2: BF('corvatsch-furtschellas'), logo: 'images/logos/corvatsch-furtschellas.png' },
  { title: 'Diavolezza - Lagalb', canton: 'GR', lat: 46.41, lon: 9.97, passes: [], url: INFOSNOW(38), url2: BF('diavolezza'), logo: 'images/logos/diavolezza.png' },
  { title: 'Savognin', canton: 'GR', lat: 46.58, lon: 9.60, passes: [], url: INTERMAPS('savognin_bivio_albula?show=all'), url2: BF('savognin'), logo: 'images/logos/savognin.png' },
  { title: 'Obersaxen Mundaun Val Lumnezia', canton: 'GR', lat: 46.74, lon: 9.10, passes: [], url: INFOSNOW(53), url2: BF('pizmundaun'), logo: 'images/logos/obersaxen.png' },
  { title: 'Brigels - Waltensburg - Andiast', canton: 'GR', lat: 46.77, lon: 9.06, passes: [], url: OSKI(12.5, 46.791, 9.076), url2: BF('brigels'), logo: 'images/logos/brigels.png' },
  { title: 'Splügen / Rheinwald', canton: 'GR', lat: 46.55, lon: 9.32, passes: [], url: OSKI(12.5, 46.528, 9.32), url2: BF('spluegen-rheinwald'), logo: 'images/logos/spluegen.png' },

  // --- Tessin ---
  { title: 'Airolo', canton: 'TI', lat: 46.53, lon: 8.61, passes: [], url: SISMAP('a001/sismap/airolo'), url2: BF('airolo'), logo: 'images/logos/airolo.png' },
];

if (typeof module !== 'undefined') module.exports = RESORTS;
