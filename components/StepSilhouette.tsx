"use client";

import {
  BODY_SHAPES,
  BRAND_OPTIONS,
  BodyShapeId,
  BrandName,
  MODEL_PROFILE_LABELS,
  OCCASION_CARDS,
  SIZE_OPTIONS,
  SizeCode,
} from "@/data/capsules";
import {
  UserPreferences,
  resolveTargetModelProfile,
} from "@/lib/personalization";
import { SizeRecommendation } from "@/lib/sizing";

interface StepSilhouetteProps {
  preferences: UserPreferences;
  sizeRecommendation: SizeRecommendation;
  onUpdatePreferences: (patch: Partial<UserPreferences>) => void;
  onBack: () => void;
  onSubmitToResults: () => void;
}

export function StepSilhouette({
  preferences,
  sizeRecommendation,
  onUpdatePreferences,
  onBack,
  onSubmitToResults,
}: StepSilhouetteProps) {
  const occasionTitle =
    OCCASION_CARDS.find((o) => o.id === preferences.occasion)?.title ?? "";
  const targetProfile = resolveTargetModelProfile(
    preferences,
    sizeRecommendation.recommendedSize
  );
  const targetProfileLabel = MODEL_PROFILE_LABELS[targetProfile];

  return (
    <section className="animate-step mx-auto flex w-full max-w-5xl flex-1 flex-col justify-center px-4 py-8 sm:px-8 sm:py-10">
      {/* Header row */}
      <div className="mb-8 flex items-end justify-between border-b border-[#e6e5ea] pb-5">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#70707a]">
            02 · {occasionTitle}
          </p>
          <h1 className="font-display mt-1.5 text-3xl font-normal text-[#0a0a0d] sm:text-5xl">
            Sylwetka i <span className="italic">rozmiar</span>
          </h1>
        </div>
        <button
          type="button"
          onClick={onBack}
          className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#70707a] hover:text-[#0a0a0d]"
        >
          ← Wstecz
        </button>
      </div>

      {/* Pure flat 2-column architecture — zero nested boxes */}
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        {/* Column 1: Silhouette */}
        <div className="lg:col-span-6">
          <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#70707a]">
            Sylwetka
          </p>
          <div className="divide-y divide-[#e6e5ea] border-y border-[#e6e5ea]">
            {BODY_SHAPES.map((shape) => {
              const active = preferences.bodyShape === shape.id;
              return (
                <button
                  key={shape.id}
                  type="button"
                  onClick={() =>
                    onUpdatePreferences({
                      bodyShape: shape.id as BodyShapeId,
                      heightCm:
                        shape.id === "petite"
                          ? Math.min(preferences.heightCm, 160)
                          : preferences.heightCm < 163
                            ? 168
                            : preferences.heightCm,
                    })
                  }
                  className={`flex w-full items-center justify-between px-3 py-4 text-left transition ${
                    active
                      ? "border-l-[3px] border-l-[#e8afc4] bg-[#faf4f7]"
                      : "bg-white hover:bg-[#f8f8fa]"
                  }`}
                >
                  <div>
                    <span className="font-display text-xl font-medium text-[#0a0a0d]">
                      {shape.label}
                    </span>
                    <span className="ml-3 hidden text-xs text-[#70707a] sm:inline">
                      {shape.shortDesc}
                    </span>
                  </div>
                  <span
                    className={`h-2 w-2 shrink-0 ${
                      active ? "bg-[#0a0a0d]" : "bg-[#e2e1e8]"
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* Column 2: Size, Height, Brand & Action */}
        <div className="flex flex-col justify-between gap-7 lg:col-span-6">
          <div className="space-y-7">
            {/* Size squares */}
            <div>
              <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#70707a]">
                Rozmiar
              </p>
              <div className="grid grid-cols-5 gap-2">
                {SIZE_OPTIONS.map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() =>
                      onUpdatePreferences({ brandSize: size as SizeCode })
                    }
                    className={`border py-3 text-xs font-semibold tracking-[0.14em] transition ${
                      preferences.brandSize === size
                        ? "border-[#0a0a0d] bg-[#0a0a0d] text-white"
                        : "border-[#e2e1e8] bg-white text-[#111114] hover:border-[#0a0a0d]"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Height slider */}
            <div>
              <div className="mb-3 flex items-baseline justify-between">
                <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#70707a]">
                  Wzrost
                </span>
                <span className="tabular-nums text-sm font-semibold text-[#0a0a0d]">
                  {preferences.heightCm} cm
                </span>
              </div>
              <input
                type="range"
                min={150}
                max={185}
                value={preferences.heightCm}
                onChange={(e) =>
                  onUpdatePreferences({ heightCm: Number(e.target.value) })
                }
                className="maison-range w-full"
                aria-label="Wzrost w centymetrach"
              />
            </div>

            {/* Brand inline */}
            <div>
              <p className="mb-2.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#70707a]">
                Noszona marka
              </p>
              <div className="flex flex-wrap gap-x-4 gap-y-2">
                {BRAND_OPTIONS.map((brand) => (
                  <button
                    key={brand}
                    type="button"
                    onClick={() =>
                      onUpdatePreferences({ brand: brand as BrandName })
                    }
                    className={`border-b pb-0.5 text-xs transition ${
                      preferences.brand === brand
                        ? "border-[#e8afc4] font-semibold text-[#0a0a0d]"
                        : "border-transparent text-[#70707a] hover:text-[#0a0a0d]"
                    }`}
                  >
                    {brand}
                  </button>
                ))}
              </div>
            </div>

            {/* Single-line AI sizing confirmation */}
            <div className="border-l-2 border-[#e8afc4] pl-3.5 text-xs text-[#4b4b55]">
              <p className="font-semibold text-[#0a0a0d]">
                Dobór AI: Rozmiar {sizeRecommendation.recommendedSize} (
                {sizeRecommendation.lengthLabel})
              </p>
              <p className="mt-0.5 text-[11px] text-[#70707a]">
                {targetProfileLabel}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onSubmitToResults}
            className="w-full bg-[#0a0a0d] px-6 py-4 text-xs font-semibold uppercase tracking-[0.24em] text-white transition hover:bg-[#23232a]"
          >
            Pokaż kreacje →
          </button>
        </div>
      </div>
    </section>
  );
}
