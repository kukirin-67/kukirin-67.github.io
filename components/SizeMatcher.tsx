"use client";

import {
  BODY_SHAPES,
  BRAND_OPTIONS,
  BodyShapeId,
  BrandName,
  SIZE_OPTIONS,
  SizeCode,
} from "@/data/capsules";
import { UserPreferences } from "@/lib/personalization";
import { SizeRecommendation } from "@/lib/sizing";

interface SizeMatcherProps {
  preferences: UserPreferences;
  sizeRecommendation: SizeRecommendation;
  onUpdatePreferences: (patch: Partial<UserPreferences>) => void;
}

function BodyShapeIcon({ shape, active }: { shape: BodyShapeId; active: boolean }) {
  const stroke = active ? "#111114" : "#6c6c78";
  const fill = active ? "#f5d3e1" : "#ececf0";

  return (
    <svg
      viewBox="0 0 40 52"
      className="h-9 w-7 shrink-0"
      aria-hidden="true"
    >
      <circle cx="20" cy="7" r="4" fill={stroke} />
      {shape === "klepsydra" && (
        <path
          d="M 10 14 L 30 14 L 24 27 L 31 40 L 9 40 L 16 27 Z"
          fill={fill}
          stroke={stroke}
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
      )}
      {shape === "gruszka" && (
        <path
          d="M 13 14 L 27 14 L 24 26 L 33 41 L 7 41 L 16 26 Z"
          fill={fill}
          stroke={stroke}
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
      )}
      {shape === "prostokat" && (
        <path
          d="M 12 14 L 28 14 L 27 40 L 13 40 Z"
          fill={fill}
          stroke={stroke}
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
      )}
      {shape === "jablko" && (
        <path
          d="M 10 15 Q 20 12 30 15 Q 33 27 26 39 L 14 39 Q 7 27 10 15 Z"
          fill={fill}
          stroke={stroke}
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
      )}
      {shape === "petite" && (
        <path
          d="M 13 18 L 27 18 L 23 28 L 28 40 L 12 40 L 17 28 Z"
          fill={fill}
          stroke={stroke}
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
      )}
    </svg>
  );
}

export function SizeMatcher({
  preferences,
  sizeRecommendation,
  onUpdatePreferences,
}: SizeMatcherProps) {
  return (
    <section
      id="sylwetka"
      className="mx-auto w-full max-w-6xl px-4 py-4 sm:px-6 sm:py-6"
    >
      <div className="rounded-3xl border border-[#e6e3e8] bg-[#f8f7f9] p-4 sm:p-6">
        <div className="mb-4 flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#666672]">
              Krok 2 · Sylwetka i rozmiar
            </p>
            <h2 className="mt-0.5 text-lg font-semibold text-[#111114] sm:text-xl">
              Dopasuj krój do swojej sylwetki i rozmiaru marek, które już nosisz
            </h2>
          </div>
          <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-medium text-[#141417] border border-[#e5d6de]">
            <span>Pewność dopasowania:</span>
            <strong>{sizeRecommendation.confidencePercent}%</strong>
          </span>
        </div>

        {/* Body shape picker */}
        <div className="mb-5">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#52525c]">
            Typ sylwetki / preferowane proporcje
          </p>
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-5">
            {BODY_SHAPES.map((shape) => {
              const active = preferences.bodyShape === shape.id;
              return (
                <button
                  key={shape.id}
                  type="button"
                  onClick={() =>
                    onUpdatePreferences({ bodyShape: shape.id as BodyShapeId })
                  }
                  className={`flex items-start gap-2.5 rounded-2xl border p-3 text-left transition ${
                    active
                      ? "pink-gray-tile-active border-[#111114] ring-1 ring-[#111114]"
                      : "bg-white border-[#e4e3e9] hover:border-[#d688a4]"
                  }`}
                >
                  <BodyShapeIcon shape={shape.id} active={active} />
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-[#111114]">
                      {shape.label}
                    </p>
                    <p className="mt-0.5 text-[11px] leading-snug text-[#585864]">
                      {shape.shortDesc}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Height + Brand + Size + Recommendation */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          <div className="rounded-2xl border border-[#e5e4ea] bg-white p-4 lg:col-span-4">
            <div className="mb-2 flex items-center justify-between text-xs">
              <span className="font-semibold uppercase tracking-[0.12em] text-[#52525c]">
                Twój wzrost
              </span>
              <span className="rounded-full bg-[#f8e7ee] px-2.5 py-0.5 font-semibold text-[#111114]">
                {preferences.heightCm} cm
              </span>
            </div>
            <input
              type="range"
              min={150}
              max={185}
              value={preferences.heightCm}
              onChange={(e) =>
                onUpdatePreferences({ heightCm: Number(e.target.value) })
              }
              className="w-full accent-[#111114]"
              aria-label="Wzrost w centymetrach"
            />
            <div className="mt-1 flex justify-between text-[11px] text-[#767682]">
              <span>150 cm (Petite)</span>
              <span>168 cm</span>
              <span>185 cm (Tall)</span>
            </div>
          </div>

          <div className="rounded-2xl border border-[#e5e4ea] bg-white p-4 lg:col-span-4">
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#52525c]">
              Marka i rozmiar, który zwykle nosisz
            </p>
            <div className="flex flex-wrap gap-1.5 mb-3">
              {BRAND_OPTIONS.map((brand) => (
                <button
                  key={brand}
                  type="button"
                  onClick={() =>
                    onUpdatePreferences({ brand: brand as BrandName })
                  }
                  className={`rounded-full px-2.5 py-1 text-xs font-medium transition ${
                    preferences.brand === brand
                      ? "bg-[#111114] text-white"
                      : "bg-[#f3f2f6] text-[#3c3c46] hover:bg-[#f9e5ee]"
                  }`}
                >
                  {brand}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-1.5">
              {SIZE_OPTIONS.map((size) => (
                <button
                  key={size}
                  type="button"
                  onClick={() =>
                    onUpdatePreferences({ brandSize: size as SizeCode })
                  }
                  className={`flex-1 rounded-xl py-1.5 text-xs font-semibold transition ${
                    preferences.brandSize === size
                      ? "bg-[#f5d2e1] text-[#111114] ring-1 ring-[#111114]"
                      : "border border-[#e2e1e8] bg-white text-[#484852] hover:bg-[#f6f5f8]"
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          <div className="pink-gray-tile flex flex-col justify-center rounded-2xl border border-[#e3d3dc] p-4 lg:col-span-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#564850]">
              Rekomendacja AI dla Ciebie
            </p>
            <p className="mt-1 text-sm font-semibold text-[#111114]">
              {sizeRecommendation.summary}
            </p>
            <p className="mt-1.5 text-xs leading-relaxed text-[#4b4750]">
              {sizeRecommendation.detailNote}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
