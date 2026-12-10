export type OccasionId =
  | "studniowka"
  | "biznes"
  | "wesele-gala"
  | "obrona-delegacja";

export type BodyShapeId =
  | "klepsydra"
  | "gruszka"
  | "prostokat"
  | "jablko"
  | "petite";

export type MoodId =
  | "wieczorowy-blask"
  | "pewna-siebie"
  | "nowoczesna-elegancja"
  | "minimalizm";

export type SeasonId = "caloroczna" | "wiosna-lato" | "jesien-zima";

export type SizeCode = "XS" | "S" | "M" | "L" | "XL";

export type BrandName =
  | "Zara"
  | "Mango"
  | "Reserved"
  | "Massimo Dutti"
  | "H&M";

export type GarmentSilhouette = "gown" | "midi-dress" | "suit" | "blazer-dress";

export interface AccessoryItem {
  id: string;
  type: "bag" | "earrings" | "glasses";
  label: string;
  color: string;
  accent: string;
}

export interface Capsule {
  id: string;
  name: string;
  tagline: string;
  collection: string;
  price4Days: number;
  retailReference: number;
  occasions: OccasionId[];
  bestBodyShapes: BodyShapeId[];
  bodyShapeFitNote: Record<BodyShapeId, string>;
  moods: MoodId[];
  seasons: SeasonId[];
  garmentType: GarmentSilhouette;
  cutHighlights: string[];
  items: {
    main: string;
    bag: string;
    jewelry: string;
  };
  palette: {
    primary: string;
    secondary: string;
    accent: string;
    label: string;
  };
  fabricNote: string;
  arAccessories: AccessoryItem[];
}

export interface OccasionCardMeta {
  id: OccasionId;
  title: string;
  subtitle: string;
  badge: string;
  exampleEvents: string;
}

export interface BodyShapeMeta {
  id: BodyShapeId;
  label: string;
  shortDesc: string;
  stylingGoal: string;
}

export interface MoodMeta {
  id: MoodId;
  label: string;
  description: string;
}

export const OCCASION_CARDS: OccasionCardMeta[] = [
  {
    id: "studniowka",
    title: "Studniówka i bal",
    subtitle: "Wyjątkowa kreacja na jeden wielki wieczór",
    badge: "Najczęstszy wybór",
    exampleEvents: "Studniówka, półmetek, bal maturalny",
  },
  {
    id: "biznes",
    title: "Spotkanie biznesowe",
    subtitle: "Spójny dress code i pewność siebie",
    badge: "Power & Chic",
    exampleEvents: "Negocjacje, konferencja, prezentacja",
  },
  {
    id: "wesele-gala",
    title: "Wesele i gala",
    subtitle: "Kompletna suknia z dobranymi dodatkami",
    badge: "Wieczór",
    exampleEvents: "Wesele, bankiet, uroczysta kolacja",
  },
  {
    id: "obrona-delegacja",
    title: "Obrona i wyjazd",
    subtitle: "Elegancka kapsuła bez ciężkiej walizki",
    badge: "Smart Capsule",
    exampleEvents: "Obrona pracy, rozmowa, delegacja",
  },
];

export const BODY_SHAPES: BodyShapeMeta[] = [
  {
    id: "klepsydra",
    label: "Klepsydra",
    shortDesc: "Zaznaczona talia i proporcjonalne ramiona oraz biodra",
    stylingGoal: "Podkreślenie talii i płynnej linii sylwetki",
  },
  {
    id: "gruszka",
    label: "Gruszka",
    shortDesc: "Węższe ramiona i pełniejsza linia bioder",
    stylingGoal: "Akcent na górę sylwetki, lekko rozkloszowany dół",
  },
  {
    id: "prostokat",
    label: "Prostokąt",
    shortDesc: "Smukła, równa linia ramion, talii i bioder",
    stylingGoal: "Budowanie wcięcia w talii drapowaniem lub paskiem",
  },
  {
    id: "jablko",
    label: "Jabłko",
    shortDesc: "Pełniejsza górna partia ciała i zgrabne nogi",
    stylingGoal: "Dekolt V, lekka struktura i wydłużenie proporcji",
  },
  {
    id: "petite",
    label: "Drobna (Petite)",
    shortDesc: "Niższy wzrost i delikatna budowa ciała",
    stylingGoal: "Wyższy stan i pionowe cięcia optycznie wydłużające sylwetkę",
  },
];

