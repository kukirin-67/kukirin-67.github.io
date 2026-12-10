"use client";

import { useState } from "react";
import { BrandLogo } from "@/components/BrandLogo";
import { assetPath } from "@/lib/assets";
import { ScoredCapsule } from "@/lib/personalization";

interface StepCheckoutProps {
  item: ScoredCapsule;
  onBackToResults: () => void;
  onStartOver: () => void;
}

const DEMO_SLOTS = [
  { id: "slot-1", label: "Najbliższy weekend (Pt–Pn · 4 dni)" },
  { id: "slot-2", label: "Za 2 tygodnie (Czw–Nd · 4 dni)" },
  { id: "slot-3", label: "Termin wydarzenia / studniówka (Pt–Pn · 4 dni)" },
];

const DEMO_LOCKERS = [
  "Paczkomat WAW01M — Centrum (makieta)",
  "Paczkomat WAW14A — Mokotów (makieta)",
  "Paczkomat KRK08M — Stare Miasto (makieta)",
];

export function StepCheckout({
  item,
  onBackToResults,
  onStartOver,
}: StepCheckoutProps) {
  const [selectedSlot, setSelectedSlot] = useState(DEMO_SLOTS[0].id);
  const [selectedLocker, setSelectedLocker] = useState(DEMO_LOCKERS[0]);
  const [microInsurance, setMicroInsurance] = useState(true);
  const [confirmed, setConfirmed] = useState(false);

  const { capsule, sizeRecommendation } = item;
  const totalPrice = capsule.price4Days + (microInsurance ? 15 : 0);

  return (
    <section className="animate-step mx-auto flex w-full max-w-5xl flex-1 flex-col justify-center px-4 py-8 sm:px-8 sm:py-10">
      <div className="mb-8 flex items-end justify-between border-b border-[#e6e5ea] pb-5">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#70707a]">
            04 · PUDEŁKO DRESSBOX
          </p>
          <h1 className="font-display mt-1.5 text-3xl font-normal text-[#0a0a0d] sm:text-5xl">
            {confirmed ? (
              <>
                Gotowe do <span className="italic">wysyłki</span>
              </>
            ) : (
              capsule.name
            )}
          </h1>
        </div>
        {!confirmed && (
          <button
            type="button"
            onClick={onBackToResults}
            className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#70707a] hover:text-[#0a0a0d]"
          >
            ← Kreacje
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
        <div className="md:col-span-5">
          <div className="aspect-[3/4] max-h-96 w-full overflow-hidden bg-[#f2f2f4] md:max-h-none">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={assetPath(capsule.image)}
              alt={capsule.name}
              className="h-full w-full object-cover object-top"
            />
          </div>
          <div className="mt-4 space-y-1 text-xs text-[#585864]">
            <p className="font-semibold text-[#0a0a0d]">
              Rozmiar {sizeRecommendation.recommendedSize} (
              {sizeRecommendation.lengthLabel})
            </p>
            <p>— {capsule.items.main}</p>
            <p>— {capsule.items.bag}</p>
            <p>— {capsule.items.jewelry}</p>
          </div>
        </div>

        <div className="flex flex-col justify-between md:col-span-7">
          {!confirmed ? (
            <div className="space-y-6">
              <div>
                <p className="mb-2.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#70707a]">
                  Termin (4 dni)
                </p>
                <div className="divide-y divide-[#e6e5ea] border-y border-[#e6e5ea]">
                  {DEMO_SLOTS.map((slot) => (
                    <button
                      key={slot.id}
                      type="button"
                      onClick={() => setSelectedSlot(slot.id)}
                      className={`w-full px-3 py-3 text-left text-xs font-medium transition ${
                        selectedSlot === slot.id
                          ? "border-l-[3px] border-l-[#e8afc4] bg-[#faf4f7] text-[#0a0a0d]"
                          : "bg-white text-[#585864] hover:bg-[#f8f8fa]"
                      }`}
                    >
                      {slot.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#70707a]">
                  Odbiór i zwrot bez prania (makieta)
                </p>
                <select
                  value={selectedLocker}
                  onChange={(e) => setSelectedLocker(e.target.value)}
                  className="w-full border-b border-[#0a0a0d] bg-transparent py-2 text-xs text-[#0a0a0d] focus:outline-none"
                >
                  {DEMO_LOCKERS.map((locker) => (
                    <option key={locker} value={locker}>
                      {locker}
                    </option>
                  ))}
                </select>
              </div>

              <label className="flex cursor-pointer items-center justify-between gap-4 border-y border-[#ecebf0] py-3.5 text-xs">
                <span className="text-[#0a0a0d]">
                  Ochrona od plam i uszkodzeń (+15 zł)
                </span>
                <input
                  type="checkbox"
                  checked={microInsurance}
                  onChange={(e) => setMicroInsurance(e.target.checked)}
                  className="h-4 w-4 accent-[#0a0a0d]"
                />
              </label>

              <p className="text-[11px] text-[#7c7c88]">
                Tryb demonstracyjny DRESSBOX — bez danych osobowych i bez
                prawdziwych płatności.
              </p>

              <div className="flex items-end justify-between border-t border-[#0a0a0d] pt-5">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-[#70707a]">
                    Razem (4 dni)
                  </p>
                  <p className="tabular-nums text-3xl font-semibold text-[#0a0a0d]">
                    {totalPrice} zł
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setConfirmed(true)}
                  className="bg-[#0a0a0d] px-7 py-4 text-[11px] font-semibold uppercase tracking-[0.22em] text-white transition hover:bg-[#23232a]"
                >
                  Zarezerwuj (demo)
                </button>
              </div>
            </div>
          ) : (
            <div className="flex h-full flex-col justify-between border border-[#0a0a0d] bg-white">
              <div className="flex items-center justify-between bg-[#0a0a0d] px-6 py-4 text-white">
                <BrandLogo variant="light" size="sm" />
                <span className="font-mono text-[10px] tracking-[0.22em] text-[#e8afc4]">
                  #DB-2026-01
                </span>
              </div>

              <div className="p-6">
                <h2 className="font-display text-3xl font-normal text-[#0a0a0d]">
                  Pudełko zarezerwowane
                </h2>
                <p className="mt-2 text-xs text-[#585864]">
                  {DEMO_SLOTS.find((s) => s.id === selectedSlot)?.label} ·{" "}
                  {selectedLocker}
                </p>
                <p className="mt-3 text-sm font-semibold text-[#0a0a0d]">
                  Razem: {totalPrice} zł (symulacja · zwrot bez prania)
                </p>
              </div>

              <div className="flex gap-3 border-t border-[#ecebf0] p-6">
                <button
                  type="button"
                  onClick={onStartOver}
                  className="flex-1 bg-[#0a0a0d] px-5 py-3.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-white"
                >
                  Nowa stylizacja
                </button>
                <button
                  type="button"
                  onClick={onBackToResults}
                  className="border border-[#0a0a0d] px-5 py-3.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#0a0a0d]"
                >
                  Kreacje
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
