"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";

interface AnimatedNumberProps {
  value: number;
  duration?: number;
  className?: string;
}

export function AnimatedNumber({
  value,
  duration = 1.5,
  className = "",
}: AnimatedNumberProps) {
  const ref = useRef<HTMLSpanElement>(null!);
  const prevValue = useRef(0);

  useEffect(() => {
    const obj = { val: prevValue.current };
    gsap.to(obj, {
      val: value,
      duration,
      ease: "power1.out",
      onUpdate: () => {
        if (ref.current) {
          ref.current.textContent = Math.round(obj.val).toString();
        }
      },
    });
    prevValue.current = value;
  }, [value, duration]);

  return (
    <span ref={ref} className={className}>
      0
    </span>
  );
}
