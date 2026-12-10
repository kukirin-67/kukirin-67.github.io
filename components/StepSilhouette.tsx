"use client";

import {
  BODY_SHAPES,
  BRAND_OPTIONS,
  BodyShapeId,
  BrandName,
  MODEL_PROFILE_LABELS,
  MOOD_OPTIONS,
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
    <section className="animate-step mx-auto flex w-full max-w-5xl flex-1 flex-col justify-center px-4 py-6 sm:px-6 sm:py-8">
      {/* Top context bar */}
      <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.18em] text-[#686873]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#e49cb6]" />
            <span>Krok 02 · {occasionTitle}</span>
          </div>
          <h1 className="mt-1.5 text-2xl font-medium tracking-[-0.02em] text-[#0c0c0f] sm:text-3xl">
            Dopasuj fason do sylwetki i rozmiaru
          </h1>
        </div>
        <button
          type="button"
          onClick={onBack}
          className="w-fit text-xs font-medium text-[#686873] transition hover:text-[#0c0c0f]"
        >
          ← Zmień okazję
        </button>
      </div>

      {/* Main minimalist grid */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left: Body shape typographic selector */}
        <div className="lg:col-span-7">
          <p className="mb-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#686873]">
            Typ sylwetki
          </p>
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {BODY_SHAPES.map((shape) => {
              const active = preferences.bodyShape === shape.id;
              return (
                <button
                  key={shape.id}
                  type="button"
                  onClick={() =>
                    onUpdatePreferences({ bodyShape: shape.id as BodyShapeId })
                  }
                  className={`flex flex-col justify-between rounded-2xl border p-3.5 text-left transition ${
                    active
                      ? "border-[#0c0c0f] bg-[#faf4f7]"
                      : "border-[#e6e5ea] bg-white hover:border-[#c9c8d0]"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-[#0c0c0f]">
                      {shape.label}
                    </span>
                    <span
                      className={`h-2 w-2 rounded-full ${
                        active ? "bg-[#d88aa6]" : "bg-[#e2e2e7]"
                      }`}
                    />
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[#62626c]">
                    {shape.shortDesc}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Style mood + budget row */}
          <div className="mt-5 grid grid-cols-1 gap-4 rounded-2xl border border-[#ecebf0] bg-[#f8f8fa] p-4 sm:grid-cols-12">
            <div className="sm:col-span-7">
              <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#686873]">
                Kierunek stylizacji
              </p>
              <div className="flex flex-wrap gap-1.5">
                {MOOD_OPTIONS.map((mood) => {
                  const active = preferences.mood === mood.id;
                  return (
                    <button
                      key={mood.id}
                      type="button"
                      onClick={() => onUpdatePreferences({ mood: mood.id })}
                      className={`rounded-full px-3 py-1.5 text-xs font-medium transition ${
                        active
                          ? "bg-[#0c0c0f] text-white"
                          : "border border-[#e2e1e8] bg-white text-[#464650] hover:border-[#0c0c0f]"
                      }`}
                    >
                      {mood.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="sm:col-span-5 flex flex-col justify-center">
              <div className="mb-1.5 flex items-center justify-between text-xs">
                <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#686873]">
                  Budżet (4 dni)
                </span>
                <span className="font-semibold text-[#0c0c0f]">
                  do {preferences.maxBudget} zł
                </span>
              </div>
              <input
                type="range"
                min={110}
                max={200}
                step={5}
                value={preferences.maxBudget}
                onChange={(e) =>
                  onUpdatePreferences({ maxBudget: Number(e.target.value) })
                }
                className="w-full accent-[#0c0c0f]"
                aria-label="Maksymalny budżet za 4 dni"
              />
            </div>
          </div>
        </div>

        {/* Right: Height + Brand Size + Live AI Sizing */}
        <div className="flex flex-col justify-between gap-4 lg:col-span-5">
          <div className="space-y-4 rounded-2xl border border-[#e6e5ea] bg-white p-5">
            <div>
              <div className="mb-2 flex items-center justify-between">
                <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#686873]">
                  Wzrost
                </span>
                <span className="text-sm font-semibold text-[#0c0c0f]">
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
                className="w-full accent-[#0c0c0f]"
                aria-label="Wzrost w centymetrach"
              />
              <div className="mt-1 flex justify-between text-[10px] text-[#868692]">
                <span>150 cm</span>
                <span>168 cm</span>
                <span>185 cm</span>
              </div>
            </div>

            <div className="border-t border-[#efeff3] pt-4">
              <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#686873]">
                Marka referencyjna i rozmiar
              </p>
              <div className="flex flex-wrap gap-1.5">
                {BRAND_OPTIONS.map((brand) => (
                  <button
                    key={brand}
                    type="button"
                    onClick={() =>
                      onUpdatePreferences({ brand: brand as BrandName })
                    }
                    className={`rounded-full px-3 py-1 text-xs font-medium transition ${
                      preferences.brand === brand
                        ? "bg-[#0c0c0f] text-white"
                        : "bg-[#f3f3f6] text-[#4c4c56] hover:bg-[#e9e8ee]"
                    }`}
                  >
                    {brand}
                  </button>
                ))}
              </div>

              <div className="mt-3 grid grid-cols-5 gap-1.5">
                {SIZE_OPTIONS.map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() =>
                      onUpdatePreferences({ brandSize: size as SizeCode })
                    }
                    className={`rounded-xl py-2 text-xs font-semibold transition ${
                      preferences.brandSize === size
                        ? "border border-[#0c0c0f] bg-[#f9ebf1] text-[#0c0c0f]"
                        : "border border-[#e5e4ea] bg-white text-[#52525c] hover:border-[#0c0c0f]"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Live AI Size Output */}
            <div className="rounded-xl bg-[#f7f7f9] p-3.5 border-l-2 border-[#e49cb6]">
              <div className="flex items-center justify-between text-[11px]">
                <span className="font-semibold uppercase tracking-[0.14em] text-[#686873]">
                  Rekomendacja AI
                </span>
                <span className="font-semibold text-[#0c0c0f]">
                  {sizeRecommendation.confidencePercent}% pewności
                </span>
              </div>
              <p className="mt-1 text-sm font-semibold text-[#0c0c0f]">
                Rozmiar {sizeRecommendation.recommendedSize} ·{" "}
                {sizeRecommendation.lengthLabel}
              </p>
              <p className="mt-1 text-[11px] font-medium text-[#5c4852]">
                Widok kolekcji: {targetProfileLabel}
              </p>
              <p className="mt-1 text-[11px] leading-relaxed text-[#62626c]">
                {sizeRecommendation.detailNote}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onSubmitToResults}
            className="w-full rounded-full bg-[#0c0c0f] px-6 py-3.5 text-sm font-medium text-white transition hover:bg-[#23232a]"
          >
            Pokaż dobrane kreacje (30 w kolekcji) →
          </button>
        </div>
      </div>
    </section>
  );
}
