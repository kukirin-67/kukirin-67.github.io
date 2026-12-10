"use client";

export type FlowStep = "occasion" | "silhouette" | "results" | "checkout";

interface HeaderProps {
  currentStep: FlowStep;
  maxReachedStepIndex: number;
  personalizationEnabled: boolean;
  onSelectStep: (step: FlowStep) => void;
  onTogglePersonalization: () => void;
}

const STEPS: { id: FlowStep; num: string; label: string }[] = [
  { id: "occasion", num: "01", label: "Okazja" },
  { id: "silhouette", num: "02", label: "Sylwetka" },
  { id: "results", num: "03", label: "Kreacje" },
  { id: "checkout", num: "04", label: "Rezerwacja" },
];

export function Header({
  currentStep,
  maxReachedStepIndex,
  personalizationEnabled,
  onSelectStep,
  onTogglePersonalization,
}: HeaderProps) {
  const activeIndex = STEPS.findIndex((s) => s.id === currentStep);

  return (
    <header className="sticky top-0 z-40 w-full bg-[#0c0c0f] text-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3.5 sm:px-6">
        {/* Left: Crisp uppercase white DRESSBOX on black */}
        <button
          type="button"
          onClick={() => onSelectStep("occasion")}
          className="text-left focus:outline-none focus-visible:ring-1 focus-visible:ring-[#eab4c7]"
          aria-label="DRESSBOX — wróć do początku"
        >
          <span className="block text-base font-semibold uppercase tracking-[0.28em] text-white sm:text-lg">
            DRESSBOX
          </span>
        </button>

        {/* Center: Modernist desktop stepper */}
        <nav
          aria-label="Kroki dopasowania stylizacji"
          className="hidden items-center gap-6 md:flex"
        >
          {STEPS.map((step, index) => {
            const isActive = step.id === currentStep;
            const isReachable = index <= maxReachedStepIndex;
            return (
              <button
                key={step.id}
                type="button"
                disabled={!isReachable}
                onClick={() => isReachable && onSelectStep(step.id)}
                className={`group relative flex items-center gap-1.5 py-1 text-xs tracking-wide transition ${
                  isActive
                    ? "font-medium text-white"
                    : isReachable
                      ? "text-[#9c9ca7] hover:text-white"
                      : "cursor-not-allowed text-[#4b4b54]"
                }`}
              >
                <span
                  className={`font-mono text-[10px] ${
                    isActive ? "text-[#eab4c7]" : "text-current opacity-70"
                  }`}
                >
                  {step.num}
                </span>
                <span>{step.label}</span>
                {isActive && (
                  <span className="absolute right-0 -bottom-1 left-0 h-[1.5px] bg-[#eab4c7]" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Right: Minimal AI Personalization switch */}
        <button
          type="button"
          role="switch"
          aria-checked={personalizationEnabled}
          onClick={onTogglePersonalization}
          className="flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-3 py-1.5 text-[11px] font-medium text-[#e6e6ec] transition hover:border-white/30 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#eab4c7]"
        >
          <span
            className={`h-1.5 w-1.5 rounded-full transition ${
              personalizationEnabled ? "bg-[#eab4c7]" : "bg-[#686873]"
            }`}
          />
          <span className="hidden sm:inline">Personalizacja AI:</span>
          <span className="sm:hidden">AI:</span>
          <span
            className={
              personalizationEnabled ? "text-[#f7d4e1] font-semibold" : "text-[#8e8e9a]"
            }
          >
            {personalizationEnabled ? "WŁ." : "WYŁ."}
          </span>
        </button>
      </div>

      {/* Compact mobile progress strip */}
      <div className="border-t border-white/10 bg-[#131317] px-4 py-2 md:hidden">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 text-[11px]">
          {STEPS.map((step, index) => {
            const isActive = step.id === currentStep;
            const isReachable = index <= maxReachedStepIndex;
            return (
              <button
                key={step.id}
                type="button"
                disabled={!isReachable}
                onClick={() => isReachable && onSelectStep(step.id)}
                className={`flex items-center gap-1 transition ${
                  isActive
                    ? "font-semibold text-white"
                    : index < activeIndex
                      ? "text-[#b6b6c2]"
                      : "text-[#585863]"
                }`}
              >
                <span className={isActive ? "text-[#eab4c7]" : ""}>
                  {step.num}
                </span>
                <span>{step.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
}
