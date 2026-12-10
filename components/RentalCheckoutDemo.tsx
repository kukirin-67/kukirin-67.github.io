"use client";

import { useState } from "react";
import { ScoredCapsule } from "@/lib/personalization";

interface RentalCheckoutDemoProps {
  item: ScoredCapsule | null;
  onClose: () => void;
}

const DEMO_SLOTS = [
  { id: "slot-1", label: "Najbliższy weekend (Pt–Pn · 4 dni)" },
  { id: "slot-2", label: "Za 2 tygodnie (Czw–Nd · 4 dni)" },
  { id: "slot-3", label: "Termin studniówkowy / gala (Pt–Pn · 4 dni)" },
];

const DEMO_LOCKERS = [
  "Paczkomat WAW01M — Centrum / Biurowce (makieta)",
  "Paczkomat WAW14A — Mokotów / Galeria (makieta)",
  "Paczkomat KRK08M — Stare Miasto (makieta)",
];

export function RentalCheckoutDemo({ item, onClose }: RentalCheckoutDemoProps) {
  const [selectedSlot, setSelectedSlot] = useState(DEMO_SLOTS[0].id);
  const [selectedLocker, setSelectedLocker] = useState(DEMO_LOCKERS[0]);
  const [microInsurance, setMicroInsurance] = useState(true);
  const [confirmed, setConfirmed] = useState(false);

  if (!item) return null;

  const { capsule, sizeRecommendation } = item;
  const insuranceCost = microInsurance ? 15 : 0;
  const totalPrice = capsule.price4Days + insuranceCost;

  function handleClose() {
    setConfirmed(false);
    onClose();
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/55 p-3 backdrop-blur-xs sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="checkout-demo-title"
    >
      <div className="max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-3xl bg-white p-5 shadow-2xl sm:p-6">
        <div className="flex items-start justify-between gap-3 border-b border-[#eceaef] pb-3">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#755a66]">
              Symulacja wypożyczenia · Prototyp edukacyjny
            </p>
            <h3
              id="checkout-demo-title"
              className="mt-0.5 text-lg font-semibold text-[#111114]"
            >
              {confirmed ? "Rezerwacja demo zapisana!" : `Kapsuła: ${capsule.name}`}
            </h3>
          </div>
          <button
            type="button"
            onClick={handleClose}
            className="rounded-full bg-[#f3f2f6] px-3 py-1 text-xs font-semibold text-[#141417] hover:bg-[#e5e4ec]"
          >
            Zamknij
          </button>
        </div>

        {!confirmed ? (
          <div className="mt-4 space-y-4">
            {/* Capsule recap */}
            <div className="pink-gray-tile rounded-2xl border border-[#e5d5de] p-3.5 text-xs">
              <div className="flex items-center justify-between">
                <strong className="text-sm text-[#111114]">{capsule.name}</strong>
                <span className="font-semibold text-[#111114]">
                  {capsule.price4Days} zł / 4 dni
                </span>
              </div>
              <p className="mt-1 text-[#4c4752]">
                Rozmiar: <strong>{sizeRecommendation.recommendedSize}</strong> (
                {sizeRecommendation.lengthLabel}) · W cenie: ubranie + torebka +
                biżuteria + pranie ekologiczne po zwrocie.
              </p>
            </div>

            {/* 4-day date slot */}
            <div>
              <p className="mb-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#52525c]">
                1. Wybierz 4-dniowe okno wypożyczenia
              </p>
              <div className="space-y-1.5">
                {DEMO_SLOTS.map((slot) => (
                  <button
                    key={slot.id}
                    type="button"
                    onClick={() => setSelectedSlot(slot.id)}
                    className={`w-full rounded-xl border px-3 py-2 text-left text-xs font-medium transition ${
                      selectedSlot === slot.id
                        ? "border-[#111114] bg-[#faf0f4] text-[#111114]"
                        : "border-[#e4e3ea] bg-white text-[#484854]"
                    }`}
                  >
                    {slot.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Locker mockup */}
            <div>
              <p className="mb-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#52525c]">
                2. Odbiór i zwrot bez prania (makieta paczkomatu)
              </p>
              <select
                value={selectedLocker}
                onChange={(e) => setSelectedLocker(e.target.value)}
                className="w-full rounded-xl border border-[#dcdbe2] bg-white px-3 py-2.5 text-xs text-[#141417] focus:border-[#111114] focus:outline-none"
                aria-label="Wybierz przykładowy paczkomat"
              >
                {DEMO_LOCKERS.map((locker) => (
                  <option key={locker} value={locker}>
                    {locker}
                  </option>
                ))}
              </select>
            </div>

            {/* Micro-insurance toggle */}
            <label className="flex cursor-pointer items-start justify-between gap-3 rounded-2xl border border-[#e6e4ea] bg-[#fafafa] p-3.5 text-xs">
              <div>
                <p className="font-semibold text-[#111114]">
                  Mikro-ubezpieczenie od plam i drobnych uszkodzeń (+15 zł)
                </p>
                <p className="mt-0.5 text-[11px] text-[#5c5c66]">
                  Spokojna zabawa na studniówce lub spotkaniu — cena orientacyjna
                  [HIPOTEZA].
                </p>
              </div>
              <input
                type="checkbox"
                checked={microInsurance}
                onChange={(e) => setMicroInsurance(e.target.checked)}
                className="mt-1 h-4 w-4 accent-[#111114]"
              />
            </label>

            {/* Rent & Buy info */}
            <div className="rounded-2xl border border-[#ece7ea] bg-[#fcf6f9] px-3.5 py-2.5 text-[11px] text-[#524952]">
              <strong className="text-[#111114]">Opcja „Wypożycz i Kup”:</strong>{" "}
              Jeśli zakochasz się w zestawie, po wydarzeniu możesz go odkupić w
              cenie pomniejszonej o koszt wypożyczenia (model partnerski B2B).
            </div>

            {/* Educational disclaimer */}
            <div className="rounded-2xl border border-[#e2e1e8] bg-[#f4f4f7] p-3 text-[11px] leading-relaxed text-[#454550]">
              <strong>Uwaga:</strong> To jest prototyp edukacyjny — nie zbieramy
              danych osobowych i nie realizujemy prawdziwych płatności. Kwoty
              mają charakter orientacyjny (hipoteza projektowa).
            </div>

            {/* Total & confirm */}
            <div className="flex items-center justify-between border-t border-[#eceaef] pt-3">
              <div>
                <p className="text-[11px] text-[#666672]">
                  Razem (symulacja za 4 dni)
                </p>
                <p className="text-xl font-semibold text-[#111114]">
                  {totalPrice} zł
                </p>
              </div>
              <button
                type="button"
                onClick={() => setConfirmed(true)}
                className="rounded-full bg-[#111114] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#2a2a32]"
              >
                Potwierdź symulację
              </button>
            </div>
          </div>
        ) : (
          <div className="mt-4 space-y-4">
            <div className="pink-gray-tile rounded-2xl border border-[#e3d2db] p-4 text-center">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#111114] text-sm font-semibold text-white">
                ✓
              </span>
              <h4 className="mt-2.5 text-base font-semibold text-[#111114]">
                Symulacja rezerwacji gotowa!
              </h4>
              <p className="mt-1 text-xs text-[#4b4752]">
                Kod podglądu: <strong>#DB-DEMO-56</strong> · Razem:{" "}
                <strong>{totalPrice} zł</strong>
              </p>
            </div>

            <ul className="space-y-2 rounded-2xl border border-[#eae8ee] bg-[#fafafa] p-4 text-xs text-[#44444e]">
              <li>
                <strong>Kapsuła:</strong> {capsule.name} (rozmiar{" "}
                {sizeRecommendation.recommendedSize})
              </li>
              <li>
                <strong>Termin:</strong>{" "}
                {DEMO_SLOTS.find((s) => s.id === selectedSlot)?.label}
              </li>
              <li>
                <strong>Punkt odbioru/zwrotu:</strong> {selectedLocker}
              </li>
              <li>
                <strong>Zwrot bez prania:</strong> Odkładasz zestaw do pudełka
                DRESSBOX i nadajesz z powrotem — ekologiczne czyszczenie jest po
                naszej stronie.
              </li>
            </ul>

            <p className="text-center text-[11px] text-[#666672]">
              Żadne dane osobowe ani płatność nie zostały pobrane (prototyp
              kursu WZ UW).
            </p>

            <button
              type="button"
              onClick={handleClose}
              className="w-full rounded-full bg-[#111114] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#2a2a32]"
            >
              Wróć do moich kapsuł
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
