import {
  BODY_SHAPES,
  BodyShapeId,
  MoodId,
  OCCASION_CARDS,
  OccasionId,
  SeasonId,
  SizeCode,
} from "@/data/capsules";
import { UserPreferences } from "@/lib/personalization";

export interface ChatMessage {
  id: string;
  sender: "ai" | "user";
  text: string;
  detectedTags?: string[];
}

export interface ChatAnalysisResult {
  reply: string;
  updates: Partial<UserPreferences>;
  detectedTags: string[];
  readyToShowCapsules: boolean;
}

export const INITIAL_CHAT_MESSAGES: ChatMessage[] = [
  {
    id: "welcome-1",
    sender: "ai",
    text: "Cześć! Na jaką okazję się szykujesz? Napisz np. o studniówce, gali, spotkaniu biznesowym, swojej sylwetce i rozmiarze (np. gruszka XL albo petite S).",
  },
];

function normalizePolish(input: string): string {
  return input
    .toLowerCase()
    .replaceAll("ą", "a")
    .replaceAll("ć", "c")
    .replaceAll("ę", "e")
    .replaceAll("ł", "l")
    .replaceAll("ń", "n")
    .replaceAll("ó", "o")
    .replaceAll("ś", "s")
    .replaceAll("ź", "z")
    .replaceAll("ż", "z");
}

