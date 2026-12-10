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
    <section className="animate-step mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-4 py-6 sm:px-6 sm:py-10">
      {/* Editorial Fashion Campaign Header */}
      <div className="mx-auto w-full max-w-3xl text-center">
        <div className="inline-flex items-center gap-2.5 text-[10px] font-semibold uppercase tracking-[0.26em] text-[#6c6c77]">
          <span className="h-[1px] w-5 bg-[#e8afc4]" />
          <span>DRESSBOX Atelier · Stylistka AI dla Kobiet</span>
          <span className="h-[1px] w-5 bg-[#e8afc4]" />
        </div>

        <h1 className="font-display mt-3.5 text-3xl font-normal leading-[1.08] tracking-[-0.01em] text-[#0a0a0d] sm:text-5xl">
          Na jaką okazję tworzymy Twoją{" "}
          <span className="italic text-[#2c2529]">stylizację?</span>
        </h1>
        <p className="mx-auto mt-3 max-w-xl text-xs leading-relaxed text-[#6c6c77] sm:text-sm">
          Powiedz AI o swoim wydarzeniu lub otwórz jedną z czterech kuratorskich
          szaf. W kolejnym kroku skalibrujemy krój do Twojej sylwetki i
          rozmiaru.
        </p>

        {/* Architectural DRESSBOX AI Concierge Prompt Bar */}
        <form onSubmit={handleSubmit} className="mt-6">
          <div className="flex items-center gap-2 rounded-xl border border-[#dfdde3] bg-[#f8f8fa] p-1.5 transition duration-200 focus-within:border-[#0a0a0d] focus-within:bg-white focus-within:shadow-[0_0_0_3px_rgba(232,175,196,0.22)]">
            <span
              className="ml-2 flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-[#0a0a0d] text-[10px] font-semibold tracking-[0.14em] text-white"
              aria-hidden="true"
            >
              AI
            </span>
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Opisz wyjście, sylwetkę i rozmiar — np. studniówka, gruszka XL, do 170 zł..."
              className="min-w-0 flex-1 bg-transparent px-2 py-2 text-xs text-[#0a0a0d] placeholder:text-[#8a8a96] focus:outline-none sm:text-sm"
            />
            <button
              type="submit"
              className="shrink-0 rounded-lg bg-[#0a0a0d] px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-white transition hover:bg-[#23232a]"
            >
              Analizuj
            </button>
          </div>
        </form>

        {/* Subtle Whisper Prompts */}
        <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
          {EXAMPLE_PROMPTS.map((example) => (
            <button
              key={example}
              type="button"
              onClick={() => processPrompt(example)}
              className="rounded-sm border border-[#eae8ee] bg-white px-3 py-1 text-[11px] text-[#5e5e69] transition hover:border-[#e8afc4] hover:bg-[#faf4f7] hover:text-[#0a0a0d]"
            >
              {example}
            </button>
          ))}
        </div>

        {/* Live AI Concierge Synthesis Response */}
        {aiSummaryNote && (
          <div className="mt-4 flex flex-col items-center justify-between gap-3 rounded-xl border border-[#e7d6df] border-l-2 border-l-[#e8afc4] bg-[#faf5f7] px-4 py-3 text-left sm:flex-row">
            <div className="min-w-0">
              <p className="text-xs leading-relaxed text-[#1a1a1f]">
                {aiSummaryNote}
              </p>
              {aiDetectedTags.length > 0 && (
                <div className="mt-1.5 flex flex-wrap gap-1.5">
                  {aiDetectedTags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-sm border border-[#e6dbe0] bg-white px-2 py-0.5 text-[10px] font-medium uppercase tracking-[0.08em] text-[#3a363c]"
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
              className="shrink-0 rounded-lg bg-[#0a0a0d] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-white transition hover:bg-[#23232a]"
            >
              Sylwetka →
            </button>
          </div>
        )}
      </div>

      {/* 4 Architectural Blush-Gray Occasion Editions */}
      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {OCCASION_CARDS.map((card) => {
          const isSelected = preferences.occasion === card.id;
          return (
            <button
              key={card.id}
              type="button"
              onClick={() =>
                onSelectOccasion(card.id, defaultMoodForOccasion(card.id))
              }
              className={`group relative flex items-stretch justify-between overflow-hidden rounded-xl border text-left transition duration-300 ${
                isSelected
                  ? "occasion-surface-active border-[#0a0a0d] shadow-xs"
                  : "occasion-surface border-[#e8e3e6] hover:border-[#0a0a0d]/45 hover:-translate-y-0.5"
              }`}
            >
              <div className="flex flex-1 flex-col justify-between p-4">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#7a6b73]">
                      ED. {card.code}
                    </span>
                    <span
                      className={`h-1.5 w-1.5 rounded-full transition ${
                        isSelected
                          ? "bg-[#d688a4]"
                          : "bg-[#d8cfd4] group-hover:bg-[#e8afc4]"
                      }`}
                    />
                  </div>
                  <h2 className="font-display mt-3 text-[21px] font-medium leading-tight text-[#0a0a0d]">
                    {card.title}
                  </h2>
                  <p className="mt-1.5 text-[11px] leading-relaxed text-[#5f5b63]">
                    {card.subtitle}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-black/[0.07] pt-2.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#0a0a0d]">
                  <span className="text-[#6f6168]">{card.countLabel}</span>
                  <span className="transition-transform group-hover:translate-x-1">
                    →
                  </span>
                </div>
              </div>

              <div className="relative w-24 shrink-0 overflow-hidden bg-[#ededf0] sm:w-28">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={assetPath(card.previewImage)}
                  alt={card.title}
                  className="h-full w-full object-cover object-top transition duration-700 group-hover:scale-105"
                />
              </div>
            </button>
          );
        })}
      </div>

      {/* Subtle Maison Signature Promise Bar */}
      <div className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 border-t border-[#efeff3] pt-4 text-[10px] font-medium uppercase tracking-[0.18em] text-[#7c7c88]">
        <span>120 unikalnych kreacji</span>
        <span className="hidden text-[#e8afc4] sm:inline">•</span>
        <span>Reprezentacja Petite – XL</span>
        <span className="hidden text-[#e8afc4] sm:inline">•</span>
        <span>Studio & Przymiarka AR</span>
        <span className="hidden text-[#e8afc4] sm:inline">•</span>
        <span>Zwrot bez prania</span>
      </div>

      {!personalizationEnabled && (
        <div className="mt-4 flex justify-center">
          <button
            type="button"
            onClick={onSkipToResults}
            className="rounded-lg border border-[#d6d5dc] px-4 py-2 text-[11px] font-medium uppercase tracking-[0.14em] text-[#3b3b44] hover:border-[#0a0a0d] hover:text-[#0a0a0d]"
          >
            Przejdź prosto do neutralnego katalogu (120) →
          </button>
        </div>
      )}
    </section>
  );
}
