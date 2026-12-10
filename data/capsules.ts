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

export interface AccessoryOverlay {
  id: string;
  type: "bag" | "glasses";
  label: string;
  image: string;
  defaultPos: { x: number; y: number };
  defaultScale: number;
  hint: string;
}

export interface Capsule {
  id: string;
  name: string;
  tagline: string;
  collection: string;
  image: string;
  price4Days: number;
  retailReference: number;
  occasions: OccasionId[];
  bestBodyShapes: BodyShapeId[];
  bodyShapeFitNote: Record<BodyShapeId, string>;
  moods: MoodId[];
  seasons: SeasonId[];
  cutHighlights: string[];
  items: {
    main: string;
    bag: string;
    jewelry: string;
  };
  colorLabel: string;
  fabricNote: string;
  arAccessories: AccessoryOverlay[];
}

export interface OccasionCardMeta {
  id: OccasionId;
  code: string;
  title: string;
  subtitle: string;
  previewImage: string;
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
    code: "01",
    title: "Studniówka i bal",
    subtitle: "Kreacja maxi + dopasowane dodatki na jeden wieczór",
    previewImage: "/images/capsules/rose-velvet-prom.jpg",
  },
  {
    id: "biznes",
    code: "02",
    title: "Spotkanie biznesowe",
    subtitle: "Nowoczesny garnitur lub sukienka-marynarka",
    previewImage: "/images/capsules/power-graphite-suit.jpg",
  },
  {
    id: "wesele-gala",
    code: "03",
    title: "Wesele i gala",
    subtitle: "Satynowe midi lub suknia wieczorowa bez kupowania",
    previewImage: "/images/capsules/silver-mist-midi.jpg",
  },
  {
    id: "obrona-delegacja",
    code: "04",
    title: "Obrona i wyjazd",
    subtitle: "Minimalistyczna kapsuła gotowa do spakowania",
    previewImage: "/images/capsules/ivory-tailored-set.jpg",
  },
];

export const BODY_SHAPES: BodyShapeMeta[] = [
  {
    id: "klepsydra",
    label: "Klepsydra",
    shortDesc: "Zaznaczona talia, proporcjonalne ramiona i biodra",
    stylingGoal: "Podkreślenie talii i czystej, płynnej linii sylwetki",
  },
  {
    id: "gruszka",
    label: "Gruszka",
    shortDesc: "Smukłe ramiona i pełniejsza linia bioder",
    stylingGoal: "Akcent na linię ramion i miękko spływający dół",
  },
  {
    id: "prostokat",
    label: "Prostokąt",
    shortDesc: "Równa, smukła linia ramion, talii i bioder",
    stylingGoal: "Rzeźbienie talii drapowaniem, krojem kopertowym lub paskiem",
  },
  {
    id: "jablko",
    label: "Jabłko",
    shortDesc: "Pełniejsza górna partia ciała i zgrabne nogi",
    stylingGoal: "Dekolt V, wydłużenie pionu i lekka struktura kroju",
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
    description: "Satyna, lekki połysk i wyraźny efekt wieczorowy",
  },
  {
    id: "pewna-siebie",
    label: "Power & Business",
    description: "Ostre krawiectwo, spokojny autorytet i dress code",
  },
  {
    id: "nowoczesna-elegancja",
    label: "Nowoczesna elegancja",
    description: "Miękka klasyka w minimalistycznym wydaniu",
  },
  {
    id: "minimalizm",
    label: "Czysty minimalizm",
    description: "Prosta forma, szlachetna tkanina, zero zbędnych ozdób",
  },
];