export function analyzeStylistMessage(
  rawText: string,
  currentPrefs: UserPreferences
): ChatAnalysisResult {
  const normalized = normalizePolish(rawText);
  const updates: Partial<UserPreferences> = {};
  const detectedTags: string[] = [];

  // Detect occasion
  let detectedOccasion: OccasionId | undefined;
  if (
    normalized.includes("studniowk") ||
    normalized.includes("polmet") ||
    normalized.includes("matur") ||
    normalized.includes("bal")
  ) {
    detectedOccasion = "studniowka";
  } else if (
    normalized.includes("biznes") ||
    normalized.includes("spotkani") ||
    normalized.includes("biur") ||
    normalized.includes("konferencj") ||
    normalized.includes("negocjacj") ||
    normalized.includes("garnitur")
  ) {
    detectedOccasion = "biznes";
  } else if (
    normalized.includes("wesel") ||
    normalized.includes("gal") ||
    normalized.includes("bankiet") ||
    normalized.includes("koktajl")
  ) {
    detectedOccasion = "wesele-gala";
  } else if (
    normalized.includes("obron") ||
    normalized.includes("delegacj") ||
    normalized.includes("wyjazd") ||
    normalized.includes("rozmow") ||
    normalized.includes("egzamin")
  ) {
    detectedOccasion = "obrona-delegacja";
  }

  if (detectedOccasion) {
    updates.occasion = detectedOccasion;
    const title = OCCASION_CARDS.find((o) => o.id === detectedOccasion)?.title;
    if (title) detectedTags.push(`Okazja: ${title}`);
  }

  // Detect body shape
  let detectedShape: BodyShapeId | undefined;
  if (normalized.includes("klepsydr") || normalized.includes("tali")) {
    detectedShape = "klepsydra";
  } else if (normalized.includes("gruszk") || normalized.includes("biodr")) {
    detectedShape = "gruszka";
  } else if (normalized.includes("prostokat") || normalized.includes("prosta")) {
    detectedShape = "prostokat";
  } else if (normalized.includes("jablk") || normalized.includes("brzusz")) {
    detectedShape = "jablko";
  } else if (
    normalized.includes("drobn") ||
    normalized.includes("nisk") ||
    normalized.includes("petite")
  ) {
    detectedShape = "petite";
  }

  if (detectedShape) {
    updates.bodyShape = detectedShape;
    const label = BODY_SHAPES.find((s) => s.id === detectedShape)?.label;
    if (label) detectedTags.push(`Sylwetka: ${label}`);
  }

  // Detect size (XS, S, M, L, XL, plus size, curvy)
  let detectedSize: SizeCode | undefined;
  if (
    /\bxl\b/.test(normalized) ||
    normalized.includes("plus size") ||
    normalized.includes("curvy") ||
    normalized.includes("peln")
  ) {
    detectedSize = "XL";
  } else if (/\bxs\b/.test(normalized)) {
    detectedSize = "XS";
  } else if (/(?:rozmiar\s*)?\bl\b/.test(normalized)) {
    detectedSize = "L";
  } else if (/(?:rozmiar\s*)?\bm\b/.test(normalized)) {
    detectedSize = "M";
  } else if (/(?:rozmiar\s*)?\bs\b/.test(normalized)) {
    detectedSize = "S";
  }

  if (detectedSize) {
    updates.brandSize = detectedSize;
    detectedTags.push(`Rozmiar: ${detectedSize}`);
  }

  // Detect mood
  let detectedMood: MoodId | undefined;
  if (
    normalized.includes("blask") ||
    normalized.includes("glamour") ||
    normalized.includes("efekt") ||
    normalized.includes("tiul")
  ) {
    detectedMood = "wieczorowy-blask";
  } else if (
    normalized.includes("pewn") ||
    normalized.includes("power") ||
    normalized.includes("profesjonal")
  ) {
    detectedMood = "pewna-siebie";
  } else if (normalized.includes("minimal") || normalized.includes("prost")) {
    detectedMood = "minimalizm";
  } else if (normalized.includes("elegan") || normalized.includes("klasycz")) {
    detectedMood = "nowoczesna-elegancja";
  } else if (detectedOccasion === "studniowka") {
    detectedMood = "wieczorowy-blask";
  } else if (detectedOccasion === "biznes") {
    detectedMood = "pewna-siebie";
  }

  if (detectedMood) {
    updates.mood = detectedMood;
  }

  // Detect season
  let detectedSeason: SeasonId | undefined;
  if (
    normalized.includes("wiosn") ||
    normalized.includes("lat") ||
    normalized.includes("maj") ||
    normalized.includes("czerwi")
  ) {
    detectedSeason = "wiosna-lato";
    detectedTags.push("Pora roku: Wiosna / Lato");
  } else if (
    normalized.includes("zim") ||
    normalized.includes("jesie") ||
    normalized.includes("stycz") ||
    normalized.includes("lut")
  ) {
    detectedSeason = "jesien-zima";
    detectedTags.push("Pora roku: Jesień / Zima");
  }
  if (detectedSeason) {
    updates.season = detectedSeason;
  }

  // Detect height (148-190 cm)
  const heightMatch = normalized.match(/(1[4-9][0-9])\s*cm/);
  if (heightMatch) {
    const parsedHeight = Number(heightMatch[1]);
    if (parsedHeight >= 148 && parsedHeight <= 190) {
      updates.heightCm = parsedHeight;
      detectedTags.push(`Wzrost: ${parsedHeight} cm`);
      if (parsedHeight <= 161 && !detectedShape) {
        updates.bodyShape = "petite";
        detectedTags.push("Sylwetka: Drobna (Petite)");
      }
    }
  }

  // Detect budget (90-300 zł)
  const budgetMatch = normalized.match(/(?:do\s*)?(\d{2,3})\s*(?:zl|pln)/);
  if (budgetMatch) {
    const parsedBudget = Number(budgetMatch[1]);
    if (parsedBudget >= 90 && parsedBudget <= 300) {
      updates.maxBudget = Math.min(200, Math.max(110, parsedBudget));
      detectedTags.push(`Budżet: do ${updates.maxBudget} zł`);
    }
  }

  const finalOccasion = updates.occasion ?? currentPrefs.occasion;
  const occasionMeta = OCCASION_CARDS.find((o) => o.id === finalOccasion);
  const occasionName = occasionMeta?.title ?? "to wydarzenie";
  const occasionCount = occasionMeta?.count ?? 14;

  if (detectedTags.length === 0) {
    return {
      reply:
        "Opisz swoją okazję (studniówka, spotkanie biznesowe, gala/wesele albo obrona), sylwetkę i rozmiar — np. «studniówka, gruszka XL» — albo wybierz szafę poniżej.",
      updates,
      detectedTags,
      readyToShowCapsules: false,
    };
  }

  return {
    reply: `Gotowe! Ustawiłam dedykowaną kolekcję ${occasionCount} stylizacji „${occasionName}” z dopasowaniem reprezentacji sylwetki i rozmiaru.`,
    updates,
    detectedTags,
    readyToShowCapsules: true,
  };
}
