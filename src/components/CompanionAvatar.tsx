interface CompanionAvatarProps {
  stage: 'egg' | 'bot' | 'fox' | 'dragon' | 'titan';
  size?: number;
}

export function CompanionAvatar({ stage, size = 44 }: CompanionAvatarProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      className="shrink-0 select-none"
      role="img"
      aria-label={`Companion stage ${stage}`}
    >
      <circle cx="32" cy="32" r="30" fill="#FFE8E0" stroke="#1B2028" strokeWidth="2.5" />
      {stage === 'egg' && (
        <g>
          <ellipse cx="32" cy="34" rx="14" ry="18" fill="#FFFBF7" stroke="#1B2028" strokeWidth="2.5" />
          <path d="M22 31 L29 36 L34 29 L42 35" stroke="#00A3B8" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        </g>
      )}
      {stage === 'bot' && (
        <g>
          <line x1="32" y1="12" x2="32" y2="20" stroke="#1B2028" strokeWidth="2.5" />
          <circle cx="32" cy="11" r="3" fill="#F46B45" stroke="#1B2028" strokeWidth="1.5" />
          <rect x="17" y="20" width="30" height="24" rx="7" fill="#00A3B8" stroke="#1B2028" strokeWidth="2.5" />
          <circle cx="26" cy="31" r="3" fill="#FFFBF7" />
          <circle cx="38" cy="31" r="3" fill="#FFFBF7" />
          <rect x="25" y="38" width="14" height="2.5" rx="1" fill="#FFFBF7" />
        </g>
      )}
      {stage === 'fox' && (
        <g>
          <polygon points="18,16 26,28 16,30" fill="#F46B45" stroke="#1B2028" strokeWidth="2" />
          <polygon points="46,16 38,28 48,30" fill="#F46B45" stroke="#1B2028" strokeWidth="2" />
          <circle cx="32" cy="35" r="14" fill="#F46B45" stroke="#1B2028" strokeWidth="2.5" />
          <circle cx="27" cy="33" r="2.2" fill="#1B2028" />
          <circle cx="37" cy="33" r="2.2" fill="#1B2028" />
          <circle cx="32" cy="39" r="2.2" fill="#1B2028" />
        </g>
      )}
      {stage === 'dragon' && (
        <g>
          <polygon points="15,15 24,25 18,30" fill="#00A3B8" stroke="#1B2028" strokeWidth="2" />
          <polygon points="49,15 40,25 46,30" fill="#00A3B8" stroke="#1B2028" strokeWidth="2" />
          <rect x="18" y="22" width="28" height="24" rx="10" fill="#00A3B8" stroke="#1B2028" strokeWidth="2.5" />
          <circle cx="26" cy="32" r="2.5" fill="#FFD5C8" />
          <circle cx="38" cy="32" r="2.5" fill="#FFD5C8" />
          <path d="M26 40 L32 37 L38 40" stroke="#FFD5C8" strokeWidth="2" fill="none" />
        </g>
      )}
      {stage === 'titan' && (
        <g>
          <polygon points="20,22 25,10 32,18 39,10 44,22" fill="#F59E0B" stroke="#1B2028" strokeWidth="2" />
          <rect x="18" y="22" width="28" height="24" rx="8" fill="#1B2028" stroke="#00A3B8" strokeWidth="2.5" />
          <rect x="23" y="30" width="18" height="5" rx="2.5" fill="#00A3B8" />
        </g>
      )}
    </svg>
  );
}
