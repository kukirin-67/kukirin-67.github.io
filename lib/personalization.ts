import {
  BODY_SHAPES,
  BodyShapeId,
  BrandName,
  CAPSULES,
  Capsule,
  MODEL_PROFILE_LABELS,
  MOOD_OPTIONS,
  ModelProfile,
  MoodId,
  OCCASION_CARDS,
  OccasionId,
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
  matchesTargetProfile: boolean;
  targetProfile: ModelProfile;
  reasons: ReasonItem[];
  bodyShapeTip: string;
  sizeRecommendation: SizeRecommendation;
}

export const DEFAULT_PREFERENCES: UserPreferences = {
  occasion: "studniowka",
  bodyShape: "klepsydra",
  mood: "wieczorowy-blask",
  season: "caloroczna",
  maxBudget: 175,
  heightCm: 167,
  brand: "Zara",
  brandSize: "S",
};

export function resolveTargetModelProfile(
  prefs: UserPreferences,
  recommendedSize: SizeCode
): ModelProfile {
  // Size L or XL -> always prioritize authentic curvy / plus-size L-XL representation
  if (
    recommendedSize === "L" ||
    recommendedSize === "XL" ||
    prefs.brandSize === "L" ||
    prefs.brandSize === "XL"
  ) {
    return "curvy-xl";
  }

  // Petite body shape or height <= 162 cm -> authentic petite representation
  if (prefs.bodyShape === "petite" || prefs.heightCm <= 162) {
    return "petite";
  }

  return "regular";
}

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
  const targetProfile = resolveTargetModelProfile(
    prefs,
    sizeRecommendation.recommendedSize
  );

  // Neutral catalog when AI personalization is OFF (all studio capsules in fixed order)
  if (!personalizationEnabled) {
    return CAPSULES.map((capsule) => ({
      capsule,
      matchPercent: 0,
      isPersonalized: false,
      matchesTargetProfile: false,
      targetProfile,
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
  const targetProfileLabel = MODEL_PROFILE_LABELS[targetProfile];

  // Strictly disjoint collection: ONLY capsules belonging to the chosen occasion
  const occasionPool = CAPSULES.filter((c) => c.occasion === prefs.occasion);

  const scored: ScoredCapsule[] = occasionPool.map((capsule) => {
    const reasons: ReasonItem[] = [];

    // 1. Body-size & visual representation match (35 pts)
    const exactProfile = capsule.modelProfile === targetProfile;
    const profilePoints = exactProfile
      ? 35
      : targetProfile === "curvy-xl"
        ? 8
        : targetProfile === "petite"
          ? capsule.modelProfile === "regular"
            ? 14
            : 10
          : capsule.modelProfile === "petite"
            ? 18
            : 14;

    reasons.push({
      label: `Reprezentacja: ${targetProfileLabel}`,
      points: profilePoints,
      maxPoints: 35,
      detail: exactProfile
        ? `Zdjęcie i konstrukcja kroju odpowiadają Twojemu rozmiarowi (${sizeRecommendation.recommendedSize}) oraz proporcjom`
        : `Dostępna w Twoim rozmiarze ${sizeRecommendation.recommendedSize} (zdjęcie z linii ${capsule.modelProfileLabel.toLowerCase()})`,
    });

    // 2. Body shape tailoring match (25 pts)
    const shapeIndex = capsule.bestBodyShapes.indexOf(prefs.bodyShape);
    const shapePoints =
      shapeIndex === 0 ? 25 : shapeIndex > 0 ? 21 : 10;
    reasons.push({
      label: `Sylwetka: ${shapeLabel}`,
      points: shapePoints,
      maxPoints: 25,
      detail: capsule.bodyShapeFitNote[prefs.bodyShape],
    });

    // 3. Occasion exclusivity (20 pts)
    reasons.push({
      label: `Kolekcja: ${occasionLabel}`,
      points: 20,
      maxPoints: 20,
      detail: `Kreacja z dedykowanej, ${occasionPool.length}-elementowej kolekcji „${occasionLabel}”`,
    });

    // 4. Mood / style alignment (12 pts)
    const moodMatch = capsule.moods.includes(prefs.mood);
    const moodPoints = moodMatch ? 12 : 6;
    reasons.push({
      label: `Kierunek: ${moodLabel}`,
      points: moodPoints,
      maxPoints: 12,
      detail: moodMatch
        ? "Charakter tkaniny i dodatków odpowiada wybranemu klimatowi"
        : "Ciekawa wariacja stylistyczna w ramach tej samej okazji",
    });

    // 5. Budget fit (8 pts)
    const withinBudget = capsule.price4Days <= prefs.maxBudget;
    const closeBudget = capsule.price4Days <= prefs.maxBudget + 20;
    const budgetPoints = withinBudget ? 8 : closeBudget ? 5 : 2;
    reasons.push({
      label: `Budżet ≤ ${prefs.maxBudget} zł`,
      points: budgetPoints,
      maxPoints: 8,
      detail: withinBudget
        ? `Cena ${capsule.price4Days} zł za 4 dni mieści się w Twoim limicie`
        : `Cena ${capsule.price4Days} zł za 4 dni lekko przekracza wybrany limit`,
    });

    const total = reasons.reduce((sum, r) => sum + r.points, 0);

    return {
      capsule,
      matchPercent: Math.min(99, total),
      isPersonalized: true,
      matchesTargetProfile: exactProfile,
      targetProfile,
      reasons,
      bodyShapeTip: capsule.bodyShapeFitNote[prefs.bodyShape],
      sizeRecommendation,
    };
  });

  // Sort strictly by exact profile representation first, then total score
  return scored.sort((a, b) => {
    if (a.matchesTargetProfile !== b.matchesTargetProfile) {
      return a.matchesTargetProfile ? -1 : 1;
    }
    return b.matchPercent - a.matchPercent;
  });
}