export const SEASON_OPTIONS: { id: SeasonId; label: string }[] = [
  { id: "caloroczna", label: "Sala / Cały rok" },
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
    note: "Zara miewa lekko zaniżoną rozmiarówkę w dopasowanych krojach",
  },
  Mango: {
    offset: 0,
    note: "Mango odpowiada standardowi kapsuł DRESSBOX",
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

const AR_BAG_BLUSH: AccessoryOverlay = {
  id: "ar-bag-blush",
  type: "bag",
  label: "Kopertówka Blush Satin",
  image: "/images/accessories/bag-blush.png",
  defaultPos: { x: 64, y: 68 },
  defaultScale: 0.95,
  hint: "Przesuń na wysokość dłoni lub biodra, aby ocenić proporcje",
};

const AR_BAG_NOIR: AccessoryOverlay = {
  id: "ar-bag-noir",
  type: "bag",
  label: "Torebka Noir Leather",
  image: "/images/accessories/bag-noir.png",
  defaultPos: { x: 66, y: 66 },
  defaultScale: 1.0,
  hint: "Przesuń obok sylwetki, aby sprawdzić rozmiar i kontrast koloru",
};

const AR_GLASSES_NOIR: AccessoryOverlay = {
  id: "ar-glasses-noir",
  type: "glasses",
  label: "Okulary Cat-Eye Noir",
  image: "/images/accessories/glasses-noir.png",
  defaultPos: { x: 50, y: 34 },
  defaultScale: 0.85,
  hint: "Dopasuj skalę i kąt na wysokości oczu w kamerze lub na zdjęciu",
};

export const CAPSULES: Capsule[] = [
  {
    id: "rose-velvet-prom",
    name: "Rose Satin Prom",
    tagline: "Pudroworóżowa suknia maxi z gorsetową górą i subtelnym rozcięciem",
    collection: "Studniówka",
    image: "/images/capsules/rose-velvet-prom.jpg",
    price4Days: 149,
    retailReference: 890,
    occasions: ["studniowka", "wesele-gala"],
    bestBodyShapes: ["klepsydra", "gruszka", "petite"],
    bodyShapeFitNote: {
      klepsydra: "Gorsetowe cięcie podkreśla naturalne wcięcie w talii.",
      gruszka: "Odkryta linia ramion równoważy biodra, a miękki dół spływa lekko.",
      prostokat: "Wyprofilowany gorset buduje wyraźną linię talii.",
      jablko: "Wyprofilowany dekolt wydłuża szyję, a lejący dół daje swobodę.",
      petite: "Pionowe rozcięcie optycznie wydłuża nogi bez przytłaczania wzrostu.",
    },
    moods: ["wieczorowy-blask", "nowoczesna-elegancja"],
    seasons: ["caloroczna", "jesien-zima", "wiosna-lato"],
    cutHighlights: ["Gorsetowa talia", "Rozcięcie na nodze", "Jedwabisty połysk"],
    items: {
      main: "Suknia maxi Rose Satin z modelowanym gorsetem",
      bag: "Satynowa pudroworóżowa kopertówka ze srebrnym zapięciem",
      jewelry: "Delikatne kolczyki z perłą słodkowodną",
    },
    colorLabel: "Pudrowy róż / Srebro",
    fabricNote: "Grubsza satyna wiskozowa, nie prześwituje i płynnie pracuje w tańcu.",
    arAccessories: [AR_BAG_BLUSH, AR_GLASSES_NOIR],
  },
  {
    id: "noir-editorial-gown",
    name: "Noir Atelier Gown",
    tagline: "Czarna suknia wieczorowa z asymetrycznym ramieniem i drapowaniem",
    collection: "Studniówka & Gala",
    image: "/images/capsules/noir-editorial-gown.jpg",
    price4Days: 169,
    retailReference: 1120,
    occasions: ["studniowka", "wesele-gala"],
    bestBodyShapes: ["klepsydra", "jablko", "prostokat"],
    bodyShapeFitNote: {
      klepsydra: "Dopasowana linia i delikatne drapowanie podkreślają symetrię.",
      gruszka: "Asymetryczne ramię przyciąga wzrok w górę i wysmukla biodra.",
      prostokat: "Skośne drapowanie w pasie rzeźbi talię bez sztywności.",
      jablko: "Asymetryczny dekolt i czerń wysmuklają górną partię sylwetki.",
      petite: "Jednolita czerń tworzy długą pionową linię, która dodaje wzrostu.",
    },
    moods: ["wieczorowy-blask", "pewna-siebie", "minimalizm"],
    seasons: ["caloroczna", "jesien-zima"],
    cutHighlights: ["Asymetryczne ramię", "Drapowanie w talii", "Głęboka czerń"],
    items: {
      main: "Czarna suknia wieczorowa maxi z krepy satynowej",
      bag: "Strukturalna czarna torebka wieczorowa ze srebrnym detalem",
      jewelry: "Smukłe srebrne kolczyki-kropelki",
    },
    colorLabel: "Czerń / Srebro",
    fabricNote: "Elastyczna krepa satynowa — wygoda przez cały wieczór.",
    arAccessories: [AR_BAG_NOIR, AR_GLASSES_NOIR],
  },
  {
    id: "power-graphite-suit",
    name: "Power Graphite Suit",
    tagline: "Grafitowy garnitur krawiecki z jedwabnym topem w odcieniu śmietanki",
    collection: "Biznes",
    image: "/images/capsules/power-graphite-suit.jpg",
    price4Days: 139,
    retailReference: 980,
    occasions: ["biznes", "obrona-delegacja"],
    bestBodyShapes: ["prostokat", "jablko", "klepsydra"],
    bodyShapeFitNote: {
      klepsydra: "Taliowana marynarka na jeden guzik zachowuje proporcje pas–biodra.",
      gruszka: "Wyraźna linia ramion marynarki idealnie wyrównuje sylwetkę.",
      prostokat: "Strukturalne ramiona i prosty kant tworzą dopracowaną formę.",
      jablko: "Głęboka klapa w literę V i proste spodnie wysmuklają pion.",
      petite: "Spodnie z wyższym stanem wydłużają nogi przy obcasie.",
    },
    moods: ["pewna-siebie", "minimalizm", "nowoczesna-elegancja"],
    seasons: ["caloroczna", "jesien-zima", "wiosna-lato"],
    cutHighlights: ["Taliowana marynarka", "Wysoki stan spodni", "Jedwabny top V"],
    items: {
      main: "Grafitowy garnitur damski + jedwabny top ivory",
      bag: "Czarna skórzana torebka strukturalna",
      jewelry: "Minimalistyczne kolczyki i oprawki biznesowe",
    },
    colorLabel: "Grafit / Śmietanka / Czerń",
    fabricNote: "Oddychająca wełna z wiskozą, odporna na zagniecenia w podróży.",
    arAccessories: [AR_BAG_NOIR, AR_GLASSES_NOIR],
  },
  {
    id: "rose-quartz-blazer",
    name: "Blush Blazer Dress",
    tagline: "Dwurzędowa sukienka-marynarka w przydymionym różu z czarnym paskiem",
    collection: "Biznes & Koktajl",
    image: "/images/capsules/rose-quartz-blazer.jpg",
    price4Days: 129,
    retailReference: 760,
    occasions: ["biznes", "obrona-delegacja", "wesele-gala"],
    bestBodyShapes: ["gruszka", "jablko", "petite"],
    bodyShapeFitNote: {
      klepsydra: "Skórzany pasek w talii akcentuje proporcje sylwetki.",
      gruszka: "Konstrukcja ramion i klapy przyciągają uwagę do górnej partii.",
      prostokat: "Dwurzędowe zapięcie i pasek budują wyraźne wcięcie w talii.",
      jablko: "Dekolt V i długość nad kolano eksponują zgrabne nogi.",
      petite: "Zwarta, krótsza forma perfekcyjnie leży na niższym wzroście.",
    },
    moods: ["pewna-siebie", "nowoczesna-elegancja"],
    seasons: ["caloroczna", "wiosna-lato", "jesien-zima"],
    cutHighlights: ["Dwurzędowy krój", "Czarny pasek w talii", "Dekolt V"],
    items: {
      main: "Sukienka-marynarka w przydymionym różu z paskiem",
      bag: "Czarna minimalistyczna torebka ze srebrnym zapięciem",
      jewelry: "Subtelne kolczyki + nowoczesne okulary Cat-Eye",
    },
    colorLabel: "Przydymiony róż / Czerń",
    fabricNote: "Garniturowa tkanina o matowym splocie — trzyma formę cały dzień.",
    arAccessories: [AR_BAG_NOIR, AR_GLASSES_NOIR, AR_BAG_BLUSH],
  },
  {
    id: "silver-mist-midi",
    name: "Silver Mist Satin",
    tagline: "Satynowa sukienka kopertowa midi w chłodnej szarości z pudrowym akcentem",
    collection: "Wesele & Gala",
    image: "/images/capsules/silver-mist-midi.jpg",
    price4Days: 135,
    retailReference: 790,
    occasions: ["wesele-gala", "studniowka"],
    bestBodyShapes: ["gruszka", "klepsydra", "jablko"],
    bodyShapeFitNote: {
      klepsydra: "Kopertowe wiązanie dopasowuje talię co do centymetra.",
      gruszka: "Miękko spływający dół midi nie opina bioder.",
      prostokat: "Wiązanie z boku tworzy subtelną asymetrię i wcięcie.",
      jablko: "Kopertowy dekolt V wysmukla górę i dodaje lekkości.",
      petite: "Płynna linia midi z lekkim rozcięciem nie skraca sylwetki.",
    },
    moods: ["nowoczesna-elegancja", "minimalizm", "wieczorowy-blask"],
    seasons: ["wiosna-lato", "caloroczna"],
    cutHighlights: ["Kopertowy dekolt V", "Wiązanie w talii", "Chłodna satyna"],
    items: {
      main: "Kopertowa sukienka midi z jedwabistej satyny",
      bag: "Pudroworóżowa kopertówka ze srebrnym zapięciem",
      jewelry: "Delikatne srebrne kolczyki",
    },
    colorLabel: "Srebrzysta szarość / Jasny róż",
    fabricNote: "Lejąca satyna wiskozowa o chłodnym, szlachetnym połysku.",
    arAccessories: [AR_BAG_BLUSH, AR_GLASSES_NOIR],
  },
  {
    id: "ivory-tailored-set",
    name: "Pearl Gray Tailored",
    tagline: "Jasnoszary komplet z krótkim żakietem na perłowe guziki i spodniami z zakładkami",
    collection: "Obrona & Biznes",
    image: "/images/capsules/ivory-tailored-set.jpg",
    price4Days: 119,
    retailReference: 840,
    occasions: ["obrona-delegacja", "biznes"],
    bestBodyShapes: ["petite", "prostokat", "gruszka"],
    bodyShapeFitNote: {
      klepsydra: "Krótki żakiet kończy się w talii, akcentując proporcje.",
      gruszka: "Jasna góra z perłowymi detalami rozświetla ramiona i twarz.",
      prostokat: "Zakładki przy pasie i krótki żakiet budują kobiecą linię X.",
      jablko: "Pionowa linia spodni i lekka konstrukcja żakietu wysmuklają.",
      petite: "Krótszy żakiet + wysoki stan optycznie wydłużają nogi.",
    },
    moods: ["minimalizm", "nowoczesna-elegancja", "pewna-siebie"],
    seasons: ["wiosna-lato", "caloroczna"],
    cutHighlights: ["Krótki żakiet", "Spodnie z zakładkami", "Perłowe guziki"],
    items: {
      main: "Jasnoszary żakiet + spodnie z wysokim stanem",
      bag: "Czarna geometryczna torebka skórzana",
      jewelry: "Minimalistyczne sztyfty z perłą",
    },
    colorLabel: "Jasna szarość / Czerń / Perła",
    fabricNote: "Miękka tkanina kostiumowa z elastanem — idealna na wyjazd i obronę.",
    arAccessories: [AR_BAG_NOIR, AR_GLASSES_NOIR],
  },
  {
    id: "blush-tulle-dream",
    name: "Blush Tulle Atelier",
    tagline: "Zwiewna suknia tiulowa w jasnym różu z satynową taśmą w talii",
    collection: "Studniówka",
    image: "/images/capsules/blush-tulle-dream.jpg",
    price4Days: 159,
    retailReference: 960,
    occasions: ["studniowka", "wesele-gala"],
    bestBodyShapes: ["gruszka", "prostokat", "petite"],
    bodyShapeFitNote: {
      klepsydra: "Satynowa taśma wyraźnie zbiera i podkreśla talię.",
      gruszka: "Rozkloszowana litera A lekko opływa biodra i świetnie pracuje w ruchu.",
      prostokat: "Kopertowa góra i warstwowy tiul nadają kobiecych proporcji.",
      jablko: "Wyższe odcięcie i dekolt V odciążają środkową partię sylwetki.",
      petite: "Asymetryczne warstwy tiulu dodają lekkości bez ciężkości.",
    },
    moods: ["wieczorowy-blask", "nowoczesna-elegancja"],
    seasons: ["caloroczna", "wiosna-lato", "jesien-zima"],
    cutHighlights: ["Krój litery A", "Satynowa talia", "Warstwowy tiul francuski"],
    items: {
      main: "Suknia tiulowa Blush Atelier z satynową podszewką",
      bag: "Satynowa kopertówka w odcieniu pudrowego różu",
      jewelry: "Drobne wiszące kolczyki w tonacji srebra",
    },
    colorLabel: "Jasny róż / Perłowa szarość",
    fabricNote: "Miękki tiul francuski na oddychającej wiskozowej podszewce.",
    arAccessories: [AR_BAG_BLUSH, AR_GLASSES_NOIR],
  },
  {
    id: "smart-noir-boucle",
    name: "Noir & Bouclé Paris",
    tagline: "Czarna sukienka ołówkowa + krótki żakiet bouclé w szaro-różowym melanżu",
    collection: "Obrona & Spotkanie",
    image: "/images/capsules/smart-noir-boucle.jpg",
    price4Days: 109,
    retailReference: 720,
    occasions: ["obrona-delegacja", "biznes"],
    bestBodyShapes: ["klepsydra", "jablko", "petite"],
    bodyShapeFitNote: {
      klepsydra: "Ołówkowa baza i krótki żakiet eksponują linię talii.",
      gruszka: "Strukturalny żakiet bouclé optycznie wyrównuje ramiona z biodrami.",
      prostokat: "Kontrastowy podział góra–dół naturalnie modeluje sylwetkę.",
      jablko: "Czarny pion sukienki pod rozpiętym żakietem wysmukla figurę.",
      petite: "Krótki żakiet zachowuje lekkie, nowoczesne proporcje.",
    },
    moods: ["minimalizm", "nowoczesna-elegancja", "pewna-siebie"],
    seasons: ["jesien-zima", "caloroczna"],
    cutHighlights: ["Krótki żakiet bouclé", "Czarna baza ołówkowa", "Paryski szyk"],
    items: {
      main: "Czarna sukienka midi + żakiet bouclé w melanżu szaro-różowym",
      bag: "Czarna skórzana torebka strukturalna",
      jewelry: "Klasyczne srebrne kolczyki-kółka",
    },
    colorLabel: "Czerń / Szaro-różowy melanż",
    fabricNote: "Szlachetna dzianina wiskozowa i miękkie bouclé — na formalne okazje.",
    arAccessories: [AR_BAG_NOIR, AR_GLASSES_NOIR],
  },
];
