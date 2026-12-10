"use client";

import { ChangeEvent, useEffect, useRef, useState } from "react";
import { BODY_SHAPES, BodyShapeId } from "@/data/capsules";
import { assetPath } from "@/lib/assets";
import { ScoredCapsule } from "@/lib/personalization";

interface FittingStudioModalProps {
  item: ScoredCapsule | null;
  bodyShape: BodyShapeId;
  heightCm: number;
  onClose: () => void;
  onProceedToCheckout: (item: ScoredCapsule) => void;
}

type ZoomPreset = {
  id: string;
  label: string;
  scale: number;
  origin: string;
};

const ZOOM_PRESETS: ZoomPreset[] = [
  { id: "full", label: "Sylwetka", scale: 1, origin: "50% 20%" },
  { id: "cut", label: "Krój i talia", scale: 1.65, origin: "50% 34%" },
  { id: "fabric", label: "Tkanina", scale: 2.25, origin: "50% 48%" },
];

export function FittingStudioModal({
  item,
  bodyShape,
  heightCm,
  onClose,
  onProceedToCheckout,
}: FittingStudioModalProps) {
  const [mode, setMode] = useState<"studio" | "ar">("studio");
  const [zoomId, setZoomId] = useState<string>("full");
  const [previewShapeOverride, setPreviewShapeOverride] =
    useState<BodyShapeId | null>(null);

  const [selectedAccIndex, setSelectedAccIndex] = useState(0);
  const [cameraActive, setCameraActive] = useState(false);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [uploadedPhotoUrl, setUploadedPhotoUrl] = useState<string | null>(null);
  const [overlayPos, setOverlayPos] = useState<{ x: number; y: number } | null>(
    null
  );
  const [overlayScale, setOverlayScale] = useState<number | null>(null);
  const [overlayRotate, setOverlayRotate] = useState(0);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const draggingRef = useRef(false);

  function releaseCameraTracks() {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
  }

  function stopCamera() {
    releaseCameraTracks();
    setCameraActive(false);
  }

  useEffect(() => {
    return () => {
      releaseCameraTracks();
      if (uploadedPhotoUrl) {
        URL.revokeObjectURL(uploadedPhotoUrl);
      }
    };
  }, [uploadedPhotoUrl]);

  if (!item) return null;

  const { capsule, sizeRecommendation } = item;
  const activeShape = previewShapeOverride ?? bodyShape;
  const activeZoom =
    ZOOM_PRESETS.find((z) => z.id === zoomId) ?? ZOOM_PRESETS[0];
  const activeAccessory =
    capsule.arAccessories[selectedAccIndex] ?? capsule.arAccessories[0];

  const currentPos = overlayPos ?? activeAccessory.defaultPos;
  const currentScale = overlayScale ?? activeAccessory.defaultScale;

  async function handleStartCamera() {
    setCameraError(null);
    if (
      typeof navigator === "undefined" ||
      !navigator.mediaDevices ||
      !navigator.mediaDevices.getUserMedia
    ) {
      setCameraError(
        "Ta przeglądarka nie udostępnia kamery. Wgraj własne zdjęcie albo sprawdź dodatek na podglądzie studyjnym."
      );
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "user" },
        audio: false,
      });
      streamRef.current = stream;
      setCameraActive(true);
      requestAnimationFrame(() => {
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          void videoRef.current.play();
        }
      });
    } catch {
      setCameraError(
        "Brak dostępu do kamery. Możesz wgrać zdjęcie lokalnie lub użyć podglądu studyjnego."
      );
    }
  }

  function handleUploadPhoto(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    stopCamera();
    if (uploadedPhotoUrl) {
      URL.revokeObjectURL(uploadedPhotoUrl);
    }
    const nextUrl = URL.createObjectURL(file);
    setUploadedPhotoUrl(nextUrl);
    setCameraError(null);
  }

  function handlePointerMove(clientX: number, clientY: number) {
    if (!draggingRef.current || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const x = Math.max(
      8,
      Math.min(92, ((clientX - rect.left) / rect.width) * 100)
    );
    const y = Math.max(
      10,
      Math.min(90, ((clientY - rect.top) / rect.height) * 100)
    );
    setOverlayPos({ x, y });
  }

  function handleSelectAccessory(idx: number) {
    setSelectedAccIndex(idx);
    const acc = capsule.arAccessories[idx];
    if (acc) {
      setOverlayPos(acc.defaultPos);
      setOverlayScale(acc.defaultScale);
      setOverlayRotate(0);
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/65 p-2 backdrop-blur-xs sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="studio-title"
    >
      <div className="animate-step max-h-[94vh] w-full max-w-4xl overflow-y-auto rounded-2xl bg-white p-4 shadow-2xl sm:p-6">
        <div className="flex items-start justify-between gap-3 border-b border-[#ecebf0] pb-3.5">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#7a6871]">
              DRESSBOX Studio & Przymiarka AR
            </p>
            <h3
              id="studio-title"
              className="font-display mt-0.5 text-2xl font-medium text-[#0a0a0d]"
            >
              {capsule.name}{" "}
              <span className="font-sans text-xs font-medium uppercase tracking-[0.14em] text-[#6c6c77]">
                · Rozm. {sizeRecommendation.recommendedSize}
              </span>
            </h3>
          </div>
          <button
            type="button"
            onClick={() => {
              stopCamera();
              onClose();
            }}
            className="rounded-md border border-[#e5e4ea] px-3 py-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-[#0a0a0d] hover:border-[#0a0a0d]"
          >
            Zamknij
          </button>
        </div>

        {/* Architectural Tab Switch */}
        <div className="mt-4 grid grid-cols-2 rounded-lg border border-[#e6e5ea] bg-[#f7f7f9] p-1">
          <button
            type="button"
            onClick={() => {
              stopCamera();
              setMode("studio");
            }}
            className={`rounded-md py-2 text-[11px] font-semibold uppercase tracking-[0.14em] transition ${
              mode === "studio"
                ? "bg-[#0a0a0d] text-white"
                : "text-[#585864] hover:text-[#0a0a0d]"
            }`}
          >
            Studio stylizacji
          </button>
          <button
            type="button"
            onClick={() => setMode("ar")}
            className={`rounded-md py-2 text-[11px] font-semibold uppercase tracking-[0.14em] transition ${
              mode === "ar"
                ? "bg-[#0a0a0d] text-white"
                : "text-[#585864] hover:text-[#0a0a0d]"
            }`}
          >
            AR · Zobacz u siebie
          </button>
        </div>

        {mode === "studio" ? (
          <div className="mt-5 grid grid-cols-1 gap-6 md:grid-cols-12">
            <div className="md:col-span-6">
              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl bg-[#efeff2]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={assetPath(capsule.image)}
                  alt={`${capsule.name} — podgląd studyjny`}
                  style={{
                    transform: `scale(${activeZoom.scale})`,
                    transformOrigin: activeZoom.origin,
                  }}
                  className="h-full w-full object-cover object-top transition-transform duration-500 ease-out"
                />

                <div className="absolute right-3 bottom-3 left-3 flex justify-center gap-1.5">
                  {ZOOM_PRESETS.map((preset) => (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => setZoomId(preset.id)}
                      className={`rounded-sm px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] backdrop-blur-xs transition ${
                        zoomId === preset.id
                          ? "bg-[#0a0a0d] text-white"
                          : "bg-white/90 text-[#24242b] hover:bg-white"
                      }`}
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-between gap-4 md:col-span-6">
              <div className="space-y-4">
                <div className="flex items-center gap-4 rounded-xl border border-[#ecebf0] bg-[#f8f8fa] p-3.5">
                  <div className="flex h-20 w-24 shrink-0 items-center justify-center rounded-lg border border-[#efeff3] bg-white p-2">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={assetPath(capsule.arAccessories[0].image)}
                      alt={capsule.arAccessories[0].label}
                      className="max-h-full max-w-full object-contain drop-shadow-xs"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#7a6871]">
                      Dodatek w pudełku
                    </p>
                    <p className="mt-0.5 text-xs font-semibold text-[#0a0a0d]">
                      {capsule.items.bag}
                    </p>
                    <button
                      type="button"
                      onClick={() => setMode("ar")}
                      className="mt-1.5 text-[11px] font-medium text-[#0a0a0d] underline decoration-[#e8afc4] underline-offset-4"
                    >
                      Przymierz w trybie AR →
                    </button>
                  </div>
                </div>

                <div>
                  <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#6c6c77]">
                    Notatka krawiecka (wzrost {heightCm} cm)
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {BODY_SHAPES.map((s) => (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => setPreviewShapeOverride(s.id)}
                        className={`rounded-md px-3 py-1 text-[11px] font-medium transition ${
                          activeShape === s.id
                            ? "border border-[#0a0a0d] bg-[#faf0f4] text-[#0a0a0d]"
                            : "bg-[#f3f3f6] text-[#52525c] hover:bg-[#e8e8ee]"
                        }`}
                      >
                        {s.label}
                      </button>
                    ))}
                  </div>
                  <p className="mt-2.5 rounded-lg border-l-2 border-[#e8afc4] bg-[#f8f7f9] p-3 text-xs leading-relaxed text-[#383842]">
                    {capsule.bodyShapeFitNote[activeShape]}
                  </p>
                </div>

                <div className="space-y-1.5 border-t border-[#efeff3] pt-3 text-xs text-[#4b4b55]">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#6c6c77]">
                    Zawartość kapsuły DRESSBOX
                  </p>
                  <p>• {capsule.items.main}</p>
                  <p>• {capsule.items.bag}</p>
                  <p>• {capsule.items.jewelry}</p>
                  <p className="pt-1 text-[11px] text-[#6c6c77]">
                    {capsule.fabricNote}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  stopCamera();
                  onProceedToCheckout(item);
                }}
                className="w-full rounded-lg bg-[#0a0a0d] px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-white transition hover:bg-[#23232a]"
              >
                Wybierz tę kreację ({capsule.price4Days} zł / 4 dni) →
              </button>
            </div>
          </div>
        ) : (
          <div className="mt-5 grid grid-cols-1 gap-6 md:grid-cols-12">
            <div className="md:col-span-6">
              <div
                ref={stageRef}
                onPointerMove={(e) => handlePointerMove(e.clientX, e.clientY)}
                onPointerUp={() => {
                  draggingRef.current = false;
                }}
                onPointerLeave={() => {
                  draggingRef.current = false;
                }}
                className="relative aspect-[3/4] w-full overflow-hidden rounded-xl bg-[#efeff2] select-none touch-none"
              >
                {cameraActive ? (
                  <video
                    ref={videoRef}
                    playsInline
                    muted
                    className="h-full w-full object-cover -scale-x-100"
                  />
                ) : uploadedPhotoUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={uploadedPhotoUrl}
                    alt="Twoje zdjęcie do przymiarki AR"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={assetPath(capsule.image)}
                    alt={`Podgląd studyjny ${capsule.name}`}
                    className="h-full w-full object-cover object-top"
                  />
                )}

                {activeAccessory && (
                  <div
                    onPointerDown={() => {
                      draggingRef.current = true;
                    }}
                    style={{
                      left: `${currentPos.x}%`,
                      top: `${currentPos.y}%`,
                      transform: `translate(-50%, -50%) scale(${currentScale}) rotate(${overlayRotate}deg)`,
                    }}
                    className={`absolute z-10 cursor-grab active:cursor-grabbing ${
                      activeAccessory.type === "glasses"
                        ? "w-36 sm:w-44"
                        : "w-32 sm:w-40"
                    }`}
                    title="Przeciągnij, aby dopasować pozycję dodatku"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={assetPath(activeAccessory.image)}
                      alt={activeAccessory.label}
                      draggable={false}
                      className="h-auto w-full object-contain drop-shadow-[0_14px_18px_rgba(0,0,0,0.34)]"
                    />
                  </div>
                )}

                <div className="pointer-events-none absolute right-3 bottom-3 left-3 flex justify-center">
                  <span className="rounded-sm bg-[#0a0a0d]/80 px-3 py-1 text-[10px] uppercase tracking-[0.14em] text-white backdrop-blur-xs">
                    Przeciągnij dodatek na podglądzie
                  </span>
                </div>
              </div>

              {cameraError && (
                <p className="mt-2 rounded-lg bg-[#faf3f6] px-3 py-2 text-xs text-[#4b3842]">
                  {cameraError}
                </p>
              )}
            </div>

            <div className="flex flex-col justify-between gap-4 md:col-span-6">
              <div className="space-y-4">
                <div>
                  <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#6c6c77]">
                    01 · Źródło obrazu (100% lokalnie)
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {!cameraActive ? (
                      <button
                        type="button"
                        onClick={handleStartCamera}
                        className="rounded-md bg-[#0a0a0d] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-white hover:bg-[#23232a]"
                      >
                        Uruchom kamerę
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={stopCamera}
                        className="rounded-md bg-[#383842] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-white"
                      >
                        Wyłącz kamerę
                      </button>
                    )}

                    <label className="cursor-pointer rounded-md border border-[#dcdbe2] bg-white px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0a0a0d] transition hover:border-[#0a0a0d]">
                      Wgraj zdjęcie
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleUploadPhoto}
                        className="hidden"
                      />
                    </label>

                    {uploadedPhotoUrl && (
                      <button
                        type="button"
                        onClick={() => {
                          URL.revokeObjectURL(uploadedPhotoUrl);
                          setUploadedPhotoUrl(null);
                        }}
                        className="rounded-md border border-[#e5e4ea] px-3 py-2 text-[11px] text-[#585864]"
                      >
                        Lookbook
                      </button>
                    )}
                  </div>
                </div>

                <div>
                  <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#6c6c77]">
                    02 · Wybierz dodatek (PNG bez tła)
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    {capsule.arAccessories.map((acc, idx) => (
                      <button
                        key={acc.id}
                        type="button"
                        onClick={() => handleSelectAccessory(idx)}
                        className={`flex items-center gap-2.5 rounded-lg border p-2 text-left transition ${
                          selectedAccIndex === idx
                            ? "border-[#0a0a0d] bg-[#faf2f5]"
                            : "border-[#e6e5ea] bg-white hover:border-[#0a0a0d]"
                        }`}
                      >
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-[#f6f6f8] p-1">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={assetPath(acc.image)}
                            alt={acc.label}
                            className="max-h-full max-w-full object-contain"
                          />
                        </div>
                        <span className="text-[11px] font-medium leading-tight text-[#0a0a0d]">
                          {acc.label}
                        </span>
                      </button>
                    ))}
                  </div>
                  {activeAccessory && (
                    <p className="mt-1.5 text-[11px] text-[#6c6c77]">
                      {activeAccessory.hint}
                    </p>
                  )}
                </div>

                <div className="space-y-3 rounded-xl border border-[#ecebf0] bg-[#f8f8fa] p-3.5">
                  <div>
                    <div className="mb-1.5 flex justify-between text-xs text-[#4b4b55]">
                      <span>Skala dodatku</span>
                      <strong className="tabular-nums text-[#0a0a0d]">
                        {Math.round(currentScale * 100)}%
                      </strong>
                    </div>
                    <input
                      type="range"
                      min={0.55}
                      max={1.6}
                      step={0.05}
                      value={currentScale}
                      onChange={(e) => setOverlayScale(Number(e.target.value))}
                      className="maison-range w-full"
                      aria-label="Skala dodatku AR"
                    />
                  </div>

                  <div>
                    <div className="mb-1.5 flex justify-between text-xs text-[#4b4b55]">
                      <span>Kąt dopasowania</span>
                      <strong className="tabular-nums text-[#0a0a0d]">
                        {overlayRotate}°
                      </strong>
                    </div>
                    <input
                      type="range"
                      min={-25}
                      max={25}
                      step={1}
                      value={overlayRotate}
                      onChange={(e) => setOverlayRotate(Number(e.target.value))}
                      className="maison-range w-full"
                      aria-label="Kąt obrotu dodatku AR"
                    />
                  </div>
                </div>

                <p className="text-[11px] leading-relaxed text-[#6c6c77]">
                  Obraz z kamery oraz wgrane zdjęcie są przetwarzane wyłącznie
                  lokalnie w przeglądarce — nic nie opuszcza Twojego urządzenia.
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  stopCamera();
                  onProceedToCheckout(item);
                }}
                className="w-full rounded-lg bg-[#0a0a0d] px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-white hover:bg-[#23232a]"
              >
                Wybierz do pudełka DRESSBOX →
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
