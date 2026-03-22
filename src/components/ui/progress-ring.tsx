"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";

interface ProgressRingProps {
  percent: number;
  size?: number;
  strokeWidth?: number;
  color?: string;
  children?: React.ReactNode;
}

export function ProgressRing({
  percent,
  size = 60,
  strokeWidth = 4,
  color = "var(--color-accent-gold)",
  children,
}: ProgressRingProps) {
  const circleRef = useRef<SVGCircleElement>(null!);
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;

  useEffect(() => {
    const offset = circumference - (percent / 100) * circumference;
    gsap.to(circleRef.current, {
      strokeDashoffset: offset,
      duration: 1.2,
      ease: "power2.out",
    });
  }, [percent, circumference]);

  return (
    <div className="relative inline-flex items-center justify-center">
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="rgba(167, 139, 250, 0.15)"
          strokeWidth={strokeWidth}
        />
        <circle
          ref={circleRef}
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={circumference}
        />
      </svg>
      {children && (
        <div className="absolute inset-0 flex items-center justify-center">
          {children}
        </div>
      )}
    </div>
  );
}
