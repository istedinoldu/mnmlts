"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function useMiniMeltsAnimations(
  containerRef: React.RefObject<HTMLElement | null>
) {
  useEffect(() => {
    const root = containerRef.current;
    if (!root) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const ctx = gsap.context(() => {
      const beads = gsap.utils.toArray<HTMLElement>(
        '[data-gsap="bead"]'
      );
      const wrappers = gsap.utils.toArray<HTMLElement>(
        '[data-gsap="bead-wrapper"]'
      );

      // İç boncuklar: sürekli süzülme hareketi
      beads.forEach((bead, index) => {
        gsap.to(bead, {
          y: index % 2 === 0 ? -14 : 14,
          x: index % 3 === 0 ? 10 : -10,
          scale: index % 2 === 0 ? 1.08 : 0.94,
          duration: 2.4 + (index % 4) * 0.4,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          delay: index * 0.2,
        });
      });

      // Dış wrapper'lar: sayfa kaydırıldıkça paralaks hareket
      wrappers.forEach((wrapper, index) => {
        gsap.to(wrapper, {
          y: index % 2 === 0 ? -70 : 70,
          ease: "none",
          scrollTrigger: {
            trigger: root,
            start: "top top",
            end: "bottom top",
            scrub: 1.2,
          },
        });
      });
    }, root);

    const timer = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 150);

    return () => {
      window.clearTimeout(timer);
      ctx.revert();
    };
  }, [containerRef]);
}