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
      <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl bg-white p-5 shadow-xl sm:p-6">
        <div className="flex items-start justify-between gap-3 border-b border-[#eceaef] pb-3">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#755a66]">
              Transparentność AI · DRESSBOX
            </p>
            <h3
              id="why-this-title"
              className="mt-0.5 text-lg font-semibold text-[#111114]"
            >
              Dlaczego widzę „{item.capsule.name}”?
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full bg-[#f3f2f6] px-3 py-1 text-xs font-semibold text-[#141417] hover:bg-[#e7e5ec]"
            aria-label="Zamknij panel wyjaśnienia"
          >
            Zamknij
          </button>
        </div>

        {personalizationEnabled ? (
          <div className="mt-4 space-y-3">
            <div className="pink-gray-tile flex items-center justify-between rounded-2xl border border-[#e5d4dd] px-4 py-3">
              <div>
                <p className="text-xs font-medium text-[#4b4750]">
                  Łączna zgodność z Twoim profilem sesyjnym
                </p>
                <p className="text-xs text-[#615a64]">
                  {item.sizeRecommendation.summary}
                </p>
              </div>
              <span className="text-2xl font-semibold text-[#111114]">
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
                    className="rounded-2xl border border-[#ecebef] bg-[#fafafa] p-3"
                  >
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-semibold text-[#111114]">
                        {reason.label}
                      </span>
                      <span className="font-semibold text-[#484852]">
                        +{reason.points} / {reason.maxPoints} pkt
                      </span>
                    </div>
                    <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-[#e6e5eb]">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-[#d688a4] to-[#111114]"
                        style={{ width: `${ratio}%` }}
                      />
                    </div>
                    <p className="mt-1.5 text-[11px] leading-relaxed text-[#5c5c66]">
                      {reason.detail}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          <div className="mt-4 rounded-2xl border border-[#e6e4ea] bg-[#f7f6f9] p-4 text-xs leading-relaxed text-[#44444e]">
            Personalizacja AI jest obecnie <strong>wyłączona</strong>. Ta
            kapsuła wyświetla się w ramach neutralnego katalogu DRESSBOX w
            stałej, nieprofilowanej kolejności.
          </div>
        )}

        {/* Privacy note */}
        <div className="mt-4 rounded-2xl border border-[#ece7ea] bg-[#fcf6f9] p-3.5 text-[11px] leading-relaxed text-[#4f4850]">
          <strong className="text-[#111114]">Twoja prywatność:</strong> Wszystkie
          wybory (okazja, sylwetka, wzrost i rozmiar marki) działają wyłącznie
          tymczasowo w pamięci Twojej przeglądarki. Nie zbieramy danych
          osobowych i nie wysyłamy ich na serwer.
        </div>

        <div className="mt-5 flex flex-col gap-2 sm:flex-row sm:justify-between">
          <button
            type="button"
            onClick={() => {
              onTogglePersonalization();
              onClose();
            }}
            className="rounded-full border border-[#d9ced4] bg-white px-4 py-2 text-xs font-semibold text-[#111114] hover:bg-[#f7eef2]"
          >
            {personalizationEnabled
              ? "Wyłącz personalizację AI"
              : "Włącz personalizację AI"}
          </button>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full bg-[#111114] px-5 py-2 text-xs font-semibold text-white hover:bg-[#2a2a32]"
          >
            Rozumiem
          </button>
        </div>
      </div>
    </div>
  );
}
