"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Image from "next/image";
import { ChevronsLeftRight } from "lucide-react";

interface BeforeAfterProps {
  beforeImage: string;
  afterImage: string;
}

export default function BeforeAfter({ beforeImage, afterImage }: BeforeAfterProps) {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const [containerWidth, setContainerWidth] = useState(0);

  const containerRef = useRef<HTMLDivElement>(null);
  const dragRectRef = useRef<{ left: number; width: number } | null>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        setContainerWidth(entry.contentRect.width);
      }
    });

    resizeObserver.observe(containerRef.current);
    return () => resizeObserver.disconnect();
  }, []);

  const handleStart = () => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    dragRectRef.current = {
      left: rect.left,
      width: rect.width,
    };
    setIsDragging(true);
  };

  const handleMove = useCallback((clientX: number) => {
    if (!isDragging || !dragRectRef.current) return;
    const { left, width } = dragRectRef.current;
    const x = clientX - left;
    const position = Math.max(0, Math.min(100, (x / width) * 100));
    setSliderPosition(position);
  }, [isDragging]);

  const handleEnd = useCallback(() => {
    setIsDragging(false);
    dragRectRef.current = null;
  }, []);

  const onMouseDown = (e: React.MouseEvent) => {
    handleStart();
    e.preventDefault();
  };

  const onTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length > 0) {
      handleStart();
    }
  };

  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      handleMove(e.clientX);
    };

    const onTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        handleMove(e.touches[0].clientX);
      }
    };

    if (isDragging) {
      window.addEventListener("mousemove", onMouseMove);
      window.addEventListener("mouseup", handleEnd);
      window.addEventListener("touchmove", onTouchMove);
      window.addEventListener("touchend", handleEnd);
    }

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", handleEnd);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", handleEnd);
    };
  }, [isDragging, handleMove, handleEnd]);

  return (
    <div
      ref={containerRef}
      className="relative w-full h-[400px] sm:h-[500px] border border-sand-border select-none overflow-hidden cursor-ew-resize bg-charcoal-light"
      onMouseDown={onMouseDown}
      onTouchStart={onTouchStart}
    >
      {/* Before Image (Background) */}
      <div className="absolute inset-0 w-full h-full">
        <Image
          src={beforeImage}
          alt="Före städning"
          fill
          className="object-cover"
          draggable={false}
        />
        <div className="absolute top-4 left-4 glassmorphism-dark text-white text-[10px] uppercase tracking-widest px-3 py-1 font-semibold">
          Före
        </div>
      </div>

      {/* After Image (Foreground, clipped) */}
      <div
        className="absolute inset-y-0 left-0 h-full overflow-hidden z-10 pointer-events-none"
        style={{ width: `${sliderPosition}%` }}
      >
        <div
          style={{ width: containerWidth ? `${containerWidth}px` : "100%" }}
          className="relative h-full"
        >
          <Image
            src={afterImage}
            alt="Efter städning"
            fill
            className="object-cover"
            draggable={false}
          />
          <div className="absolute top-4 right-4 glassmorphism text-charcoal-dark text-[10px] uppercase tracking-widest px-3 py-1 font-semibold">
            Efter
          </div>
        </div>
      </div>

      {/* Splitter Line */}
      <div
        className="absolute inset-y-0 w-[2px] bg-white z-20 pointer-events-none"
        style={{ left: `${sliderPosition}%` }}
      />

      {/* Handle */}
      <div
        className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-white border border-sand-border shadow-xl z-30 flex items-center justify-center cursor-ew-resize transition-transform duration-200 hover:scale-110 active:scale-95"
        style={{ left: `${sliderPosition}%` }}
      >
        <ChevronsLeftRight className="w-4 h-4 text-charcoal-dark" />
      </div>
    </div>
  );
}
