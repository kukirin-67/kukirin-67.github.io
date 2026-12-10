"use client";

import { ScoredCapsule } from "@/lib/personalization";

interface WhyThisModalProps {
  item: ScoredCapsule | null;
  personalizationEnabled: boolean;
  onClose: () => void;
  onTogglePersonalization: () => void;
}

export function WhyThisModal({
  item,
  personalizationEnabled,
  onClose,
  onTogglePersonalization,
}: WhyThisModalProps) {
  if (!item) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 p-3 backdrop-blur-xs sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="why-this-title"
    >
      <div className="animate-step max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl bg-white p-5 shadow-2xl sm:p-6">
        <div className="flex items-start justify-between gap-3 border-b border-[#ecebf0] pb-3.5">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#75666e]">
              Transparentność AI · DRESSBOX
            </p>
            <h3
              id="why-this-title"
              className="mt-0.5 text-lg font-medium text-[#0c0c0f]"
            >
              Dlaczego widzę „{item.capsule.name}”?
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full bg-[#f4f4f6] px-3 py-1 text-xs font-medium text-[#0c0c0f] hover:bg-[#e8e8ee]"
          >
            Zamknij
          </button>
        </div>

        {personalizationEnabled ? (
          <div className="mt-4 space-y-3">
            <div className="flex items-center justify-between rounded-2xl bg-[#f7f7f9] px-4 py-3 border-l-2 border-[#e49cb6]">
              <div>
                <p className="text-xs font-medium text-[#0c0c0f]">
                  Zgodność z Twoją sesją
                </p>
                <p className="text-[11px] text-[#686873]">
                  {item.sizeRecommendation.summary}
                </p>
              </div>
              <span className="text-2xl font-semibold text-[#0c0c0f]">
                {item.matchPercent}%
              </span>
            </div>

            <div className="space-y-2.5">
              {item.reasons.map((reason) => {
                const ratio = Math.round(
                  (reason.points / reason.maxPoints) * 100
                );
                return (
                  <div
                    key={reason.label}
                    className="rounded-xl border border-[#efeff3] p-3"
                  >
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-medium text-[#0c0c0f]">
                        {reason.label}
                      </span>
                      <span className="font-mono text-[11px] text-[#5c5c66]">
                        +{reason.points}/{reason.maxPoints}
                      </span>
                    </div>
                    <div className="mt-1.5 h-1 w-full overflow-hidden rounded-full bg-[#ededf0]">
                      <div
                        className="h-full rounded-full bg-[#0c0c0f]"
                        style={{ width: `${ratio}%` }}
                      />
                    </div>
                    <p className="mt-1.5 text-[11px] text-[#686873]">
                      {reason.detail}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          <div className="mt-4 rounded-2xl bg-[#f7f7f9] p-4 text-xs leading-relaxed text-[#4b4b55]">
            Personalizacja AI jest obecnie wyłączona. Ta kreacja wyświetla się w
            neutralnym, stałym katalogu DRESSBOX.
          </div>
        )}

        <p className="mt-4 text-[11px] leading-relaxed text-[#686873]">
          Wszystkie wybory są przetwarzane wyłącznie lokalnie w tej sesji
          przeglądarki — nie zbieramy danych osobowych.
        </p>

        <div className="mt-5 flex flex-col gap-2 sm:flex-row sm:justify-between">
          <button
            type="button"
            onClick={() => {
              onTogglePersonalization();
              onClose();
            }}
            className="rounded-full border border-[#e0dfe5] px-4 py-2 text-xs font-medium text-[#0c0c0f] hover:border-[#0c0c0f]"
          >
            {personalizationEnabled
              ? "Wyłącz personalizację AI"
              : "Włącz personalizację AI"}
          </button>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full bg-[#0c0c0f] px-5 py-2 text-xs font-medium text-white hover:bg-[#23232a]"
          >
            Gotowe
          </button>
        </div>
      </div>
    </div>
  );
}
