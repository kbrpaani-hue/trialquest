export function BrandMark({ size = 22 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      {/* clipboard board */}
      <rect x="6" y="6" width="20" height="23" rx="4.2" stroke="currentColor" strokeWidth="2" />
      {/* clip */}
      <rect x="11" y="3" width="10" height="5.4" rx="2.2" fill="var(--brand-clip, currentColor)" stroke="currentColor" strokeWidth="2" />
      {/* vital-sign trace inside the record */}
      <path
        d="M10 20.5h3.2l1.8-4 2.6 8 1.9-4H22"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.9"
      />
      {/* verified data dot */}
      <circle cx="22.6" cy="10.6" r="1.5" fill="currentColor" />
    </svg>
  );
}
