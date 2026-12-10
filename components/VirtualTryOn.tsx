"use client";

import { ChangeEvent, useEffect, useRef, useState } from "react";
import { AccessoryItem, BODY_SHAPES, BodyShapeId } from "@/data/capsules";
import { ScoredCapsule } from "@/lib/personalization";

interface VirtualTryOnProps {
  item: ScoredCapsule | null;
  bodyShape: BodyShapeId;
  heightCm: number;
  onClose: () => void;
  onProceedToCheckout: (item: ScoredCapsule) => void;
}

function AccessorySvg({ accessory }: { accessory: AccessoryItem }) {
  if (accessory.type === "bag") {
    return (
      <svg viewBox="0 0 120 110" className="h-full w-full drop-shadow-md">
        <path
          d="M 35 35 C 35 10, 85 10, 85 35"
          fill="none"
          stroke={accessory.accent}
          strokeWidth="5"
          strokeLinecap="round"
        />
        <rect
          x="16"
          y="34"
          width="88"
          height="62"
          rx="14"
          fill={accessory.color}
          stroke="#141417"
          strokeOpacity="0.25"
          strokeWidth="2"
        />
        <path
          d="M 16 54 Q 60 72 104 54"
          fill="none"
          stroke="#ffffff"
          strokeOpacity="0.6"
          strokeWidth="2.5"
        />
        <circle cx="60" cy="61" r="6" fill={accessory.accent} />
      </svg>
    );
  }

  if (accessory.type === "glasses") {
    return (
      <svg viewBox="0 0 160 65" className="h-full w-full drop-shadow-md">
        <rect
          x="12"
          y="14"
          width="58"
          height="36"
          rx="14"
          fill={accessory.color}
          fillOpacity="0.88"
          stroke={accessory.accent}
          strokeWidth="3.5"
        />
        <rect
          x="90"
          y="14"
          width="58"
          height="36"
          rx="14"
          fill={accessory.color}
          fillOpacity="0.88"
          stroke={accessory.accent}
          strokeWidth="3.5"
        />
        <path
          d="M 70 28 Q 80 22 90 28"
          fill="none"
          stroke={accessory.accent}
          strokeWidth="4"
        />
        <path
          d="M 22 24 L 38 24"
          stroke="#ffffff"
          strokeOpacity="0.45"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path
          d="M 100 24 L 116 24"
          stroke="#ffffff"
          strokeOpacity="0.45"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 140 90" className="h-full w-full drop-shadow-md">
      {/* Left earring */}
      <circle cx="30" cy="18" r="6" fill={accessory.accent} />
      <line
        x1="30"
        y1="24"
        x2="30"
        y2="52"
        stroke={accessory.accent}
        strokeWidth="3"
      />
      <circle
        cx="30"
        cy="62"
        r="12"
        fill={accessory.color}
        stroke={accessory.accent}
        strokeWidth="2.5"
      />
      {/* Right earring */}
      <circle cx="110" cy="18" r="6" fill={accessory.accent} />
      <line
        x1="110"
        y1="24"
        x2="110"
        y2="52"
        stroke={accessory.accent}
        strokeWidth="3"
      />
      <circle
        cx="110"
        cy="62"
        r="12"
        fill={accessory.color}
        stroke={accessory.accent}
        strokeWidth="2.5"
      />
    </svg>
  );
}

export function VirtualTryOn({
  item,
  bodyShape,
  heightCm,
  onClose,
  onProceedToCheckout,
}: VirtualTryOnProps) {
  const [mode, setMode] = useState<"3d" | "ar">("3d");
  const [rotationDeg, setRotationDeg] = useState(0);
  const [previewShapeOverride, setPreviewShapeOverride] =
    useState<BodyShapeId | null>(null);
  const [showBagIn3D, setShowBagIn3D] = useState(true);
  const [showJewelryIn3D, setShowJewelryIn3D] = useState(true);

  const previewShape = previewShapeOverride ?? bodyShape;

  // AR state
  const [selectedAccIndex, setSelectedAccIndex] = useState(0);
  const [cameraActive, setCameraActive] = useState(false);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [uploadedPhotoUrl, setUploadedPhotoUrl] = useState<string | null>(null);
  const [overlayPos, setOverlayPos] = useState({ x: 50, y: 54 });
  const [overlayScale, setOverlayScale] = useState(1);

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
  const activeAccessory =
    capsule.arAccessories[selectedAccIndex] ?? capsule.arAccessories[0];

  async function handleStartCamera() {
    setCameraError(null);
    if (
      typeof navigator === "undefined" ||
      !navigator.mediaDevices ||
      !navigator.mediaDevices.getUserMedia
    ) {
      setCameraError(
        "Ta przeglądarka nie udostępnia kamery. Użyj lokalnego zdjęcia albo trybu demo poniżej."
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
        "Nie przyznano dostępu do kamery lub brak podłączonej kamery. Możesz wgrać zdjęcie lokalnie albo przetestować nakładkę na podglądzie demo."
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
    const x = Math.max(8, Math.min(92, ((clientX - rect.left) / rect.width) * 100));
    const y = Math.max(10, Math.min(90, ((clientY - rect.top) / rect.height) * 100));
    setOverlayPos({ x, y });
  }

  // Subtle silhouette proportions based on body shape
  const shapeFactor =
    previewShape === "gruszka"
      ? { shoulder: 0.92, waist: 0.88, hip: 1.14 }
      : previewShape === "klepsydra"
        ? { shoulder: 1.04, waist: 0.82, hip: 1.08 }
        : previewShape === "prostokat"
          ? { shoulder: 0.98, waist: 0.98, hip: 0.98 }
          : previewShape === "jablko"
            ? { shoulder: 1.08, waist: 1.08, hip: 0.96 }
            : { shoulder: 0.9, waist: 0.88, hip: 0.92 };

  const heightScale = Math.max(0.9, Math.min(1.08, heightCm / 168));

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 p-2 backdrop-blur-xs sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="tryon-title"
    >
      <div className="max-h-[94vh] w-full max-w-3xl overflow-y-auto rounded-3xl bg-white p-4 shadow-2xl sm:p-6">
        {/* Header */}
        <div className="flex items-start justify-between gap-3 border-b border-[#eceaef] pb-3">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#755a66]">
              Wirtualna przymierzalnia 3D / AR
            </p>
            <h3
              id="tryon-title"
              className="mt-0.5 text-lg font-semibold text-[#111114]"
            >
              {capsule.name} · Rozmiar {sizeRecommendation.recommendedSize}
            </h3>
          </div>
          <button
            type="button"
            onClick={() => {
              stopCamera();
              onClose();
            }}
            className="rounded-full bg-[#f3f2f6] px-3 py-1.5 text-xs font-semibold text-[#141417] hover:bg-[#e5e4ec]"
          >
            Zamknij
          </button>
        </div>

        {/* Mode switch */}
        <div className="mt-4 flex rounded-full border border-[#e3dfe5] bg-[#f4f3f6] p-1">
          <button
            type="button"
            onClick={() => {
              stopCamera();
              setMode("3d");
            }}
            className={`flex-1 rounded-full py-2 text-xs font-semibold transition sm:text-sm ${
              mode === "3d"
                ? "bg-[#111114] text-white"
                : "text-[#4c4c56] hover:text-[#111114]"
            }`}
          >
            Widok 3D / Sylwetka
          </button>
          <button
            type="button"
            onClick={() => setMode("ar")}
            className={`flex-1 rounded-full py-2 text-xs font-semibold transition sm:text-sm ${
              mode === "ar"
                ? "bg-[#111114] text-white"
                : "text-[#4c4c56] hover:text-[#111114]"
            }`}
          >
            AR „Zobacz u siebie” (Kamera / Zdjęcie)
          </button>
        </div>

        {mode === "3d" ? (
          <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-12">
            {/* 3D turntable stage */}
            <div className="relative flex flex-col items-center justify-center rounded-3xl border border-[#e6dbe1] bg-gradient-to-b from-[#faf2f5] via-[#f5f3f6] to-[#eae9ef] p-4 md:col-span-7">
              <div className="mb-2 flex w-full items-center justify-between text-[11px] text-[#58545d]">
                <span>Kąt podglądu: {rotationDeg}°</span>
                <span>Wzrost: {heightCm} cm</span>
              </div>

              <div
                className="flex h-72 w-full items-center justify-center"
                style={{ perspective: "900px" }}
              >
                <div
                  className="transition-transform duration-300 ease-out"
                  style={{
                    transform: `rotateY(${rotationDeg}deg) scale(${heightScale})`,
                    transformStyle: "preserve-3d",
                  }}
                >
                  <svg
                    viewBox="0 0 220 290"
                    className="h-64 w-52 drop-shadow-md"
                    role="img"
                    aria-label={`Podgląd sylwetki 3D w kapsule ${capsule.name}`}
                  >
                    {/* Studio floor ellipse */}
                    <ellipse
                      cx="110"
                      cy="272"
                      rx="64"
                      ry="10"
                      fill="#111114"
                      opacity="0.1"
                    />
                    {/* Minimal stylized mannequin head & neck */}
                    <circle cx="110" cy="34" r="16" fill="#d9d5db" />
                    <rect x="104" y="49" width="12" height="14" rx="5" fill="#d9d5db" />
                    {/* Legs */}
                    <path
                      d="M 98 185 L 94 264 M 122 185 L 126 264"
                      stroke="#d0cbd3"
                      strokeWidth="9"
                      strokeLinecap="round"
                    />
                    {/* Arms */}
                    <path
                      d={`M ${110 - 28 * shapeFactor.shoulder} 70 L ${110 - 44 * shapeFactor.shoulder} 148 M ${110 + 28 * shapeFactor.shoulder} 70 L ${110 + 44 * shapeFactor.shoulder} 148`}
                      stroke="#d9d5db"
                      strokeWidth="8"
                      strokeLinecap="round"
                    />
                    {/* Garment fitted to silhouette */}
                    <path
                      d={
                        capsule.garmentType === "gown"
                          ? `M ${110 - 26 * shapeFactor.shoulder} 66 L ${110 + 26 * shapeFactor.shoulder} 66 L ${110 + 18 * shapeFactor.waist} 118 L ${110 + 42 * shapeFactor.hip} 256 L ${110 - 42 * shapeFactor.hip} 256 L ${110 - 18 * shapeFactor.waist} 118 Z`
                          : capsule.garmentType === "suit"
                            ? `M ${110 - 30 * shapeFactor.shoulder} 64 L ${110 + 30 * shapeFactor.shoulder} 64 L ${110 + 22 * shapeFactor.waist} 126 L ${110 + 26 * shapeFactor.hip} 252 L 114 252 L 110 166 L 106 252 L ${110 - 26 * shapeFactor.hip} 252 L ${110 - 22 * shapeFactor.waist} 126 Z`
                            : `M ${110 - 27 * shapeFactor.shoulder} 66 L ${110 + 27 * shapeFactor.shoulder} 66 L ${110 + 19 * shapeFactor.waist} 120 L ${110 + 34 * shapeFactor.hip} 210 L ${110 - 34 * shapeFactor.hip} 210 L ${110 - 19 * shapeFactor.waist} 120 Z`
                      }
                      fill={capsule.palette.primary}
                      stroke="#141417"
                      strokeOpacity="0.2"
                      strokeWidth="1.5"
                    />
                    {/* Waist highlight */}
                    <rect
                      x={110 - 20 * shapeFactor.waist}
                      y="114"
                      width={40 * shapeFactor.waist}
                      height="8"
                      rx="4"
                      fill={capsule.palette.accent}
                    />
                    {/* Back view indicator seam when rotated near 180 */}
                    {Math.abs(rotationDeg) > 100 && (
                      <line
                        x1="110"
                        y1="68"
                        x2="110"
                        y2="205"
                        stroke="#ffffff"
                        strokeOpacity="0.45"
                        strokeDasharray="4 4"
                        strokeWidth="1.5"
                      />
                    )}
                    {/* Optional Jewelry */}
                    {showJewelryIn3D && (
                      <g>
                        <circle
                          cx="92"
                          cy="42"
                          r="3.5"
                          fill={capsule.arAccessories[1]?.color ?? "#fff"}
                          stroke="#6e6e7a"
                          strokeWidth="1"
                        />
                        <circle
                          cx="128"
                          cy="42"
                          r="3.5"
                          fill={capsule.arAccessories[1]?.color ?? "#fff"}
                          stroke="#6e6e7a"
                          strokeWidth="1"
                        />
                      </g>
                    )}
                    {/* Optional Bag */}
                    {showBagIn3D && (
                      <g transform="translate(148, 140)">
                        <path
                          d="M 8 10 C 8 1, 24 1, 24 10"
                          fill="none"
                          stroke="#55555f"
                          strokeWidth="2"
                        />
                        <rect
                          x="2"
                          y="10"
                          width="28"
                          height="22"
                          rx="5"
                          fill={capsule.arAccessories[0]?.color ?? capsule.palette.accent}
                          stroke="#141417"
                          strokeOpacity="0.25"
                        />
                      </g>
                    )}
                  </svg>
                </div>
              </div>

              {/* Rotation controls */}
              <div className="mt-2 w-full">
                <input
                  type="range"
                  min={-180}
                  max={180}
                  value={rotationDeg}
                  onChange={(e) => setRotationDeg(Number(e.target.value))}
                  className="w-full accent-[#111114]"
                  aria-label="Obróć podgląd 3D"
                />
                <div className="mt-1.5 flex justify-center gap-1.5">
                  {[
                    { label: "Przód", deg: 0 },
                    { label: "Profil 35°", deg: 35 },
                    { label: "Profil -35°", deg: -35 },
                    { label: "Tył", deg: 180 },
                  ].map((preset) => (
                    <button
                      key={preset.label}
                      type="button"
                      onClick={() => setRotationDeg(preset.deg)}
                      className={`rounded-full px-2.5 py-1 text-[11px] font-medium ${
                        rotationDeg === preset.deg
                          ? "bg-[#111114] text-white"
                          : "bg-white text-[#44444e] border border-[#dfdae0]"
                      }`}
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* 3D Controls */}
            <div className="flex flex-col justify-between gap-4 md:col-span-5">
              <div className="space-y-4">
                <div>
                  <p className="mb-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#555560]">
                    Sprawdź krój na sylwetce
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {BODY_SHAPES.map((s) => (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => setPreviewShapeOverride(s.id)}
                        className={`rounded-full px-3 py-1 text-xs font-medium ${
                          previewShape === s.id
                            ? "bg-[#f5d2e1] text-[#111114] ring-1 ring-[#111114]"
                            : "bg-[#f4f3f7] text-[#454550] hover:bg-[#eee8ec]"
                        }`}
                      >
                        {s.label}
                      </button>
                    ))}
                  </div>
                  <p className="mt-2 rounded-2xl bg-[#faf3f6] p-3 text-xs leading-relaxed text-[#48434c]">
                    {capsule.bodyShapeFitNote[previewShape]}
                  </p>
                </div>

                <div>
                  <p className="mb-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#555560]">
                    Dodatki w kapsule
                  </p>
                  <div className="flex flex-col gap-2 text-xs">
                    <label className="flex cursor-pointer items-center justify-between rounded-xl border border-[#e6e4ea] px-3 py-2">
                      <span>Torebka z zestawu</span>
                      <input
                        type="checkbox"
                        checked={showBagIn3D}
                        onChange={(e) => setShowBagIn3D(e.target.checked)}
                        className="accent-[#111114]"
                      />
                    </label>
                    <label className="flex cursor-pointer items-center justify-between rounded-xl border border-[#e6e4ea] px-3 py-2">
                      <span>Biżuteria z zestawu</span>
                      <input
                        type="checkbox"
                        checked={showJewelryIn3D}
                        onChange={(e) => setShowJewelryIn3D(e.target.checked)}
                        className="accent-[#111114]"
                      />
                    </label>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  stopCamera();
                  onProceedToCheckout(item);
                }}
                className="w-full rounded-full bg-[#111114] px-4 py-3 text-xs font-semibold text-white hover:bg-[#2a2a32]"
              >
                Wygląda świetnie — przejdź do rezerwacji (demo)
              </button>
            </div>
          </div>
        ) : (
          /* AR "Zobacz u siebie" tab */
          <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-12">
            <div className="md:col-span-7">
              <div
                ref={stageRef}
                onPointerMove={(e) => handlePointerMove(e.clientX, e.clientY)}
                onPointerUp={() => {
                  draggingRef.current = false;
                }}
                onPointerLeave={() => {
                  draggingRef.current = false;
                }}
                className="relative h-80 w-full overflow-hidden rounded-3xl border border-[#e4dae0] bg-gradient-to-br from-[#f8edf2] via-[#f1eff3] to-[#e4e3ea] select-none touch-none"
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
                    alt="Twoje lokalne zdjęcie do przymiarki AR"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  /* Built-in demo portrait silhouette */
                  <div className="flex h-full w-full flex-col items-center justify-center text-center px-4">
                    <svg
                      viewBox="0 0 180 220"
                      className="h-56 w-48 opacity-65"
                      aria-hidden="true"
                    >
                      <circle cx="90" cy="64" r="34" fill="#d7d3dc" />
                      <path
                        d="M 32 215 C 34 148, 56 118, 90 118 C 124 118, 146 148, 148 215 Z"
                        fill="#cbc7d2"
                      />
                    </svg>
                    <span className="absolute bottom-3 rounded-full bg-white/85 px-3 py-1 text-[11px] font-medium text-[#3b3b44]">
                      Tryb podglądu demo — przeciągnij dodatek palcem lub myszką
                    </span>
                  </div>
                )}

                {/* Draggable AR Accessory Overlay */}
                {activeAccessory && (
                  <div
                    onPointerDown={() => {
                      draggingRef.current = true;
                    }}
                    style={{
                      left: `${overlayPos.x}%`,
                      top: `${overlayPos.y}%`,
                      transform: `translate(-50%, -50%) scale(${overlayScale})`,
                    }}
                    className="absolute z-10 h-28 w-28 cursor-grab active:cursor-grabbing"
                    title="Przeciągnij, aby dopasować pozycję dodatku"
                  >
                    <AccessorySvg accessory={activeAccessory} />
                  </div>
                )}
              </div>

              {cameraError && (
                <p className="mt-2 rounded-xl bg-[#faf0f4] px-3 py-2 text-xs text-[#543c47]">
                  {cameraError}
                </p>
              )}
            </div>

            <div className="flex flex-col justify-between gap-4 md:col-span-5">
              <div className="space-y-3.5">
                <div>
                  <p className="mb-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#555560]">
                    1. Źródło podglądu (100% lokalnie)
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {!cameraActive ? (
                      <button
                        type="button"
                        onClick={handleStartCamera}
                        className="rounded-full bg-[#111114] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#292931]"
                      >
                        Uruchom kamerę
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={stopCamera}
                        className="rounded-full bg-[#383842] px-3.5 py-2 text-xs font-semibold text-white"
                      >
                        Wyłącz kamerę
                      </button>
                    )}

                    <label className="cursor-pointer rounded-full border border-[#d9ced4] bg-[#faf0f4] px-3.5 py-2 text-xs font-semibold text-[#141417] hover:border-[#111114]">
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
                        className="rounded-full border border-[#dcdbe2] px-3 py-2 text-xs text-[#4b4b55]"
                      >
                        Podgląd demo
                      </button>
                    )}
                  </div>
                </div>

                <div>
                  <p className="mb-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#555560]">
                    2. Wybierz dodatek z kapsuły
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {capsule.arAccessories.map((acc, idx) => (
                      <button
                        key={acc.id}
                        type="button"
                        onClick={() => {
                          setSelectedAccIndex(idx);
                          setOverlayPos(
                            acc.type === "glasses"
                              ? { x: 50, y: 34 }
                              : acc.type === "earrings"
                                ? { x: 50, y: 42 }
                                : { x: 55, y: 66 }
                          );
                        }}
                        className={`rounded-full px-3 py-1.5 text-xs font-medium ${
                          selectedAccIndex === idx
                            ? "bg-[#f5d2e1] text-[#111114] ring-1 ring-[#111114]"
                            : "bg-[#f3f2f6] text-[#454550]"
                        }`}
                      >
                        {acc.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="mb-1 flex justify-between text-xs text-[#52525c]">
                    <span>Skala dodatku</span>
                    <strong>{Math.round(overlayScale * 100)}%</strong>
                  </div>
                  <input
                    type="range"
                    min={0.6}
                    max={1.7}
                    step={0.05}
                    value={overlayScale}
                    onChange={(e) => setOverlayScale(Number(e.target.value))}
                    className="w-full accent-[#111114]"
                    aria-label="Skala przymierzanego dodatku AR"
                  />
                </div>

                <p className="rounded-2xl bg-[#f7f6f9] p-3 text-[11px] leading-relaxed text-[#52525c]">
                  Obraz z kamery lub wgrane zdjęcie są przetwarzane wyłącznie w
                  pamięci Twojej przeglądarki. Żadne zdjęcie nie jest nigdzie
                  wysyłane ani zapisywane.
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  stopCamera();
                  onProceedToCheckout(item);
                }}
                className="w-full rounded-full bg-[#111114] px-4 py-3 text-xs font-semibold text-white hover:bg-[#2a2a32]"
              >
                Przejdź do symulacji rezerwacji
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
