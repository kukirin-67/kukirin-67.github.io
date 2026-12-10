import {
  BODY_SHAPES,
  BodyShapeId,
  BrandName,
  CAPSULES,
  Capsule,
  MOOD_OPTIONS,
  MoodId,
  OCCASION_CARDS,
  OccasionId,
  SEASON_OPTIONS,
  SeasonId,
  SizeCode,
} from "@/data/capsules";
import { SizeRecommendation, calculateRecommendedSize } from "@/lib/sizing";

export interface UserPreferences {
  occasion: OccasionId;
  bodyShape: BodyShapeId;
  mood: MoodId;
  season: SeasonId;
  maxBudget: number;
  heightCm: number;
  brand: BrandName;
  brandSize: SizeCode;
}

export interface ReasonItem {
  label: string;
  points: number;
  maxPoints: number;
  detail: string;
}

export interface ScoredCapsule {
  capsule: Capsule;
  matchPercent: number;
  isPersonalized: boolean;
  reasons: ReasonItem[];
  bodyShapeTip: string;
  sizeRecommendation: SizeRecommendation;
}

export const DEFAULT_PREFERENCES: UserPreferences = {
  occasion: "studniowka",
  bodyShape: "klepsydra",
  mood: "wieczorowy-blask",
  season: "caloroczna",
  maxBudget: 170,
  heightCm: 167,
  brand: "Zara",
  brandSize: "S",
};

export function rankCapsules(
  prefs: UserPreferences,
  personalizationEnabled: boolean
): ScoredCapsule[] {
  const sizeRecommendation = calculateRecommendedSize(
    prefs.heightCm,
    prefs.brand,
    prefs.brandSize,
    prefs.bodyShape
  );

  if (!personalizationEnabled) {
    return CAPSULES.map((capsule) => ({
      capsule,
      matchPercent: 0,
      isPersonalized: false,
      reasons: [],
      bodyShapeTip: capsule.bodyShapeFitNote[prefs.bodyShape],
      sizeRecommendation,
    }));
  }

  const occasionLabel =
    OCCASION_CARDS.find((o) => o.id === prefs.occasion)?.title ?? prefs.occasion;
  const shapeLabel =
    BODY_SHAPES.find((s) => s.id === prefs.bodyShape)?.label ?? prefs.bodyShape;
  const moodLabel =
    MOOD_OPTIONS.find((m) => m.id === prefs.mood)?.label ?? prefs.mood;
  const seasonLabel =
    SEASON_OPTIONS.find((s) => s.id === prefs.season)?.label ?? prefs.season;

  const scored: ScoredCapsule[] = CAPSULES.map((capsule) => {
    const reasons: ReasonItem[] = [];

    // 1. Occasion (35%)
    const occasionPrimary = capsule.occasions[0] === prefs.occasion;
    const occasionMatch = capsule.occasions.includes(prefs.occasion);
    const occasionPoints = occasionPrimary ? 35 : occasionMatch ? 28 : 8;
    reasons.push({
      label: `Okazja: ${occasionLabel}`,
      points: occasionPoints,
      maxPoints: 35,
      detail: occasionPrimary
        ? "Kapsuła zaprojektowana specjalnie na to wydarzenie"
        : occasionMatch
          ? "Sprawdzi się również w dress code’ie tej okazji"
          : "Alternatywna propozycja z innej kategorii",
    });

    // 2. Body shape (25%)
    const shapeMatch = capsule.bestBodyShapes.includes(prefs.bodyShape);
    const shapePoints = shapeMatch ? 25 : 14;
    reasons.push({
      label: `Sylwetka: ${shapeLabel}`,
      points: shapePoints,
      maxPoints: 25,
      detail: capsule.bodyShapeFitNote[prefs.bodyShape],
    });

    // 3. Mood (20%)
    const moodMatch = capsule.moods.includes(prefs.mood);
    const moodPoints = moodMatch ? 20 : 9;
    reasons.push({
      label: `Styl i nastrój: ${moodLabel}`,
      points: moodPoints,
      maxPoints: 20,
      detail: moodMatch
        ? "Paleta, fason i dodatki odpowiadają wybranemu klimatowi"
        : "Subtelnie inny charakter — ciekawa alternatywa",
    });

    // 4. Budget (15%)
    const withinBudget = capsule.price4Days <= prefs.maxBudget;
    const closeToBudget = capsule.price4Days <= prefs.maxBudget + 20;
    const budgetPoints = withinBudget ? 15 : closeToBudget ? 9 : 4;
    reasons.push({
      label: `Budżet ≤ ${prefs.maxBudget} zł`,
      points: budgetPoints,
      maxPoints: 15,
      detail: withinBudget
        ? `Cena ${capsule.price4Days} zł za 4 dni mieści się w Twoim budżecie`
        : `Cena ${capsule.price4Days} zł za 4 dni lekko przekracza wybrany limit`,
    });

    // 5. Season (5%)
    const seasonMatch =
      capsule.seasons.includes(prefs.season) ||
      capsule.seasons.includes("caloroczna");
    const seasonPoints = seasonMatch ? 5 : 2;
    reasons.push({
      label: `Pora roku: ${seasonLabel}`,
      points: seasonPoints,
      maxPoints: 5,
      detail: seasonMatch
        ? "Gramatura tkaniny odpowiednia na ten termin"
        : "Wymaga okrycia wierzchniego w chłodniejszy wieczór",
    });

    const total = reasons.reduce((sum, item) => sum + item.points, 0);

    return {
      capsule,
      matchPercent: Math.min(99, total),
      isPersonalized: true,
      reasons,
      bodyShapeTip: capsule.bodyShapeFitNote[prefs.bodyShape],
      sizeRecommendation,
    };
  });

  return scored.sort((a, b) => b.matchPercent - a.matchPercent);
}
