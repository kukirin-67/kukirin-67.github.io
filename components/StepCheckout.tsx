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
    <section className="animate-step mx-auto flex w-full max-w-5xl flex-1 flex-col justify-center px-4 py-6 sm:px-6 sm:py-9">
      <div className="mb-6 flex items-end justify-between border-b border-[#ecebf0] pb-4">
        <div>
          <div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#6c6c77]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#e8afc4]" />
            <span>Krok 04 · Twoje pudełko DRESSBOX</span>
          </div>
          <h1 className="font-display mt-1 text-3xl font-normal text-[#0a0a0d] sm:text-4xl">
            {confirmed ? (
              <>
                Pudełko gotowe do <span className="italic">wysyłki</span>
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
            className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#6c6c77] hover:text-[#0a0a0d]"
          >
            ← Lookbook
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 gap-7 md:grid-cols-12">
        {/* Left: Couture Lookbook Garment Summary */}
        <div className="md:col-span-5">
          <div className="overflow-hidden rounded-xl border border-[#ecebf0] bg-[#f8f8fa]">
            <div className="aspect-[3/4] max-h-80 w-full overflow-hidden md:max-h-none">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={assetPath(capsule.image)}
                alt={capsule.name}
                className="h-full w-full object-cover object-top"
              />
            </div>
            <div className="p-4 text-xs">
              <div className="flex items-baseline justify-between gap-2">
                <strong className="font-display text-xl font-medium text-[#0a0a0d]">
                  {capsule.name}
                </strong>
                <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#0a0a0d]">
                  Rozm. {sizeRecommendation.recommendedSize}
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

        {/* Right: Garment Box Reservation Flow */}
        <div className="flex flex-col justify-between md:col-span-7">
          {!confirmed ? (
            <div className="space-y-4">
              <div>
                <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#6c6c77]">
                  01 · Okno wypożyczenia (4 dni)
                </p>
                <div className="space-y-1.5">
                  {DEMO_SLOTS.map((slot) => (
                    <button
                      key={slot.id}
                      type="button"
                      onClick={() => setSelectedSlot(slot.id)}
                      className={`w-full rounded-lg border px-3.5 py-2.5 text-left text-xs font-medium transition ${
                        selectedSlot === slot.id
                          ? "border-[#0a0a0d] border-l-[3px] border-l-[#e8afc4] bg-[#faf5f7] text-[#0a0a0d]"
                          : "border-[#e6e5ea] bg-white text-[#52525c] hover:border-[#0a0a0d]"
                      }`}
                    >
                      {slot.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#6c6c77]">
                  02 · Odbiór i zwrot paczkomatem bez prania (makieta)
                </p>
                <select
                  value={selectedLocker}
                  onChange={(e) => setSelectedLocker(e.target.value)}
                  className="w-full rounded-lg border border-[#e2e1e8] bg-white px-3.5 py-2.5 text-xs text-[#0a0a0d] focus:border-[#0a0a0d] focus:outline-none"
                  aria-label="Wybierz przykładowy paczkomat"
                >
                  {DEMO_LOCKERS.map((locker) => (
                    <option key={locker} value={locker}>
                      {locker}
                    </option>
                  ))}
                </select>
              </div>

              <label className="flex cursor-pointer items-start justify-between gap-3 rounded-xl border border-[#e6e5ea] bg-[#f8f8fa] p-3.5 text-xs">
                <div>
                  <p className="font-semibold text-[#0a0a0d]">
                    Ochrona Atelier przed plamami i uszkodzeniami (+15 zł)
                  </p>
                  <p className="mt-0.5 text-[11px] text-[#6c6c77]">
                    Kwota orientacyjna (tryb demo). Ekologiczne pranie po
                    zwrocie oraz opcja „Wypożycz i Kup” są w cenie.
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={microInsurance}
                  onChange={(e) => setMicroInsurance(e.target.checked)}
                  className="mt-1 h-4 w-4 accent-[#0a0a0d]"
                />
              </label>

              <p className="rounded-lg border border-[#ecebf0] bg-white px-3.5 py-2.5 text-[11px] leading-relaxed text-[#62626c]">
                <strong className="text-[#0a0a0d]">
                  Tryb demonstracyjny DRESSBOX:
                </strong>{" "}
                nie zbieramy danych osobowych i nie realizujemy prawdziwych
                płatności.
              </p>

              <div className="flex items-center justify-between border-t border-[#ecebf0] pt-4">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.16em] text-[#6c6c77]">
                    Razem (symulacja · 4 dni)
                  </p>
                  <p className="tabular-nums text-2xl font-semibold text-[#0a0a0d]">
                    {totalPrice} zł
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setConfirmed(true)}
                  className="rounded-lg bg-[#0a0a0d] px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-white transition hover:bg-[#23232a]"
                >
                  Potwierdź pudełko
                </button>
              </div>
            </div>
          ) : (
            /* Couture Garment Box Confirmation Pass */
            <div className="flex h-full flex-col justify-between rounded-xl border border-[#0a0a0d] bg-white p-6">
              <div>
                <div className="flex items-center justify-between border-b border-[#ecebf0] pb-4">
                  <BrandLogo variant="dark" size="sm" />
                  <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#7a6871]">
                    PASS #DB-2026-01
                  </span>
                </div>

                <div className="mt-5">
                  <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#6c6c77]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#e8afc4]" />
                    <span>Symulacja rezerwacji potwierdzona</span>
                  </span>
                  <h2 className="font-display mt-1.5 text-2xl font-medium text-[#0a0a0d]">
                    Twoje pudełko DRESSBOX jest zarezerwowane
                  </h2>
                  <p className="mt-1 text-xs text-[#62626d]">
                    Kwota orientacyjna (4 dni):{" "}
                    <strong className="tabular-nums text-[#0a0a0d]">
                      {totalPrice} zł
                    </strong>
                  </p>
                </div>

                <div className="mt-5 space-y-2 rounded-lg border-l-2 border-[#e8afc4] bg-[#f8f7f9] p-4 text-xs text-[#3b3840]">
                  <p>
                    <strong>Okno:</strong>{" "}
                    {DEMO_SLOTS.find((s) => s.id === selectedSlot)?.label}
                  </p>
                  <p>
                    <strong>Punkt:</strong> {selectedLocker}
                  </p>
                  <p>
                    <strong>Zwrot bez prania:</strong> Odkładasz kreację i
                    dodatki do pudełka DRESSBOX — ekologiczne czyszczenie jest
                    po naszej stronie.
                  </p>
                </div>
              </div>

              <div className="mt-6 flex flex-col gap-2 sm:flex-row">
                <button
                  type="button"
                  onClick={onStartOver}
                  className="flex-1 rounded-lg bg-[#0a0a0d] px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-white hover:bg-[#23232a]"
                >
                  Stwórz kolejną stylizację
                </button>
                <button
                  type="button"
                  onClick={onBackToResults}
                  className="rounded-lg border border-[#d9d7df] bg-white px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0a0a0d] hover:border-[#0a0a0d]"
                >
                  Wróć do lookbooka
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
