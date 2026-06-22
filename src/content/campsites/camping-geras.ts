import type { CampsiteConfig } from "../types";

/**
 * Camping Edlersee Geras — honest config aus raw/digest (caged build).
 * Quelle: https://www.camping-geras.at/ · Betreiber Manfred Toifl & Ernst Mischling (seit 1. Mai 2023).
 */
const IMG = "/campsites/camping-geras";

const campingGeras: CampsiteConfig = {
  name: "Camping Edlersee Geras",
  shortName: "Edlersee",
  slug: "camping-geras",
  ort: "Geras",
  region: "Waldviertel",
  brandKind: "Camping am Edlersee",
  see: "Edlersee",
  regionLong: "Waldviertel · Niederösterreich · Österreich",

  heroVariant: "center",

  claim: "Dein Stück Ruhe direkt am Edlersee",
  claimEmphasis: "am Edlersee",
  emailDetail: "euer direkter Durchgang zum Waldbad am Edlersee",
  intro:
    "Etwas außerhalb von Geras, zwischen Naturpark und Waldbad, liegt unser Platz direkt am Edlersee — auf saftig grüner Wiese, mit großen Einheiten und kurzen Wegen ans Wasser.",

  statement: {
    text: "Hier arbeiten wir dort, wo andere Urlaub machen — und genau das spürst du.",
    emphasis: "wo andere Urlaub machen",
  },

  pillars: [
    {
      title: "Direkt am Edlersee",
      text: "Auf saftig grüner Wiese liegt der Platz unmittelbar am Edlersee — das Wasser immer in Sichtweite.",
      image: { src: `${IMG}/pillar-see.webp`, alt: "Stell- und Zeltplätze am Edlersee bei Camping Edlersee Geras" },
    },
    {
      title: "Platz für große Einheiten",
      text: "Wir haben weniger, dafür größere Plätze geschaffen — viel Raum für Wohnwagen, Wohnmobil und Zelt.",
      image: { src: `${IMG}/pillar-stellplatz.webp`, alt: "Großzügiger Stellplatz mit Mobilheim und Wohnwagen" },
    },
    {
      title: "Persönlich geführt",
      text: "Manfred und Ernst führen den Platz seit Mai 2023 selbst — hier wird man noch persönlich begrüßt.",
      image: { src: `${IMG}/pillar-rezeption.webp`, alt: "Hauptgebäude mit Verwaltung von Camping Edlersee Geras" },
    },
  ],

  usps: ["Direkt am Edlersee", "Stellplätze mit Strom", "Hunde willkommen", "Bäcker & Fleischer am Platz", "Waldbad gleich nebenan"],

  trust: {
    heading: "Zwei Freunde, ein Kleinjuwel am Edlersee",
    headingEmphasis: "Kleinjuwel",
    intro:
      "Manfred und Ernst führen den Platz seit Mai 2023 mit vielen Ideen — größere Stellplätze, faire Preise ohne versteckte Kosten und ein Ort, an dem sich Jung und Alt wohlfühlen.",
  },

  awards: [],

  saison: { von: "April", bis: "Oktober" },

  hero: {
    aerial: { src: `${IMG}/hero-edlersee.webp`, alt: "Stellplatz mit Wohnwagen und Liegestühlen am Edlersee bei Camping Edlersee Geras" },
  },

  camping: {
    heading: "Camping am Edlersee",
    intro:
      "Große Einheiten auf grüner Wiese, Strom an jedem Platz und Wasser immer in der Nähe — dazu alles, was ein entspannter Campingtag braucht.",
    features: [
      {
        title: "Stellplätze mit Strom",
        text: "Wir haben die Plätze reduziert, damit große Einheiten Raum finden — Strom liegt an jedem Stellplatz an.",
        image: { src: `${IMG}/feature-stellplaetze.webp`, alt: "Zeltplätze auf der Wiese direkt am Edlersee" },
      },
      {
        title: "Großes Sanitärgebäude",
        text: "Viele WCs, Duschen und warme Handwaschbecken, dazu Fußbodenheizung und ein Geschirr-Waschraum mit Maschine.",
        image: { src: `${IMG}/feature-sanitaer.webp`, alt: "Sanitärgebäude von Camping Edlersee Geras" },
      },
      {
        title: "Roter Salon",
        text: "Das Holzgebäude ist immer offen — mit Tischtennis, Tischfußball, Kühlschrank und Platz für Schlechtwettertage.",
        image: { src: `${IMG}/feature-salon.webp`, alt: "Roter Salon, das Aufenthaltsgebäude am Platz" },
      },
      {
        title: "Grill- & Feuerstelle",
        text: "Etwas abgeschirmt liegt der Feuerplatz zum Grillen und Lagerfeuer — Kohle und Brennholz haben wir in Reserve.",
        image: { src: `${IMG}/feature-grill.webp`, alt: "Grill- und Feuerstelle auf der Wiese am Campingplatz" },
      },
      {
        title: "Bäcker & Fleischer am Platz",
        text: "Die Bäckerei Linsbauer kommt viermal pro Woche, die Fleischerei Ebner jeden Mittwoch direkt zum Platz.",
        image: { src: `${IMG}/feature-baecker.webp`, alt: "Bäckerei Linsbauer mit frischem Brot am Campingplatz" },
      },
      {
        title: "Waldbad gleich nebenan",
        text: "Durch die Verbindungstür bist du im Waldbad am Edlersee — Liegewiese, Minigolf und Beachvolley gratis; SUP-Verleih direkt vor Ort.",
        image: { src: `${IMG}/feature-waldbad.webp`, alt: "Waldbad Geras mit Liegewiese und Badeplatz am Edlersee" },
      },
    ],
  },

  mobilheime: {
    heading: "Übernachten mit etwas mehr Komfort",
    intro:
      "Kein eigenes Equipment? Bei uns mietest du dich ins Mobilheim, ins Campingfass oder ins Coole Zimmer ein — voll ausgestattet und sofort bezugsfertig.",
    items: [
      {
        name: "Haus am See",
        kind: "Mobilheim · 50 m² · bis 4 Personen",
        text: "Gehobenes Mobile Home mit Schlafzimmer, Kinderzimmer, Küche, Bad und 26 m² Terrasse zum Natur genießen.",
        image: { src: `${IMG}/mobilheim-haus-am-see.webp`, alt: "Mobilheim Haus am See mit Terrasse und Hängematte bei Camping Edlersee Geras" },
        priceFrom: 120,
        features: ["50 m² für 4 Personen", "Klimaanlage & Geschirrspüler", "26 m² Terrasse", "Leihgriller gratis"],
      },
      {
        name: "Campingfässer",
        kind: "Schlaffass · 2–4 Personen",
        text: "Gemütliche Liegekoje für zwei, die beiden Sitzbänke werden zu zwei weiteren Betten — schlafen wie im Fass.",
        image: { src: `${IMG}/campingfass.webp`, alt: "Campingfässer auf der Wiese am Camping Edlersee Geras" },
        priceFrom: 99,
        features: ["Für 2–4 Personen", "Liegekoje & Sitzbänke", "Mitten im Grünen"],
      },
      {
        name: "Cooles Zimmer",
        kind: "Gästezimmer · ca. 30 m²",
        text: "Großes Zimmer mit Bad, Doppelbett und ausziehbarer Couch — durch das dicke Mauerwerk angenehm kühl.",
        image: { src: `${IMG}/cooles-zimmer.webp`, alt: "Gästezimmer Cooles Zimmer mit Doppelbett" },
        priceFrom: 29,
        features: ["ca. 30 m² mit Bad/WC", "Doppelbett & Schlafcouch", "Kühlschrank & Kaffeemaschine"],
      },
    ],
  },

  kinder: {
    heading: "Tiere, Wald und Wasser",
    intro:
      "Rund um den Platz gibt es für Kinder viel zu entdecken — vom Naturpark mit Streichelzoo bis zur Wanderung mit den Alpakas.",
    features: [
      {
        title: "Naturpark Geras",
        text: "Nur 650 m entfernt: Streichelzoo, Tiergehege und Erlebniswege im 134 ha großen Naturpark Geras.",
        image: { src: `${IMG}/kinder-naturpark.webp`, alt: "Rotwild im Naturpark Geras" },
      },
      {
        title: "Alpaka-Wanderung",
        text: "In Harth bei Geras lernst du die friedlichen Alpakas kennen — füttern, beobachten und gemütlich wandern.",
        image: { src: `${IMG}/kinder-alpaka.webp`, alt: "Alpakas bei der Alpaka-Wanderung in Harth bei Geras" },
      },
    ],
  },

  aktivitaeten: {
    heading: "Das Waldviertel rund um den Platz",
    intro:
      "Vom See ums Eck bis zum Stift im Ort — die Gegend steckt voller lohnender Ziele für deinen Urlaubstag.",
    items: [
      {
        title: "Rund um den Edlersee",
        text: "Ein Rundweg führt ums Wasser, geangelt wird auch — und für Geocacher liegen 30 Caches am Edlersee.",
        image: { src: `${IMG}/aktiv-edlersee.webp`, alt: "Edlersee im Herbst — Rundweg ums Wasser und Angeln am Edlersee" },
      },
      {
        title: "Stift Geras",
        text: "Nur 1,6 km entfernt lädt das Stift Geras zu Prunkräumen, Basilika, Heilkräutergarten und Konzerten.",
        image: { src: `${IMG}/aktiv-stift-geras.webp`, alt: "Stift Geras mit Stiftskirche und Klostergarten" },
      },
      {
        title: "Vitalbad Raabs/Thaya",
        text: "Bei Regenwetter wärmt das Vitalbad in Raabs mit Sport-, Relax- und Kinderbecken und feinem Saunabereich.",
        image: { src: `${IMG}/aktiv-vitalbad.webp`, alt: "Relaxbecken im Vitalbad Raabs an der Thaya" },
      },
    ],
  },

  anreise: {
    heading: "Anreise nach Geras",
    modes: [
      {
        title: "Mit dem Auto",
        text: "Über die Horner Bundesstraße (B4) bis Geras — der Platz liegt etwas außerhalb Richtung Naturpark und Waldbad, beschildert.",
      },
      {
        title: "Mit Bahn & Bus",
        text: "Anreise mit der ÖBB ins Waldviertel — vom Bahnhof oder der Busstation holen wir dich gerne kostenlos ab.",
      },
    ],
  },

  galerie: {
    heading: "Sommer am Edlersee",
    headingEmphasis: "Edlersee",
    intro: "Liegestühle im Gras, gemütliche Fässer und helle Mobilheime — ein paar Eindrücke von unserem Platz.",
    tag: "April bis Oktober",
    moreCount: 24,
    images: [
      { src: `${IMG}/galerie-liegestuehle.webp`, alt: "Entspannen auf der Wiese mit Blick auf den Edlersee" },
      { src: `${IMG}/galerie-campingfass-innen.webp`, alt: "Gemütliche Schlafkoje im Campingfass" },
      { src: `${IMG}/galerie-wohnzimmer.webp`, alt: "Heller Wohnraum im Mobilheim Haus am See" },
      { src: `${IMG}/galerie-village.webp`, alt: "Mobile Homes im Village von Camping Edlersee Geras unter blauem Himmel" },
    ],
  },

  booking: {
    heading: "Sichere dir deinen Platz am Edlersee",
    headingEmphasis: "am Edlersee",
    intro: "Wähle Zeitraum und Personen — Manfred und Ernst melden sich persönlich mit deiner Verfügbarkeit.",
    pricesArePlaceholder: false,
    priceNote:
      "Richtpreise Saison 2026, ohne Gewähr — Zelt-/Stellplatz inkl. 2 Erwachsene, zzgl. Strom (€ 4/Tag) und Ortstaxe (€ 2,60 ab 15 J.); Mobilheim als Pauschale, zzgl. Ortstaxe und Endreinigung; Campingfass zzgl. Ortstaxe.",
    highlight: {
      title: "Vor- & Nachsaison −10 %",
      text: "Im April/Mai und September/Oktober gibt es 10 % Rabatt auf Stell- und Zeltplätze.",
    },
    categories: [
      { id: "zelt", label: "Zeltplatz", perNight: 25, perExtraGuest: 7 },
      { id: "stellplatz", label: "Stellplatz (110 m²)", perNight: 30, perExtraGuest: 7 },
      { id: "campingfass", label: "Campingfass", perNight: 99 },
      { id: "mobilheim", label: "Mobilheim Haus am See", perNight: 120 },
    ],
  },

  kontakt: {
    tel: "+43 2912 266",
    telHref: "tel:+432912266",
    mail: "office@camping-geras.at",
    facebook: "https://www.facebook.com/campinggeras",
    adresse: "Camping Geras 1 · 2093 Geras · Waldviertel",
    coords: { lat: 48.7906673, lng: 15.6640583 },
  },

  languages: ["DE"],

  nav: [
    {
      label: "Camping",
      href: "#camping",
      children: [
        { label: "Stellplätze", href: "#camping" },
        { label: "Sanitär", href: "#camping" },
        { label: "Waldbad", href: "#camping" },
      ],
    },
    { label: "Unterkünfte", href: "#mobilheime" },
    { label: "Familie", href: "#kinder" },
    { label: "Aktiv", href: "#aktivitaeten" },
    {
      label: "Preise & Lage",
      href: "#booking",
      children: [
        { label: "Preise", href: "#booking" },
        { label: "Anreise", href: "#anreise" },
      ],
    },
  ],
};

export default campingGeras;
