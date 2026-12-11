import { CAPSULE_SEEDS } from "@/data/catalog-seeds";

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

export type ModelProfile = "curvy-xl" | "petite" | "regular";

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
  occasion: OccasionId;
  modelProfile: ModelProfile;
  modelProfileLabel: string;
  image: string;
  price4Days: number;
  retailReference: number;
  bestBodyShapes: BodyShapeId[];
  bodyShapeFitNote: Record<BodyShapeId, string>;
  moods: MoodId[];
  seasons: SeasonId[];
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
  countLabel: string;
  count: number;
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

const countByOccasion = (occ: OccasionId): number =>
  CAPSULE_SEEDS.filter((s) => s.occasion === occ).length;

export const OCCASION_CARDS: OccasionCardMeta[] = [
  {
    id: "studniowka",
    code: "01",
    title: "Studniówka i bal",
    subtitle: `${countByOccasion("studniowka")} unikalnych kreacji balowych i studniówkowych`,
    countLabel: `${countByOccasion("studniowka")} stylizacji`,
    count: countByOccasion("studniowka"),
    previewImage: "/images/capsules/rose-velvet-prom.jpg",
  },
  {
    id: "biznes",
    code: "02",
    title: "Spotkanie biznesowe",
    subtitle: `${countByOccasion("biznes")} garniturów, marynarek i sukienek executive`,
    countLabel: `${countByOccasion("biznes")} stylizacji`,
    count: countByOccasion("biznes"),
    previewImage: "/images/capsules/power-graphite-suit.jpg",
  },
  {
    id: "wesele-gala",
    code: "03",
    title: "Wesele i gala",
    subtitle: `${countByOccasion("wesele-gala")} odrębnych sukien galowych i koktajlowych`,
    countLabel: `${countByOccasion("wesele-gala")} stylizacji`,
    count: countByOccasion("wesele-gala"),
    previewImage: "/images/capsules/silver-mist-midi.jpg",
  },
  {
    id: "obrona-delegacja",
    code: "04",
    title: "Obrona i wyjazd",
    subtitle: `${countByOccasion("obrona-delegacja")} smart-eleganckich kapsuł bez ciężkiej walizki`,
    countLabel: `${countByOccasion("obrona-delegacja")} stylizacji`,
    count: countByOccasion("obrona-delegacja"),
    previewImage: "/images/capsules/rose-quartz-blazer.jpg",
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

export const MODEL_PROFILE_LABELS: Record<ModelProfile, string> = {
  "curvy-xl": "Reprezentacja L–XL (Curvy)",
  petite: "Reprezentacja Petite",
  regular: "Reprezentacja XS–M",
};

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

const COLLECTION_NAMES: Record<OccasionId, string> = {
  studniowka: "Studniówka i bal",
  "wesele-gala": "Wesele i gala",
  biznes: "Spotkanie biznesowe",
  "obrona-delegacja": "Obrona i wyjazd",
};

function buildFitNotes(
  bestShapes: BodyShapeId[],
  profile: ModelProfile
): Record<BodyShapeId, string> {
  const sizeHint =
    profile === "curvy-xl"
      ? "Krój skalibrowany pod rozmiary L–XL daje swobodę i pewnie modeluje krągłości."
      : profile === "petite"
        ? "Skala petite zachowuje lekkie proporcje bez skracania długości."
        : "Wyważona konstrukcja kroju płynnie pracuje w ruchu.";

  return {
    klepsydra: bestShapes.includes("klepsydra")
      ? `Podkreśla naturalne wcięcie w talii i proporcje ramion oraz bioder. ${sizeHint}`
      : `Miękka linia dobrze układa się na talii — świetnie komponuje się z paskiem. ${sizeHint}`,
    gruszka: bestShapes.includes("gruszka")
      ? `Równoważy linię ramion z pełniejszymi biodrami i wysmukla sylwetkę. ${sizeHint}`
      : `Zapewnia swobodę w linii bioder oraz lekki akcent w górnej partii. ${sizeHint}`,
    prostokat: bestShapes.includes("prostokat")
      ? `Modeluje talię dzięki cięciom, strukturze ramion lub drapowaniu. ${sizeHint}`
      : `Tworzy nowoczesną, dopracowaną linię z delikatnym zaznaczeniem pasa. ${sizeHint}`,
    jablko: bestShapes.includes("jablko")
      ? `Pionowe linie i dopracowany dekolt optycznie wydłużają sylwetkę. ${sizeHint}`
      : `Lekka konstrukcja materiału daje komfort w talii i eksponuje nogi. ${sizeHint}`,
    petite: bestShapes.includes("petite")
      ? `Idealna proporcja dla drobnej sylwetki — optycznie dodaje kilku centymetrów. ${sizeHint}`
      : `W połączeniu z obcasem buduje długą, smukłą linię. ${sizeHint}`,
  };
}

export const CAPSULES: Capsule[] = CAPSULE_SEEDS.map((seed) => {
  const bagItem =
    seed.arBagType === "blush"
      ? "Pudroworóżowa satynowa kopertówka ze srebrnym zapięciem"
      : "Czarna minimalistyczna torebka skórzana ze srebrnym detalem";

  const jewelryItem =
    seed.occasion === "studniowka" || seed.occasion === "wesele-gala"
      ? "Delikatne srebrne kolczyki i subtelna bransoletka wieczorowa"
      : "Minimalistyczne kolczyki-sztyfty i oprawki Cat-Eye";

  const arAccessories: AccessoryOverlay[] =
    seed.arBagType === "blush"
      ? [AR_BAG_BLUSH, AR_GLASSES_NOIR, AR_BAG_NOIR]
      : [AR_BAG_NOIR, AR_GLASSES_NOIR, AR_BAG_BLUSH];

  return {
    id: seed.id,
    name: seed.name,
    tagline: seed.tagline,
    collection: COLLECTION_NAMES[seed.occasion],
    occasion: seed.occasion,
    modelProfile: seed.modelProfile,
    modelProfileLabel: MODEL_PROFILE_LABELS[seed.modelProfile],
    image: seed.image,
    price4Days: seed.price4Days,
    retailReference: seed.retailReference,
    bestBodyShapes: seed.bestBodyShapes,
    bodyShapeFitNote: buildFitNotes(seed.bestBodyShapes, seed.modelProfile),
    moods: seed.moods,
    seasons: ["caloroczna", "wiosna-lato", "jesien-zima"],
    items: {
      main: seed.mainItem,
      bag: bagItem,
      jewelry: jewelryItem,
    },
    colorLabel: seed.colorLabel,
    fabricNote:
      seed.occasion === "biznes" || seed.occasion === "obrona-delegacja"
        ? "Oddychająca tkanina krawiecka odporna na zagniecenia — komfort przez cały dzień."
        : "Szlachetna tkanina wieczorowa na miękkiej podszewce — płynny ruch i lekkość.",
    arAccessories,
  };
});
