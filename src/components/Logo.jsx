// HabeshaMarket Logo — faithful SVG recreation of the brand image
// Circle globe + Tibeb patterns + Jebena + coffee beans
// Colors: Navy #1B2A6B, Gold #C9A84C, White

export default function HabeshaMarketLogo({ size = 44, showText = false }) {
  return (
    <svg
      width={size}
      height={showText ? size * 1.55 : size}
      viewBox={showText ? "0 0 200 310" : "0 0 200 200"}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="HabeshaMarket Logo"
    >
      <defs>
        <clipPath id="circleClip">
          <circle cx="100" cy="100" r="92" />
        </clipPath>
        <radialGradient id="globeBg" cx="45%" cy="40%" r="60%">
          <stop offset="0%" stopColor="#2A3F8F" />
          <stop offset="100%" stopColor="#111E52" />
        </radialGradient>
      </defs>

      {/* ── Outer circle border (gold ring) ── */}
      <circle cx="100" cy="100" r="96" fill="none" stroke="#C9A84C" strokeWidth="5" />

      {/* ── Globe background fill ── */}
      <circle cx="100" cy="100" r="92" fill="url(#globeBg)" />

      {/* ── Globe latitude lines (horizontal arcs) ── */}
      <g clipPath="url(#circleClip)" stroke="#C9A84C" strokeWidth="2.5" fill="none" opacity="0.9">
        {/* horizontal lines */}
        <line x1="8"  y1="60"  x2="192" y2="60"  />
        <line x1="8"  y1="100" x2="192" y2="100" />
        <line x1="8"  y1="140" x2="192" y2="140" />
        {/* vertical curved lines (globe meridians) */}
        <path d="M100 8  Q130 50 130 100 Q130 150 100 192" />
        <path d="M100 8  Q70  50 70  100 Q70  150 100 192" />
        <path d="M100 8  Q155 50 158 100 Q155 150 100 192" />
        <path d="M100 8  Q45  50 42  100 Q45  150 100 192" />
      </g>

      {/* ── Tibeb diagonal band — top-left to bottom-right ── */}
      <g clipPath="url(#circleClip)">
        {/* Main diagonal stripe band NW→SE */}
        <rect
          x="-20" y="38"
          width="300" height="52"
          transform="rotate(-38 100 100)"
          fill="#C9A84C"
          opacity="0.22"
        />
        {/* Tibeb zigzag pattern on that band (top edge) */}
        <polyline
          points="10,42 22,30 34,42 46,30 58,42 70,30 82,42 94,30 106,42 118,30 130,42 142,30 154,42 166,30 178,42 190,30"
          stroke="#C9A84C" strokeWidth="1.8" fill="none"
          transform="rotate(-38 100 100)"
          clipPath="url(#circleClip)"
          opacity="0.9"
        />
        {/* Tibeb small squares along band */}
        {[0,1,2,3,4,5,6].map(i => (
          <rect
            key={i}
            x={22 + i * 26} y="45"
            width="10" height="10"
            fill="#C9A84C"
            transform="rotate(-38 100 100)"
            opacity="0.7"
          />
        ))}

        {/* Second diagonal band — NE→SW */}
        <rect
          x="-20" y="38"
          width="300" height="52"
          transform="rotate(38 100 100)"
          fill="#C9A84C"
          opacity="0.22"
        />
        <polyline
          points="10,42 22,30 34,42 46,30 58,42 70,30 82,42 94,30 106,42 118,30 130,42 142,30 154,42 166,30 178,42 190,30"
          stroke="#C9A84C" strokeWidth="1.8" fill="none"
          transform="rotate(38 100 100)"
          clipPath="url(#circleClip)"
          opacity="0.9"
        />
        {[0,1,2,3,4,5,6].map(i => (
          <rect
            key={i}
            x={22 + i * 26} y="45"
            width="10" height="10"
            fill="#C9A84C"
            transform="rotate(38 100 100)"
            opacity="0.7"
          />
        ))}

        {/* Inner diamond/chevron Tibeb detail rows */}
        {/* Bottom chevron */}
        <polyline
          points="60,148 80,168 100,148 120,168 140,148"
          stroke="#C9A84C" strokeWidth="2" fill="none" opacity="0.8"
        />
        <polyline
          points="68,158 80,170 100,158 120,170 132,158"
          stroke="#C9A84C" strokeWidth="1.5" fill="none" opacity="0.5"
        />
        {/* Top chevron */}
        <polyline
          points="60,55 80,35 100,55 120,35 140,55"
          stroke="#C9A84C" strokeWidth="2" fill="none" opacity="0.8"
        />
      </g>

      {/* ── Coffee beans (3 scattered) ── */}
      {/* Bean top-right */}
      <g transform="translate(148,52) rotate(30)">
        <ellipse cx="0" cy="0" rx="8" ry="5" fill="#C9A84C" opacity="0.9" />
        <line x1="0" y1="-4.5" x2="0" y2="4.5" stroke="#111E52" strokeWidth="1.2" strokeLinecap="round" />
      </g>
      {/* Bean bottom-left */}
      <g transform="translate(50,148) rotate(-20)">
        <ellipse cx="0" cy="0" rx="8" ry="5" fill="#C9A84C" opacity="0.9" />
        <line x1="0" y1="-4.5" x2="0" y2="4.5" stroke="#111E52" strokeWidth="1.2" strokeLinecap="round" />
      </g>
      {/* Bean bottom-right */}
      <g transform="translate(152,148) rotate(15)">
        <ellipse cx="0" cy="0" rx="7" ry="4.5" fill="#C9A84C" opacity="0.9" />
        <line x1="0" y1="-4" x2="0" y2="4" stroke="#111E52" strokeWidth="1.2" strokeLinecap="round" />
      </g>

      {/* ── Jebena (coffee pot) — center ── */}
      {/* Body */}
      <ellipse cx="100" cy="108" rx="22" ry="26" fill="#0D1740" />
      <ellipse cx="100" cy="108" rx="22" ry="26" fill="none" stroke="#C9A84C" strokeWidth="1.5" />
      {/* Neck */}
      <rect x="93" y="78" width="14" height="14" rx="3" fill="#0D1740" stroke="#C9A84C" strokeWidth="1.2" />
      {/* Mouth rim */}
      <ellipse cx="100" cy="77" rx="10" ry="4" fill="#C9A84C" />
      {/* Lid knob */}
      <ellipse cx="100" cy="73" rx="4.5" ry="3" fill="#C9A84C" />
      {/* Spout */}
      <path
        d="M78 102 Q64 95 61 100 Q59 106 68 110 Q72 108 78 106"
        fill="#0D1740" stroke="#C9A84C" strokeWidth="1.2"
      />
      <ellipse cx="62" cy="100" rx="3" ry="2" fill="#C9A84C" transform="rotate(-15 62 100)" />
      {/* Handle */}
      <path
        d="M122 98 Q140 100 138 112 Q136 122 122 120"
        stroke="#C9A84C" strokeWidth="3.5" fill="none" strokeLinecap="round"
      />
      {/* Body shine highlight */}
      <ellipse cx="91" cy="100" rx="6" ry="10" fill="white" opacity="0.07" />
      {/* Base */}
      <ellipse cx="100" cy="133" rx="22" ry="5" fill="#0D1740" stroke="#C9A84C" strokeWidth="1" />
      {/* Steam */}
      <path d="M94 73 Q91 65 94 58 Q97 51 94 44" stroke="#C9A84C" strokeWidth="1.5" fill="none" strokeLinecap="round" opacity="0.7" />
      <path d="M100 72 Q97 64 100 57 Q103 50 100 43" stroke="#C9A84C" strokeWidth="1.5" fill="none" strokeLinecap="round" opacity="0.8" />
      <path d="M106 73 Q103 65 106 58 Q109 51 106 44" stroke="#C9A84C" strokeWidth="1.5" fill="none" strokeLinecap="round" opacity="0.7" />

      {/* ── Text below (optional) ── */}
      {showText && (
        <>
          {/* HABESHA */}
          <text
            x="100" y="236"
            textAnchor="middle"
            fontFamily="'Inter', 'Arial Black', sans-serif"
            fontWeight="900"
            fontSize="38"
            letterSpacing="4"
            fill="#1B2A6B"
          >
            HABESHA
          </text>
          {/* MARKET */}
          <text
            x="100" y="272"
            textAnchor="middle"
            fontFamily="'Inter', 'Arial', sans-serif"
            fontWeight="700"
            fontSize="24"
            letterSpacing="8"
            fill="#C9A84C"
          >
            MARKET
          </text>
        </>
      )}
    </svg>
  );
}