export const MOOD_OPTIONS: MoodMeta[] = [
  {
    id: "wieczorowy-blask",
    label: "Wieczorowy blask",
    description: "Efekt „wow”, satyna, szyk i subtelny połysk",
  },
  {
    id: "pewna-siebie",
    label: "Pewna siebie",
    description: "Wyrazista linia ramion, nowoczesny dress code",
  },
  {
    id: "nowoczesna-elegancja",
    label: "Nowoczesna elegancja",
    description: "Ponadczasowa klasa w miękkim, kobiecym wydaniu",
  },
  {
    id: "minimalizm",
    label: "Czysty minimalizm",
    description: "Prosta forma, szlachetny krój, zero przesady",
  },
];

export const SEASON_OPTIONS: { id: SeasonId; label: string }[] = [
  { id: "caloroczna", label: "Całoroczna / sala" },
  { id: "jesien-zima", label: "Jesień / Zima" },
  { id: "wiosna-lato", label: "Wiosna / Lato" },
];

export const BRAND_OPTIONS: BrandName[] = [
  "Zara",
  "Mango",
  "Reserved",
  "Massimo Dutti",
  "H&M",
];

export const SIZE_OPTIONS: SizeCode[] = ["XS", "S", "M", "L", "XL"];

export const BRAND_SIZING_RULES: Record<
  BrandName,
  { offset: number; note: string }
> = {
  Zara: {
    offset: -0.25,
    note: "Zara miewa lekko zaniżoną rozmiarówkę w krojach dopasowanych",
  },
  Mango: {
    offset: 0,
    note: "Mango odpowiada europejskiemu standardowi kapsuł DRESSBOX",
  },
  Reserved: {
    offset: 0.15,
    note: "Reserved wypada minimalnie luźniej w talii i ramionach",
  },
  "Massimo Dutti": {
    offset: -0.15,
    note: "Massimo Dutti ma smukłe kroje krawieckie blisko ciała",
  },
  "H&M": {
    offset: 0.35,
    note: "H&M ma zazwyczaj luźniejszą rozmiarówkę niż linie wieczorowe",
  },
};

