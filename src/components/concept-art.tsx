import { cn } from "@/lib/utils";

const palettes = {
  1: { bg: "#F3E7D2", accent: "#BF5B36", soft: "#E0B264", deep: "#123A32" },
  2: { bg: "#DCE7DB", accent: "#6F9180", soft: "#E0B264", deep: "#123A32" },
  3: { bg: "#F0D9CC", accent: "#BF5B36", soft: "#E0B264", deep: "#5B2413" },
  4: { bg: "#123A32", accent: "#E0B264", soft: "#A9C3B0", deep: "#F7F1E6" },
  5: { bg: "#EFE5D4", accent: "#BF5B36", soft: "#A9C3B0", deep: "#123A32" },
  6: { bg: "#1C4A40", accent: "#E0B264", soft: "#A9C3B0", deep: "#F7F1E6" },
} as const;

export function ConceptArt({
  variant,
  className,
  label,
}: {
  variant: number;
  className?: string;
  label?: string;
}) {
  const p = palettes[(variant as keyof typeof palettes) ?? 1] ?? palettes[1];

  return (
    <div
      className={cn("grain relative h-full w-full overflow-hidden", className)}
      style={{ backgroundColor: p.bg }}
    >
      <svg viewBox="0 0 400 500" className="absolute inset-0 h-full w-full" aria-hidden="true">
        {variant === 1 ? (
          <>
            <circle cx="310" cy="108" r="74" fill={p.soft} opacity="0.55" />
            <circle cx="310" cy="108" r="94" fill="none" stroke={p.accent} strokeOpacity="0.35" strokeDasharray="2 7" />
            <path d="M86 392c48-178 180-178 228 0" fill="none" stroke={p.deep} strokeOpacity="0.18" strokeWidth="1.2" strokeDasharray="1 7" />
            <path
              d="M200 138c-30 0-42 18-68 18-24 0-39-15-50 0-12 16-16 54-4 88 12 34 30 56 44 70 13 13 26 6 30-13l7-33c4-17 12-25 41-25s37 8 41 25l7 33c4 19 17 26 30 13 14-14 32-36 44-70 12-34 8-72-4-88-11-15-26 0-50 0-26 0-38-18-68-18Z"
              fill="#FDFAF3"
              stroke={p.deep}
              strokeOpacity="0.16"
            />
            <path d="M164 214c14-12 58-12 72 0" stroke={p.accent} strokeWidth="1.4" fill="none" strokeLinecap="round" />
            <circle cx="92" cy="86" r="4" fill={p.accent} />
          </>
        ) : null}

        {variant === 2 ? (
          <>
            <circle cx="200" cy="180" r="122" fill="none" stroke={p.deep} strokeOpacity="0.13" />
            <circle cx="200" cy="180" r="146" fill="none" stroke={p.deep} strokeOpacity="0.08" strokeDasharray="2 8" />
            {[118, 180, 242].map((x, i) => (
              <g key={x}>
                <rect
                  x={x}
                  y={132 + i * 8}
                  width="42"
                  height="156"
                  rx="21"
                  fill="#FDFAF3"
                  stroke={p.deep}
                  strokeOpacity="0.12"
                />
                <rect x={x + 13} y={168 + i * 8} width="16" height="84" rx="8" fill={p.soft} opacity="0.5" />
              </g>
            ))}
            <path d="M86 356c62 40 166 40 228 0" stroke={p.accent} fill="none" strokeWidth="1.4" strokeDasharray="1 6" strokeLinecap="round" />
            <circle cx="318" cy="92" r="5" fill={p.accent} />
          </>
        ) : null}

        {variant === 3 ? (
          <>
            <circle cx="200" cy="240" r="150" fill={p.soft} opacity="0.22" />
            <path d="M58 288c58-116 226-116 284 0" fill="none" stroke={p.accent} strokeWidth="2" strokeLinecap="round" />
            {Array.from({ length: 9 }).map((_, i) => {
              const angle = -62 + i * 15.5;
              const rad = (angle * Math.PI) / 180;
              const x = 200 + Math.sin(rad) * 108;
              const y = 292 - Math.cos(rad) * 108;
              return (
                <rect
                  key={angle}
                  x={x - 11}
                  y={y - 34}
                  width="22"
                  height="62"
                  rx="11"
                  fill="#FDFAF3"
                  stroke={p.deep}
                  strokeOpacity="0.12"
                  transform={`rotate(${angle} ${x} ${y})`}
                />
              );
            })}
            <path d="M76 292c50-86 198-86 248 0" fill="none" stroke={p.deep} strokeOpacity="0.15" strokeDasharray="1 7" />
            <circle cx="86" cy="112" r="30" fill="none" stroke={p.deep} strokeOpacity="0.2" />
          </>
        ) : null}

        {variant === 4 ? (
          <>
            <g stroke="#F7F1E6" strokeOpacity="0.09">
              {Array.from({ length: 7 }).map((_, i) => (
                <line key={i} x1="0" y1={70 * i + 40} x2="400" y2={70 * i + 40} />
              ))}
              {Array.from({ length: 6 }).map((_, i) => (
                <line key={i} x1={70 * i + 30} y1="0" x2={70 * i + 30} y2="500" />
              ))}
            </g>
            <circle cx="200" cy="226" r="118" fill="none" stroke={p.accent} strokeOpacity="0.3" strokeDasharray="2 8" />
            <path
              d="M200 122c-34 0-48 16-78 16-20 0-30 16-26 44 5 40 24 68 40 88 12 15 26 10 30-10l8-38c3-14 12-20 26-20s23 6 26 20l8 38c4 20 18 25 30 10 16-20 35-48 40-88 4-28-6-44-26-44-30 0-44-16-78-16Z"
              fill="#FDFAF3"
            />
            <path d="M152 218c26-16 70-16 96 0" fill="none" stroke={p.accent} strokeWidth="2" strokeLinecap="round" />
            <g fill={p.accent}>
              <circle cx="112" cy="380" r="4" />
              <circle cx="200" cy="404" r="4" />
              <circle cx="288" cy="380" r="4" />
            </g>
            <path d="M112 380h176" stroke={p.accent} strokeOpacity="0.4" />
          </>
        ) : null}

        {variant === 5 ? (
          <>
            <path d="M200 120c-35 0-50 16-80 16-22 0-32 16-27 45 6 40 26 70 43 90 12 15 26 9 30-11l8-39c3-15 12-21 26-21Z" fill="#FDFAF3" stroke={p.deep} strokeOpacity="0.14" />
            <path d="M200 120c35 0 50 16 80 16 22 0 32 16 27 45-6 40-26 70-43 90-12 15-26 9-30-11l-8-39c-3-15-12-21-26-21Z" fill={p.accent} opacity="0.82" />
            <path d="M200 120v108" stroke={p.soft} strokeWidth="3" strokeDasharray="2 7" />
            <path d="M116 372c54 34 114 34 168 0" stroke={p.deep} strokeOpacity="0.2" fill="none" strokeWidth="1.2" strokeDasharray="1 7" />
            <circle cx="200" cy="120" r="7" fill={p.soft} />
            <circle cx="76" cy="92" r="28" fill="none" stroke={p.accent} strokeOpacity="0.35" />
          </>
        ) : null}

        {variant === 6 ? (
          <>
            <circle cx="200" cy="188" r="132" fill="none" stroke={p.soft} strokeOpacity="0.24" />
            <circle cx="200" cy="188" r="160" fill="none" stroke={p.soft} strokeOpacity="0.12" strokeDasharray="2 8" />
            <path
              d="M200 96c-32 0-47 15-74 15-19 0-29 15-25 41 5 37 22 63 37 81 11 13 24 8 28-10l7-34c3-13 11-19 27-19s24 6 27 19l7 34c4 18 17 23 28 10 15-18 32-44 37-81 4-26-6-41-25-41-27 0-42-15-74-15Z"
              fill="#FDFAF3"
            />
            <g stroke={p.accent} strokeWidth="2" strokeLinecap="round" opacity="0.85">
              <path d="M188 300v96" />
              <path d="M200 310v92" />
              <path d="M212 300v96" />
              <path d="M188 338c-14 18-14 34-2 54" />
              <path d="M212 338c14 18 14 34 2 54" />
            </g>
            <g fill={p.soft}>
              <circle cx="186" cy="396" r="3.5" />
              <circle cx="214" cy="396" r="3.5" />
              <circle cx="200" cy="404" r="3.5" />
            </g>
          </>
        ) : null}

        <text
          x="34"
          y="462"
          fontFamily="var(--font-outfit), sans-serif"
          fontSize="10"
          fontWeight="600"
          letterSpacing="2.6"
          fill={variant === 4 || variant === 6 ? "#F7F1E6" : "#123A32"}
          opacity="0.6"
        >
          {label ?? "ILLUSTRATED CONCEPT"}
        </text>
        <text
          x="366"
          y="462"
          textAnchor="end"
          fontFamily="var(--font-outfit), sans-serif"
          fontSize="10"
          fontWeight="600"
          letterSpacing="2.6"
          fill={variant === 4 || variant === 6 ? "#F7F1E6" : "#123A32"}
          opacity="0.42"
        >
          0{variant}
        </text>
      </svg>
    </div>
  );
}
