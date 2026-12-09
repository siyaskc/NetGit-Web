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
  const violetNodeId = `ng-violet-${uid}`;
  const softNodeId = `ng-soft-${uid}`;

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
        <linearGradient
          id={beamId}
          x1="10"
          y1="33"
          x2="34"
          y2="11"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#7C3AED" />
          <stop offset="50%" stopColor="#9333EA" />
          <stop offset="100%" stopColor="#C084FC" />
        </linearGradient>

        <radialGradient id={violetNodeId} cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#D8B4FE" />
          <stop offset="50%" stopColor="#8B5CF6" />
          <stop offset="100%" stopColor="#6D28D9" />
        </radialGradient>

        <radialGradient id={softNodeId} cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="65%" stopColor="#E9D5FF" />
          <stop offset="100%" stopColor="#A855F7" />
        </radialGradient>
      </defs>

      <circle
        cx="22"
        cy="22"
        r="19"
        stroke="#A855F7"
        strokeOpacity="0.24"
        strokeWidth="1"
        strokeDasharray="3 3"
      />

      <line
        x1="11"
        y1="31"
        x2="23"
        y2="10.5"
        stroke={`url(#${beamId})`}
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <line
        x1="23"
        y1="10.5"
        x2="34"
        y2="28.5"
        stroke={`url(#${beamId})`}
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <line
        x1="11"
        y1="31"
        x2="34"
        y2="28.5"
        stroke={`url(#${beamId})`}
        strokeWidth="2.3"
        strokeLinecap="round"
        strokeOpacity="0.88"
      />

      {animated && (
        <circle r="1.8" fill="#C084FC">
          <animateMotion
            dur="2.8s"
            repeatCount="indefinite"
            path="M11,31 L23,10.5 L34,28.5 Z"
          />
        </circle>
      )}

      <circle
        cx="23"
        cy="10.5"
        r="5.2"
        fill={`url(#${violetNodeId})`}
        stroke="#FFFFFF"
        strokeWidth="1.5"
      />
      <circle cx="23" cy="10.5" r="1.8" fill="#FFFFFF" />

      <circle
        cx="11"
        cy="31"
        r="4.8"
        fill={`url(#${softNodeId})`}
        stroke="#9333EA"
        strokeWidth="1.5"
      />
      <circle cx="11" cy="31" r="1.6" fill="#7C3AED" />

      <circle
        cx="34"
        cy="28.5"
        r="5"
        fill={`url(#${violetNodeId})`}
        stroke="#E9D5FF"
        strokeWidth="1.5"
      />
      <circle cx="34" cy="28.5" r="1.7" fill="#C084FC" />
    </svg>
  );
}
