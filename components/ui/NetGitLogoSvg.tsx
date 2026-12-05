"use client";

import { useId } from "react";

interface NetGitLogoSvgProps {
  className?: string;
  size?: number;
  animated?: boolean;
}

export function NetGitLogoSvg({
  className = "",
  size = 34,
  animated = true,
}: NetGitLogoSvgProps) {
  const uid = useId().replace(/:/g, "");
  const beamId = `ng-beam-${uid}`;
  const blueNodeId = `ng-blue-${uid}`;
  const whiteNodeId = `ng-white-${uid}`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 44 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={beamId} x1="10" y1="33" x2="34" y2="11" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1D4ED8" />
          <stop offset="50%" stopColor="#2563EB" />
          <stop offset="100%" stopColor="#38BDF8" />
        </linearGradient>

        <radialGradient id={blueNodeId} cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#93C5FD" />
          <stop offset="50%" stopColor="#2563EB" />
          <stop offset="100%" stopColor="#1E3A8A" />
        </radialGradient>

        <radialGradient id={whiteNodeId} cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="65%" stopColor="#E0F2FE" />
          <stop offset="100%" stopColor="#38BDF8" />
        </radialGradient>
      </defs>

      <circle
        cx="22"
        cy="22"
        r="19"
        stroke="#2563EB"
        strokeOpacity="0.16"
        strokeWidth="1"
        strokeDasharray="3 3"
      />

      <line
        x1="11"
        y1="31"
        x2="23"
        y2="10.5"
        stroke={`url(#${beamId})`}
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <line
        x1="23"
        y1="10.5"
        x2="34"
        y2="28.5"
        stroke={`url(#${beamId})`}
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <line
        x1="11"
        y1="31"
        x2="34"
        y2="28.5"
        stroke={`url(#${beamId})`}
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeOpacity="0.85"
      />

      {animated && (
        <circle r="1.8" fill="#38BDF8">
          <animateMotion
            dur="2.8s"
            repeatCount="indefinite"
            path="M11,31 L23,10.5 L34,28.5 Z"
          />
        </circle>
      )}

      <circle cx="23" cy="10.5" r="5.2" fill={`url(#${blueNodeId})`} stroke="#FFFFFF" strokeWidth="1.5" />
      <circle cx="23" cy="10.5" r="1.8" fill="#FFFFFF" />

      <circle cx="11" cy="31" r="4.8" fill={`url(#${whiteNodeId})`} stroke="#2563EB" strokeWidth="1.5" />
      <circle cx="11" cy="31" r="1.6" fill="#2563EB" />

      <circle cx="34" cy="28.5" r="5" fill={`url(#${blueNodeId})`} stroke="#E0F2FE" strokeWidth="1.5" />
      <circle cx="34" cy="28.5" r="1.7" fill="#38BDF8" />
    </svg>
  );
}
