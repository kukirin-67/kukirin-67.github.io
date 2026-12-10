"use client";

import { FormEvent, useState } from "react";
import { MoodId, OCCASION_CARDS, OccasionId } from "@/data/capsules";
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

const EXAMPLE_PROMPTS = [
  "Studniówka, sylwetka gruszka, rozmiar XL",
  "Wesele i gala, petite 158 cm, do 160 zł",
  "Spotkanie biznesowe, rozmiar L, minimalizm",
];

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

  function processPrompt(raw: string) {
    const trimmed = raw.trim();
    if (!trimmed) return;
    const result = analyzeStylistMessage(trimmed, preferences);
    onApplyAiPrompt(result.updates, result.reply, result.detectedTags);
    setQuery("");
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    processPrompt(query);
  }

  function defaultMoodForOccasion(id: OccasionId): MoodId {
    if (id === "studniowka") return "wieczorowy-blask";
    if (id === "biznes") return "pewna-siebie";
    if (id === "wesele-gala") return "nowoczesna-elegancja";
    return "minimalizm";
  }

  return (
    <section className="animate-step mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-4 py-6 sm:px-6 sm:py-8">
      {/* Minimalist AI intro */}
      <div className="mx-auto w-full max-w-3xl text-center">
        <div className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.2em] text-[#686873]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#e49cb6]" />
          <span>Asystentka stylizacji AI · Wyłącznie dla kobiet</span>
        </div>

        <h1 className="mt-3 text-2xl font-medium tracking-[-0.02em] text-[#0c0c0f] sm:text-4xl">
          Na jaką okazję się szykujesz?
        </h1>
        <p className="mt-2 text-sm text-[#686873]">
          Opisz swoje wydarzenie w jednym zdaniu albo wybierz szafę na okazję —
          w kolejnym kroku dopasujemy fason do Twojej sylwetki.
        </p>

        {/* Clean Modernist AI Command Bar */}
        <form onSubmit={handleSubmit} className="mt-5">
          <div className="flex items-center gap-2 rounded-2xl border border-[#e0dfe5] bg-[#f7f7f9] p-1.5 transition focus-within:border-[#0c0c0f] focus-within:bg-white">
            <span
              className="ml-2.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#0c0c0f] text-[10px] font-semibold text-white"
              aria-hidden="true"
            >
              AI
            </span>
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Np. studniówka w styczniu, sylwetka klepsydra, budżet do 170 zł..."
              className="min-w-0 flex-1 bg-transparent px-1.5 py-2 text-xs text-[#0c0c0f] placeholder:text-[#868692] focus:outline-none sm:text-sm"
            />
            <button
              type="submit"
              className="shrink-0 rounded-xl bg-[#0c0c0f] px-4 py-2 text-xs font-medium text-white transition hover:bg-[#23232a]"
            >
              Dopasuj
            </button>
          </div>
        </form>

        {/* Subtle one-tap AI prompts */}
        <div className="mt-2.5 flex flex-wrap items-center justify-center gap-1.5">
          {EXAMPLE_PROMPTS.map((example) => (
            <button
              key={example}
              type="button"
              onClick={() => processPrompt(example)}
              className="rounded-full border border-[#e8e7ec] bg-white px-3 py-1 text-[11px] text-[#5c5c66] transition hover:border-[#eab4c7] hover:text-[#0c0c0f]"
            >
              {example}
            </button>
          ))}
        </div>

        {/* Live AI synthesis response when user typed or tapped a prompt */}
        {aiSummaryNote && (
          <div className="mt-4 flex flex-col items-center justify-between gap-3 rounded-2xl border border-[#e7d6de] bg-[#faf4f7] px-4 py-3 text-left sm:flex-row">
            <div className="min-w-0">
              <p className="text-xs leading-relaxed text-[#1a1a1f]">
                {aiSummaryNote}
              </p>
              {aiDetectedTags.length > 0 && (
                <div className="mt-1.5 flex flex-wrap gap-1.5">
                  {aiDetectedTags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-white px-2.5 py-0.5 text-[10px] font-medium text-[#3b3b44] border border-[#e6dde1]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </div>
            <button
              type="button"
              onClick={onProceedToSilhouette}
              className="shrink-0 rounded-full bg-[#0c0c0f] px-4 py-2 text-xs font-medium text-white hover:bg-[#24242b]"
            >
              Dalej: Sylwetka →
            </button>
          </div>
        )}
      </div>

      {/* 4 Architectural Pink-Gray Occasion Cards with real editorial thumbnails */}
      <div className="mt-7 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
        {OCCASION_CARDS.map((card) => {
          const isSelected = preferences.occasion === card.id;
          return (
            <button
              key={card.id}
              type="button"
              onClick={() =>
                onSelectOccasion(card.id, defaultMoodForOccasion(card.id))
              }
              className={`group relative flex items-stretch justify-between overflow-hidden rounded-2xl border text-left transition duration-200 ${
                isSelected
                  ? "occasion-surface-active border-[#0c0c0f] shadow-xs"
                  : "occasion-surface border-[#e8e3e6] hover:border-[#d59eb2]"
              }`}
            >
              <div className="flex flex-1 flex-col justify-between p-4">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] text-[#7a6b72]">
                      {card.code}
                    </span>
                    <span
                      className={`h-2 w-2 rounded-full transition ${
                        isSelected
                          ? "bg-[#d98ca8]"
                          : "bg-transparent group-hover:bg-[#e8c3d0]"
                      }`}
                    />
                  </div>
                  <h2 className="mt-3 text-sm font-semibold text-[#0c0c0f] sm:text-[15px]">
                    {card.title}
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed text-[#625e66]">
                    {card.subtitle}
                  </p>
                </div>

                <span className="mt-4 inline-flex items-center justify-between gap-2 text-[11px] font-medium text-[#0c0c0f]">
                  <span className="text-[#72646b]">{card.countLabel}</span>
                  <span className="transition-transform group-hover:translate-x-0.5">
                    →
                  </span>
                </span>
              </div>

              {/* Clean cropped editorial thumbnail */}
              <div className="relative w-24 shrink-0 overflow-hidden bg-[#ededf0] sm:w-28">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={assetPath(card.previewImage)}
                  alt={card.title}
                  className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-105"
                />
              </div>
            </button>
          );
        })}
      </div>

      {/* Subtle footer action if personalization is disabled */}
      {!personalizationEnabled && (
        <div className="mt-5 flex justify-center">
          <button
            type="button"
            onClick={onSkipToResults}
            className="rounded-full border border-[#dcdbe2] px-4 py-2 text-xs font-medium text-[#3b3b44] hover:border-[#0c0c0f] hover:text-[#0c0c0f]"
          >
            Personalizacja wyłączona — przejdź prosto do neutralnego katalogu →
          </button>
        </div>
      )}
    </section>
  );
}
