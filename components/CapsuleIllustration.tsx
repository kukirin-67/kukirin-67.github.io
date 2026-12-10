"use client";

import { Capsule } from "@/data/capsules";

interface CapsuleIllustrationProps {
  capsule: Capsule;
  className?: string;
  compact?: boolean;
}

export function CapsuleIllustration({
  capsule,
  className = "",
  compact = false,
}: CapsuleIllustrationProps) {
  const { primary, secondary, accent } = capsule.palette;

  return (
    <div
      className={`relative overflow-hidden rounded-2xl border border-[#e6e0e4] bg-gradient-to-br from-[#faf1f5] via-[#f4f2f5] to-[#ececf0] ${className}`}
    >
      {/* Subtle studio arch backdrop */}
      <svg
        viewBox="0 0 260 220"
        className={`w-full ${compact ? "h-40" : "h-52 sm:h-56"} block`}
        role="img"
        aria-label={`Ilustracja stylizacji ${capsule.name}`}
      >
        <defs>
          <linearGradient
            id={`bg-${capsule.id}`}
            x1="0%"
            y1="0%"
            x2="100%"
            y2="100%"
          >
            <stop offset="0%" stopColor="#fdf6f9" />
            <stop offset="55%" stopColor="#f3f1f4" />
            <stop offset="100%" stopColor="#e9e8ee" />
          </linearGradient>
          <linearGradient
            id={`garment-${capsule.id}`}
            x1="0%"
            y1="0%"
            x2="100%"
            y2="100%"
          >
            <stop offset="0%" stopColor={primary} />
            <stop offset="100%" stopColor={secondary} />
          </linearGradient>
        </defs>

        <rect width="260" height="220" fill={`url(#bg-${capsule.id})`} />

        {/* Editorial arch */}
        <path
          d="M 55 215 L 55 90 A 75 75 0 0 1 205 90 L 205 215 Z"
          fill="#ffffff"
          opacity="0.72"
        />

        {/* Minimal hanger */}
        <path
          d="M 118 22 C 118 14, 130 14, 130 22 C 130 26, 124 28, 124 31"
          fill="none"
          stroke="#6b6b75"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M 124 31 L 94 46 M 124 31 L 154 46"
          stroke="#6b6b75"
          strokeWidth="2"
          strokeLinecap="round"
        />

        {/* Garment silhouette */}
        {capsule.garmentType === "gown" && (
          <g>
            {/* Straps */}
            <path
              d="M 105 44 L 107 62 M 143 44 L 141 62"
              stroke={secondary}
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            {/* Bodice */}
            <path
              d="M 102 60 Q 124 72 146 60 L 141 95 Q 124 100 107 95 Z"
              fill={`url(#garment-${capsule.id})`}
              stroke="#1f1f24"
              strokeOpacity="0.16"
              strokeWidth="1.2"
            />
            {/* Waist band */}
            <rect
              x="106"
              y="92"
              width="36"
              height="6"
              rx="3"
              fill={accent}
              opacity="0.85"
            />
            {/* Flowing long skirt with slit */}
            <path
              d="M 107 98 L 80 198 Q 106 205 123 198 L 130 146 L 136 198 Q 152 204 168 197 L 141 98 Z"
              fill={`url(#garment-${capsule.id})`}
              stroke="#1f1f24"
              strokeOpacity="0.14"
              strokeWidth="1.2"
            />
            {/* Soft fabric fold highlights */}
            <path
              d="M 113 102 L 99 194 M 124 102 L 122 188 M 136 102 L 152 194"
              stroke="#ffffff"
              strokeOpacity="0.32"
              strokeWidth="1.5"
            />
          </g>
        )}

        {capsule.garmentType === "midi-dress" && (
          <g>
            {/* Wrap bodice */}
            <path
              d="M 97 50 L 124 78 L 151 50 L 156 64 L 143 96 L 105 96 L 92 64 Z"
              fill={`url(#garment-${capsule.id})`}
              stroke="#1f1f24"
              strokeOpacity="0.18"
              strokeWidth="1.2"
            />
            {/* Belt */}
            <path
              d="M 104 94 L 144 94 L 144 100 L 104 100 Z"
              fill={accent}
            />
            {/* Midi skirt */}
            <path
              d="M 105 100 L 90 178 Q 124 186 158 178 L 143 100 Z"
              fill={`url(#garment-${capsule.id})`}
              stroke="#1f1f24"
              strokeOpacity="0.15"
              strokeWidth="1.2"
            />
            <path
              d="M 116 103 L 109 176 M 133 103 L 140 176"
              stroke="#ffffff"
              strokeOpacity="0.28"
              strokeWidth="1.4"
            />
          </g>
        )}

        {capsule.garmentType === "suit" && (
          <g>
            {/* Inner silk top */}
            <path
              d="M 111 49 L 124 78 L 137 49 L 135 96 L 113 96 Z"
              fill="#ffffff"
              opacity="0.95"
            />
            {/* Tailored blazer */}
            <path
              d="M 92 50 L 111 47 L 124 84 L 137 47 L 156 50 L 165 112 L 152 114 L 146 78 L 145 125 L 103 125 L 102 78 L 96 114 L 83 112 Z"
              fill={`url(#garment-${capsule.id})`}
              stroke="#1f1f24"
              strokeOpacity="0.18"
              strokeWidth="1.2"
            />
            {/* Lapels */}
            <path
              d="M 111 48 L 124 85 L 105 78 Z M 137 48 L 124 85 L 143 78 Z"
              fill={secondary}
              opacity="0.7"
            />
            {/* Button */}
            <circle cx="124" cy="96" r="2.6" fill={accent} />
            {/* High-waisted tailored trousers */}
            <path
              d="M 105 125 L 143 125 L 147 198 L 128 198 L 124 148 L 120 198 L 101 198 Z"
              fill={`url(#garment-${capsule.id})`}
              stroke="#1f1f24"
              strokeOpacity="0.16"
              strokeWidth="1.2"
            />
          </g>
        )}

        {capsule.garmentType === "blazer-dress" && (
          <g>
            {/* Structured blazer dress */}
            <path
              d="M 94 50 L 112 48 L 124 80 L 136 48 L 154 50 L 164 108 L 151 110 L 146 78 L 151 164 L 97 164 L 102 78 L 97 110 L 84 108 Z"
              fill={`url(#garment-${capsule.id})`}
              stroke="#1f1f24"
              strokeOpacity="0.16"
              strokeWidth="1.2"
            />
            {/* Belt */}
            <rect x="100" y="96" width="48" height="7" rx="3" fill={accent} />
            <rect
              x="120"
              y="95"
              width="8"
              height="9"
              rx="1.5"
              fill="#ffffff"
              opacity="0.9"
            />
            {/* Double-breasted buttons */}
            <circle cx="114" cy="116" r="2.4" fill={accent} />
            <circle cx="134" cy="116" r="2.4" fill={accent} />
            <circle cx="114" cy="132" r="2.4" fill={accent} />
            <circle cx="134" cy="132" r="2.4" fill={accent} />
          </g>
        )}

        {/* Accessory: Mini Bag on bottom right */}
        <g transform="translate(182, 134)">
          <path
            d="M 12 12 C 12 2, 34 2, 34 12"
            fill="none"
            stroke="#5a5a64"
            strokeWidth="2"
          />
          <rect
            x="4"
            y="12"
            width="38"
            height="28"
            rx="7"
            fill={capsule.arAccessories[0]?.color ?? accent}
            stroke="#1f1f24"
            strokeOpacity="0.18"
            strokeWidth="1.2"
          />
          <path
            d="M 4 21 Q 23 29 42 21"
            fill="none"
            stroke="#ffffff"
            strokeOpacity="0.55"
            strokeWidth="1.4"
          />
          <circle
            cx="23"
            cy="24"
            r="2.4"
            fill={capsule.arAccessories[0]?.accent ?? "#ffffff"}
          />
        </g>

        {/* Accessory: Earrings on top right */}
        <g transform="translate(190, 56)">
          <circle cx="10" cy="8" r="3" fill="#8b8b96" />
          <line
            x1="10"
            y1="11"
            x2="10"
            y2="22"
            stroke="#8b8b96"
            strokeWidth="1.4"
          />
          <circle
            cx="10"
            cy="25"
            r="4.5"
            fill={capsule.arAccessories[1]?.color ?? "#ffffff"}
            stroke="#8b8b96"
            strokeWidth="1"
          />
          <circle cx="26" cy="8" r="3" fill="#8b8b96" />
          <line
            x1="26"
            y1="11"
            x2="26"
            y2="22"
            stroke="#8b8b96"
            strokeWidth="1.4"
          />
          <circle
            cx="26"
            cy="25"
            r="4.5"
            fill={capsule.arAccessories[1]?.color ?? "#ffffff"}
            stroke="#8b8b96"
            strokeWidth="1"
          />
        </g>
      </svg>

      {/* Palette badge */}
      <div className="absolute bottom-2.5 left-3 flex items-center gap-1.5 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-medium text-[#3b3b42] shadow-xs backdrop-blur-xs">
        <span
          className="h-2.5 w-2.5 rounded-full border border-black/15"
          style={{ backgroundColor: primary }}
        />
        <span
          className="h-2.5 w-2.5 rounded-full border border-black/15"
          style={{ backgroundColor: accent }}
        />
        <span>{capsule.palette.label}</span>
      </div>
    </div>
  );
}
