"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { FittingStudioModal } from "@/components/FittingStudioModal";
import { FlowStep, Header } from "@/components/Header";
import { StepCheckout } from "@/components/StepCheckout";
import { StepOccasion } from "@/components/StepOccasion";
import { StepResults } from "@/components/StepResults";
import { StepSilhouette } from "@/components/StepSilhouette";
import { WhyThisModal } from "@/components/WhyThisModal";
import { MoodId, OccasionId } from "@/data/capsules";
import {
  DEFAULT_PREFERENCES,
  ScoredCapsule,
  UserPreferences,
  rankCapsules,
} from "@/lib/personalization";
import { calculateRecommendedSize } from "@/lib/sizing";

const STEP_ORDER: FlowStep[] = ["occasion", "silhouette", "results", "checkout"];

export default function Home() {
  const [currentStep, setCurrentStep] = useState<FlowStep>("occasion");
  const [maxReachedIndex, setMaxReachedIndex] = useState(0);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const [preferences, setPreferences] =
    useState<UserPreferences>(DEFAULT_PREFERENCES);
  const [personalizationEnabled, setPersonalizationEnabled] = useState(true);

  const [aiSummaryNote, setAiSummaryNote] = useState<string | null>(null);
  const [aiDetectedTags, setAiDetectedTags] = useState<string[]>([]);

  const [selectedCapsuleId, setSelectedCapsuleId] = useState<string | null>(
    null
  );
  const [whyItem, setWhyItem] = useState<ScoredCapsule | null>(null);
  const [studioItem, setStudioItem] = useState<ScoredCapsule | null>(null);

  const analyzeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (analyzeTimerRef.current) {
        clearTimeout(analyzeTimerRef.current);
      }
    };
  }, []);

  const sizeRecommendation = useMemo(
    () =>
      calculateRecommendedSize(
        preferences.heightCm,
        preferences.brand,
        preferences.brandSize,
        preferences.bodyShape
      ),
    [
      preferences.heightCm,
      preferences.brand,
      preferences.brandSize,
      preferences.bodyShape,
    ]
  );

  const rankedCapsules = useMemo(
    () => rankCapsules(preferences, personalizationEnabled),
    [preferences, personalizationEnabled]
  );

  const checkoutItem = useMemo(() => {
    if (!selectedCapsuleId) return rankedCapsules[0] ?? null;
    return (
      rankedCapsules.find((entry) => entry.capsule.id === selectedCapsuleId) ??
      rankedCapsules[0] ??
      null
    );
  }, [rankedCapsules, selectedCapsuleId]);

  function navigateTo(step: FlowStep) {
    const idx = STEP_ORDER.indexOf(step);
    setCurrentStep(step);
    setMaxReachedIndex((prev) => Math.max(prev, idx));
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handleUpdatePreferences(patch: Partial<UserPreferences>) {
    setPreferences((prev) => ({ ...prev, ...patch }));
  }

  function handleApplyAiPrompt(
    updates: Partial<UserPreferences>,
    reply: string,
    tags: string[]
  ) {
    if (Object.keys(updates).length > 0) {
      setPreferences((prev) => ({ ...prev, ...updates }));
    }
    setAiSummaryNote(reply);
    setAiDetectedTags(tags);
    setMaxReachedIndex((prev) => Math.max(prev, 1));
  }

  function handleSelectOccasion(occasion: OccasionId, autoMood: MoodId) {
    setPreferences((prev) => ({
      ...prev,
      occasion,
      mood: autoMood,
    }));
    navigateTo("silhouette");
  }

  function handleRunAiMatching() {
    if (!personalizationEnabled) {
      navigateTo("results");
      return;
    }

    setIsAnalyzing(true);
    if (analyzeTimerRef.current) {
      clearTimeout(analyzeTimerRef.current);
    }
    analyzeTimerRef.current = setTimeout(() => {
      setIsAnalyzing(false);
      navigateTo("results");
    }, 680);
  }

  function handleSelectForCheckout(item: ScoredCapsule) {
    setSelectedCapsuleId(item.capsule.id);
    navigateTo("checkout");
  }

  function handleStartOver() {
    setSelectedCapsuleId(null);
    setAiSummaryNote(null);
    setAiDetectedTags([]);
    setCurrentStep("occasion");
    setMaxReachedIndex(0);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <div className="flex min-h-screen flex-col bg-white text-[#141418]">
      <Header
        currentStep={currentStep}
        maxReachedStepIndex={maxReachedIndex}
        personalizationEnabled={personalizationEnabled}
        onSelectStep={navigateTo}
        onTogglePersonalization={() =>
          setPersonalizationEnabled((prev) => !prev)
        }
      />

      <main className="flex flex-1 flex-col">
        {isAnalyzing ? (
          <section className="animate-step mx-auto flex w-full max-w-md flex-1 flex-col items-center justify-center px-6 py-16 text-center">
            <div className="mb-5 h-[2px] w-44 overflow-hidden rounded-full bg-[#ecebf0]">
              <div className="animate-ai-scan h-full w-1/2 rounded-full bg-[#d88aa6]" />
            </div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#686873]">
              DRESSBOX AI
            </p>
            <h2 className="mt-2 text-lg font-medium text-[#0c0c0f]">
              Dopasowuję 3 kreacje do Twojej sylwetki
            </h2>
            <p className="mt-1.5 text-xs text-[#686873]">
              Analiza dress code’u okazji · kalibracja rozmiaru · dobór dodatków
            </p>
          </section>
        ) : currentStep === "occasion" ? (
          <StepOccasion
            preferences={preferences}
            personalizationEnabled={personalizationEnabled}
            aiSummaryNote={aiSummaryNote}
            aiDetectedTags={aiDetectedTags}
            onApplyAiPrompt={handleApplyAiPrompt}
            onSelectOccasion={handleSelectOccasion}
            onProceedToSilhouette={() => navigateTo("silhouette")}
            onSkipToResults={() => navigateTo("results")}
          />
        ) : currentStep === "silhouette" ? (
          <StepSilhouette
            preferences={preferences}
            sizeRecommendation={sizeRecommendation}
            onUpdatePreferences={handleUpdatePreferences}
            onBack={() => navigateTo("occasion")}
            onSubmitToResults={handleRunAiMatching}
          />
        ) : currentStep === "results" ? (
          <StepResults
            preferences={preferences}
            rankedCapsules={rankedCapsules}
            personalizationEnabled={personalizationEnabled}
            onUpdatePreferences={handleUpdatePreferences}
            onEnablePersonalization={() => setPersonalizationEnabled(true)}
            onBackToSilhouette={() => navigateTo("silhouette")}
            onOpenWhyThis={(item) => setWhyItem(item)}
            onOpenFittingStudio={(item) => setStudioItem(item)}
            onSelectForCheckout={handleSelectForCheckout}
          />
        ) : (
          checkoutItem && (
            <StepCheckout
              item={checkoutItem}
              onBackToResults={() => navigateTo("results")}
              onStartOver={handleStartOver}
            />
          )
        )}
      </main>

      {/* Ultra-minimal single-line footer */}
      <footer className="border-t border-[#efeff3] bg-white px-4 py-3 text-[11px] text-[#7a7a86] sm:px-6">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-1 text-center sm:flex-row sm:text-left">
          <span>
            <strong className="font-semibold tracking-[0.18em] text-[#0c0c0f]">
              DRESSBOX
            </strong>{" "}
            · Inteligentna wypożyczalnia kapsuł dla kobiet
          </span>
          <span>
            Tryb demonstracyjny · Bez danych osobowych i bez prawdziwych
            płatności
          </span>
        </div>
      </footer>

      {/* Modals */}
      <WhyThisModal
        item={whyItem}
        personalizationEnabled={personalizationEnabled}
        onClose={() => setWhyItem(null)}
        onTogglePersonalization={() =>
          setPersonalizationEnabled((prev) => !prev)
        }
      />

      <FittingStudioModal
        item={studioItem}
        bodyShape={preferences.bodyShape}
        heightCm={preferences.heightCm}
        onClose={() => setStudioItem(null)}
        onProceedToCheckout={(selected) => {
          setStudioItem(null);
          handleSelectForCheckout(selected);
        }}
      />
    </div>
  );
}
