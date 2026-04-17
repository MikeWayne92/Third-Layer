"use client";

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  ReactNode,
} from "react";

interface MousePosition {
  x: number;
  y: number;
}

interface MouseContextType {
  mousePosition: MousePosition;
}

const MouseContext = createContext<MouseContextType | undefined>(undefined);

export function MousePositionProvider({ children }: { children: ReactNode }) {
  const [mousePosition, setMousePosition] = useState<MousePosition>({
    x: 0,
    y: 0,
  });

  const handleMouseMove = useCallback((e: MouseEvent) => {
    setMousePosition({
      x: e.clientX,
      y: e.clientY,
    });
  }, []);

  useEffect(() => {
    // Throttle mouse move events using requestAnimationFrame
    let rafId: number;
    let lastX = 0;
    let lastY = 0;

    const throttledMouseMove = (e: MouseEvent) => {
      // Only update if movement is significant (avoid excessive updates)
      const deltaX = Math.abs(e.clientX - lastX);
      const deltaY = Math.abs(e.clientY - lastY);

      if (deltaX > 2 || deltaY > 2) {
        lastX = e.clientX;
        lastY = e.clientY;

        if (rafId) {
          cancelAnimationFrame(rafId);
        }

        rafId = requestAnimationFrame(() => {
          handleMouseMove(e);
        });
      }
    };

    document.addEventListener("mousemove", throttledMouseMove);

    return () => {
      document.removeEventListener("mousemove", throttledMouseMove);
      if (rafId) {
        cancelAnimationFrame(rafId);
      }
    };
  }, [handleMouseMove]);

  return (
    <MouseContext.Provider value={{ mousePosition }}>
      {children}
    </MouseContext.Provider>
  );
}

export function useMousePosition(): MousePosition {
  const context = useContext(MouseContext);
  if (context === undefined) {
    throw new Error(
      "useMousePosition must be used within a MousePositionProvider"
    );
  }
  return context.mousePosition;
}
