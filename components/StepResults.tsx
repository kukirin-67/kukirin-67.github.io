"use client";

import { useState } from "react";
import {
  BODY_SHAPES,
  BodyShapeId,
  MODEL_PROFILE_LABELS,
  ModelProfile,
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
  const [viewMode, setViewMode] = useState<"top3" | "all30">("top3");
  const [profileFilter, setProfileFilter] = useState<"all" | ModelProfile>("all");
  const [neutralOccasionFilter, setNeutralOccasionFilter] = useState<
    "all" | OccasionId
  >("all");

  const occasionTitle =
    OCCASION_CARDS.find((o) => o.id === preferences.occasion)?.title ?? "";
  const shapeLabel =
    BODY_SHAPES.find((s) => s.id === preferences.bodyShape)?.label ?? "";

  const activeTargetProfile = rankedCapsules[0]?.targetProfile ?? "regular";
  const activeTargetLabel = MODEL_PROFILE_LABELS[activeTargetProfile];

  const filteredList = personalizationEnabled
    ? viewMode === "top3"
      ? rankedCapsules.slice(0, 3)
      : profileFilter === "all"
        ? rankedCapsules
        : rankedCapsules.filter(
            (entry) => entry.capsule.modelProfile === profileFilter
          )
    : neutralOccasionFilter === "all"
      ? rankedCapsules
      : rankedCapsules.filter(
          (entry) => entry.capsule.occasion === neutralOccasionFilter
        );

  return (
    <section className="animate-step mx-auto flex w-full max-w-6xl flex-1 flex-col px-4 py-6 sm:px-6 sm:py-8">
      {/* Editorial Top Header */}
      <div className="mb-4 flex flex-col gap-3 border-b border-[#ecebf0] pb-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-2 text-[11px] font-medium uppercase tracking-[0.16em] text-[#686873]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#e49cb6]" />
            <span>
              {personalizationEnabled
                ? `Krok 03 · ${occasionTitle} (30 unikalnych) · ${shapeLabel} · ${preferences.brandSize}`
                : `Katalog neutralny · ${rankedCapsules.length} stylizacji bez profilowania AI`}
            </span>
          </div>
          <h1 className="mt-1 text-xl font-medium tracking-[-0.02em] text-[#0c0c0f] sm:text-2xl">
            {personalizationEnabled
              ? viewMode === "top3"
                ? `TOP 3 dla Ciebie · ${activeTargetLabel}`
                : `Cała kolekcja „${occasionTitle}” (${filteredList.length} z 30)`
              : "Pełny katalog DRESSBOX (120 stylizacji)"}
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onBackToSilhouette}
            className="rounded-full border border-[#e2e1e8] bg-white px-3.5 py-1.5 text-xs font-medium text-[#3b3b44] transition hover:border-[#0c0c0f] hover:text-[#0c0c0f]"
          >
            ← Pełna edycja profilu
          </button>

          {personalizationEnabled && (
            <button
              type="button"
              onClick={() => {
                setViewMode((prev) => (prev === "top3" ? "all30" : "top3"));
                setProfileFilter("all");
              }}
              className={`rounded-full px-4 py-1.5 text-xs font-medium transition ${
                viewMode === "all30"
                  ? "bg-[#0c0c0f] text-white"
                  : "border border-[#0c0c0f] bg-white text-[#0c0c0f] hover:bg-[#faf4f7]"
              }`}
            >
              {viewMode === "top3"
                ? `Pokaż wszystkie 30 na tę okazję`
                : "Wróć do TOP 3 od AI"}
            </button>
          )}
        </div>
      </div>

      {/* Live Quick-Switch Bar for Occasion / Body Shape / Size (Instant Visual Proof!) */}
      {personalizationEnabled ? (
        <div className="mb-5 flex flex-col gap-2.5 rounded-2xl border border-[#ecebf0] bg-[#f8f8fa] p-3.5 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
          {/* Quick Occasion Switcher */}
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="mr-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#686873]">
              Okazja:
            </span>
            {OCCASION_CARDS.map((card) => (
              <button
                key={card.id}
                type="button"
                onClick={() =>
                  onUpdatePreferences({ occasion: card.id as OccasionId })
                }
                className={`rounded-full px-2.5 py-1 text-[11px] font-medium transition ${
                  preferences.occasion === card.id
                    ? "bg-[#0c0c0f] text-white"
                    : "bg-white text-[#4c4c56] border border-[#e4e3ea] hover:border-[#0c0c0f]"
                }`}
              >
                {card.title}
              </button>
            ))}
          </div>

          {/* Quick Body Shape & Size Switcher */}
          <div className="flex flex-wrap items-center gap-2">
            <div className="flex flex-wrap items-center gap-1">
              <span className="mr-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#686873]">
                Sylwetka:
              </span>
              {BODY_SHAPES.map((shape) => (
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
                  className={`rounded-full px-2.5 py-1 text-[11px] font-medium transition ${
                    preferences.bodyShape === shape.id
                      ? "border border-[#0c0c0f] bg-[#f9eaf0] text-[#0c0c0f]"
                      : "bg-white text-[#52525c] border border-[#e4e3ea] hover:border-[#0c0c0f]"
                  }`}
                >
                  {shape.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-1">
              <span className="mr-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#686873]">
                Rozmiar:
              </span>
              {SIZE_OPTIONS.map((sz) => (
                <button
                  key={sz}
                  type="button"
                  onClick={() =>
                    onUpdatePreferences({ brandSize: sz as SizeCode })
                  }
                  className={`rounded-lg px-2 py-1 text-[11px] font-semibold transition ${
                    preferences.brandSize === sz
                      ? "bg-[#0c0c0f] text-white"
                      : "bg-white text-[#52525c] border border-[#e4e3ea] hover:border-[#0c0c0f]"
                  }`}
                >
                  {sz}
                </button>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="mb-5 space-y-3">
          <div className="flex flex-col items-start justify-between gap-3 rounded-2xl border border-[#e6e5ea] bg-[#f7f7f9] px-4 py-3 text-xs text-[#454550] sm:flex-row sm:items-center">
            <span>
              Personalizacja AI jest wyłączona — przeglądasz pełny neutralny
              katalog 120 stylizacji bez rankingu AI.
            </span>
            <button
              type="button"
              onClick={onEnablePersonalization}
              className="shrink-0 rounded-full bg-[#0c0c0f] px-3.5 py-1.5 text-xs font-medium text-white"
            >
              Włącz personalizację AI
            </button>
          </div>

          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => setNeutralOccasionFilter("all")}
              className={`rounded-full px-3 py-1.5 text-xs font-medium ${
                neutralOccasionFilter === "all"
                  ? "bg-[#0c0c0f] text-white"
                  : "border border-[#e2e1e8] bg-white text-[#4c4c56]"
              }`}
            >
              Wszystkie (120)
            </button>
            {OCCASION_CARDS.map((card) => (
              <button
                key={card.id}
                type="button"
                onClick={() => setNeutralOccasionFilter(card.id)}
                className={`rounded-full px-3 py-1.5 text-xs font-medium ${
                  neutralOccasionFilter === card.id
                    ? "bg-[#0c0c0f] text-white"
                    : "border border-[#e2e1e8] bg-white text-[#4c4c56]"
                }`}
              >
                {card.title} (30)
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Sub-filter when viewing all 30 outfits for the chosen occasion */}
      {personalizationEnabled && viewMode === "all30" && (
        <div className="mb-5 flex flex-wrap items-center gap-1.5 text-xs">
          <span className="mr-1 text-[11px] font-medium text-[#686873]">
            Filtruj reprezentację w tej kolekcji:
          </span>
          {(
            [
              { id: "all", label: `Wszystkie (${rankedCapsules.length})` },
              {
                id: "curvy-xl",
                label: `L–XL Curvy (${rankedCapsules.filter((c) => c.capsule.modelProfile === "curvy-xl").length})`,
              },
              {
                id: "petite",
                label: `Petite (${rankedCapsules.filter((c) => c.capsule.modelProfile === "petite").length})`,
              },
              {
                id: "regular",
                label: `XS–M (${rankedCapsules.filter((c) => c.capsule.modelProfile === "regular").length})`,
              },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setProfileFilter(tab.id)}
              className={`rounded-full px-3 py-1 text-xs font-medium transition ${
                profileFilter === tab.id
                  ? "border border-[#0c0c0f] bg-[#f9eaf0] text-[#0c0c0f]"
                  : "border border-[#e4e3ea] bg-white text-[#52525c] hover:border-[#0c0c0f]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      )}

      {/* Editorial Lookbook Grid */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3">
        {filteredList.map((entry, idx) => {
          const { capsule, matchPercent, isPersonalized, sizeRecommendation } =
            entry;

          return (
            <article key={capsule.id} className="group flex flex-col">
              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl bg-[#efeff1]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={assetPath(capsule.image)}
                  alt={`${capsule.name} — ${capsule.tagline}`}
                  loading={idx < 6 ? "eager" : "lazy"}
                  className="h-full w-full object-cover object-top transition duration-700 group-hover:scale-[1.03]"
                />

                {/* Top-left Match Badge */}
                {isPersonalized && (
                  <div className="absolute top-3 left-3 flex items-center gap-1.5 rounded-full bg-white/92 px-3 py-1 text-[11px] font-semibold text-[#0c0c0f] backdrop-blur-xs">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#e093af]" />
                    <span>
                      {idx === 0 && viewMode === "top3" ? "Top wybór · " : ""}
                      {matchPercent}%
                    </span>
                  </div>
                )}

                {/* Bottom-left Representation Tag */}
                <div className="absolute bottom-3 left-3 rounded-full bg-white/88 px-2.5 py-1 text-[10px] font-medium text-[#2c2c34] backdrop-blur-xs">
                  {capsule.modelProfile === "curvy-xl"
                    ? "L–XL · Curvy"
                    : capsule.modelProfile === "petite"
                      ? "Petite"
                      : "XS–M"}
                </div>

                {/* Bottom-right Fitting Studio Trigger */}
                <button
                  type="button"
                  onClick={() => onOpenFittingStudio(entry)}
                  className="absolute right-3 bottom-3 rounded-full bg-[#0c0c0f]/88 px-3 py-1 text-[11px] font-medium text-white backdrop-blur-xs transition hover:bg-[#0c0c0f]"
                >
                  Przymierz / AR
                </button>
              </div>

              <div className="mt-3.5 flex flex-1 flex-col justify-between">
                <div>
                  <div className="flex items-baseline justify-between gap-2">
                    <h2 className="text-base font-semibold text-[#0c0c0f]">
                      {capsule.name}
                    </h2>
                    <span className="shrink-0 text-sm font-semibold text-[#0c0c0f]">
                      {capsule.price4Days} zł
                      <span className="text-[11px] font-normal text-[#767682]">
                        {" "}
                        / 4 dni
                      </span>
                    </span>
                  </div>

                  <p className="mt-0.5 text-xs text-[#686873]">
                    {capsule.collection} · Rozmiar{" "}
                    <strong className="text-[#0c0c0f]">
                      {sizeRecommendation.recommendedSize}
                    </strong>{" "}
                    ({sizeRecommendation.lengthLabel})
                  </p>

                  <p className="mt-2 text-xs leading-relaxed text-[#484852]">
                    {entry.bodyShapeTip}
                  </p>
                </div>

                <div className="mt-4 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onSelectForCheckout(entry)}
                    className="flex-1 rounded-full bg-[#0c0c0f] px-4 py-2.5 text-xs font-medium text-white transition hover:bg-[#23232a]"
                  >
                    Wybierz kreację
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenWhyThis(entry)}
                    className="rounded-full border border-[#e2dfe5] bg-white px-3.5 py-2.5 text-xs font-medium text-[#3b3b44] transition hover:border-[#0c0c0f] hover:text-[#0c0c0f]"
                  >
                    Dlaczego?
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Bottom CTA to expand all 30 if currently on TOP 3 */}
      {personalizationEnabled && viewMode === "top3" && (
        <div className="mt-8 flex justify-center">
          <button
            type="button"
            onClick={() => {
              setViewMode("all30");
              setProfileFilter("all");
            }}
            className="rounded-full border border-[#0c0c0f] bg-white px-6 py-3 text-xs font-medium text-[#0c0c0f] transition hover:bg-[#faf4f7]"
          >
            Odkryj wszystkie 30 stylizacji z kolekcji „{occasionTitle}” →
          </button>
        </div>
      )}
    </section>
  );
}
