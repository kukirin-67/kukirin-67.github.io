"use client";

import { useState } from "react";
import { CapsuleIllustration } from "@/components/CapsuleIllustration";
import { ScoredCapsule } from "@/lib/personalization";

interface CapsuleGridProps {
  rankedCapsules: ScoredCapsule[];
  personalizationEnabled: boolean;
  onEnablePersonalization: () => void;
  onOpenWhyThis: (item: ScoredCapsule) => void;
  onOpenTryOn: (item: ScoredCapsule) => void;
  onOpenCheckout: (item: ScoredCapsule) => void;
}

export function CapsuleGrid({
  rankedCapsules,
  personalizationEnabled,
  onEnablePersonalization,
  onOpenWhyThis,
  onOpenTryOn,
  onOpenCheckout,
}: CapsuleGridProps) {
  const [showAll, setShowAll] = useState(false);

  const displayed = personalizationEnabled
    ? showAll
      ? rankedCapsules
      : rankedCapsules.slice(0, 3)
    : rankedCapsules;

  return (
    <section
      id="kapsuly"
      className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6 sm:py-8"
    >
      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#666672]">
            {personalizationEnabled
              ? "Krok 3 · Twoje 3 spersonalizowane kapsuły"
              : "Katalog standardowy · Bez personalizacji AI"}
          </p>
          <h2 className="mt-0.5 text-xl font-semibold text-[#111114] sm:text-2xl">
            {personalizationEnabled
              ? "Gotowe zestawy dobrane do okazji i Twojej sylwetki"
              : "Wszystkie kapsuły DRESSBOX w neutralnej kolejności"}
          </h2>
        </div>

        {personalizationEnabled && rankedCapsules.length > 3 && (
          <button
            type="button"
            onClick={() => setShowAll((prev) => !prev)}
            className="w-fit rounded-full border border-[#d9d7df] bg-white px-4 py-2 text-xs font-semibold text-[#141417] transition hover:bg-[#f6eef2]"
          >
            {showAll
              ? "Pokaż tylko TOP 3 od AI"
              : `Pokaż cały katalog (${rankedCapsules.length})`}
          </button>
        )}
      </div>

      {!personalizationEnabled && (
        <div className="mb-6 flex flex-col items-start justify-between gap-3 rounded-2xl border border-[#e3d7dd] bg-[#f8f3f6] p-4 sm:flex-row sm:items-center">
          <div className="text-xs leading-relaxed text-[#383842] sm:text-sm">
            <strong className="text-[#111114]">
              Personalizacja AI jest wyłączona.
            </strong>{" "}
            Widzisz pełny katalog w stałej kolejności, bez profilowania sylwetki
            i bez rankingu AI.
          </div>
          <button
            type="button"
            onClick={onEnablePersonalization}
            className="shrink-0 rounded-full bg-[#111114] px-4 py-2 text-xs font-semibold text-white hover:bg-[#2a2a31]"
          >
            Włącz personalizację AI
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {displayed.map((entry, idx) => {
          const { capsule, matchPercent, isPersonalized, sizeRecommendation } =
            entry;

          return (
            <article
              key={capsule.id}
              className="flex flex-col justify-between rounded-3xl border border-[#e5e2e8] bg-white p-4 shadow-xs transition hover:border-[#d395ad]"
            >
              <div>
                {/* Top badges */}
                <div className="mb-3 flex items-center justify-between gap-2">
                  <span className="rounded-full bg-[#f3f2f6] px-2.5 py-1 text-[11px] font-medium text-[#45454f]">
                    {capsule.collection}
                  </span>
                  {isPersonalized ? (
                    <span className="rounded-full bg-[#f8dbe7] px-2.5 py-1 text-[11px] font-semibold text-[#111114]">
                      {idx === 0 ? "★ Najlepszy wybór · " : ""}
                      {matchPercent}% dopasowania
                    </span>
                  ) : (
                    <span className="rounded-full border border-[#e4e4ea] px-2.5 py-1 text-[11px] text-[#6a6a75]">
                      Katalog neutralny
                    </span>
                  )}
                </div>

                {/* Editorial fashion illustration */}
                <CapsuleIllustration capsule={capsule} />

                {/* Title & price */}
                <div className="mt-4 flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-base font-semibold text-[#111114]">
                      {capsule.name}
                    </h3>
                    <p className="mt-0.5 text-xs leading-relaxed text-[#585864]">
                      {capsule.tagline}
                    </p>
                  </div>
                  <div className="shrink-0 text-right">
                    <p className="text-lg font-semibold text-[#111114]">
                      {capsule.price4Days} zł
                    </p>
                    <p className="text-[10px] text-[#6d6d78]">
                      4 dni · wart. ~{capsule.retailReference} zł
                    </p>
                  </div>
                </div>

                {/* Body shape + size note */}
                <div className="mt-3 rounded-2xl bg-[#f7f4f6] px-3 py-2.5 text-xs text-[#3b3840]">
                  <p className="font-semibold text-[#111114]">
                    Rozmiar: {sizeRecommendation.recommendedSize} (
                    {sizeRecommendation.lengthLabel})
                  </p>
                  <p className="mt-0.5 text-[11px] leading-relaxed text-[#524d56]">
                    {entry.bodyShapeTip}
                  </p>
                </div>

                {/* Capsule contents */}
                <div className="mt-3 space-y-1.5 border-t border-[#efedf1] pt-3 text-xs text-[#43434d]">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#72727e]">
                    W pudełku DRESSBOX:
                  </p>
                  <ul className="space-y-1 text-xs">
                    <li className="flex items-start gap-2">
                      <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[#d688a4]" />
                      <span>{capsule.items.main}</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[#9a9aa6]" />
                      <span>{capsule.items.bag}</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[#111114]" />
                      <span>{capsule.items.jewelry}</span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Action buttons */}
              <div className="mt-5 flex flex-col gap-2">
                <button
                  type="button"
                  onClick={() => onOpenTryOn(entry)}
                  className="w-full rounded-full bg-[#111114] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#2a2a32]"
                >
                  Przymierz w 3D / AR („Zobacz u siebie”)
                </button>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => onOpenWhyThis(entry)}
                    className="rounded-full border border-[#e0d3da] bg-[#faf0f4] px-3 py-2 text-xs font-semibold text-[#141417] transition hover:border-[#111114]"
                  >
                    Dlaczego to widzę?
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenCheckout(entry)}
                    className="rounded-full border border-[#dcdbe2] bg-white px-3 py-2 text-xs font-semibold text-[#141417] transition hover:bg-[#f4f4f7]"
                  >
                    Rezerwuj (demo)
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
