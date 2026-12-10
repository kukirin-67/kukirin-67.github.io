"use client";

import { useMemo, useState } from "react";
import { CapsuleGrid } from "@/components/CapsuleGrid";
import { Header } from "@/components/Header";
import { RentalCheckoutDemo } from "@/components/RentalCheckoutDemo";
import { SizeMatcher } from "@/components/SizeMatcher";
import { StylistEntry } from "@/components/StylistEntry";
import { VirtualTryOn } from "@/components/VirtualTryOn";
import { WhyThisModal } from "@/components/WhyThisModal";
import { ChatMessage, INITIAL_CHAT_MESSAGES } from "@/lib/chat-stylist";
import {
  DEFAULT_PREFERENCES,
  ScoredCapsule,
  UserPreferences,
  rankCapsules,
} from "@/lib/personalization";
import { calculateRecommendedSize } from "@/lib/sizing";

export default function Home() {
  const [preferences, setPreferences] =
    useState<UserPreferences>(DEFAULT_PREFERENCES);
  const [personalizationEnabled, setPersonalizationEnabled] = useState(true);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>(
    INITIAL_CHAT_MESSAGES
  );

  const [whyItem, setWhyItem] = useState<ScoredCapsule | null>(null);
  const [tryOnItem, setTryOnItem] = useState<ScoredCapsule | null>(null);
  const [checkoutItem, setCheckoutItem] = useState<ScoredCapsule | null>(null);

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

  function handleUpdatePreferences(patch: Partial<UserPreferences>) {
    setPreferences((prev) => ({ ...prev, ...patch }));
  }

  function handleAddMessages(userMsg: ChatMessage, aiMsg: ChatMessage) {
    setChatMessages((prev) => [...prev, userMsg, aiMsg]);
  }

  function scrollToElement(id: string) {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  }

  return (
    <div className="flex min-h-screen flex-col bg-white text-[#141417]">
      <Header
        personalizationEnabled={personalizationEnabled}
        onTogglePersonalization={() =>
          setPersonalizationEnabled((prev) => !prev)
        }
        onResetToTop={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      />

      <main className="flex-1">
        <StylistEntry
          preferences={preferences}
          personalizationEnabled={personalizationEnabled}
          messages={chatMessages}
          onAddMessages={handleAddMessages}
          onUpdatePreferences={handleUpdatePreferences}
          onJumpToCapsules={() => scrollToElement("kapsuly")}
        />

        <SizeMatcher
          preferences={preferences}
          sizeRecommendation={sizeRecommendation}
          onUpdatePreferences={handleUpdatePreferences}
        />

        <CapsuleGrid
          rankedCapsules={rankedCapsules}
          personalizationEnabled={personalizationEnabled}
          onEnablePersonalization={() => setPersonalizationEnabled(true)}
          onOpenWhyThis={(item) => setWhyItem(item)}
          onOpenTryOn={(item) => setTryOnItem(item)}
          onOpenCheckout={(item) => setCheckoutItem(item)}
        />

        {/* How DRESSBOX works strip */}
        <section className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6">
          <div className="pink-gray-tile rounded-3xl border border-[#e6d8e0] p-5 sm:p-7">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#66565f]">
              Jak działa DRESSBOX?
            </p>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="rounded-2xl bg-white/85 p-4 border border-white">
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#111114] text-xs font-semibold text-white">
                  1
                </span>
                <h3 className="mt-2.5 text-sm font-semibold text-[#111114]">
                  Rozmowa z AI i dobór sylwetki
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#555560]">
                  Mówisz AI o studniówce, spotkaniu biznesowym czy gali —
                  dostajesz 3 kompletne kapsuły dopasowane do figury i rozmiaru.
                </p>
              </div>
              <div className="rounded-2xl bg-white/85 p-4 border border-white">
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#111114] text-xs font-semibold text-white">
                  2
                </span>
                <h3 className="mt-2.5 text-sm font-semibold text-[#111114]">
                  Przymiarka 3D / AR u siebie
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#555560]">
                  Oglądasz krój na sylwetce i przymierzasz dodatki z kapsuły w
                  kamerze telefonu lub na lokalnym zdjęciu.
                </p>
              </div>
              <div className="rounded-2xl bg-white/85 p-4 border border-white">
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#111114] text-xs font-semibold text-white">
                  3
                </span>
                <h3 className="mt-2.5 text-sm font-semibold text-[#111114]">
                  Odbiór i zwrot bez prania
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#555560]">
                  Odbierasz gotowe pudełko na 4 dni, błyszczysz na wydarzeniu i
                  odsyłasz paczkomatem — bez stania w kolejkach i bez prania.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="mt-8 border-t border-[#eceaef] bg-[#111114] text-[#d4d4dc]">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-6 text-xs sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-white">
              DRESSBOX
            </p>
            <p className="mt-1 text-[#a8a8b4]">
              Zespół 56 „Szafa na Okazję” · Prototyp edukacyjny (WZ UW)
            </p>
          </div>
          <p className="max-w-md text-[11px] leading-relaxed text-[#a8a8b4] sm:text-right">
            Prototyp nie zbiera danych osobowych i nie realizuje prawdziwych
            płatności. Cała personalizacja AI oraz podgląd 3D/AR działają
            lokalnie w przeglądarce.
          </p>
        </div>
      </footer>

      {/* Interactive Modals */}
      <WhyThisModal
        item={whyItem}
        personalizationEnabled={personalizationEnabled}
        onClose={() => setWhyItem(null)}
        onTogglePersonalization={() =>
          setPersonalizationEnabled((prev) => !prev)
        }
      />

      <VirtualTryOn
        item={tryOnItem}
        bodyShape={preferences.bodyShape}
        heightCm={preferences.heightCm}
        onClose={() => setTryOnItem(null)}
        onProceedToCheckout={(selected) => {
          setTryOnItem(null);
          setCheckoutItem(selected);
        }}
      />

      <RentalCheckoutDemo
        item={checkoutItem}
        onClose={() => setCheckoutItem(null)}
      />
    </div>
  );
}
