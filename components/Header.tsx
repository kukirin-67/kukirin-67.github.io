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
  { id: "results", num: "03", label: "Kreacje" },
  { id: "checkout", num: "04", label: "Pudełko" },
];

export function Header({
  currentStep,
  maxReachedStepIndex,
  personalizationEnabled,
  onSelectStep,
  onTogglePersonalization,
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 w-full bg-[#0a0a0d] text-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-8">
        {/* Bold uppercase white DRESSBOX on black — left */}
        <button
          type="button"
          onClick={() => onSelectStep("occasion")}
          className="text-left focus:outline-none"
          aria-label="DRESSBOX — start"
        >
          <BrandLogo variant="light" size="md" />
        </button>

        {/* Minimalist numbered step bar */}
        <nav
          aria-label="Nawigacja kroków"
          className="hidden items-center gap-8 md:flex"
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
                className={`relative py-1 text-[11px] uppercase tracking-[0.22em] transition ${
                  isActive
                    ? "text-white"
                    : isReachable
                      ? "text-[#8e8e9a] hover:text-white"
                      : "cursor-not-allowed text-[#3c3c44]"
                }`}
              >
                <span className={isActive ? "text-[#e8afc4] mr-1.5" : "mr-1.5"}>
                  {step.num}
                </span>
                {step.label}
                {isActive && (
                  <span className="absolute right-0 -bottom-1 left-0 h-[1.5px] bg-[#e8afc4]" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Minimalist text AI switch */}
        <button
          type="button"
          role="switch"
          aria-checked={personalizationEnabled}
          onClick={onTogglePersonalization}
          className="flex items-center gap-2 border border-white/20 px-3 py-1.5 text-[10px] uppercase tracking-[0.2em] text-white transition hover:border-[#e8afc4]"
        >
          <span
            className={`h-1.5 w-1.5 ${
              personalizationEnabled ? "bg-[#e8afc4]" : "bg-[#555560]"
            }`}
          />
          <span>AI {personalizationEnabled ? "WŁ." : "WYŁ."}</span>
        </button>
      </div>
    </header>
  );
}
