"use client";

import { useState } from "react";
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
    <section className="animate-step mx-auto flex w-full max-w-5xl flex-1 flex-col justify-center px-4 py-6 sm:px-6 sm:py-8">
      <div className="mb-5 flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.16em] text-[#686873]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#e49cb6]" />
            <span>Krok 04 · Symulacja wypożyczenia</span>
          </div>
          <h1 className="mt-1 text-2xl font-medium tracking-[-0.02em] text-[#0c0c0f]">
            {confirmed ? "Rezerwacja demo gotowa" : capsule.name}
          </h1>
        </div>
        {!confirmed && (
          <button
            type="button"
            onClick={onBackToResults}
            className="text-xs font-medium text-[#686873] hover:text-[#0c0c0f]"
          >
            ← Wróć do kreacji
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
        {/* Left: Real Lookbook Summary */}
        <div className="md:col-span-5">
          <div className="overflow-hidden rounded-2xl border border-[#ecebf0] bg-[#f7f7f9]">
            <div className="aspect-[3/4] max-h-80 w-full overflow-hidden md:max-h-none">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={assetPath(capsule.image)}
                alt={capsule.name}
                className="h-full w-full object-cover object-top"
              />
            </div>
            <div className="p-4 text-xs">
              <div className="flex items-center justify-between">
                <strong className="text-sm text-[#0c0c0f]">
                  {capsule.name}
                </strong>
                <span className="font-semibold text-[#0c0c0f]">
                  Rozmiar {sizeRecommendation.recommendedSize}
                </span>
              </div>
              <ul className="mt-2.5 space-y-1 text-[#5a5a64]">
                <li>• {capsule.items.main}</li>
                <li>• {capsule.items.bag}</li>
                <li>• {capsule.items.jewelry}</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Right: Clean Single-Screen Demo Checkout */}
        <div className="flex flex-col justify-between md:col-span-7">
          {!confirmed ? (
            <div className="space-y-4">
              <div>
                <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#686873]">
                  Termin wypożyczenia (4 dni)
                </p>
                <div className="space-y-1.5">
                  {DEMO_SLOTS.map((slot) => (
                    <button
                      key={slot.id}
                      type="button"
                      onClick={() => setSelectedSlot(slot.id)}
                      className={`w-full rounded-xl border px-3.5 py-2.5 text-left text-xs font-medium transition ${
                        selectedSlot === slot.id
                          ? "border-[#0c0c0f] bg-[#faf4f7] text-[#0c0c0f]"
                          : "border-[#e6e5ea] bg-white text-[#52525c] hover:border-[#0c0c0f]"
                      }`}
                    >
                      {slot.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#686873]">
                  Odbiór i zwrot paczkomatem bez prania (makieta)
                </p>
                <select
                  value={selectedLocker}
                  onChange={(e) => setSelectedLocker(e.target.value)}
                  className="w-full rounded-xl border border-[#e2e1e8] bg-white px-3.5 py-2.5 text-xs text-[#0c0c0f] focus:border-[#0c0c0f] focus:outline-none"
                  aria-label="Wybierz przykładowy paczkomat"
                >
                  {DEMO_LOCKERS.map((locker) => (
                    <option key={locker} value={locker}>
                      {locker}
                    </option>
                  ))}
                </select>
              </div>

              <label className="flex cursor-pointer items-start justify-between gap-3 rounded-2xl border border-[#e6e5ea] bg-[#f8f8fa] p-3.5 text-xs">
                <div>
                  <p className="font-semibold text-[#0c0c0f]">
                    Mikro-ubezpieczenie od plam i uszkodzeń (+15 zł)
                  </p>
                  <p className="mt-0.5 text-[11px] text-[#686873]">
                    Kwota orientacyjna (tryb demo). W cenie kapsuły zawarte jest
                    ekologiczne pranie po zwrocie oraz opcja „Wypożycz i Kup”.
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={microInsurance}
                  onChange={(e) => setMicroInsurance(e.target.checked)}
                  className="mt-1 h-4 w-4 accent-[#0c0c0f]"
                />
              </label>

              <p className="rounded-xl border border-[#ecebf0] bg-white px-3.5 py-2.5 text-[11px] leading-relaxed text-[#62626c]">
                <strong className="text-[#0c0c0f]">Tryb demonstracyjny DRESSBOX:</strong>{" "}
                nie zbieramy danych osobowych i nie realizujemy prawdziwych
                płatności.
              </p>

              <div className="flex items-center justify-between border-t border-[#ecebf0] pt-4">
                <div>
                  <p className="text-[11px] text-[#686873]">
                    Razem (symulacja · 4 dni)
                  </p>
                  <p className="text-2xl font-semibold text-[#0c0c0f]">
                    {totalPrice} zł
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setConfirmed(true)}
                  className="rounded-full bg-[#0c0c0f] px-6 py-3 text-xs font-medium text-white transition hover:bg-[#23232a]"
                >
                  Potwierdź symulację
                </button>
              </div>
            </div>
          ) : (
            <div className="flex h-full flex-col justify-between rounded-2xl border border-[#e8dce2] bg-[#faf5f7] p-6">
              <div>
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#0c0c0f] text-xs font-semibold text-white">
                  ✓
                </span>
                <h2 className="mt-4 text-xl font-medium text-[#0c0c0f]">
                  Twoja symulacja DRESSBOX jest zapisana
                </h2>
                <p className="mt-1 text-xs text-[#5e5860]">
                  Kod demo: <strong className="text-[#0c0c0f]">#DB-2026-01</strong>{" "}
                  · Kwota symulacji:{" "}
                  <strong className="text-[#0c0c0f]">{totalPrice} zł</strong>
                </p>

                <div className="mt-5 space-y-2 border-t border-black/10 pt-4 text-xs text-[#3b3840]">
                  <p>
                    <strong>Okno:</strong>{" "}
                    {DEMO_SLOTS.find((s) => s.id === selectedSlot)?.label}
                  </p>
                  <p>
                    <strong>Punkt:</strong> {selectedLocker}
                  </p>
                  <p>
                    <strong>Zwrot:</strong> Odkładasz zestaw do pudełka bez
                    prania i nadajesz z powrotem.
                  </p>
                </div>
              </div>

              <div className="mt-6 flex flex-col gap-2 sm:flex-row">
                <button
                  type="button"
                  onClick={onStartOver}
                  className="flex-1 rounded-full bg-[#0c0c0f] px-5 py-3 text-xs font-medium text-white hover:bg-[#23232a]"
                >
                  Dobierz nową okazję
                </button>
                <button
                  type="button"
                  onClick={onBackToResults}
                  className="rounded-full border border-[#d9ced4] bg-white px-5 py-3 text-xs font-medium text-[#0c0c0f] hover:border-[#0c0c0f]"
                >
                  Wróć do kreacji
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
