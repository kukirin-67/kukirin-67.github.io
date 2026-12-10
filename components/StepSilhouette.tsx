"use client";

import { BrandLogo } from "@/components/BrandLogo";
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
    <section className="animate-step mx-auto flex w-full max-w-5xl flex-1 flex-col justify-center px-4 py-6 sm:px-6 sm:py-9">
      {/* Top Editorial Bar */}
      <div className="mb-6 flex flex-col gap-2 border-b border-[#efeff3] pb-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#6c6c77]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#e8afc4]" />
            <span>Karta Miary AI · {occasionTitle}</span>
          </div>
          <h1 className="font-display mt-1.5 text-3xl font-normal leading-tight text-[#0a0a0d] sm:text-4xl">
            Dopasuj krój do swoich{" "}
            <span className="italic text-[#2c2529]">proporcji</span>
          </h1>
        </div>
        <button
          type="button"
          onClick={onBack}
          className="w-fit text-[11px] font-medium uppercase tracking-[0.16em] text-[#6c6c77] transition hover:text-[#0a0a0d]"
        >
          ← Zmień okazję
        </button>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left: Atelier Silhouette & Style Direction */}
        <div className="lg:col-span-7">
          <p className="mb-2.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#6c6c77]">
            01 · Typ sylwetki
          </p>
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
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
                  className={`relative flex flex-col justify-between rounded-xl border p-3.5 text-left transition ${
                    active
                      ? "border-[#0a0a0d] border-l-[3px] border-l-[#e8afc4] bg-[#faf5f7]"
                      : "border-[#e7e6ec] bg-white hover:border-[#0a0a0d]/40"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-display text-lg font-medium text-[#0a0a0d]">
                      {shape.label}
                    </span>
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        active ? "bg-[#0a0a0d]" : "bg-[#dcdbe2]"
                      }`}
                    />
                  </div>
                  <p className="mt-1 text-[11px] leading-relaxed text-[#62626d]">
                    {shape.shortDesc}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Mood & Budget Atelier Strip */}
          <div className="mt-5 grid grid-cols-1 gap-5 rounded-xl border border-[#ecebf0] bg-[#f8f8fa] p-4 sm:grid-cols-12">
            <div className="sm:col-span-7">
              <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#6c6c77]">
                02 · Kierunek stylizacji
              </p>
              <div className="flex flex-wrap gap-1.5">
                {MOOD_OPTIONS.map((mood) => {
                  const active = preferences.mood === mood.id;
                  return (
                    <button
                      key={mood.id}
                      type="button"
                      onClick={() => onUpdatePreferences({ mood: mood.id })}
                      className={`rounded-md px-3 py-1.5 text-[11px] font-medium transition ${
                        active
                          ? "bg-[#0a0a0d] text-white"
                          : "border border-[#e2e1e8] bg-white text-[#484852] hover:border-[#0a0a0d]"
                      }`}
                    >
                      {mood.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-col justify-center sm:col-span-5">
              <div className="mb-2 flex items-center justify-between">
                <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#6c6c77]">
                  Budżet (4 dni)
                </span>
                <span className="tabular-nums text-xs font-semibold text-[#0a0a0d]">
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
                className="maison-range w-full"
                aria-label="Maksymalny budżet za 4 dni"
              />
            </div>
          </div>
        </div>

        {/* Right: Couture Sizing Card */}
        <div className="flex flex-col justify-between gap-4 lg:col-span-5">
          <div className="rounded-xl border border-[#e5e4ea] bg-white p-5">
            <div className="mb-4 flex items-center justify-between border-b border-[#f0eff4] pb-3">
              <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#6c6c77]">
                03 · Kalibracja rozmiaru
              </span>
              <BrandLogo variant="dark" showWordmark={false} size="sm" />
            </div>

            <div>
              <div className="mb-2.5 flex items-center justify-between">
                <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#6c6c77]">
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
              <div className="mt-1.5 flex justify-between font-mono text-[10px] text-[#888894]">
                <span>150 cm</span>
                <span>168 cm</span>
                <span>185 cm</span>
              </div>
            </div>

            <div className="mt-5 border-t border-[#f0eff4] pt-4">
              <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#6c6c77]">
                Marka referencyjna i Twój rozmiar
              </p>
              <div className="flex flex-wrap gap-1.5">
                {BRAND_OPTIONS.map((brand) => (
                  <button
                    key={brand}
                    type="button"
                    onClick={() =>
                      onUpdatePreferences({ brand: brand as BrandName })
                    }
                    className={`rounded-md px-2.5 py-1 text-[11px] font-medium transition ${
                      preferences.brand === brand
                        ? "bg-[#0a0a0d] text-white"
                        : "bg-[#f4f4f7] text-[#4c4c56] hover:bg-[#e8e7ee]"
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
                    className={`rounded-md py-2 text-xs font-semibold transition ${
                      preferences.brandSize === size
                        ? "border border-[#0a0a0d] bg-[#faf0f4] text-[#0a0a0d]"
                        : "border border-[#e5e4ea] bg-white text-[#52525c] hover:border-[#0a0a0d]"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Live AI Sizing Recommendation */}
            <div className="mt-5 rounded-lg border-l-2 border-[#e8afc4] bg-[#f8f7f9] p-3.5">
              <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.16em]">
                <span className="font-semibold text-[#6c6c77]">
                  Dobór Atelier AI
                </span>
                <span className="tabular-nums font-semibold text-[#0a0a0d]">
                  {sizeRecommendation.confidencePercent}% pewności
                </span>
              </div>
              <p className="mt-1 text-sm font-semibold text-[#0a0a0d]">
                Rozmiar {sizeRecommendation.recommendedSize} ·{" "}
                {sizeRecommendation.lengthLabel}
              </p>
              <p className="mt-1 text-[11px] font-medium text-[#5c4852]">
                Widok lookbooka: {targetProfileLabel}
              </p>
              <p className="mt-1 text-[11px] leading-relaxed text-[#62626d]">
                {sizeRecommendation.detailNote}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onSubmitToResults}
            className="w-full rounded-lg bg-[#0a0a0d] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-white transition hover:bg-[#23232a]"
          >
            Otwórz mój lookbook (30 kreacji) →
          </button>
        </div>
      </div>
    </section>
  );
}
