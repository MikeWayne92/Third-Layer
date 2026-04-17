"use client";

import React, { useEffect, useState } from "react";

interface GlassOverlayProps {
  mouseX: number;
  mouseY: number;
  intensity?: number;
  children?: React.ReactNode;
  className?: string;
}

export function GlassOverlay({
  mouseX,
  mouseY,
  intensity = 0.06,
  children,
  className = "",
}: GlassOverlayProps) {
  const [windowDimensions, setWindowDimensions] = useState({
    width: 1,
    height: 1,
  });

  useEffect(() => {
    setWindowDimensions({
      width: window.innerWidth,
      height: window.innerHeight,
    });

    const handleResize = () => {
      setWindowDimensions({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const xPercent = (mouseX / windowDimensions.width) * 100;
  const yPercent = (mouseY / windowDimensions.height) * 100;

  return (
    <div
      className={`glass-overlay relative ${className}`}
      style={{
        background: `radial-gradient(
          circle at ${xPercent}% ${yPercent}%,
          rgba(255, 255, 255, ${intensity}),
          transparent 40%
        )`,
        transition: "background 0.3s ease-out",
      }}
    >
      {children}
    </div>
  );
}
