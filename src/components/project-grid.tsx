"use client";

import { useEffect, useRef, type ReactNode } from "react";

export function ProjectGrid({ children }: { children: ReactNode }) {
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid || !window.ResizeObserver) return;

    // Keep source order while letting the next card use the shorter column.
    const observer = new ResizeObserver((entries) => {
      for (const { target, borderBoxSize } of entries) {
        const height = Math.ceil(borderBoxSize[0].blockSize);
        (target as HTMLElement).style.gridRowEnd = `span ${height}`;
      }
      grid.style.gridAutoRows = "1px";
    });

    for (const card of Array.from(grid.children)) {
      observer.observe(card, { box: "border-box" });
    }
    return () => observer.disconnect();
  }, [children]);

  return (
    <div
      ref={gridRef}
      className="mx-auto grid max-w-[800px] grid-cols-1 items-start gap-x-3 sm:grid-cols-2 print:block print:max-w-none print:space-y-2"
    >
      {children}
    </div>
  );
}
