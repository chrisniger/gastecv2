"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function useScrollAnimation<T extends HTMLElement>(
  animation: "fade-up" | "fade-left" | "fade-right" | "scale" | "rotate",
  options?: { delay?: number; duration?: number; start?: string }
) {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const defaults = {
      duration: options?.duration ?? 1,
      delay: options?.delay ?? 0,
      ease: "power3.out",
    };

    const animations: Record<string, gsap.TweenVars> = {
      "fade-up": { y: 60, opacity: 0 },
      "fade-left": { x: -60, opacity: 0 },
      "fade-right": { x: 60, opacity: 0 },
      scale: { scale: 0.9, opacity: 0 },
      rotate: { rotation: 5, opacity: 0, y: 40 },
    };

    gsap.set(el, animations[animation]);

    gsap.to(el, {
      ...defaults,
      y: 0,
      x: 0,
      opacity: 1,
      scale: 1,
      rotation: 0,
      scrollTrigger: {
        trigger: el,
        start: options?.start ?? "top 85%",
        toggleActions: "play none none none",
      },
    });

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, [animation, options?.delay, options?.duration, options?.start]);

  return ref;
}
