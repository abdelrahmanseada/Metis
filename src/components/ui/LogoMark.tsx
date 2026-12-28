import React from "react";

interface LogoMarkProps {
  className?: string;
  showWordmark?: boolean;
  size?: "sm" | "md" | "lg";
}

const iconSizes = {
  sm: "h-7 w-7",
  md: "h-8 w-8",
  lg: "h-9 w-9",
};

const textSizes = {
  sm: "text-lg",
  md: "text-xl",
  lg: "text-2xl",
};

export function LogoMark({
  className = "",
  showWordmark = true,
  size = "md",
}: LogoMarkProps) {
  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <svg
        viewBox="0 0 36 36"
        className={`${iconSizes[size]} shrink-0`}
        fill="none"
        aria-hidden="true"
      >
        <rect
          x="1"
          y="1"
          width="34"
          height="34"
          rx="8"
          className="fill-navy"
        />
        <path
          d="M9.5 26.5V11L18 19.5L26.5 11V26.5"
          className="stroke-navy-contrast"
          strokeWidth="2.6"
          strokeLinecap="square"
          strokeLinejoin="miter"
        />
        <circle cx="18" cy="10.2" r="2.5" className="fill-accent" />
      </svg>
      {showWordmark && (
        <span
          className={`font-display ${textSizes[size]} font-semibold tracking-[-0.03em] text-ink`}
        >
          Metis
        </span>
      )}
    </span>
  );
}
