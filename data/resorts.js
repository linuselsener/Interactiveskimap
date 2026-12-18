/*
 * Skigebiete der Interactive Skimaps.
 * passes: 'magic' = Magic Pass, 'alps' = AlpsPass (unbeschränkt),
 *         'alpsbonus' = AlpsPass-Partner mit 3 Gratis-Skitagen.
 * lat/lon = ungefähre Lage (für die Übersichtskarte images/skigebiete-schweiz.png).
 * Pass-Zugehörigkeit: Stand Saison 2026/27, ohne Gewähr.
 */
const BF = slug => `https://www.bergfex.ch/${slug}/`;
const BF_MAP = slug => `https://www.bergfex.ch/${slug}/panorama/`;
const DAVOS_MAPS = 'https://www.davosklostersmountains.ch/de/mountains/winter/live-info/aktuelle-betriebsinfos?active=maps';

const RESORTS = [
  // --- Wallis ---
  { title: 'Saastal', canton: 'VS', lat: 46.11, lon: 7.93, passes: ['magic'], url: 'https://winter.intermaps.com/saastal', url2: 'https://www.bergfex.ch/sommer/saastal/', logo: 'images/logos/saastal.png' },
  { title: 'Saas-Fee', canton: 'VS', lat: 46.10, lon: 7.92, passes: ['magic'], url: 'https://winter.intermaps.com/saas_fee', url2: BF('saas-fee'), logo: 'images/logos/saas-fee.png' },
  { title: 'Saas Grund - Hohsaas', canton: 'VS', lat: 46.12, lon: 7.96, passes: ['magic'], url: 'https://infosnow.ch/~apgmontagne/?id=206&tab=map-wi&fit=2&lang=de', url2: BF('hohsaas-saas-grund'), logo: 'images/logos/saas-grund-hohsaas.png' },
  { title: 'Zermatt', canton: 'VS', lat: 46.00, lon: 7.73, passes: [], url: 'https://www.matterhornparadise.ch/de/erleben/skifahren/pistenplan', url2: BF('zermatt'), logo: 'images/logos/zermatt.png' },
  { title: '4 Vallées (Verbier, Nendaz, Veysonnaz, Thyon)', canton: 'VS', lat: 46.10, lon: 7.25, passes: ['alpsbonus'], url: 'https://infosnow.ch/~apgmontagne/?lang=en&pid=45&tab=map-wi2-verbier', url2: BF('verbier'), logo: 'images/logos/4-vallees-verbier-nendaz-veysonnaz-thyon.png' },
  { title: 'Belalp', canton: 'VS', lat: 46.38, lon: 7.97, passes: ['magic'], url: 'https://www.infosnow.ch/~apgmontagne/?lang=de&id=54&tab=map-wi', url2: BF('belalp'), logo: 'images/logos/belalp.png' },
  { title: 'Lauchernalp', canton: 'VS', lat: 46.42, lon: 7.78, passes: ['magic'], url: 'https://www.infosnow.ch/~apgmontagne/?lang=de&pid=43&tab=map-wi', url2: BF('lauchernalp'), logo: 'images/logos/lauchernalp.png' },
  { title: 'Aletsch Arena', canton: 'VS', lat: 46.40, lon: 8.05, passes: ['alps'], url: 'https://www.infosnow.ch/~apgmontagne/?lang=de&id=51&tab=map-wi', url2: BF('aletsch-arena'), logo: 'images/logos/aletsch-arena.png' },
  { title: 'Crans-Montana', canton: 'VS', lat: 46.33, lon: 7.48, passes: ['magic'], url: 'https://www.infosnow.ch/~apgmontagne/?id=141&tab=map-wi2&lng=de', url2: BF('crans-montana'), logo: 'images/logos/crans-montana.png' },
  { title: 'Grimentz-Zinal', canton: 'VS', lat: 46.15, lon: 7.59, passes: ['magic'], url: BF_MAP('grimentz-zinal'), url2: BF('grimentz-zinal'), logo: 'images/logos/grimentz-zinal.png' },
  { title: 'St-Luc / Chandolin', canton: 'VS', lat: 46.24, lon: 7.62, passes: ['magic'], url: BF_MAP('funiluc'), url2: BF('funiluc'), logo: 'images/logos/st-luc-chandolin.png' },
  { title: 'Vercorin', canton: 'VS', lat: 46.25, lon: 7.54, passes: ['magic'], url: BF_MAP('vercorin'), url2: BF('vercorin'), logo: 'images/logos/vercorin.png' },
  { title: 'Anzère', canton: 'VS', lat: 46.30, lon: 7.40, passes: ['magic'], url: BF_MAP('anzere'), url2: BF('anzere'), logo: 'images/logos/anzere.png' },
  { title: 'Nax', canton: 'VS', lat: 46.22, lon: 7.44, passes: ['magic'], url: BF_MAP('mont-noble-nax'), url2: BF('mont-noble-nax'), logo: 'images/logos/nax.png' },
  { title: 'Evolène', canton: 'VS', lat: 46.11, lon: 7.50, passes: ['magic'], url: BF_MAP('evolene'), url2: BF('evolene'), logo: 'images/logos/evolene.png' },
  { title: 'Arolla', canton: 'VS', lat: 46.03, lon: 7.48, passes: ['magic'], url: BF_MAP('arolla'), url2: BF('arolla'), logo: 'images/logos/arolla.png' },
  { title: 'Leukerbad', canton: 'VS', lat: 46.39, lon: 7.65, passes: ['magic'], url: BF_MAP('leukerbad'), url2: BF('leukerbad'), logo: 'images/logos/leukerbad.png' },
  { title: 'Grächen', canton: 'VS', lat: 46.19, lon: 7.82, passes: ['magic'], url: BF_MAP('graechen'), url2: BF('graechen'), logo: 'images/logos/graechen.png' },
  { title: 'Moosalp (Bürchen-Törbel)', canton: 'VS', lat: 46.26, lon: 7.82, passes: ['magic'], url: BF_MAP('moosalpregion'), url2: BF('moosalpregion'), logo: 'images/logos/moosalp.png' },
  { title: 'Rosswald', canton: 'VS', lat: 46.31, lon: 8.04, passes: ['magic'], url: BF_MAP('rosswald'), url2: BF('rosswald'), logo: 'images/logos/rosswald.png' },
  { title: 'Bellwald', canton: 'VS', lat: 46.43, lon: 8.16, passes: ['magic'], url: BF_MAP('bellwald'), url2: BF('bellwald'), logo: 'images/logos/bellwald.png' },
  { title: 'Ovronnaz', canton: 'VS', lat: 46.20, lon: 7.17, passes: ['magic'], url: BF_MAP('ovronnaz'), url2: BF('ovronnaz'), logo: 'images/logos/ovronnaz.png' },
  { title: 'Bruson', canton: 'VS', lat: 46.06, lon: 7.23, passes: ['magic'], url: BF_MAP('bruson'), url2: BF('bruson'), logo: 'images/logos/bruson.png' },
  { title: 'Champex-Lac', canton: 'VS', lat: 46.03, lon: 7.11, passes: ['magic'], url: BF_MAP('champex'), url2: BF('champex'), logo: 'images/logos/champex-lac.png' },
  { title: 'La Fouly', canton: 'VS', lat: 45.93, lon: 7.10, passes: ['magic'], url: BF_MAP('la-fouly'), url2: BF('la-fouly'), logo: 'images/logos/la-fouly.png' },
  { title: 'Les Marécottes', canton: 'VS', lat: 46.11, lon: 7.01, passes: ['magic'], url: BF_MAP('les-marecottes'), url2: BF('les-marecottes'), logo: 'images/logos/les-marecottes.png' },
  { title: 'Les Portes du Soleil (Champéry, Morgins)', canton: 'VS', lat: 46.18, lon: 6.85, passes: ['alpsbonus'], url: 'https://winter.intermaps.com/portes_du_soleil', url2: 'https://www.bergfex.at/skiregionen/les-portes-du-soleil/', logo: 'images/logos/les-portes-du-soleil-champery-morgins.png' },

  // --- Waadt / Freiburg ---
  { title: 'Villars-Gryon-Les Diablerets', canton: 'VD', lat: 46.30, lon: 7.08, passes: ['magic'], url: BF_MAP('villars'), url2: BF('villars'), logo: 'images/logos/villars.png' },
  { title: 'Glacier 3000', canton: 'VD', lat: 46.33, lon: 7.21, passes: ['magic'], url: BF_MAP('diablerets'), url2: BF('diablerets'), logo: 'images/logos/glacier-3000.png' },
  { title: 'Leysin - Les Mosses', canton: 'VD', lat: 46.35, lon: 7.01, passes: ['magic'], url: BF_MAP('leysin-mosses-lecherette'), url2: BF('leysin-mosses-lecherette'), logo: 'images/logos/leysin.png' },
  { title: 'Moléson', canton: 'FR', lat: 46.55, lon: 7.02, passes: ['magic'], url: BF_MAP('moleson-la-gruyere'), url2: BF('moleson-la-gruyere'), logo: 'images/logos/moleson.png' },
  { title: 'Les Paccots', canton: 'FR', lat: 46.52, lon: 6.94, passes: ['magic'], url: BF_MAP('les-paccots-chatel-saint-denis'), url2: BF('les-paccots-chatel-saint-denis'), logo: 'images/logos/les-paccots.png' },
  { title: 'Charmey', canton: 'FR', lat: 46.62, lon: 7.16, passes: ['magic'], url: BF_MAP('charmey'), url2: BF('charmey'), logo: 'images/logos/charmey.png' },
  { title: 'La Berra', canton: 'FR', lat: 46.68, lon: 7.18, passes: ['magic'], url: BF_MAP('la-berra'), url2: BF('la-berra'), logo: 'images/logos/la-berra.png' },
  { title: 'Schwarzsee', canton: 'FR', lat: 46.67, lon: 7.29, passes: ['magic'], url: BF_MAP('schwarzsee'), url2: BF('schwarzsee'), logo: 'images/logos/schwarzsee.png' },
  { title: 'Jaun', canton: 'FR', lat: 46.61, lon: 7.28, passes: ['magic'], url: BF_MAP('jaun'), url2: BF('jaun'), logo: 'images/logos/jaun.png' },

  // --- Bern ---
  { title: 'Grindelwald-Wengen', canton: 'BE', lat: 46.59, lon: 7.96, passes: ['alps'], url: 'https://www.jungfrau.ch/maps/winter/grindelwald-wengen/', url2: BF('jungfrau-grindelwald-wengen'), logo: 'images/logos/grindelwald-wengen.png' },
  { title: 'Grindelwald-First', canton: 'BE', lat: 46.66, lon: 8.06, passes: ['alps'], url: 'https://www.jungfrau.ch/maps/winter/grindelwald-first', url2: BF('jungfrau-grindelwald-wengen'), logo: 'images/logos/grindelwald-first.png' },
  { title: 'Mürren-Schilthorn', canton: 'BE', lat: 46.56, lon: 7.88, passes: ['alps'], url: 'https://www.jungfrau.ch/maps/winter/muerren-schilthorn', url2: BF('muerren-schilthorn'), logo: 'images/logos/murren-schilthorn.png' },
  { title: 'Adelboden-Lenk', canton: 'BE', lat: 46.47, lon: 7.53, passes: ['alps'], url: 'https://www.infosnow.ch/~apgmontagne/?id=62&tab=map-wi&', url2: BF('adelboden'), logo: 'images/logos/adelboden-lenk.png' },
  { title: 'Gstaad', canton: 'BE', lat: 46.47, lon: 7.29, passes: ['magic'], url: 'https://winter.intermaps.com/gstaad', url2: BF('gstaad'), logo: 'images/logos/gstaad.png' },
  { title: 'Meiringen-Hasliberg', canton: 'BE', lat: 46.75, lon: 8.20, passes: ['magic'], url: BF_MAP('meiringen-hasliberg'), url2: BF('meiringen-hasliberg'), logo: 'images/logos/meiringen-hasliberg.png' },

  // --- Zentralschweiz ---
  { title: 'Engelberg-Titlis', canton: 'OW', lat: 46.80, lon: 8.42, passes: ['alps'], url: BF_MAP('engelberg'), url2: BF('engelberg'), logo: 'images/logos/engelberg-titlis.png' },
  { title: 'Melchsee-Frutt', canton: 'OW', lat: 46.77, lon: 8.27, passes: ['magic'], url: BF_MAP('melchsee-frutt'), url2: BF('melchsee-frutt'), logo: 'images/logos/melchsee-frutt.png' },
  { title: 'Sörenberg', canton: 'LU', lat: 46.82, lon: 8.03, passes: ['magic'], url: BF_MAP('soerenberg'), url2: BF('soerenberg'), logo: 'images/logos/soerenberg.png' },
  { title: 'Andermatt-Sedrun-Disentis', canton: 'UR', lat: 46.65, lon: 8.65, passes: [], url: 'https://live.andermatt-sedrun-disentis.ch/', url2: BF('andermatt-oberalp-sedrun'), logo: 'images/logos/andermatt-sedrun-disentis.png' },
  { title: 'Stoos', canton: 'SZ', lat: 46.98, lon: 8.66, passes: [], url: BF_MAP('stoos'), url2: BF('stoos'), logo: 'images/logos/stoos.png' },
  { title: 'Hoch-Ybrig', canton: 'SZ', lat: 47.03, lon: 8.80, passes: [], url: BF_MAP('ybrig'), url2: BF('ybrig'), logo: 'images/logos/hoch-ybrig.png' },
  { title: 'Sattel-Hochstuckli', canton: 'SZ', lat: 47.08, lon: 8.64, passes: ['magic'], url: BF_MAP('sattel-hochstuckli'), url2: BF('sattel-hochstuckli'), logo: 'images/logos/sattel-hochstuckli.png' },

  // --- Ostschweiz ---
  { title: 'Flumserberg', canton: 'SG', lat: 47.09, lon: 9.28, passes: [], url: BF_MAP('flumserberg'), url2: BF('flumserberg'), logo: 'images/logos/flumserberg.png' },
  { title: 'Pizol', canton: 'SG', lat: 46.98, lon: 9.44, passes: [], url: BF_MAP('pizol'), url2: BF('pizol'), logo: 'images/logos/pizol.png' },
  { title: 'Toggenburg (Wildhaus - Unterwasser)', canton: 'SG', lat: 47.19, lon: 9.32, passes: [], url: BF_MAP('toggenburg'), url2: BF('toggenburg'), logo: 'images/logos/toggenburg.png' },
  { title: 'Elm', canton: 'GL', lat: 46.91, lon: 9.17, passes: [], url: BF_MAP('elm'), url2: BF('elm'), logo: 'images/logos/elm.png' },
  { title: 'Braunwald', canton: 'GL', lat: 46.94, lon: 8.99, passes: [], url: BF_MAP('braunwald'), url2: BF('braunwald'), logo: 'images/logos/braunwald.png' },

  // --- Graubünden ---
  { title: 'Flims Laax Falera', canton: 'GR', lat: 46.84, lon: 9.23, passes: ['alpsbonus'], url: 'https://www.laax.com/map', url2: BF('laax'), logo: 'images/logos/flims-laax-falera.png' },
  { title: 'Arosa Lenzerheide', canton: 'GR', lat: 46.75, lon: 9.60, passes: ['alpsbonus'], url: 'https://winter.intermaps.com/arosa_lenzerheide', url2: BF('arosa-lenzerheide'), logo: 'images/logos/arosa-lenzerheide.png' },
  { title: 'Davos Klosters Parsenn', canton: 'GR', lat: 46.83, lon: 9.81, passes: ['alpsbonus'], url: DAVOS_MAPS, url2: BF('davos-parsenn'), logo: 'images/logos/davos-klosters-parsenn.png' },
  { title: 'Davos Pischa', canton: 'GR', lat: 46.81, lon: 9.89, passes: ['alpsbonus'], url: DAVOS_MAPS, url2: BF('davos-pischa'), logo: 'images/logos/davos-pischa.png' },
  { title: 'Davos Rinerhorn', canton: 'GR', lat: 46.74, lon: 9.83, passes: ['alpsbonus'], url: DAVOS_MAPS, url2: BF('rinerhorn'), logo: 'images/logos/davos-rinerhorn.png' },
  { title: 'Davos Jakobshorn', canton: 'GR', lat: 46.77, lon: 9.85, passes: ['alpsbonus'], url: DAVOS_MAPS, url2: BF('davos-jakobshorn'), logo: 'images/logos/davos-jakobshorn.png' },
  { title: 'Klosters Madrisa', canton: 'GR', lat: 46.89, lon: 9.89, passes: ['alpsbonus'], url: DAVOS_MAPS, url2: BF('klosters-madrisa'), logo: 'images/logos/klosters-madrisa.png' },
  { title: 'Scuol Motta Naluns', canton: 'GR', lat: 46.79, lon: 10.29, passes: ['alpsbonus'], url: 'https://www.infosnow.ch/~apgmontagne/?id=178&tab=map-wi', url2: BF('scuol'), logo: 'images/logos/scuol-motta-naluns.png' },
  { title: 'Silvretta Arena Samnaun / Ischgl', canton: 'GR', lat: 46.95, lon: 10.36, passes: [], url: 'https://winter.intermaps.com/samnaun', url2: BF('samnaun'), logo: 'images/logos/silvretta-arena-samnaun-ischgl.png' },
  { title: 'Corviglia / St. Moritz', canton: 'GR', lat: 46.51, lon: 9.82, passes: [], url: 'https://infosnow.ch/~apgmontagne/?id=41&tab=map-wi', url2: BF('st-moritz-corviglia'), logo: 'images/logos/corviglia-st-moritz.png' },
  { title: 'Corvatsch - Furtschellas', canton: 'GR', lat: 46.43, lon: 9.80, passes: [], url: 'https://www.infosnow.ch/~apgmontagne/?id=42&tab=map-wi&lang=de', url2: BF('corvatsch-furtschellas'), logo: 'images/logos/corvatsch-furtschellas.png' },
  { title: 'Diavolezza - Lagalb', canton: 'GR', lat: 46.41, lon: 9.97, passes: [], url: BF_MAP('diavolezza'), url2: BF('diavolezza'), logo: 'images/logos/diavolezza.png' },
  { title: 'Savognin', canton: 'GR', lat: 46.58, lon: 9.60, passes: [], url: BF_MAP('savognin'), url2: BF('savognin'), logo: 'images/logos/savognin.png' },
  { title: 'Obersaxen Mundaun Val Lumnezia', canton: 'GR', lat: 46.74, lon: 9.10, passes: [], url: BF_MAP('pizmundaun'), url2: BF('pizmundaun'), logo: 'images/logos/obersaxen.png' },
  { title: 'Brigels - Waltensburg - Andiast', canton: 'GR', lat: 46.77, lon: 9.06, passes: [], url: BF_MAP('brigels'), url2: BF('brigels'), logo: 'images/logos/brigels.png' },
  { title: 'Splügen / Rheinwald', canton: 'GR', lat: 46.55, lon: 9.32, passes: [], url: BF_MAP('spluegen-rheinwald'), url2: BF('spluegen-rheinwald'), logo: 'images/logos/spluegen.png' },

  // --- Tessin ---
  { title: 'Airolo', canton: 'TI', lat: 46.53, lon: 8.61, passes: [], url: BF_MAP('airolo'), url2: BF('airolo'), logo: 'images/logos/airolo.png' },
];

if (typeof module !== 'undefined') module.exports = RESORTS;
