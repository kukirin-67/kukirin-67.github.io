"use client";

import { useState } from "react";
import { BODY_SHAPES, OCCASION_CARDS } from "@/data/capsules";
import { assetPath } from "@/lib/assets";
import { ScoredCapsule, UserPreferences } from "@/lib/personalization";

interface StepResultsProps {
  preferences: UserPreferences;
  rankedCapsules: ScoredCapsule[];
  personalizationEnabled: boolean;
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
  onEnablePersonalization,
  onBackToSilhouette,
  onOpenWhyThis,
  onOpenFittingStudio,
  onSelectForCheckout,
}: StepResultsProps) {
  const [showAll, setShowAll] = useState(false);

  const occasionTitle =
    OCCASION_CARDS.find((o) => o.id === preferences.occasion)?.title ?? "";
  const shapeLabel =
    BODY_SHAPES.find((s) => s.id === preferences.bodyShape)?.label ?? "";

  const displayed = personalizationEnabled
    ? showAll
      ? rankedCapsules
      : rankedCapsules.slice(0, 3)
    : rankedCapsules;

  return (
    <section className="animate-step mx-auto flex w-full max-w-6xl flex-1 flex-col px-4 py-6 sm:px-6 sm:py-8">
      {/* Compact Editorial Top Bar */}
      <div className="mb-5 flex flex-col gap-3 border-b border-[#ecebf0] pb-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-2 text-[11px] font-medium uppercase tracking-[0.16em] text-[#686873]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#e49cb6]" />
            <span>
              {personalizationEnabled
                ? `Krok 03 · ${occasionTitle} · ${shapeLabel} · do ${preferences.maxBudget} zł`
                : "Katalog neutralny · Personalizacja AI wyłączona"}
            </span>
          </div>
          <h1 className="mt-1 text-xl font-medium tracking-[-0.02em] text-[#0c0c0f] sm:text-2xl">
            {personalizationEnabled
              ? "Twoje 3 dobrane kreacje"
              : "Wszystkie kapsuły DRESSBOX"}
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onBackToSilhouette}
            className="rounded-full border border-[#e2e1e8] bg-white px-3.5 py-1.5 text-xs font-medium text-[#3b3b44] transition hover:border-[#0c0c0f] hover:text-[#0c0c0f]"
          >
            ← Zmień sylwetkę
          </button>
          {personalizationEnabled && rankedCapsules.length > 3 && (
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="rounded-full border border-[#e2e1e8] bg-[#f7f7f9] px-3.5 py-1.5 text-xs font-medium text-[#0c0c0f] transition hover:border-[#0c0c0f]"
            >
              {showAll ? "Tylko TOP 3" : `Wszystkie (${rankedCapsules.length})`}
            </button>
          )}
        </div>
      </div>

      {!personalizationEnabled && (
        <div className="mb-5 flex flex-col items-start justify-between gap-3 rounded-2xl border border-[#e6e5ea] bg-[#f7f7f9] px-4 py-3 text-xs text-[#454550] sm:flex-row sm:items-center">
          <span>
            Personalizacja AI jest wyłączona — wyświetlamy pełny katalog w
            stałej, nieprofilowanej kolejności.
          </span>
          <button
            type="button"
            onClick={onEnablePersonalization}
            className="shrink-0 rounded-full bg-[#0c0c0f] px-3.5 py-1.5 text-xs font-medium text-white"
          >
            Włącz personalizację AI
          </button>
        </div>
      )}

      {/* Clean Magazine Lookbook Grid */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {displayed.map((entry, idx) => {
          const { capsule, matchPercent, isPersonalized, sizeRecommendation } =
            entry;

          return (
            <article key={capsule.id} className="group flex flex-col">
              {/* Pure Editorial Photography Container */}
              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl bg-[#efeff1]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={assetPath(capsule.image)}
                  alt={`${capsule.name} — ${capsule.tagline}`}
                  className="h-full w-full object-cover object-top transition duration-700 group-hover:scale-[1.03]"
                />

                {/* Minimal Match Tag */}
                {isPersonalized && (
                  <div className="absolute top-3 left-3 flex items-center gap-1.5 rounded-full bg-white/92 px-3 py-1 text-[11px] font-semibold text-[#0c0c0f] backdrop-blur-xs">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#e093af]" />
                    <span>
                      {idx === 0 ? "Top wybór · " : ""}
                      {matchPercent}%
                    </span>
                  </div>
                )}

                {/* Quick Studio & AR Trigger */}
                <button
                  type="button"
                  onClick={() => onOpenFittingStudio(entry)}
                  className="absolute right-3 bottom-3 rounded-full bg-[#0c0c0f]/88 px-3.5 py-1.5 text-[11px] font-medium text-white backdrop-blur-xs transition hover:bg-[#0c0c0f]"
                >
                  Przymierz / AR
                </button>
              </div>

              {/* Clean Minimal Editorial Metadata */}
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

                  <p className="mt-2 text-[11px] text-[#787884]">
                    W zestawie: ubranie + torebka + biżuteria
                  </p>
                </div>

                {/* Minimal Action Row */}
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
    </section>
  );
}
