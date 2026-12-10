import {
  BODY_SHAPES,
  BRAND_SIZING_RULES,
  BodyShapeId,
  BrandName,
  SIZE_OPTIONS,
  SizeCode,
} from "@/data/capsules";

export interface SizeRecommendation {
  recommendedSize: SizeCode;
  lengthLabel: string;
  confidencePercent: number;
  summary: string;
  detailNote: string;
}

export function calculateRecommendedSize(
  heightCm: number,
  brand: BrandName,
  brandSize: SizeCode,
  bodyShape: BodyShapeId
): SizeRecommendation {
  const baseIndex = SIZE_OPTIONS.indexOf(brandSize);
  const brandRule = BRAND_SIZING_RULES[brand];

  // Shift index lightly if brand tends to run larger/smaller and height extremes apply
  let adjusted = baseIndex + brandRule.offset;
  if (heightCm >= 176 && baseIndex < SIZE_OPTIONS.length - 1) {
    adjusted += 0.25;
  } else if (heightCm <= 159 && baseIndex > 0) {
    adjusted -= 0.2;
  }

  const finalIndex = Math.max(
    0,
    Math.min(SIZE_OPTIONS.length - 1, Math.round(adjusted))
  );
  const recommendedSize = SIZE_OPTIONS[finalIndex];

  let lengthLabel = "długość regular";
  if (heightCm < 163 || bodyShape === "petite") {
    lengthLabel = "długość petite";
  } else if (heightCm >= 175) {
    lengthLabel = "długość tall";
  }

  const shapeMeta = BODY_SHAPES.find((s) => s.id === bodyShape);
  const confidencePercent = Math.abs(brandRule.offset) <= 0.2 ? 95 : 91;

  const summary = `${brand} ${brandSize} + ${heightCm} cm → sugerujemy rozmiar ${recommendedSize} (${lengthLabel})`;
  const detailNote = `${brandRule.note}. Dla sylwetki ${shapeMeta?.label.toLowerCase() ?? bodyShape} rekomendujemy krój wspierający: ${shapeMeta?.stylingGoal.toLowerCase() ?? "proporcjonalną linię"}.`;

  return {
    recommendedSize,
    lengthLabel,
    confidencePercent,
    summary,
    detailNote,
  };
}