export const CAPSULES: Capsule[] = [
  {
    id: "rose-velvet-prom",
    name: "Rose Satin Prom",
    tagline: "Pudroworóżowa suknia maxi z gorsetową górą i lekkim rozcięciem",
    collection: "Kapsuła Studniówkowa",
    price4Days: 149,
    retailReference: 890,
    occasions: ["studniowka", "wesele-gala"],
    bestBodyShapes: ["klepsydra", "gruszka", "petite"],
    bodyShapeFitNote: {
      klepsydra: "Gorsetowe cięcie pięknie podkreśla naturalne wcięcie w talii.",
      gruszka: "Odkryta linia ramion równoważy biodra, a miękki dół układa się lekko.",
      prostokat: "Drapowana talia tworzy wyraźną kobiecą linię klepsydry.",
      jablko: "Wyprofilowany dekolt wydłuża szyję, a lejący dół daje swobodę.",
      petite: "Pionowe rozcięcie optycznie wydłuża nogi i nie przytłacza wzrostu.",
    },
    moods: ["wieczorowy-blask", "nowoczesna-elegancja"],
    seasons: ["caloroczna", "jesien-zima", "wiosna-lato"],
    garmentType: "gown",
    cutHighlights: ["Gorsetowa talia", "Rozcięcie na nodze", "Satynowy połysk"],
    items: {
      main: "Suknia maxi Rose Satin z gorsetowym wiązaniem",
      bag: "Srebrno-różowa kopertówka na cienkim łańcuszku",
      jewelry: "Kolczyki z delikatnymi perłami i kryształkiem",
    },
    palette: {
      primary: "#EBC2D1",
      secondary: "#D396AE",
      accent: "#26262B",
      label: "Pudrowy róż / Srebro",
    },
    fabricNote: "Grubsza satyna wiskozowa, nie prześwituje i świetnie pracuje w ruchu.",
    arAccessories: [
      {
        id: "bag-rose-clutch",
        type: "bag",
        label: "Kopertówka Blush",
        color: "#E8B8CA",
        accent: "#C0C0C8",
      },
      {
        id: "earrings-pearl",
        type: "earrings",
        label: "Perłowe kolczyki",
        color: "#F8F6F4",
        accent: "#D4AF37",
      },
      {
        id: "glasses-noir-cat",
        type: "glasses",
        label: "Okulary przed wejściem",
        color: "#1A1A1F",
        accent: "#EBC2D1",
      },
    ],
  },
  {
    id: "noir-editorial-gown",
    name: "Noir Velvet Gala",
    tagline: "Czarna suknia wieczorowa z asymetrycznym dekoltem i drapowaniem",
    collection: "Kapsuła Wieczorowa",
    price4Days: 169,
    retailReference: 1120,
    occasions: ["studniowka", "wesele-gala"],
    bestBodyShapes: ["klepsydra", "jablko", "prostokat"],
    bodyShapeFitNote: {
      klepsydra: "Dopasowana góra i lekki tren podkreślają symetrię sylwetki.",
      gruszka: "Asymetryczne ramię przyciąga wzrok w górę i wysmukla linię bioder.",
      prostokat: "Skośne drapowanie w pasie rzeźbi talię bez uczucia sztywności.",
      jablko: "Asymetryczny dekolt i czerń wysmuklają górę, eksponując nogi.",
      petite: "Jednolita czerń tworzy pionową linię, która dodaje kilku centymetrów.",
    },
    moods: ["wieczorowy-blask", "pewna-siebie", "minimalizm"],
    seasons: ["caloroczna", "jesien-zima"],
    garmentType: "gown",
    cutHighlights: ["Asymetryczne ramię", "Drapowanie w talii", "Głęboka czerń"],
    items: {
      main: "Długa czarna suknia wieczorowa z satynowym wykończeniem",
      bag: "Sztywna czarno-srebrna torebka puzderko",
      jewelry: "Długie srebrne kolczyki-kropelki",
    },
    palette: {
      primary: "#1C1C21",
      secondary: "#3A3A44",
      accent: "#F2C6D7",
      label: "Głęboka czerń / Srebro",
    },
    fabricNote: "Elastyczna krepa z matowo-satynowym wykończeniem — wygoda przez całą noc.",
    arAccessories: [
      {
        id: "bag-noir-box",
        type: "bag",
        label: "Puzderko Noir",
        color: "#1B1B20",
        accent: "#D9D9E0",
      },
      {
        id: "earrings-silver-drop",
        type: "earrings",
        label: "Kolczyki kropelki",
        color: "#E4E4EA",
        accent: "#A1A1AA",
      },
      {
        id: "glasses-editorial",
        type: "glasses",
        label: "Okulary Noir",
        color: "#141418",
        accent: "#C4C4CC",
      },
    ],
  },
  {
    id: "power-graphite-suit",
    name: "Power Graphite Executive",
    tagline: "Grafitowy garnitur damski z jedwabistym topem w kolorze kości słoniowej",
    collection: "Kapsuła Biznesowa",
    price4Days: 139,
    retailReference: 980,
    occasions: ["biznes", "obrona-delegacja"],
    bestBodyShapes: ["prostokat", "jablko", "klepsydra"],
    bodyShapeFitNote: {
      klepsydra: "Taliowana marynarka z jednym guzikiem podkreśla wcięcie w pasie.",
      gruszka: "Wyraźna linia ramion marynarki idealnie wyrównuje proporcje sylwetki.",
      prostokat: "Strukturalne ramiona i pasek budują mocną, dopracowaną formę.",
      jablko: "Głęboka klapa w literę V i proste spodnie wysmuklają sylwetkę.",
      petite: "Spodnie z wyższym stanem wydłużają nogi w połączeniu z obcasem.",
    },
    moods: ["pewna-siebie", "minimalizm", "nowoczesna-elegancja"],
    seasons: ["caloroczna", "jesien-zima", "wiosna-lato"],
    garmentType: "suit",
    cutHighlights: ["Taliowana marynarka", "Spodnie z wysokim stanem", "Top z dekoltem V"],
    items: {
      main: "Dwuczęściowy garnitur grafitowy + śmietankowy top",
      bag: "Strukturalna czarna torebka mieszcząca notatki A4/tablet",
      jewelry: "Minimalistyczne srebrne kolczyki i oprawki biznesowe",
    },
    palette: {
      primary: "#474852",
      secondary: "#2B2C33",
      accent: "#F4DAE4",
      label: "Grafit / Śmietanka / Czerń",
    },
    fabricNote: "Oddychająca mieszanka wełny z wiskozą, odporna na zagniecenia w podróży.",
    arAccessories: [
      {
        id: "bag-exec-tote",
        type: "bag",
        label: "Torebka Executive",
        color: "#222228",
        accent: "#9E9EA8",
      },
      {
        id: "glasses-exec",
        type: "glasses",
        label: "Okulary biznesowe",
        color: "#26262C",
        accent: "#D994AD",
      },
      {
        id: "earrings-minimal",
        type: "earrings",
        label: "Minimalistyczne koła",
        color: "#D4D4DC",
        accent: "#888894",
      },
    ],
  },
  {
    id: "rose-quartz-blazer",
    name: "Blush Blazer Dress",
    tagline: "Dwurzędowa sukienka-marynarka w przydymionym różu z czarnym paskiem",
    collection: "Kapsuła Biznes & Koktajl",
    price4Days: 129,
    retailReference: 760,
    occasions: ["biznes", "obrona-delegacja", "wesele-gala"],
    bestBodyShapes: ["gruszka", "jablko", "petite"],
    bodyShapeFitNote: {
      klepsydra: "Pasek w talii i dwurzędowe guziki akcentują proporcje.",
      gruszka: "Konstrukcja ramion i klapy przyciągają uwagę do górnej partii ciała.",
      prostokat: "Wyraźne taliowanie z paskiem nadaje miękkiej kobiecej linii.",
      jablko: "Dekolt V i długość przed kolano świetnie eksponują zgrabne nogi.",
      petite: "Krótsza, zwarta forma nad kolano idealnie leży na niższym wzroście.",
    },
    moods: ["pewna-siebie", "nowoczesna-elegancja"],
    seasons: ["caloroczna", "wiosna-lato", "jesien-zima"],
    garmentType: "blazer-dress",
    cutHighlights: ["Dwurzędowe zapięcie", "Dekolt V", "Regulowany pasek w talii"],
    items: {
      main: "Sukienka-marynarka w kolorze przydymionego różu",
      bag: "Grafitowa torebka na ramię ze srebrnym zapięciem",
      jewelry: "Geometryczne kolczyki + klasyczne czarne okulary",
    },
    palette: {
      primary: "#E4B7C7",
      secondary: "#C98FA4",
      accent: "#1F1F24",
      label: "Przydymiony róż / Grafit",
    },
    fabricNote: "Garniturowa tkanina o matowym splocie — trzyma formę przez cały dzień.",
    arAccessories: [
      {
        id: "bag-graphite-flap",
        type: "bag",
        label: "Torebka Graphite",
        color: "#52525C",
        accent: "#E4B7C7",
      },
      {
        id: "glasses-rose-frame",
        type: "glasses",
        label: "Oprawki Rose-Black",
        color: "#1C1C22",
        accent: "#E4B7C7",
      },
      {
        id: "earrings-geo",
        type: "earrings",
        label: "Kolczyki geometryczne",
        color: "#E4E4E9",
        accent: "#C98FA4",
      },
    ],
  },
  {
    id: "silver-mist-midi",
    name: "Silver Mist Cocktail",
    tagline: "Satynowa sukienka midi w odcieniu chłodnej szarości z kopertowym dekoltem",
    collection: "Kapsuła Gala & Wesele",
    price4Days: 135,
    retailReference: 790,
    occasions: ["wesele-gala", "studniowka"],
    bestBodyShapes: ["gruszka", "klepsydra", "jablko"],
    bodyShapeFitNote: {
      klepsydra: "Kopertowe wiązanie pozwala idealnie dopasować talię co do centymetra.",
      gruszka: "Miękko rozszerzany dół midi nie opina bioder i pięknie faluje.",
      prostokat: "Wiązanie z boku tworzy subtelną asymetrię i wcięcie.",
      jablko: "Kopertowy dekolt V wysmukla górną część sylwetki i dodaje lekkości.",
      petite: "Długość midi z asymetrycznym rozcięciem nie skraca nóg.",
    },
    moods: ["nowoczesna-elegancja", "minimalizm", "wieczorowy-blask"],
    seasons: ["wiosna-lato", "caloroczna"],
    garmentType: "midi-dress",
    cutHighlights: ["Kopertowy dekolt V", "Wiązanie w talii", "Chłodny jedwabisty połysk"],
    items: {
      main: "Kopertowa sukienka midi Silver Mist",
      bag: "Pudroworóżowa kopertówka z miękkiej ekoskóry",
      jewelry: "Delikatne srebrne kolczyki z cyrkoniami",
    },
    palette: {
      primary: "#C9CCD4",
      secondary: "#9EA3B0",
      accent: "#E8B7C9",
      label: "Srebrzysta szarość / Pudrowy róż",
    },
    fabricNote: "Lekka, lejąca wiskoza z subtelnym satynowym wykończeniem.",
    arAccessories: [
      {
        id: "bag-blush-soft",
        type: "bag",
        label: "Kopertówka Soft Pink",
        color: "#F0C8D7",
        accent: "#8E8E98",
      },
      {
        id: "earrings-sparkle",
        type: "earrings",
        label: "Kolczyki Silver",
        color: "#EFEFF4",
        accent: "#B8BCC6",
      },
      {
        id: "glasses-mist",
        type: "glasses",
        label: "Okulary Mist",
        color: "#3F3F48",
        accent: "#E8B7C9",
      },
    ],
  },
  {
    id: "ivory-tailored-set",
    name: "Pearl & Gray Tailored",
    tagline: "Jasnoszary garnitur o miękkim kroju z perłowymi guzikami i czarnymi dodatkami",
    collection: "Kapsuła Biznes & Obrona",
    price4Days: 119,
    retailReference: 840,
    occasions: ["biznes", "obrona-delegacja"],
    bestBodyShapes: ["petite", "prostokat", "gruszka"],
    bodyShapeFitNote: {
      klepsydra: "Krótsza marynarka kończy się na wysokości talii i podkreśla proporcje.",
      gruszka: "Jasna góra i perłowe detale skupiają uwagę na linii ramion i twarzy.",
      prostokat: "Lekkie wcięcie marynarki i szerokie nogawki tworzą proporcję X.",
      jablko: "Otwarta marynarka z ciemnym topem tworzy wysmuklający pionowy pas.",
      petite: "Krótka linia żakietu + spodnie z wysokim stanem wydłużają nogi.",
    },
    moods: ["minimalizm", "nowoczesna-elegancja", "pewna-siebie"],
    seasons: ["wiosna-lato", "caloroczna"],
    garmentType: "suit",
    cutHighlights: ["Krótki żakiet", "Spodnie z kantem", "Perłowe wykończenie"],
    items: {
      main: "Jasnoszary komplet: żakiet + spodnie z wysokim stanem",
      bag: "Czarna torebka listonoszka o geometrycznej linii",
      jewelry: "Subtelne kolczyki-sztyfty z perłą",
    },
    palette: {
      primary: "#D8D9DF",
      secondary: "#B3B5BE",
      accent: "#19191E",
      label: "Jasna szarość / Czerń / Perła",
    },
    fabricNote: "Miękka tkanina kostiumowa z dodatkiem elastanu — pełna swoboda ruchu.",
    arAccessories: [
      {
        id: "bag-black-geo",
        type: "bag",
        label: "Torebka Noir Mini",
        color: "#1B1B20",
        accent: "#E5C1CE",
      },
      {
        id: "earrings-pearl-stud",
        type: "earrings",
        label: "Sztyfty z perłą",
        color: "#FAF8F5",
        accent: "#C8C8D0",
      },
      {
        id: "glasses-classic",
        type: "glasses",
        label: "Oprawki Classic",
        color: "#232329",
        accent: "#D8D9DF",
      },
    ],
  },
  {
    id: "blush-tulle-dream",
    name: "Blush Tulle Ballet",
    tagline: "Zwiewna suknia tiulowa w jasnym różu z satynową wstążką w talii",
    collection: "Kapsuła Studniówkowa",
    price4Days: 159,
    retailReference: 960,
    occasions: ["studniowka", "wesele-gala"],
    bestBodyShapes: ["gruszka", "prostokat", "petite"],
    bodyShapeFitNote: {
      klepsydra: "Satynowa wstążka subtelnie zbiera talię i podkreśla figurę.",
      gruszka: "Lekki tiul w kształcie litery A maskuje biodra i daje bajkową lekkość.",
      prostokat: "Rozkloszowany dół i odcięcie pod biustem budują kobiece kształty.",
      jablko: "Wyższe odcięcie w talii i dekolt V odciążają środkową partię sylwetki.",
      petite: "Zwiewny tiul midi/maxi 7/8 nie skraca sylwetki i pięknie wiruje w tańcu.",
    },
    moods: ["wieczorowy-blask", "nowoczesna-elegancja"],
    seasons: ["caloroczna", "wiosna-lato", "jesien-zima"],
    garmentType: "gown",
    cutHighlights: ["Rozkloszowana litera A", "Wstążka w talii", "Lekki warstwowy tiul"],
    items: {
      main: "Suknia tiulowa Blush Ballet z satynową podszewką",
      bag: "Satynowa kopertówka w kolorze perłowej szarości",
      jewelry: "Delikatne wiszące kolczyki w odcieniu srebra",
    },
    palette: {
      primary: "#F5D6E1",
      secondary: "#DFB0C1",
      accent: "#6B6B76",
      label: "Jasny róż / Perłowa szarość",
    },
    fabricNote: "Miękki, niegryzący tiul francuski na oddychającej wiskozowej podszewce.",
    arAccessories: [
      {
        id: "bag-pearl-gray",
        type: "bag",
        label: "Kopertówka Pearl",
        color: "#D7D8DF",
        accent: "#F0C8D7",
      },
      {
        id: "earrings-ballet",
        type: "earrings",
        label: "Kolczyki Ballet",
        color: "#F3E6EC",
        accent: "#B5B5C0",
      },
      {
        id: "glasses-blush",
        type: "glasses",
        label: "Okulary Soft",
        color: "#3A3A42",
        accent: "#F5D6E1",
      },
    ],
  },
  {
    id: "smart-noir-boucle",
    name: "Noir & Bouclé Capsule",
    tagline: "Czarna sukienka ołówkowa + krótki szaro-różowy żakiet w stylu paryskim",
    collection: "Kapsuła Obrona & Spotkanie",
    price4Days: 109,
    retailReference: 720,
    occasions: ["obrona-delegacja", "biznes"],
    bestBodyShapes: ["klepsydra", "jablko", "petite"],
    bodyShapeFitNote: {
      klepsydra: "Sukienka ołówkowa i krótki żakiet eksponują zgrabną talię.",
      gruszka: "Jasny żakiet bouclé optycznie poszerza ramiona i równoważy sylwetkę.",
      prostokat: "Kontrastowy zestaw góra–dół naturalnie dzieli i modeluje proporcje.",
      jablko: "Pionowy czarny środek sukienki pod rozpiętym żakietem wysmukla figurę.",
      petite: "Krótszy żakiet i długość przed kolano zachowują lekkie proporcje.",
    },
    moods: ["minimalizm", "nowoczesna-elegancja", "pewna-siebie"],
    seasons: ["jesien-zima", "caloroczna"],
    garmentType: "midi-dress",
    cutHighlights: ["Krótki żakiet bouclé", "Czarna baza ołówkowa", "Paryski szyk"],
    items: {
      main: "Czarna sukienka ołówkowa + żakiet bouclé w szaro-różowym melanżu",
      bag: "Czarna torebka crossbody ze srebrnym detalem",
      jewelry: "Klasyczne kolczyki-kółka w kolorze srebra",
    },
    palette: {
      primary: "#232329",
      secondary: "#B8B4BC",
      accent: "#EBC3D2",
      label: "Czerń / Melanż szaro-różowy",
    },
    fabricNote: "Ciepła dzianina wiskozowa i miękkie bouclé — idealne na formalne wystąpienia.",
    arAccessories: [
      {
        id: "bag-crossbody",
        type: "bag",
        label: "Crossbody Paris",
        color: "#1B1B20",
        accent: "#C6C6CE",
      },
      {
        id: "earrings-hoop",
        type: "earrings",
        label: "Kółka srebrne",
        color: "#DCDCE3",
        accent: "#8E8E98",
      },
      {
        id: "glasses-paris",
        type: "glasses",
        label: "Okulary Paris",
        color: "#19191E",
        accent: "#EBC3D2",
      },
    ],
  },
];
