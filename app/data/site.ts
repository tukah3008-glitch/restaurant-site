/** Varje bild används exakt en gång på sajten (utom logotyp). */
export const images = {
  interior: "/images/interior.png",
  injera: "/images/food-injera.jpg",
  platter: "/images/food-platter.jpg",
  meat: "/images/food-meat.jpg",
  vegetarian: "/images/food-vegetarian.jpg",
  spices: "/images/food-spices.jpg",
  coffee: "/images/food-coffee.jpg",
  sambusa: "/images/food-sambusa.jpg",
  stew: "/images/food-stew.jpg",
  logo: "/images/logo.webp",
} as const;

export const restaurant = {
  name: "Habesha Restaurang & Kaffe",
  tagline: "Autentisk etiopisk & eritreansk mat i hjärtat av Jönköping",
  city: "Jönköping",
  address: "Klostergatan 15",
  addressNote: "Korsningen Gjuterigatan–Klostergatan, västra Jönköping",
  rating: 4.8,
  reviewCount: 32,
  priceRange: "100–200 kr",
  menuPriceSpan: "45–179 kr",
  phone: "+46723579725",
  phoneDisplay: "072-357 97 25",
  email: "habesharestaurang@gmail.com",
  mapsUrl:
    "https://www.google.com/maps/search/Habesha+Restaurang+Kaffe+Klostergatan+15+Jönköping",
  bookingNote: "Bokning krävs inte — välkommen på drop-in.",
  hoursNote:
    "Öppettider enligt Google & Foodora. Tisdag stängt. Vid avvikelser gäller information i restaurangen.",
  highlights: [
    "Unik lokal med väggmålning & mesob",
    "Färsk injera & à la carte-meny",
    "Jebena-kaffe 200 kr",
    "Glutenfritt & vegetariskt utbud",
  ],
  openingHours: [
    { days: "Måndag", hours: "11:00–21:00" },
    { days: "Tisdag", hours: "Stängt", closed: true },
    { days: "Onsdag", hours: "11:00–21:00" },
    { days: "Torsdag", hours: "11:00–21:00" },
    { days: "Fredag", hours: "11:00–21:00" },
    { days: "Lördag", hours: "11:00–21:00" },
    { days: "Söndag", hours: "14:00–21:00" },
  ],
  /** Buffé nämns på restaurangens äldre webbplats men inte på Google/Foodora — visa som osäker. */
  lunchNote:
    "À la carte serveras hela dagen. Lunchbuffé (89 kr) har nämnts på restaurangens webbplats — fråga gärna personalen om det aktuella lunchutbudet.",
  practical: [
    {
      title: "Specialkost",
      detail:
        "Mycket är naturligt glutenfritt. Glutenfri injera (teff) +25 kr per portion vid behov.",
    },
    {
      title: "Vegetariskt",
      detail:
        "Stort vegetariskt utbud — Beyaynetu, Hamli, Shiro, Alicha med mera.",
    },
    {
      title: "Parkering",
      detail: "Avgiftsbelagad gatuparkering i närheten.",
    },
    {
      title: "Tillgänglighet",
      detail:
        "Rullstol vid huvudändan av bord. Barnvänligt. Tyst miljö — lätt att prata enligt gäster.",
    },
  ],
};

export const gallery = [
  {
    src: images.injera,
    alt: "Injera med färgglada wot och tillbehör",
    caption: "Klassisk injera med wot",
  },
  {
    src: images.meat,
    alt: "Kryddstark kötträtt med tillbehör",
    caption: "Kött & kryddor",
  },
  {
    src: images.vegetarian,
    alt: "Vegetarisk tallrik med linser och grönsaker",
    caption: "Vegetariskt & veganskt",
  },
  {
    src: images.stew,
    alt: "Gryta med rika aromer",
    caption: "Husets grytor",
  },
  {
    src: images.sambusa,
    alt: "Förrätt — friterade smördegsrätter",
    caption: "Sambusa & förrätter",
  },
  {
    src: images.coffee,
    alt: "Etiopiskt kaffe — Habesha Restaurang & Kaffe",
    caption: "Jebena-kaffe",
  },
];

