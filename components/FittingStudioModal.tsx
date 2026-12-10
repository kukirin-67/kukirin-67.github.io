"use client";

import { ChangeEvent, useEffect, useRef, useState } from "react";
import { BodyShapeId } from "@/data/capsules";
import { assetPath } from "@/lib/assets";
import { ScoredCapsule } from "@/lib/personalization";

interface FittingStudioModalProps {
  item: ScoredCapsule | null;
  bodyShape: BodyShapeId;
  heightCm: number;
  onClose: () => void;
  onProceedToCheckout: (item: ScoredCapsule) => void;
}

const ZOOM_PRESETS = [
  { id: "full", label: "1×", scale: 1, origin: "50% 20%" },
  { id: "cut", label: "1.6×", scale: 1.65, origin: "50% 34%" },
  { id: "fabric", label: "2.2×", scale: 2.25, origin: "50% 48%" },
];

export function FittingStudioModal({
  item,
  bodyShape,
  heightCm,
  onClose,
  onProceedToCheckout,
}: FittingStudioModalProps) {
  const [mode, setMode] = useState<"studio" | "ar">("ar");
  const [zoomId, setZoomId] = useState<string>("full");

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
      setCameraError("Kamera niedostępna — wgraj własne zdjęcie.");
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
      setCameraError("Brak dostępu do kamery — możesz wgrać zdjęcie lokalnie.");
    }
  }

  function handleUploadPhoto(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    stopCamera();
    if (uploadedPhotoUrl) URL.revokeObjectURL(uploadedPhotoUrl);
    setUploadedPhotoUrl(URL.createObjectURL(file));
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
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 p-2 sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="studio-title"
    >
      <div className="animate-step max-h-[94vh] w-full max-w-4xl overflow-y-auto bg-white p-5 shadow-2xl sm:p-8">
        <div className="flex items-baseline justify-between gap-4 border-b border-[#e6e5ea] pb-4">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-[#70707a]">
              DRESSBOX · PRZYMIARKA
            </p>
            <h3
              id="studio-title"
              className="font-display mt-1 text-2xl font-medium text-[#0a0a0d] sm:text-3xl"
            >
              {capsule.name}
            </h3>
          </div>
          <button
            type="button"
            onClick={() => {
              stopCamera();
              onClose();
            }}
            className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#0a0a0d] hover:text-[#c9819c]"
          >
            Zamknij ✕
          </button>
        </div>

        {/* Minimal text tab underline */}
        <div className="mt-4 flex gap-6 border-b border-[#ecebf0]">
          <button
            type="button"
            onClick={() => setMode("ar")}
            className={`border-b-2 pb-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] transition ${
              mode === "ar"
                ? "border-[#e8afc4] text-[#0a0a0d]"
                : "border-transparent text-[#7a7a86] hover:text-[#0a0a0d]"
            }`}
          >
            AR · Zobacz u siebie
          </button>
          <button
            type="button"
            onClick={() => {
              stopCamera();
              setMode("studio");
            }}
            className={`border-b-2 pb-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] transition ${
              mode === "studio"
                ? "border-[#e8afc4] text-[#0a0a0d]"
                : "border-transparent text-[#7a7a86] hover:text-[#0a0a0d]"
            }`}
          >
            Detal i krój
          </button>
        </div>

        {mode === "studio" ? (
          <div className="mt-6 grid grid-cols-1 gap-8 md:grid-cols-12">
            <div className="md:col-span-6">
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#f2f2f4]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={assetPath(capsule.image)}
                  alt={capsule.name}
                  style={{
                    transform: `scale(${activeZoom.scale})`,
                    transformOrigin: activeZoom.origin,
                  }}
                  className="h-full w-full object-cover object-top transition-transform duration-500"
                />
                <div className="absolute right-3 bottom-3 flex gap-1">
                  {ZOOM_PRESETS.map((preset) => (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => setZoomId(preset.id)}
                      className={`px-2.5 py-1 font-mono text-[10px] font-semibold transition ${
                        zoomId === preset.id
                          ? "bg-[#0a0a0d] text-white"
                          : "bg-white/90 text-[#0a0a0d]"
                      }`}
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-between gap-6 md:col-span-6">
              <div className="space-y-5">
                <p className="border-l-2 border-[#e8afc4] pl-3.5 text-xs leading-relaxed text-[#383842]">
                  {capsule.bodyShapeFitNote[bodyShape]}
                </p>

                <div className="space-y-2 border-t border-[#ecebf0] pt-4 text-xs text-[#4b4b55]">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#70707a]">
                    W pudełku · Rozmiar {sizeRecommendation.recommendedSize} (
                    {heightCm} cm)
                  </p>
                  <p>— {capsule.items.main}</p>
                  <p>— {capsule.items.bag}</p>
                  <p>— {capsule.items.jewelry}</p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  stopCamera();
                  onProceedToCheckout(item);
                }}
                className="w-full bg-[#0a0a0d] px-6 py-4 text-[11px] font-semibold uppercase tracking-[0.22em] text-white hover:bg-[#23232a]"
              >
                Wybierz ({capsule.price4Days} zł / 4 dni) →
              </button>
            </div>
          </div>
        ) : (
          <div className="mt-6 grid grid-cols-1 gap-8 md:grid-cols-12">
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
                className="relative aspect-[3/4] w-full overflow-hidden bg-[#f2f2f4] select-none touch-none"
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
                    alt="Twoje zdjęcie AR"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={assetPath(capsule.image)}
                    alt={capsule.name}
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
              </div>
              {cameraError && (
                <p className="mt-2 text-xs text-[#6c4855]">{cameraError}</p>
              )}
            </div>

            <div className="flex flex-col justify-between gap-6 md:col-span-6">
              <div className="space-y-6">
                <div className="flex flex-wrap gap-2">
                  {!cameraActive ? (
                    <button
                      type="button"
                      onClick={handleStartCamera}
                      className="bg-[#0a0a0d] px-4 py-2.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-white"
                    >
                      Kamera
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={stopCamera}
                      className="bg-[#383842] px-4 py-2.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-white"
                    >
                      Wyłącz
                    </button>
                  )}

                  <label className="cursor-pointer border border-[#0a0a0d] px-4 py-2.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#0a0a0d]">
                    Wgraj zdjęcie
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleUploadPhoto}
                      className="hidden"
                    />
                  </label>
                </div>

                <div>
                  <p className="mb-2.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#70707a]">
                    Dodatek (przeciągnij na zdjęciu)
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {capsule.arAccessories.map((acc, idx) => (
                      <button
                        key={acc.id}
                        type="button"
                        onClick={() => handleSelectAccessory(idx)}
                        className={`border px-3 py-2 text-[11px] font-medium transition ${
                          selectedAccIndex === idx
                            ? "border-[#0a0a0d] bg-[#faf4f7] text-[#0a0a0d]"
                            : "border-[#e6e5ea] bg-white text-[#585864]"
                        }`}
                      >
                        {acc.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-4 border-t border-[#ecebf0] pt-4">
                  <div>
                    <div className="mb-1.5 flex justify-between text-[11px] text-[#585864]">
                      <span className="uppercase tracking-[0.16em]">Skala</span>
                      <span className="tabular-nums text-[#0a0a0d]">
                        {Math.round(currentScale * 100)}%
                      </span>
                    </div>
                    <input
                      type="range"
                      min={0.55}
                      max={1.6}
                      step={0.05}
                      value={currentScale}
                      onChange={(e) => setOverlayScale(Number(e.target.value))}
                      className="maison-range w-full"
                    />
                  </div>
                  <div>
                    <div className="mb-1.5 flex justify-between text-[11px] text-[#585864]">
                      <span className="uppercase tracking-[0.16em]">Kąt</span>
                      <span className="tabular-nums text-[#0a0a0d]">
                        {overlayRotate}°
                      </span>
                    </div>
                    <input
                      type="range"
                      min={-25}
                      max={25}
                      step={1}
                      value={overlayRotate}
                      onChange={(e) => setOverlayRotate(Number(e.target.value))}
                      className="maison-range w-full"
                    />
                  </div>
                </div>

                <p className="text-[11px] text-[#7c7c88]">
                  Przetwarzanie wyłącznie lokalnie w przeglądarce.
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  stopCamera();
                  onProceedToCheckout(item);
                }}
                className="w-full bg-[#0a0a0d] px-6 py-4 text-[11px] font-semibold uppercase tracking-[0.22em] text-white hover:bg-[#23232a]"
              >
                Wybierz tę kreację →
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
