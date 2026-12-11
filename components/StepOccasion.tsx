"use client";

import { FormEvent, useState } from "react";
import { CAPSULES, MoodId, OCCASION_CARDS, OccasionId } from "@/data/capsules";
import { assetPath } from "@/lib/assets";
import { analyzeStylistMessage } from "@/lib/chat-stylist";
import { UserPreferences } from "@/lib/personalization";

interface StepOccasionProps {
  preferences: UserPreferences;
  personalizationEnabled: boolean;
  aiSummaryNote: string | null;
  aiDetectedTags: string[];
  onApplyAiPrompt: (
    updates: Partial<UserPreferences>,
    reply: string,
    tags: string[]
  ) => void;
  onSelectOccasion: (occasion: OccasionId, autoMood: MoodId) => void;
  onProceedToSilhouette: () => void;
  onSkipToResults: () => void;
}

export function StepOccasion({
  preferences,
  personalizationEnabled,
  aiSummaryNote,
  aiDetectedTags,
  onApplyAiPrompt,
  onSelectOccasion,
  onProceedToSilhouette,
  onSkipToResults,
}: StepOccasionProps) {
  const [query, setQuery] = useState("");

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) return;
    const result = analyzeStylistMessage(trimmed, preferences);
    onApplyAiPrompt(result.updates, result.reply, result.detectedTags);
    setQuery("");
  }

  function defaultMoodForOccasion(id: OccasionId): MoodId {
    if (id === "studniowka") return "wieczorowy-blask";
    if (id === "biznes") return "pewna-siebie";
    if (id === "wesele-gala") return "nowoczesna-elegancja";
    return "minimalizm";
  }

  return (
    <section className="animate-step mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-4 py-8 sm:px-8 sm:py-10">
      {/* Bold Architectural Brand Statement + Minimal AI Line */}
      <div className="mb-8 flex flex-col gap-6 border-b border-[#e6e5ea] pb-7 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.34em] text-[#70707a]">
            DRESSBOX · ATELIER AI DLA KOBIET
          </p>
          <h1 className="font-display mt-2 text-4xl font-normal leading-[1.02] tracking-[-0.01em] text-[#0a0a0d] sm:text-6xl">
            Na jaką okazję{" "}
            <span className="italic text-[#2b2226]">się szykujesz?</span>
          </h1>
        </div>

        {/* Ultra-clean hairline AI input */}
        <form onSubmit={handleSubmit} className="w-full lg:max-w-md">
          <div className="flex items-center gap-3 border-b border-[#0a0a0d] pb-2">
            <span className="h-2 w-2 shrink-0 bg-[#e8afc4]" aria-hidden="true" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Zapytaj AI, np. studniówka, gruszka XL..."
              className="min-w-0 flex-1 bg-transparent text-xs text-[#0a0a0d] placeholder:text-[#8e8e98] focus:outline-none sm:text-sm"
            />
            <button
              type="submit"
              className="shrink-0 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#0a0a0d] transition hover:text-[#c9819c]"
            >
              OK →
            </button>
          </div>
        </form>
      </div>

      {/* Minimal AI confirmation strip if user typed a prompt */}
      {aiSummaryNote && (
        <div className="mb-6 flex flex-col items-start justify-between gap-3 border-l-2 border-[#e8afc4] bg-[#faf4f7] px-4 py-3 sm:flex-row sm:items-center">
          <div className="text-xs text-[#111114]">
            <span>{aiSummaryNote}</span>
            {aiDetectedTags.length > 0 && (
              <span className="ml-2 text-[11px] text-[#6c6c77]">
                ({aiDetectedTags.join(" · ")})
              </span>
            )}
          </div>
          <button
            type="button"
            onClick={onProceedToSilhouette}
            className="shrink-0 bg-[#0a0a0d] px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-white"
          >
            Dalej →
          </button>
        </div>
      )}

      {/* 4 Monumental Sharp-Edged Pink-Gray Occasion Posters */}
      <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
        {OCCASION_CARDS.map((card) => {
          const isSelected = preferences.occasion === card.id;
          return (
            <button
              key={card.id}
              type="button"
              onClick={() =>
                onSelectOccasion(card.id, defaultMoodForOccasion(card.id))
              }
              className={`group flex flex-col overflow-hidden border text-left transition duration-300 ${
                isSelected
                  ? "border-[#0a0a0d]"
                  : "border-[#e6e5ea] hover:border-[#0a0a0d]"
              }`}
            >
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#f1f1f4]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={assetPath(card.previewImage)}
                  alt={card.title}
                  className="h-full w-full object-cover object-top transition duration-700 group-hover:scale-[1.04]"
                />
              </div>

              <div className="occasion-panel flex items-baseline justify-between gap-2 px-3.5 py-3.5 sm:px-4 sm:py-4">
                <div>
                  <span className="block font-mono text-[10px] tracking-[0.2em] text-[#7a6871]">
                    {card.code}
                  </span>
                  <h2 className="font-display mt-0.5 text-lg font-medium leading-tight text-[#0a0a0d] sm:text-2xl">
                    {card.title}
                  </h2>
                </div>
                <span className="shrink-0 font-mono text-[10px] uppercase tracking-[0.14em] text-[#6d6268] transition-transform group-hover:translate-x-1">
                  {card.count} →
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {!personalizationEnabled && (
        <div className="mt-6 flex justify-end">
          <button
            type="button"
            onClick={onSkipToResults}
            className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#0a0a0d] underline decoration-[#e8afc4] underline-offset-4"
          >
            Otwórz pełny katalog ({CAPSULES.length}) →
          </button>
        </div>
      )}
    </section>
  );
}