export const menuCategories = [
  {
    title: "Förrätter",
    items: [
      {
        name: "Sambusa (2 st)",
        description: "Smördegsfriterade piroger med kycklingköttfärs.",
        price: "45 kr",
      },
      {
        name: "Sambusa vegetarisk (2 st)",
        description: "Med kryddiga grönsaker och baljväxter.",
        price: "45 kr",
      },
      {
        name: "Kateanya (3 st)",
        description: "Injera smord med berbere och eritreanskt varmt smör.",
        price: "45 kr",
      },
    ],
  },
  {
    title: "Huvudrätter",
    items: [
      {
        name: "Hamli",
        description:
          "Färsk spenat med vitlök och olivolja. Serveras med injera och sallad.",
        price: "99 kr",
        tag: "Vegetariskt",
      },
      {
        name: "Shiro",
        description: "Lök, tomater, vitlök och shiromjöl i berberesås.",
        price: "120 kr",
        tag: "Vegetariskt",
      },
      {
        name: "Alicha",
        description:
          "Vegetarisk gryta med potatis, morötter, bönor och paprika.",
        price: "119 kr",
        tag: "Vegetariskt",
      },
      {
        name: "Zigni Fitfit",
        description: "Kryddig lammgryta i berberesås och husets kryddsmör.",
        price: "119 kr",
      },
      {
        name: "Tsebhi Derho",
        description: "Kycklinggryta med stark sås och kokt ägg.",
        price: "129 kr",
      },
      {
        name: "Tsaeda Tibsi",
        description:
          "Biff med lök, vitlök, grön chili och rosmarin — rekommenderas av personalen.",
        price: "129 kr",
        tag: "Populär",
      },
      {
        name: "Keyih / Tsaeda Tebsi",
        description: "Stark lammgryta med husets kryddsmör.",
        price: "149 kr",
      },
      {
        name: "Shekla",
        description:
          "Nöt- eller lammkött med eritreanska kryddor, injera, sallad och awaze.",
        price: "179 kr",
      },
      {
        name: "Habesha Special",
        description:
          "Vegetariska röror och stark köttgryta med injera och sallad.",
        price: "179 kr",
      },
    ],
  },
  {
    title: "Kaffe",
    items: [
      {
        name: "Jebena — traditionell Habesha-kaffe",
        description: "Etiopisk kaffeceremoni serverad i jebena.",
        price: "200 kr",
      },
    ],
  },
  {
    title: "Efterrätter",
    items: [
      { name: "Kladdkaka med grädde", price: "35 kr" },
      {
        name: "Glassmix",
        description: "Vanilj, jordgubb, choklad.",
        price: "35 kr",
      },
      {
        name: "Hambasha shai",
        description: "Eritreanskt bröd med te.",
        price: "25 kr",
      },
      { name: "Sockerkaka", price: "35 kr" },
    ],
  },
];

export const menuHighlights = [
  {
    name: "Tsaeda Tibsi",
    description:
      "Husets specialitet enligt gäster och Jönköpings matguide — biff med lök, vitlök och rosmarin.",
    tag: "Signatur",
    price: "129 kr",
    image: images.meat,
  },
  {
    name: "Beyaynetu",
    description:
      "Vegetarisk kombination med shiro, linser, spenat med mera — serveras på injera.",
    tag: "Vegetariskt",
    price: "från 99 kr",
    image: images.vegetarian,
  },
  {
    name: "Injera",
    description:
      "Syrligt surdegsbröd som tallrik — dela rätter och ät med händerna som traditionen bjuder.",
    tag: "Alltid med",
    price: "Ingår",
    image: images.injera,
  },
  {
    name: "Jebena-kaffe",
    description:
      "Traditionell etiopisk kaffe i jebena — perfekt efter måltiden.",
    tag: "Kaffe",
    price: "200 kr",
    image: images.coffee,
  },
];

export const reviews = [
  {
    author: "May Jag",
    text: "Maten var verkligen jättegod! Smakerna var fantastiska och allt kändes vällagat och genuint. Servicen var helt fantastisk — personalen var varm och fick oss att känna oss väldigt välkomna.",
    scores: { food: 5, service: 5, atmosphere: 4 },
    when: "för 3 månader sedan",
  },
  {
    author: "Johan Fahlberg",
    text: "Sååå god dorowat! Injera, dorowat, sigawat och annat åt vi och blev både mätta och så nöjda! Blivande stamkund!",
    scores: { food: 5, service: 5, atmosphere: 4 },
    when: "för 3 månader sedan",
  },
  {
    author: "Simon Busk",
    text: "Habesha var en av de finare måltiderna jag har njutit av. Jag valde beyaynetu — vällagad, välproportionerad och välkryddad. Servicen var familjär och musiken fantastisk.",
    scores: { food: 5, service: 5, atmosphere: 5 },
    when: "för 4 månader sedan",
  },
  {
    author: "Lea Großmann",
    text: "Jag hade aldrig etiopisk mat innan, men det var perfekt. Perfekt mat, perfekt atmosfär och perfekt service. Hälsningar från Österrike!",
    scores: { food: 5, service: 5, atmosphere: 5 },
    when: "för 7 månader sedan",
  },
  {
    author: "Wolf Girl Sweden",
    text: "Smakar precis som i Etiopien!",
    scores: { food: 5, service: 4, atmosphere: 4 },
    when: "för 8 månader sedan",
  },
  {
    author: "Liv Sjöblom",
    text: "Väldigt smakrik och vällagad mat, så vitt jag kan bedöma autentiskt. Trevlig personal.",
    scores: { food: 5, service: 4, atmosphere: 4 },
    when: "för 7 månader sedan",
  },
];

export const navLinks = [
  { href: "#om-oss", label: "Om oss" },
  { href: "#galleri", label: "Galleri" },
  { href: "#meny", label: "Meny & priser" },
  { href: "#recensioner", label: "Recensioner" },
  { href: "#besok", label: "Besök oss" },
];
