"use client";

import { FormEvent, useRef, useState } from "react";
import {
  MOOD_OPTIONS,
  MoodId,
  OCCASION_CARDS,
  OccasionId,
  SEASON_OPTIONS,
  SeasonId,
} from "@/data/capsules";
import {
  ChatMessage,
  QUICK_PROMPTS,
  analyzeStylistMessage,
} from "@/lib/chat-stylist";
import { UserPreferences } from "@/lib/personalization";

interface StylistEntryProps {
  preferences: UserPreferences;
  personalizationEnabled: boolean;
  messages: ChatMessage[];
  onAddMessages: (userMsg: ChatMessage, aiMsg: ChatMessage) => void;
  onUpdatePreferences: (patch: Partial<UserPreferences>) => void;
  onJumpToCapsules: () => void;
}

export function StylistEntry({
  preferences,
  personalizationEnabled,
  messages,
  onAddMessages,
  onUpdatePreferences,
  onJumpToCapsules,
}: StylistEntryProps) {
  const [activeTab, setActiveTab] = useState<"ai" | "occasions">("ai");
  const [inputText, setInputText] = useState("");
  const messageSeqRef = useRef(0);

  function handleSendText(text: string) {
    const trimmed = text.trim();
    if (!trimmed) return;

    const analysis = analyzeStylistMessage(trimmed, preferences);
    if (Object.keys(analysis.updates).length > 0) {
      onUpdatePreferences(analysis.updates);
    }

    messageSeqRef.current += 1;
    const seq = messageSeqRef.current;
    const userMsg: ChatMessage = {
      id: `user-${seq}`,
      sender: "user",
      text: trimmed,
    };
    const aiMsg: ChatMessage = {
      id: `ai-${seq}`,
      sender: "ai",
      text: analysis.reply,
      detectedTags: analysis.detectedTags,
    };

    onAddMessages(userMsg, aiMsg);
    setInputText("");
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    handleSendText(inputText);
  }

  return (
    <section
      id="stylistka"
      className="mx-auto w-full max-w-6xl px-4 pt-7 pb-6 sm:px-6 sm:pt-10"
    >
      {/* Hero heading */}
      <div className="mb-6 flex flex-col gap-3 sm:mb-8 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-2xl">
          <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-[#f9e5ee] px-3 py-1 text-xs font-medium text-[#141417]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#111114]" />
            <span>Wypożyczalnia kapsułowa wyłącznie dla kobiet</span>
          </div>
          <h1 className="text-2xl font-semibold tracking-tight text-[#111114] sm:text-4xl">
            Powiedz AI, na jaką okazję się szykujesz — dobierzemy idealną kapsułę.
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-[#55555e] sm:text-base">
            Studniówka, spotkanie biznesowe, wesele czy obrona pracy. Nasza
            stylistka AI dopasuje fason do Twojej sylwetki, rozmiaru i wydarzenia
            — w 3 gotowych zestawach z dodatkami.
          </p>
        </div>

        {/* Mode tabs */}
        <div className="inline-flex w-full rounded-full border border-[#e3dfe2] bg-[#f3f2f5] p-1 sm:w-auto">
          <button
            type="button"
            onClick={() => setActiveTab("ai")}
            className={`flex-1 rounded-full px-4 py-2 text-xs font-semibold transition sm:flex-initial sm:text-sm ${
              activeTab === "ai"
                ? "bg-[#111114] text-white shadow-xs"
                : "text-[#4a4a52] hover:text-[#111114]"
            }`}
          >
            Porozmawiaj z AI
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("occasions")}
            className={`flex-1 rounded-full px-4 py-2 text-xs font-semibold transition sm:flex-initial sm:text-sm ${
              activeTab === "occasions"
                ? "bg-[#111114] text-white shadow-xs"
                : "text-[#4a4a52] hover:text-[#111114]"
            }`}
          >
            Wybierz szafę na okazję
          </button>
        </div>
      </div>

      {!personalizationEnabled && (
        <div className="mb-5 rounded-2xl border border-[#e2dfe4] bg-[#f5f4f7] px-4 py-3 text-xs text-[#3f3f46] sm:text-sm">
          Personalizacja AI jest obecnie <strong>wyłączona</strong>. Nadal możesz
          przeglądać okazje i katalog, a po ponownym włączeniu przełącznika w
          czarnym nagłówku AI posortuje kapsuły pod Twoją sylwetkę i okazję.
        </div>
      )}

      {/* Main 2-column layout on desktop, tabbed/stacked on mobile */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Pink-Gray Occasion Wardrobe Windows */}
        <div
          className={`lg:col-span-7 ${
            activeTab === "occasions" ? "block" : "hidden lg:block"
          }`}
        >
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-sm font-semibold uppercase tracking-[0.14em] text-[#45454e]">
              Szafy na okazje
            </h2>
            <span className="text-xs text-[#666672]">
              Wybierz wydarzenie
            </span>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {OCCASION_CARDS.map((card) => {
              const selected = preferences.occasion === card.id;
              return (
                <button
                  key={card.id}
                  type="button"
                  onClick={() => {
                    const autoMood: MoodId =
                      card.id === "studniowka"
                        ? "wieczorowy-blask"
                        : card.id === "biznes"
                          ? "pewna-siebie"
                          : card.id === "wesele-gala"
                            ? "nowoczesna-elegancja"
                            : "minimalizm";
                    onUpdatePreferences({
                      occasion: card.id as OccasionId,
                      mood: autoMood,
                    });
                  }}
                  className={`group relative flex flex-col justify-between rounded-2xl border p-4 text-left transition ${
                    selected
                      ? "pink-gray-tile-active border-[#111114] shadow-sm ring-1 ring-[#111114]"
                      : "pink-gray-tile border-[#e6d7df] hover:border-[#c98da3]"
                  }`}
                >
                  <div>
                    <div className="mb-2 flex items-center justify-between gap-2">
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                          selected
                            ? "bg-[#111114] text-white"
                            : "bg-white/80 text-[#3c3c45]"
                        }`}
                      >
                        {card.badge}
                      </span>
                      <span
                        className={`h-4 w-4 rounded-full border flex items-center justify-center text-[10px] ${
                          selected
                            ? "border-[#111114] bg-[#111114] text-white"
                            : "border-[#b8a5af] bg-white/70 text-transparent"
                        }`}
                        aria-hidden="true"
                      >
                        ✓
                      </span>
                    </div>
                    <h3 className="text-base font-semibold text-[#111114]">
                      {card.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#4b4b55]">
                      {card.subtitle}
                    </p>
                  </div>
                  <p className="mt-3 border-t border-black/8 pt-2 text-[11px] text-[#5e5e69]">
                    {card.exampleEvents}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Mood, Season & Budget fine-tuning bar */}
          <div className="mt-4 rounded-2xl border border-[#e6e5ea] bg-[#f8f7f9] p-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <p className="mb-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#4c4c56]">
                  Klimat stylizacji
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {MOOD_OPTIONS.map((mood) => {
                    const active = preferences.mood === mood.id;
                    return (
                      <button
                        key={mood.id}
                        type="button"
                        onClick={() => onUpdatePreferences({ mood: mood.id })}
                        className={`rounded-full px-3 py-1.5 text-xs font-medium transition ${
                          active
                            ? "bg-[#111114] text-white"
                            : "border border-[#dfd6db] bg-white text-[#2e2e35] hover:bg-[#faf0f4]"
                        }`}
                      >
                        {mood.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex flex-col justify-between gap-3">
                <div>
                  <div className="mb-1.5 flex items-center justify-between text-xs">
                    <span className="font-semibold uppercase tracking-[0.12em] text-[#4c4c56]">
                      Budżet (4 dni)
                    </span>
                    <span className="font-semibold text-[#111114]">
                      do {preferences.maxBudget} zł
                    </span>
                  </div>
                  <input
                    type="range"
                    min={110}
                    max={200}
                    step={5}
                    value={preferences.maxBudget}
                    onChange={(e) =>
                      onUpdatePreferences({
                        maxBudget: Number(e.target.value),
                      })
                    }
                    className="w-full accent-[#111114]"
                    aria-label="Maksymalny budżet wypożyczenia za 4 dni"
                  />
                </div>

                <div className="flex flex-wrap items-center gap-1.5">
                  {SEASON_OPTIONS.map((season) => {
                    const active = preferences.season === season.id;
                    return (
                      <button
                        key={season.id}
                        type="button"
                        onClick={() =>
                          onUpdatePreferences({
                            season: season.id as SeasonId,
                          })
                        }
                        className={`rounded-full px-2.5 py-1 text-[11px] font-medium transition ${
                          active
                            ? "bg-[#f4d2e0] text-[#111114] ring-1 ring-[#d688a4]"
                            : "bg-white text-[#52525c] border border-[#e3e3e8] hover:bg-[#f2f2f5]"
                        }`}
                      >
                        {season.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* AI Stylist Conversation Box */}
        <div
          className={`lg:col-span-5 ${
            activeTab === "ai" ? "block" : "hidden lg:block"
          }`}
        >
          <div className="flex h-full flex-col rounded-2xl border border-[#e3d7dd] bg-white shadow-xs overflow-hidden">
            <div className="flex items-center justify-between border-b border-[#ece7ea] bg-gradient-to-r from-[#fbeaf1] via-[#f6f1f4] to-[#f1f1f4] px-4 py-3">
              <div className="flex items-center gap-2.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#111114] text-xs font-semibold tracking-wider text-white">
                  AI
                </div>
                <div>
                  <p className="text-sm font-semibold text-[#111114]">
                    Stylistka AI DRESSBOX
                  </p>
                  <p className="text-[11px] text-[#585862]">
                    Dobór kapsuły do okazji i sylwetki
                  </p>
                </div>
              </div>
              <span className="rounded-full bg-white px-2.5 py-0.5 text-[11px] font-medium text-[#3b3b44] border border-[#e6dbe0]">
                Online
              </span>
            </div>

            {/* Message feed */}
            <div className="flex max-h-72 flex-1 flex-col gap-3 overflow-y-auto p-4 bg-[#fcfbfc]">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${
                    msg.sender === "user" ? "items-end" : "items-start"
                  }`}
                >
                  <div
                    className={`max-w-[90%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed sm:text-[13px] ${
                      msg.sender === "user"
                        ? "bg-[#111114] text-white rounded-br-sm"
                        : "bg-[#f5ecf0] text-[#1a1a1f] border border-[#ead9e0] rounded-bl-sm"
                    }`}
                  >
                    {msg.text}
                  </div>
                  {msg.detectedTags && msg.detectedTags.length > 0 && (
                    <div className="mt-1.5 flex flex-wrap gap-1">
                      {msg.detectedTags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full bg-[#efefef] px-2 py-0.5 text-[10px] font-medium text-[#3b3b44]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Quick prompt pills */}
            <div className="border-t border-[#eee9ec] bg-white px-3 pt-2.5 pb-2">
              <p className="mb-1.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#6a6a75]">
                Szybkie przykłady — kliknij:
              </p>
              <div className="flex flex-wrap gap-1.5">
                {QUICK_PROMPTS.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => handleSendText(prompt)}
                    className="rounded-full border border-[#e6d6de] bg-[#fcf4f7] px-2.5 py-1 text-left text-[11px] text-[#28282f] transition hover:border-[#111114] hover:bg-[#f7e2eb]"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            </div>

            {/* Input form */}
            <form
              onSubmit={handleSubmit}
              className="flex items-center gap-2 border-t border-[#eceaef] bg-[#f8f7f9] p-3"
            >
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Np. studniówka, sylwetka gruszka, 165 cm..."
                className="min-w-0 flex-1 rounded-full border border-[#dcdbe2] bg-white px-3.5 py-2 text-xs text-[#141417] placeholder:text-[#7c7c88] focus:border-[#111114] focus:outline-none sm:text-sm"
              />
              <button
                type="submit"
                className="shrink-0 rounded-full bg-[#111114] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#2a2a31]"
              >
                Wyślij
              </button>
            </form>
          </div>

          <div className="mt-3 flex justify-end lg:hidden">
            <button
              type="button"
              onClick={onJumpToCapsules}
              className="w-full rounded-full bg-[#111114] px-4 py-2.5 text-xs font-semibold text-white"
            >
              Zobacz dobrane kapsuły ↓
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
