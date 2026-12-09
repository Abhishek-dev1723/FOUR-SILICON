import React from "react";

interface LogoProps {
  className?: string;
  inverted?: boolean;
}

export function LogoMark({
  className = "h-8 w-8",
  inverted = false,
}: {
  className?: string;
  inverted?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`${className} ${
        inverted ? "text-white" : "text-slate-900 dark:text-white"
      }`}
    >
      <defs>
        {/* Top-left quadrant with bottom gap + upward interlocking hook */}
        <g id="fs-quadrant">
          <rect x="0" y="0" width="46" height="10" fill="currentColor" />
          <rect x="0" y="0" width="10" height="46" fill="currentColor" />
          <rect x="36" y="0" width="10" height="46" fill="currentColor" />
          <rect x="0" y="36" width="15" height="10" fill="currentColor" />
          <rect x="35" y="36" width="11" height="10" fill="currentColor" />
          <rect x="20" y="20" width="10" height="30" fill="currentColor" />
          <rect x="20" y="20" width="12" height="10" fill="currentColor" />
        </g>
      </defs>
      <use href="#fs-quadrant" />
      <use href="#fs-quadrant" transform="rotate(90 50 50)" />
      <use href="#fs-quadrant" transform="rotate(180 50 50)" />
      <use href="#fs-quadrant" transform="rotate(270 50 50)" />
    </svg>
  );
}

export function Logo({ className = "", inverted = false }: LogoProps) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <LogoMark className="h-8 w-8 shrink-0" inverted={inverted} />
      <span
        className={`font-heading text-lg font-extrabold tracking-tight ${
          inverted ? "text-white" : "text-slate-900 dark:text-white"
        }`}
      >
        FOUR SILICON
      </span>
    </span>
  );
}
