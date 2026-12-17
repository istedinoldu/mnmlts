"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface BlobConfig {
  selector: string;
  yStart: number;
  yEnd: number;
  rotateStart: number;
  rotateEnd: number;
  duration?: number;
}

export function FloatingBlobs() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const blobs: BlobConfig[] = [
        {
          selector: ".blob-1",
          yStart: 0,
          yEnd: -40,
          rotateStart: 0,
          rotateEnd: 8,
        },
        {
          selector: ".blob-2",
          yStart: 0,
          yEnd: 60,
          rotateStart: 0,
          rotateEnd: -6,
        },
        {
          selector: ".blob-3",
          yStart: 0,
          yEnd: -30,
          rotateStart: 0,
          rotateEnd: 4,
        },
      ];

      blobs.forEach((blob) => {
        gsap.to(blob.selector, {
          y: blob.yEnd,
          rotation: blob.rotateEnd,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 1,
          },
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 -z-10 overflow-hidden pointer-events-none"
    >
      {/* Blob 1 */}
      <div
        className="blob-1 absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-gradient-primary blob-shape opacity-30 filter blur-[120px]"
      />
      {/* Blob 2 */}
      <div
        className="blob-2 absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] bg-gradient-secondary blob-shape-2 opacity-30 filter blur-[120px]"
      />
      {/* Blob 3 */}
      <div
        className="blob-3 absolute top-[40%] left-[50%] w-[400px] h-[400px] bg-gradient-tertiary blob-shape-3 opacity-20 filter blur-[100px]"
      />
    </div>
  );
}