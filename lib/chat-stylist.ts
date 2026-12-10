import {
  BODY_SHAPES,
  BodyShapeId,
  MoodId,
  OCCASION_CARDS,
  OccasionId,
  SeasonId,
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
    text: "Cześć! Jestem Twoją stylistką AI w DRESSBOX. Na jaką okazję się szykujesz i jakiego ubrania potrzebujesz? Napisz np. o studniówce, spotkaniu biznesowym, swojej sylwetce albo budżecie — dobiorę dla Ciebie 3 gotowe kapsuły.",
  },
];

export const QUICK_PROMPTS: string[] = [
  "Szykuję się na studniówkę, sylwetka klepsydra, budżet do 170 zł",
  "Potrzebuję zestawu na ważne spotkanie biznesowe, minimalistycznie",
  "Idę na wesele wiosną, mam sylwetkę gruszki, do 150 zł",
  "Mam obronę pracy i jestem drobna (160 cm), szukam elegancji",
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
    normalized.includes("garnitur") ||
    normalized.includes("prac")
  ) {
    detectedOccasion = "biznes";
  } else if (
    normalized.includes("wesel") ||
    normalized.includes("gal") ||
    normalized.includes("bankiet") ||
    normalized.includes("wieczor")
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

  // Detect mood
  let detectedMood: MoodId | undefined;
  if (
    normalized.includes("blask") ||
    normalized.includes("glamour") ||
    normalized.includes("efekt") ||
    normalized.includes("ksiezniczk") ||
    normalized.includes("tiul")
  ) {
    detectedMood = "wieczorowy-blask";
  } else if (
    normalized.includes("pewn") ||
    normalized.includes("power") ||
    normalized.includes("mocn") ||
    normalized.includes("profesjonal")
  ) {
    detectedMood = "pewna-siebie";
  } else if (
    normalized.includes("minimal") ||
    normalized.includes("prost") ||
    normalized.includes("skromn")
  ) {
    detectedMood = "minimalizm";
  } else if (
    normalized.includes("elegan") ||
    normalized.includes("klasycz") ||
    normalized.includes("szyk")
  ) {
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
    normalized.includes("czerwi") ||
    normalized.includes("lipi") ||
    normalized.includes("sierpi")
  ) {
    detectedSeason = "wiosna-lato";
    detectedTags.push("Pora roku: Wiosna / Lato");
  } else if (
    normalized.includes("zim") ||
    normalized.includes("jesie") ||
    normalized.includes("stycz") ||
    normalized.includes("lut") ||
    normalized.includes("listopad") ||
    normalized.includes("grudzi")
  ) {
    detectedSeason = "jesien-zima";
    detectedTags.push("Pora roku: Jesień / Zima");
  }
  if (detectedSeason) {
    updates.season = detectedSeason;
  }

  // Detect height (145-190 cm)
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

  // Detect budget (80-300 zł)
  const budgetMatch = normalized.match(/(?:do\s*)?(\d{2,3})\s*(?:zl|pln)/);
  if (budgetMatch) {
    const parsedBudget = Number(budgetMatch[1]);
    if (parsedBudget >= 90 && parsedBudget <= 300) {
      updates.maxBudget = Math.min(200, Math.max(110, parsedBudget));
      detectedTags.push(`Budżet: do ${updates.maxBudget} zł`);
    }
  }

  // Build natural Polish response
  const finalOccasion = updates.occasion ?? currentPrefs.occasion;
  const occasionName =
    OCCASION_CARDS.find((o) => o.id === finalOccasion)?.title ?? "to wydarzenie";

  if (detectedTags.length === 0) {
    return {
      reply:
        "Super, chętnie pomogę! Napisz proszę, czy szykujesz się na studniówkę, spotkanie biznesowe, wesele czy obronę — albo kliknij różowo-szary kafelek okazji poniżej. Możesz też dodać typ swojej sylwetki.",
      updates,
      detectedTags,
      readyToShowCapsules: false,
    };
  }

  const missingShape = !updates.bodyShape;
  const followUp = missingShape
    ? " Ustawiłam już wstępne kapsuły — w kroku poniżej możesz jeszcze doprecyzować typ sylwetki i rozmiar z noszonych marek."
    : " Dopasowałam kroje do Twojej sylwetki oraz wydarzenia — poniżej czekają już 3 gotowe kapsuły DRESSBOX!";

  return {
    reply: `Brzmi świetnie! Dla okazji „${occasionName}” przygotowałam propozycje kompletnych zestawów (ubranie + dodatki).${followUp}`,
    updates,
    detectedTags,
    readyToShowCapsules: true,
  };
}
