"use client";

import { useState } from "react";
import {
  BODY_SHAPES,
  BodyShapeId,
  CAPSULES,
  OCCASION_CARDS,
  OccasionId,
  SIZE_OPTIONS,
  SizeCode,
} from "@/data/capsules";
import { assetPath } from "@/lib/assets";
import { ScoredCapsule, UserPreferences } from "@/lib/personalization";

interface StepResultsProps {
  preferences: UserPreferences;
  rankedCapsules: ScoredCapsule[];
  personalizationEnabled: boolean;
  onUpdatePreferences: (patch: Partial<UserPreferences>) => void;
  onEnablePersonalization: () => void;
  onBackToSilhouette: () => void;
  onOpenWhyThis: (item: ScoredCapsule) => void;
  onOpenFittingStudio: (item: ScoredCapsule) => void;
  onSelectForCheckout: (item: ScoredCapsule) => void;
}

export function StepResults({
  preferences,
  rankedCapsules,
  personalizationEnabled,
  onUpdatePreferences,
  onEnablePersonalization,
  onBackToSilhouette,
  onOpenWhyThis,
  onOpenFittingStudio,
  onSelectForCheckout,
}: StepResultsProps) {
  const [viewMode, setViewMode] = useState<"top3" | "all">("top3");
  const [neutralOccasion, setNeutralOccasion] = useState<"all" | OccasionId>(
    "all"
  );

  const occasionMeta = OCCASION_CARDS.find((o) => o.id === preferences.occasion);
  const occasionTitle = occasionMeta?.title ?? "";
  const occasionCount = rankedCapsules.length;

  const displayed = personalizationEnabled
    ? viewMode === "top3"
      ? rankedCapsules.slice(0, 3)
      : rankedCapsules
    : neutralOccasion === "all"
      ? rankedCapsules
      : rankedCapsules.filter((e) => e.capsule.occasion === neutralOccasion);

  return (
    <section className="animate-step mx-auto flex w-full max-w-7xl flex-1 flex-col px-4 py-8 sm:px-8 sm:py-10">
      {/* Clean Editorial Header */}
      <div className="mb-6 flex flex-col gap-4 border-b border-[#e6e5ea] pb-5 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#70707a]">
            {personalizationEnabled
              ? `03 · ${occasionTitle}`
              : `KATALOG NEUTRALNY · ${CAPSULES.length} KREACJI`}
          </p>
          <h1 className="font-display mt-1.5 text-3xl font-normal text-[#0a0a0d] sm:text-5xl">
            {personalizationEnabled ? (
              viewMode === "top3" ? (
                <>
                  Wybrane <span className="italic">dla Ciebie</span>
                </>
              ) : (
                <>
                  {occasionTitle}{" "}
                  <span className="italic text-[#70707a]">({occasionCount})</span>
                </>
              )
            ) : (
              <>
                Kolekcja <span className="italic">DRESSBOX</span>
              </>
            )}
          </h1>
        </div>

        {/* Single-line minimal controls */}
        <div className="flex flex-wrap items-center gap-3">
          {personalizationEnabled ? (
            <>
              <select
                value={preferences.occasion}
                onChange={(e) =>
                  onUpdatePreferences({
                    occasion: e.target.value as OccasionId,
                  })
                }
                aria-label="Zmień okazję"
                className="border-b border-[#0a0a0d] bg-transparent py-1 pr-2 text-xs font-medium text-[#0a0a0d] focus:outline-none"
              >
                {OCCASION_CARDS.map((o) => (
                  <option key={o.id} value={o.id}>
                    {o.title}
                  </option>
                ))}
              </select>

              <select
                value={preferences.bodyShape}
                onChange={(e) => {
                  const nextShape = e.target.value as BodyShapeId;
                  onUpdatePreferences({
                    bodyShape: nextShape,
                    heightCm:
                      nextShape === "petite"
                        ? Math.min(preferences.heightCm, 160)
                        : preferences.heightCm < 163
                          ? 168
                          : preferences.heightCm,
                  });
                }}
                aria-label="Zmień sylwetkę"
                className="border-b border-[#0a0a0d] bg-transparent py-1 pr-2 text-xs font-medium text-[#0a0a0d] focus:outline-none"
              >
                {BODY_SHAPES.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.label}
                  </option>
                ))}
              </select>

              <select
                value={preferences.brandSize}
                onChange={(e) =>
                  onUpdatePreferences({
                    brandSize: e.target.value as SizeCode,
                  })
                }
                aria-label="Zmień rozmiar"
                className="border-b border-[#0a0a0d] bg-transparent py-1 pr-2 text-xs font-semibold text-[#0a0a0d] focus:outline-none"
              >
                {SIZE_OPTIONS.map((sz) => (
                  <option key={sz} value={sz}>
                    Rozm. {sz}
                  </option>
                ))}
              </select>

              <button
                type="button"
                onClick={() =>
                  setViewMode((prev) => (prev === "top3" ? "all" : "top3"))
                }
                className="ml-1 border border-[#0a0a0d] px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#0a0a0d] transition hover:bg-[#0a0a0d] hover:text-white"
              >
                {viewMode === "top3"
                  ? `Wszystkie ${occasionCount}`
                  : "Tylko TOP 3"}
              </button>
            </>
          ) : (
            <>
              <select
                value={neutralOccasion}
                onChange={(e) =>
                  setNeutralOccasion(e.target.value as "all" | OccasionId)
                }
                aria-label="Filtruj kolekcję"
                className="border-b border-[#0a0a0d] bg-transparent py-1 pr-2 text-xs font-medium text-[#0a0a0d] focus:outline-none"
              >
                <option value="all">Wszystkie ({CAPSULES.length})</option>
                {OCCASION_CARDS.map((o) => (
                  <option key={o.id} value={o.id}>
                    {o.title} ({o.count})
                  </option>
                ))}
              </select>

              <button
                type="button"
                onClick={onEnablePersonalization}
                className="bg-[#0a0a0d] px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-white"
              >
                Włącz AI
              </button>
            </>
          )}
        </div>
      </div>

      {/* Pure Unobstructed Editorial Lookbook Grid */}
      <div className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {displayed.map((entry, idx) => {
          const { capsule, matchPercent, isPersonalized, sizeRecommendation } =
            entry;

          return (
            <article key={capsule.id} className="group flex flex-col">
              {/* Uncluttered 3:4 Fashion Photograph */}
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#f2f2f4]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={assetPath(capsule.image)}
                  alt={capsule.name}
                  loading={idx < 6 ? "eager" : "lazy"}
                  className="h-full w-full object-cover object-top transition duration-700 group-hover:scale-[1.03]"
                />

                {/* Single discreet match indicator only */}
                {isPersonalized && (
                  <span className="absolute top-3 left-3 bg-white/92 px-2.5 py-1 font-mono text-[10px] font-semibold tracking-[0.12em] text-[#0a0a0d]">
                    {matchPercent}%
                  </span>
                )}
              </div>

              {/* Minimal 3-line editorial metadata */}
              <div className="mt-4 flex items-baseline justify-between gap-3">
                <h2 className="font-display text-2xl font-medium leading-tight text-[#0a0a0d]">
                  {capsule.name}
                </h2>
                <span className="shrink-0 tabular-nums text-sm font-medium text-[#0a0a0d]">
                  {capsule.price4Days} zł
                </span>
              </div>

              <p className="mt-1 text-[11px] uppercase tracking-[0.16em] text-[#70707a]">
                {capsule.modelProfile === "curvy-xl"
                  ? "L–XL Curvy"
                  : capsule.modelProfile === "petite"
                    ? "Petite"
                    : "XS–M"}{" "}
                · Rozm. {sizeRecommendation.recommendedSize}
              </p>

              <div className="mt-4 flex items-center gap-4 border-t border-[#ecebf0] pt-3">
                <button
                  type="button"
                  onClick={() => onSelectForCheckout(entry)}
                  className="bg-[#0a0a0d] px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-white transition hover:bg-[#23232a]"
                >
                  Wybierz
                </button>
                <button
                  type="button"
                  onClick={() => onOpenFittingStudio(entry)}
                  className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#0a0a0d] underline decoration-[#e8afc4] underline-offset-4 hover:text-[#c9819c]"
                >
                  Przymierz AR
                </button>
                <button
                  type="button"
                  onClick={() => onOpenWhyThis(entry)}
                  className="ml-auto text-[10px] uppercase tracking-[0.16em] text-[#70707a] hover:text-[#0a0a0d]"
                >
                  Dlaczego?
                </button>
              </div>
            </article>
          );
        })}
      </div>

      {/* Clean bottom actions */}
      <div className="mt-12 flex items-center justify-between border-t border-[#e6e5ea] pt-6">
        <button
          type="button"
          onClick={onBackToSilhouette}
          className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#70707a] hover:text-[#0a0a0d]"
        >
          ← Zmień sylwetkę
        </button>

        {personalizationEnabled && viewMode === "top3" && (
          <button
            type="button"
            onClick={() => setViewMode("all")}
            className="border border-[#0a0a0d] px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#0a0a0d] transition hover:bg-[#0a0a0d] hover:text-white"
          >
            Wszystkie {occasionCount} kreacji →
          </button>
        )}
      </div>
    </section>
  );
}
