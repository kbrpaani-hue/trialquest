const VISITS = [
  { x: 54, label: 'SCR' },
  { x: 108, label: 'D1' },
  { x: 162, label: 'W4' },
  { x: 216, label: 'W12' },
  { x: 270, label: 'W16' },
];

/**
 * Decorative clinical data-flow artwork for the dashboard hero: a subject visit
 * timeline feeding an EDC / SDTM store, with query checks on the right.
 * Pure inline SVG so it renders identically offline (web, PWA, APK).
 */
export function HeroCircuit() {
  return (
    <svg
      className="hero-circuit"
      viewBox="0 0 640 360"
      fill="none"
      preserveAspectRatio="xMaxYMid meet"
      aria-hidden="true"
      focusable="false"
    >
      {/* ruled ledger lines */}
      <g stroke="#5eead4" strokeOpacity="0.07" strokeWidth="1">
        {[40, 88, 136, 184, 232, 280, 328].map((y) => (
          <path key={y} d={`M20 ${y}H620`} />
        ))}
      </g>

      {/* visit timeline */}
      <g stroke="#5eead4" strokeOpacity="0.34" strokeWidth="1.5" strokeLinecap="round">
        <path d="M40 118H292" />
      </g>
      <g>
        {VISITS.map((v, i) => (
          <g key={v.label}>
            <circle
              cx={v.x}
              cy={118}
              r={i === 1 || i === 3 ? 6.5 : 4.8}
              fill={i === 1 || i === 3 ? '#5eead4' : '#06211d'}
              stroke="#5eead4"
              strokeOpacity="0.7"
              strokeWidth="1.5"
            />
            <text
              x={v.x}
              y={142}
              textAnchor="middle"
              fill="#9fe9db"
              fillOpacity="0.78"
              fontFamily="'IBM Plex Mono', monospace"
              fontSize="8"
              letterSpacing="1"
            >
              {v.label}
            </text>
            {i < VISITS.length - 1 && (
              <path
                d={`M${v.x + 8} 108 C ${v.x + 22} 84, ${v.x + 34} 76, ${v.x + 48} 74`}
                stroke="#5eead4"
                strokeOpacity="0.16"
                strokeWidth="1.2"
                strokeLinecap="round"
              />
            )}
          </g>
        ))}
      </g>

      {/* data flows from visits into the EDC store */}
      <g strokeLinecap="round" fill="none">
        <path d="M108 132 C 140 200, 300 196, 380 196" stroke="#5eead4" strokeOpacity="0.34" strokeWidth="1.4" strokeDasharray="2 5" />
        <path d="M216 132 C 250 176, 310 172, 380 172" stroke="#f0b35c" strokeOpacity="0.4" strokeWidth="1.4" strokeDasharray="2 5" />
        <path d="M270 132 C 310 216, 330 236, 380 236" stroke="#5eead4" strokeOpacity="0.24" strokeWidth="1.4" strokeDasharray="2 5" />
      </g>

      {/* EDC data store */}
      <g transform="translate(380 118)">
        <path
          d="M0 22v84c0 12 26 21 58 21s58-9 58-21V22"
          fill="rgba(4, 22, 19, 0.72)"
          stroke="#5eead4"
          strokeOpacity="0.6"
          strokeWidth="1.6"
        />
        <ellipse cx="58" cy="22" rx="58" ry="20" fill="rgba(8, 42, 36, 0.9)" stroke="#5eead4" strokeOpacity="0.6" strokeWidth="1.6" />
        <path d="M0 50c0 12 26 21 58 21s58-9 58-21" stroke="#5eead4" strokeOpacity="0.3" strokeWidth="1.2" />
        <path d="M0 78c0 12 26 21 58 21s58-9 58-21" stroke="#5eead4" strokeOpacity="0.3" strokeWidth="1.2" />
        <text
          x="58"
          y="20"
          textAnchor="middle"
          fill="#d9fbf3"
          fillOpacity="0.9"
          fontFamily="'IBM Plex Mono', monospace"
          fontSize="10"
          fontWeight="600"
          letterSpacing="2"
        >
          EDC
        </text>
        <text
          x="58"
          y="64"
          textAnchor="middle"
          fill="#9fe9db"
          fillOpacity="0.72"
          fontFamily="'IBM Plex Mono', monospace"
          fontSize="7.5"
          letterSpacing="1.6"
        >
          SDTM · ADaM
        </text>
        <g fill="#f0b35c" fillOpacity="0.8">
          <circle cx="30" cy="96" r="2.4" />
          <circle cx="45" cy="103" r="2.4" />
          <circle cx="60" cy="105" r="2.4" />
          <circle cx="75" cy="102" r="2.4" />
          <circle cx="86" cy="95" r="2.4" />
        </g>
      </g>

      {/* query / validation cards */}
      <g transform="translate(526 74)">
        <rect x="0" y="0" width="92" height="64" rx="10" fill="rgba(4, 22, 19, 0.72)" stroke="#5eead4" strokeOpacity="0.34" strokeWidth="1.3" />
        <circle cx="18" cy="20" r="7" stroke="#34d399" strokeWidth="1.6" />
        <path d="M14.6 20.2l2.4 2.6 4.4-5.4" stroke="#34d399" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M32 17h42M32 25h30" stroke="#9fe9db" strokeOpacity="0.5" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M14 44h64M14 52h40" stroke="#9fe9db" strokeOpacity="0.28" strokeWidth="1.4" strokeLinecap="round" />
      </g>
      <g transform="translate(544 158)">
        <rect x="0" y="0" width="76" height="50" rx="9" fill="rgba(4, 22, 19, 0.62)" stroke="#f0b35c" strokeOpacity="0.4" strokeWidth="1.3" />
        <path d="M13 17h34M13 25h26" stroke="#f6d7a5" strokeOpacity="0.55" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="58" cy="32" r="8" stroke="#f0b35c" strokeOpacity="0.7" strokeWidth="1.5" />
        <path d="M58 28v5M58 36.2v.4" stroke="#f0b35c" strokeWidth="1.8" strokeLinecap="round" />
      </g>
      <g transform="translate(512 232)">
        <rect x="0" y="0" width="104" height="60" rx="10" fill="rgba(4, 22, 19, 0.72)" stroke="#5eead4" strokeOpacity="0.3" strokeWidth="1.3" />
        <text x="14" y="20" fill="#9fe9db" fillOpacity="0.7" fontFamily="'IBM Plex Mono', monospace" fontSize="7" letterSpacing="1.4">
          LOCK READINESS
        </text>
        <g>
          {[0, 1, 2, 3].map((i) => (
            <rect key={i} x={14 + i * 20} y={30} width="14" height="14" rx="4" fill="#5eead4" fillOpacity={0.18 + i * 0.16} />
          ))}
        </g>
      </g>

      {/* flow connectors into the cards */}
      <g stroke="#5eead4" strokeOpacity="0.24" strokeWidth="1.3" strokeLinecap="round" fill="none">
        <path d="M496 150 C 512 128, 516 112, 526 106" />
        <path d="M496 190 C 512 188, 524 184, 544 182" />
        <path d="M496 230 C 504 246, 506 256, 512 260" />
      </g>

      {/* footer ledger strip: audit trail ticks */}
      <g>
        <path d="M40 322H600" stroke="#5eead4" strokeOpacity="0.18" strokeWidth="1" />
        {Array.from({ length: 24 }).map((_, i) => (
          <path
            key={i}
            d={`M${48 + i * 23} 316v${i % 4 === 0 ? 14 : 8}`}
            stroke="#5eead4"
            strokeOpacity={i % 4 === 0 ? 0.42 : 0.2}
            strokeWidth="1.2"
            strokeLinecap="round"
          />
        ))}
        <text x="40" y="304" fill="#9fe9db" fillOpacity="0.55" fontFamily="'IBM Plex Mono', monospace" fontSize="7.5" letterSpacing="1.6">
          AUDIT TRAIL · ALCOA+
        </text>
      </g>
    </svg>
  );
}
