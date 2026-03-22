"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";

export function useGsap() {
  const scope = useRef<HTMLDivElement>(null!);

  useEffect(() => {
    return () => {
      if (scope.current) {
        gsap.killTweensOf(scope.current.querySelectorAll("*"));
      }
    };
  }, []);

  return { scope, gsap };
}
