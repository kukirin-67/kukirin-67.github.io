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
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/55 p-3 backdrop-blur-xs sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="why-this-title"
    >
      <div className="animate-step max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-5 shadow-2xl sm:p-6">
        <div className="flex items-start justify-between gap-3 border-b border-[#ecebf0] pb-3.5">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#7a6871]">
              Transparentność AI · DRESSBOX
            </p>
            <h3
              id="why-this-title"
              className="font-display mt-0.5 text-2xl font-medium text-[#0a0a0d]"
            >
              Dlaczego „{item.capsule.name}”?
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-md border border-[#e5e4ea] px-3 py-1 text-[11px] font-medium uppercase tracking-[0.12em] text-[#0a0a0d] hover:border-[#0a0a0d]"
          >
            Zamknij
          </button>
        </div>

        {personalizationEnabled ? (
          <div className="mt-4 space-y-3">
            <div className="flex items-center justify-between rounded-xl border-l-2 border-[#e8afc4] bg-[#f8f7f9] px-4 py-3">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#6c6c77]">
                  Zgodność z Twoją sesją
                </p>
                <p className="mt-0.5 text-xs text-[#3b3b44]">
                  {item.sizeRecommendation.summary}
                </p>
              </div>
              <span className="tabular-nums text-2xl font-semibold text-[#0a0a0d]">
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
                    className="rounded-lg border border-[#efeff3] p-3"
                  >
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-medium text-[#0a0a0d]">
                        {reason.label}
                      </span>
                      <span className="font-mono text-[11px] text-[#5c5c66]">
                        +{reason.points}/{reason.maxPoints}
                      </span>
                    </div>
                    <div className="mt-2 h-[2px] w-full overflow-hidden bg-[#ecebf0]">
                      <div
                        className="h-full bg-gradient-to-r from-[#e8afc4] to-[#0a0a0d]"
                        style={{ width: `${ratio}%` }}
                      />
                    </div>
                    <p className="mt-1.5 text-[11px] text-[#6c6c77]">
                      {reason.detail}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          <div className="mt-4 rounded-xl bg-[#f8f8fa] p-4 text-xs leading-relaxed text-[#4b4b55]">
            Personalizacja AI jest obecnie wyłączona. Ta kreacja wyświetla się w
            neutralnym, stałym katalogu DRESSBOX.
          </div>
        )}

        <p className="mt-4 text-[11px] leading-relaxed text-[#6c6c77]">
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
            className="rounded-md border border-[#e0dfe5] px-4 py-2 text-[11px] font-medium uppercase tracking-[0.14em] text-[#0a0a0d] hover:border-[#0a0a0d]"
          >
            {personalizationEnabled
              ? "Wyłącz personalizację AI"
              : "Włącz personalizację AI"}
          </button>
          <button
            type="button"
            onClick={onClose}
            className="rounded-md bg-[#0a0a0d] px-5 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-white hover:bg-[#23232a]"
          >
            Gotowe
          </button>
        </div>
      </div>
    </div>
  );
}
