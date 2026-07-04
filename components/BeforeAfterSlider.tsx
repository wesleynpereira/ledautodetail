"use client";

import { useRef, useState } from "react";
import { ImagePlaceholder } from "@/components/ImagePlaceholder";

export function BeforeAfterSlider({
  before,
  after,
  caption,
  isPlaceholder,
}: {
  before: string;
  after: string;
  caption: string;
  isPlaceholder?: boolean;
}) {
  const [position, setPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  function updateFromClientX(clientX: number) {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.min(100, Math.max(0, pct)));
  }

  if (isPlaceholder) {
    return (
      <div className="flex flex-col gap-2">
        <ImagePlaceholder label={`before/after photo — ${caption}`} className="aspect-[16/10]" />
        <p className="text-center text-sm text-steel">{caption}</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-2">
      <div
        ref={containerRef}
        className="relative aspect-[16/10] w-full select-none overflow-hidden rounded-lg border border-white/10"
        onMouseDown={() => (dragging.current = true)}
        onMouseUp={() => (dragging.current = false)}
        onMouseLeave={() => (dragging.current = false)}
        onMouseMove={(e) => dragging.current && updateFromClientX(e.clientX)}
        onTouchStart={() => (dragging.current = true)}
        onTouchEnd={() => (dragging.current = false)}
        onTouchMove={(e) => updateFromClientX(e.touches[0].clientX)}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={after} alt={`${caption} — after`} className="absolute inset-0 h-full w-full object-cover" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={before}
          alt={`${caption} — before`}
          className="absolute inset-0 h-full w-full object-cover"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        />
        <div
          className="absolute inset-y-0 w-0.5 cursor-ew-resize bg-cyan shadow-glow"
          style={{ left: `${position}%` }}
        >
          <span className="absolute top-1/2 left-1/2 flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-cyan text-midnight">
            ↔
          </span>
        </div>
        <span className="absolute left-2 top-2 rounded bg-midnight/80 px-2 py-1 text-xs font-semibold uppercase text-cyan">
          Before
        </span>
        <span className="absolute right-2 top-2 rounded bg-midnight/80 px-2 py-1 text-xs font-semibold uppercase text-cyan">
          After
        </span>
      </div>
      <p className="text-center text-sm text-steel">{caption}</p>
    </div>
  );
}
