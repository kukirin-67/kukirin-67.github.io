"use client";

import { BrandLogo } from "@/components/BrandLogo";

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
  { id: "results", num: "03", label: "Lookbook" },
  { id: "checkout", num: "04", label: "Pudełko" },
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
    <header className="sticky top-0 z-40 w-full bg-[#0a0a0d] text-white border-b border-white/[0.08]">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3.5 sm:px-6">
        {/* Left: Bespoke Monogram + Crisp Uppercase White DRESSBOX */}
        <button
          type="button"
          onClick={() => onSelectStep("occasion")}
          className="text-left focus:outline-none focus-visible:ring-1 focus-visible:ring-[#e8afc4]"
          aria-label="DRESSBOX — wróć do początku"
        >
          <BrandLogo variant="light" showWordmark />
        </button>

        {/* Center: Architectural Atelier Progress */}
        <nav
          aria-label="Kroki dopasowania stylizacji"
          className="hidden items-center gap-7 md:flex"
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
                className={`relative flex items-center gap-2 py-1 text-[11px] uppercase tracking-[0.18em] transition ${
                  isActive
                    ? "font-semibold text-white"
                    : isReachable
                      ? "text-[#9a9aa6] hover:text-white"
                      : "cursor-not-allowed text-[#44444d]"
                }`}
              >
                <span
                  className={`font-mono text-[10px] ${
                    isActive ? "text-[#e8afc4]" : "text-current opacity-70"
                  }`}
                >
                  {step.num}
                </span>
                <span>{step.label}</span>
                {isActive && (
                  <span className="absolute right-0 -bottom-1 left-0 h-[1.5px] bg-[#e8afc4]" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Right: Minimal AI Personalization Switch */}
        <button
          type="button"
          role="switch"
          aria-checked={personalizationEnabled}
          onClick={onTogglePersonalization}
          className="flex items-center gap-2 rounded-sm border border-white/15 bg-white/[0.04] px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.16em] text-[#e6e6ec] transition hover:border-white/35 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#e8afc4]"
        >
          <span
            className={`h-1.5 w-1.5 rounded-full transition ${
              personalizationEnabled ? "bg-[#e8afc4]" : "bg-[#60606b]"
            }`}
          />
          <span className="hidden sm:inline text-[#b8b8c4]">
            Personalizacja AI
          </span>
          <span className="sm:hidden text-[#b8b8c4]">AI</span>
          <span
            className={
              personalizationEnabled
                ? "text-[#f5d3e0] font-semibold"
                : "text-[#7d7d89]"
            }
          >
            {personalizationEnabled ? "WŁ." : "WYŁ."}
          </span>
        </button>
      </div>

      {/* Compact mobile progress strip */}
      <div className="border-t border-white/[0.07] bg-[#111115] px-4 py-2 md:hidden">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 text-[10px] uppercase tracking-[0.14em]">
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
                      ? "text-[#b0b0bc]"
                      : "text-[#50505a]"
                }`}
              >
                <span className={isActive ? "text-[#e8afc4]" : ""}>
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
