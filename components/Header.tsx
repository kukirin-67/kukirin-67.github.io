"use client";

interface HeaderProps {
  personalizationEnabled: boolean;
  onTogglePersonalization: () => void;
  onResetToTop: () => void;
}

export function Header({
  personalizationEnabled,
  onTogglePersonalization,
  onResetToTop,
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 w-full bg-[#111114] text-white border-b border-white/10">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3.5 sm:px-6">
        <button
          type="button"
          onClick={onResetToTop}
          className="text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f3cddc] rounded-sm"
          aria-label="DRESSBOX — wróć na górę strony"
        >
          <span className="block text-lg font-semibold uppercase tracking-[0.24em] text-white sm:text-xl">
            DRESSBOX
          </span>
          <span className="hidden text-[10px] uppercase tracking-[0.18em] text-[#d4d4dc] sm:block">
            Szafa na okazję · Dla kobiet
          </span>
        </button>

        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            role="switch"
            aria-checked={personalizationEnabled}
            onClick={onTogglePersonalization}
            className="flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-medium text-white transition hover:bg-white/15 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f3cddc]"
          >
            <span className="hidden xs:inline sm:inline text-[#e4e4ea]">
              Personalizacja AI:
            </span>
            <span className="sm:hidden text-[#e4e4ea]">AI:</span>
            <span
              className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                personalizationEnabled
                  ? "bg-[#f6d5e3] text-[#111114]"
                  : "bg-[#34343c] text-[#e4e4ea]"
              }`}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  personalizationEnabled ? "bg-[#111114]" : "bg-[#9e9ea8]"
                }`}
              />
              {personalizationEnabled ? "WŁ." : "WYŁ."}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
