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
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 p-3 sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="why-this-title"
    >
      <div className="animate-step max-h-[90vh] w-full max-w-md overflow-y-auto bg-white p-6 shadow-2xl">
        <div className="flex items-baseline justify-between gap-4 border-b border-[#e6e5ea] pb-4">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#70707a]">
              DRESSBOX AI
            </p>
            <h3
              id="why-this-title"
              className="font-display mt-1 text-2xl font-medium text-[#0a0a0d]"
            >
              Dlaczego „{item.capsule.name}”?
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0a0a0d]"
          >
            ✕
          </button>
        </div>

        {personalizationEnabled ? (
          <div className="mt-5 space-y-4">
            <div className="flex items-baseline justify-between border-l-2 border-[#e8afc4] pl-3.5">
              <span className="text-xs text-[#585864]">
                {item.sizeRecommendation.summary}
              </span>
              <span className="tabular-nums text-xl font-semibold text-[#0a0a0d]">
                {item.matchPercent}%
              </span>
            </div>

            <div className="divide-y divide-[#efeff3] border-y border-[#efeff3]">
              {item.reasons.map((reason) => (
                <div key={reason.label} className="py-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-[#0a0a0d]">
                      {reason.label}
                    </span>
                    <span className="font-mono text-[11px] text-[#70707a]">
                      +{reason.points}/{reason.maxPoints}
                    </span>
                  </div>
                  <p className="mt-1 text-[11px] text-[#70707a]">
                    {reason.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <p className="mt-5 text-xs leading-relaxed text-[#585864]">
            Personalizacja AI jest wyłączona. Widzisz neutralny katalog
            DRESSBOX bez profilowania.
          </p>
        )}

        <p className="mt-4 text-[11px] text-[#7c7c88]">
          Twoje ustawienia sylwetki zostają wyłącznie na tym urządzeniu.
        </p>

        <div className="mt-6 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => {
              onTogglePersonalization();
              onClose();
            }}
            className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#70707a] underline underline-offset-4 hover:text-[#0a0a0d]"
          >
            {personalizationEnabled ? "Wyłącz AI" : "Włącz AI"}
          </button>
          <button
            type="button"
            onClick={onClose}
            className="bg-[#0a0a0d] px-5 py-2.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-white"
          >
            Zamknij
          </button>
        </div>
      </div>
    </div>
  );
}
