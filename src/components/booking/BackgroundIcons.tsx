"use client";

import React from "react";

interface BackgroundIconProps {
  type: "sun" | "cloud" | "star" | "moon" | "rainbow" | "sunset";
  className?: string;
}

export function BackgroundIcon({ type, className = "" }: BackgroundIconProps) {
  const icons = {
    sun: (
      <svg viewBox="0 0 100 100" className={className} fill="currentColor">
        <circle cx="50" cy="50" r="25" opacity="0.3" />
        <line x1="50" y1="10" x2="50" y2="20" stroke="currentColor" strokeWidth="3" opacity="0.3" />
        <line x1="50" y1="80" x2="50" y2="90" stroke="currentColor" strokeWidth="3" opacity="0.3" />
        <line x1="10" y1="50" x2="20" y2="50" stroke="currentColor" strokeWidth="3" opacity="0.3" />
        <line x1="80" y1="50" x2="90" y2="50" stroke="currentColor" strokeWidth="3" opacity="0.3" />
        <line x1="25" y1="25" x2="30" y2="30" stroke="currentColor" strokeWidth="3" opacity="0.3" />
        <line x1="70" y1="70" x2="75" y2="75" stroke="currentColor" strokeWidth="3" opacity="0.3" />
        <line x1="75" y1="25" x2="70" y2="30" stroke="currentColor" strokeWidth="3" opacity="0.3" />
        <line x1="30" y1="70" x2="25" y2="75" stroke="currentColor" strokeWidth="3" opacity="0.3" />
      </svg>
    ),
    cloud: (
      <svg viewBox="0 0 100 100" className={className} fill="currentColor">
        <path
          d="M25 50 Q20 40 25 35 Q30 25 40 30 Q45 20 55 25 Q65 20 70 30 Q80 25 85 35 Q90 40 85 50 Q90 60 85 65 Q80 75 70 70 Q65 80 55 75 Q45 80 40 70 Q30 75 25 65 Q20 60 25 50"
          opacity="0.2"
        />
        <circle cx="35" cy="45" r="12" opacity="0.15" />
        <circle cx="65" cy="45" r="15" opacity="0.15" />
      </svg>
    ),
    star: (
      <svg viewBox="0 0 100 100" className={className} fill="currentColor">
        <path
          d="M50 10 L55 35 L80 35 L60 50 L70 75 L50 60 L30 75 L40 50 L20 35 L45 35 Z"
          opacity="0.25"
        />
      </svg>
    ),
    moon: (
      <svg viewBox="0 0 100 100" className={className} fill="currentColor">
        <path
          d="M50 20 Q30 30 30 50 Q30 70 50 80 Q40 75 40 60 Q40 45 50 40 Q45 30 50 20"
          opacity="0.2"
        />
        <circle cx="45" cy="50" r="8" opacity="0.15" />
      </svg>
    ),
    rainbow: (
      <svg viewBox="0 0 100 100" className={className} fill="none" stroke="currentColor">
        <path
          d="M20 60 Q50 40 80 60"
          strokeWidth="4"
          opacity="0.2"
        />
        <path
          d="M20 65 Q50 45 80 65"
          strokeWidth="4"
          opacity="0.15"
        />
        <path
          d="M20 70 Q50 50 80 70"
          strokeWidth="4"
          opacity="0.1"
        />
      </svg>
    ),
    sunset: (
      <svg viewBox="0 0 100 100" className={className} fill="currentColor">
        <circle cx="50" cy="30" r="15" opacity="0.25" />
        <path
          d="M20 60 Q30 55 40 60 Q50 55 60 60 Q70 55 80 60"
          stroke="currentColor"
          strokeWidth="3"
          fill="none"
          opacity="0.2"
        />
        <line x1="20" y1="70" x2="80" y2="70" stroke="currentColor" strokeWidth="2" opacity="0.15" />
      </svg>
    ),
  };

  return icons[type] || null;
}

