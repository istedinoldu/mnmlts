"use client";

import { useRef } from "react";
import Lottie from "lottie-react";

interface LottieAnimationProps {
  animationData: any;
  className?: string;
  loop?: boolean;
  autoplay?: boolean;
  style?: React.CSSProperties;
}

export function LottieAnimation({
  animationData,
  className,
  loop = true,
  autoplay = true,
  style,
}: LottieAnimationProps) {
  const animRef = useRef<any>(null);

  return (
    <Lottie
      ref={animRef}
      animationData={animationData}
      loop={loop}
      autoplay={autoplay}
      style={{ width: "100%", height: "100%", ...style }}
      className={className}
    />
  );
}