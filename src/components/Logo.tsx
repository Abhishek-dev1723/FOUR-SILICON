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
  const strokeColor = inverted ? "#FFFFFF" : "#111214";

  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <defs>
        {/* Top-left quadrant with bottom gap + upward interlocking hook */}
        <g id="fs-quadrant">
          <rect x="0" y="0" width="46" height="10" fill={strokeColor} />
          <rect x="0" y="0" width="10" height="46" fill={strokeColor} />
          <rect x="36" y="0" width="10" height="46" fill={strokeColor} />
          <rect x="0" y="36" width="15" height="10" fill={strokeColor} />
          <rect x="35" y="36" width="11" height="10" fill={strokeColor} />
          <rect x="20" y="20" width="10" height="30" fill={strokeColor} />
          <rect x="20" y="20" width="12" height="10" fill={strokeColor} />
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
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <LogoMark className="h-7 w-7 shrink-0" inverted={inverted} />
      <span
        className={`text-sm font-bold tracking-[0.14em] uppercase ${
          inverted ? "text-white" : "text-zinc-950"
        }`}
      >
        FOUR SILICON
      </span>
    </span>
  );
}
