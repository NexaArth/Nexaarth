import { useId } from 'react';

interface NexaarthLogoProps {
  className?: string;
  tone?: 'light' | 'dark';
}

interface NexaarthMarkProps {
  size?: number;
  className?: string;
}

/**
 * Precision geometric folded-N mark in electric blue (#3B82F6) and cyan (#22D3EE)
 * framed inside deep midnight navy (#0B1120).
 */
export function NexaarthMark({ size = 30, className = '' }: NexaarthMarkProps) {
  const uid = useId().replace(/:/g, '');
  const blueLeftId = `${uid}-blue-left`;
  const diagId = `${uid}-diag`;
  const cyanRightId = `${uid}-cyan-right`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      <defs>
        <linearGradient id={blueLeftId} x1="10" y1="33" x2="12" y2="7" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#2563EB" />
          <stop offset="100%" stopColor="#3B82F6" />
        </linearGradient>
        <linearGradient id={diagId} x1="10" y1="8" x2="30" y2="32" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#22D3EE" />
          <stop offset="100%" stopColor="#3B82F6" />
        </linearGradient>
        <linearGradient id={cyanRightId} x1="30" y1="7" x2="30" y2="33" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#22D3EE" />
          <stop offset="100%" stopColor="#0284C7" />
        </linearGradient>
      </defs>

      <rect
        x="1.5"
        y="1.5"
        width="37"
        height="37"
        rx="9"
        fill="#101A34"
        stroke="rgba(59,130,246,0.38)"
        strokeWidth="1.2"
      />
      <path
        d="M27.5 11.5V28.5"
        stroke={`url(#${cyanRightId})`}
        strokeWidth="4.6"
        strokeLinecap="square"
      />
      <path
        d="M12.5 28.5V11.5"
        stroke={`url(#${blueLeftId})`}
        strokeWidth="4.6"
        strokeLinecap="square"
      />
      <path
        d="M12.5 11.8L27.5 28.2"
        stroke={`url(#${diagId})`}
        strokeWidth="4.8"
        strokeLinecap="square"
      />
    </svg>
  );
}

/**
 * NEXAARTH Brand Lockup — Precision geometric N mark + crisp wordmark.
 */
export function NexaarthLogo({ className = '', tone = 'light' }: NexaarthLogoProps) {
  return (
    <span
      className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 select-none ${className}`}
    >
      <NexaarthMark size={30} />
      <span
        className={`font-display text-[1.08rem] font-bold tracking-[0.14em] leading-none ${
          tone === 'dark' ? 'text-[#0B1120]' : 'text-[#FFFFFF]'
        }`}
      >
        NEXAARTH
      </span>
    </span>
  );
}
