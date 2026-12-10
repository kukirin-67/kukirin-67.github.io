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
    <section className="animate-step mx-auto flex w-full max-w-6xl flex-1 flex-col px-4 py-6 sm:px-6 sm:py-9">
      {/* Editorial Maison Lookbook Header */}
      <div className="mb-5 flex flex-col gap-3 border-b border-[#ecebf0] pb-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#6c6c77]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#e8afc4]" />
            <span>
              {personalizationEnabled
                ? `Lookbook AI · ${occasionTitle} · ${shapeLabel} · ${preferences.brandSize}`
                : `Katalog neutralny · ${rankedCapsules.length} kreacji bez profilowania AI`}
            </span>
          </div>
          <h1 className="font-display mt-1.5 text-3xl font-normal leading-tight text-[#0a0a0d] sm:text-4xl">
            {personalizationEnabled ? (
              viewMode === "top3" ? (
                <>
                  Twój prywatny <span className="italic">lookbook</span>
                </>
              ) : (
                <>
                  Kolekcja <span className="italic">{occasionTitle}</span> (
                  {filteredList.length} z 30)
                </>
              )
            ) : (
              <>
                Pełne archiwum <span className="italic">DRESSBOX</span> (120)
              </>
            )}
          </h1>
          {personalizationEnabled && viewMode === "top3" && (
            <p className="mt-1 text-xs text-[#6c6c77]">
              Aktywna reprezentacja zdjęć:{" "}
              <strong className="font-medium text-[#0a0a0d]">
                {activeTargetLabel}
              </strong>
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onBackToSilhouette}
            className="rounded-md border border-[#e2e1e8] bg-white px-3.5 py-2 text-[11px] font-medium uppercase tracking-[0.14em] text-[#3b3b44] transition hover:border-[#0a0a0d] hover:text-[#0a0a0d]"
          >
            ← Karta miary
          </button>

          {personalizationEnabled && (
            <button
              type="button"
              onClick={() => {
                setViewMode((prev) => (prev === "top3" ? "all30" : "top3"));
                setProfileFilter("all");
              }}
              className={`rounded-md px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] transition ${
                viewMode === "all30"
                  ? "bg-[#0a0a0d] text-white"
                  : "border border-[#0a0a0d] bg-white text-[#0a0a0d] hover:bg-[#faf4f7]"
              }`}
            >
              {viewMode === "top3"
                ? "Wszystkie 30 na tę okazję"
                : "Pokaż TOP 3 AI"}
            </button>
          )}
        </div>
      </div>

      {/* Live Quick-Switch Bar (Occasion / Silhouette / Size) */}
      {personalizationEnabled ? (
        <div className="mb-6 flex flex-col gap-3 rounded-xl border border-[#ecebf0] bg-[#f8f8fa] p-3.5 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="mr-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#6c6c77]">
              Okazja
            </span>
            {OCCASION_CARDS.map((card) => (
              <button
                key={card.id}
                type="button"
                onClick={() =>
                  onUpdatePreferences({ occasion: card.id as OccasionId })
                }
                className={`rounded-md px-2.5 py-1 text-[11px] font-medium transition ${
                  preferences.occasion === card.id
                    ? "bg-[#0a0a0d] text-white"
                    : "border border-[#e4e3ea] bg-white text-[#4c4c56] hover:border-[#0a0a0d]"
                }`}
              >
                {card.title}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="flex flex-wrap items-center gap-1">
              <span className="mr-0.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#6c6c77]">
                Sylwetka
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
                  className={`rounded-md px-2.5 py-1 text-[11px] font-medium transition ${
                    preferences.bodyShape === shape.id
                      ? "border border-[#0a0a0d] bg-[#faf0f4] text-[#0a0a0d]"
                      : "border border-[#e4e3ea] bg-white text-[#52525c] hover:border-[#0a0a0d]"
                  }`}
                >
                  {shape.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-1">
              <span className="mr-0.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#6c6c77]">
                Rozmiar
              </span>
              {SIZE_OPTIONS.map((sz) => (
                <button
                  key={sz}
                  type="button"
                  onClick={() =>
                    onUpdatePreferences({ brandSize: sz as SizeCode })
                  }
                  className={`rounded-md px-2 py-1 text-[11px] font-semibold transition ${
                    preferences.brandSize === sz
                      ? "bg-[#0a0a0d] text-white"
                      : "border border-[#e4e3ea] bg-white text-[#52525c] hover:border-[#0a0a0d]"
                  }`}
                >
                  {sz}
                </button>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="mb-6 space-y-3">
          <div className="flex flex-col items-start justify-between gap-3 rounded-xl border border-[#e6e5ea] bg-[#f8f8fa] px-4 py-3 text-xs text-[#454550] sm:flex-row sm:items-center">
            <span>
              Personalizacja AI jest wyłączona — wyświetlamy pełny, neutralny
              katalog 120 stylizacji bez profilowania.
            </span>
            <button
              type="button"
              onClick={onEnablePersonalization}
              className="shrink-0 rounded-md bg-[#0a0a0d] px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-white"
            >
              Włącz AI
            </button>
          </div>

          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => setNeutralOccasionFilter("all")}
              className={`rounded-md px-3 py-1.5 text-xs font-medium ${
                neutralOccasionFilter === "all"
                  ? "bg-[#0a0a0d] text-white"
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
                className={`rounded-md px-3 py-1.5 text-xs font-medium ${
                  neutralOccasionFilter === card.id
                    ? "bg-[#0a0a0d] text-white"
                    : "border border-[#e2e1e8] bg-white text-[#4c4c56]"
                }`}
              >
                {card.title} (30)
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Sub-filter when exploring all 30 outfits */}
      {personalizationEnabled && viewMode === "all30" && (
        <div className="mb-6 flex flex-wrap items-center gap-1.5 text-xs">
          <span className="mr-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#6c6c77]">
            Reprezentacja:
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
              className={`rounded-md px-3 py-1 text-[11px] font-medium transition ${
                profileFilter === tab.id
                  ? "border border-[#0a0a0d] bg-[#faf0f4] text-[#0a0a0d]"
                  : "border border-[#e4e3ea] bg-white text-[#52525c] hover:border-[#0a0a0d]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      )}

      {/* Gallery-Grade Lookbook Grid */}
      <div className="grid grid-cols-1 gap-x-6 gap-y-9 sm:grid-cols-2 md:grid-cols-3">
        {filteredList.map((entry, idx) => {
          const { capsule, matchPercent, isPersonalized, sizeRecommendation } =
            entry;
          const catalogNum = String(idx + 1).padStart(2, "0");

          return (
            <article key={capsule.id} className="group flex flex-col">
              {/* Crisp 3:4 Editorial Portrait */}
              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl bg-[#efeff2]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={assetPath(capsule.image)}
                  alt={`${capsule.name} — ${capsule.tagline}`}
                  loading={idx < 6 ? "eager" : "lazy"}
                  className="h-full w-full object-cover object-top transition duration-700 group-hover:scale-[1.03]"
                />

                {/* Top-left Catalog Number & Match */}
                <div className="absolute top-3 left-3 flex items-center gap-1.5">
                  <span className="rounded-sm bg-[#0a0a0d]/82 px-2 py-1 font-mono text-[10px] tracking-[0.14em] text-white backdrop-blur-xs">
                    NO. {catalogNum}
                  </span>
                  {isPersonalized && (
                    <span className="flex items-center gap-1.5 rounded-sm bg-white/94 px-2.5 py-1 text-[10px] font-semibold tracking-[0.06em] text-[#0a0a0d] backdrop-blur-xs">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#e49cb6]" />
                      <span className="tabular-nums">{matchPercent}%</span>
                    </span>
                  )}
                </div>

                {/* Bottom-left Representation Signature */}
                <div className="absolute bottom-3 left-3 rounded-sm bg-white/90 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#282830] backdrop-blur-xs">
                  {capsule.modelProfile === "curvy-xl"
                    ? "L–XL · Curvy"
                    : capsule.modelProfile === "petite"
                      ? "Petite"
                      : "XS–M"}
                </div>

                {/* Bottom-right Studio & AR Action */}
                <button
                  type="button"
                  onClick={() => onOpenFittingStudio(entry)}
                  className="absolute right-3 bottom-3 rounded-sm bg-[#0a0a0d]/90 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-white backdrop-blur-xs transition hover:bg-[#0a0a0d]"
                >
                  Przymierz · AR
                </button>
              </div>

              {/* Refined Maison Metadata */}
              <div className="mt-3.5 flex flex-1 flex-col justify-between">
                <div>
                  <div className="flex items-baseline justify-between gap-2">
                    <h2 className="font-display text-[22px] font-medium leading-snug text-[#0a0a0d]">
                      {capsule.name}
                    </h2>
                    <span className="shrink-0 tabular-nums text-sm font-semibold text-[#0a0a0d]">
                      {capsule.price4Days} zł
                      <span className="text-[10px] font-normal uppercase tracking-wider text-[#787884]">
                        {" "}
                        / 4 dni
                      </span>
                    </span>
                  </div>

                  <p className="mt-1 text-[11px] uppercase tracking-[0.12em] text-[#72727e]">
                    {capsule.collection} · Rozm.{" "}
                    <strong className="font-semibold text-[#0a0a0d]">
                      {sizeRecommendation.recommendedSize}
                    </strong>{" "}
                    ({sizeRecommendation.lengthLabel})
                  </p>

                  <p className="mt-2 text-xs leading-relaxed text-[#4f4f5a]">
                    {entry.bodyShapeTip}
                  </p>
                </div>

                <div className="mt-4 flex items-center gap-2 border-t border-[#f0eff4] pt-3">
                  <button
                    type="button"
                    onClick={() => onSelectForCheckout(entry)}
                    className="flex-1 rounded-md bg-[#0a0a0d] px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-white transition hover:bg-[#23232a]"
                  >
                    Wybierz do pudełka
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenWhyThis(entry)}
                    className="rounded-md border border-[#e2dfe5] bg-white px-3.5 py-2.5 text-[11px] font-medium uppercase tracking-[0.12em] text-[#3b3b44] transition hover:border-[#0a0a0d] hover:text-[#0a0a0d]"
                  >
                    Dlaczego?
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Expand all 30 button */}
      {personalizationEnabled && viewMode === "top3" && (
        <div className="mt-10 flex justify-center">
          <button
            type="button"
            onClick={() => {
              setViewMode("all30");
              setProfileFilter("all");
            }}
            className="rounded-md border border-[#0a0a0d] bg-white px-7 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0a0a0d] transition hover:bg-[#faf4f7]"
          >
            Odkryj wszystkie 30 kreacji z edycji „{occasionTitle}” →
          </button>
        </div>
      )}
    </section>
  );
}
