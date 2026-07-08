"use client";

import { type CSSProperties, type ReactNode, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

export function Reveal({
  children,
  className,
  delay = 0,
  image = false,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  image?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(element);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.1 },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={cn("reveal", image && "image-reveal", visible && "is-visible", className)}
      style={{ "--reveal-delay": `${delay}ms` } as CSSProperties}
    >
      {children}
    </div>
  );
}

export function MaterialTicker() {
  return (
    <div className="overflow-hidden border-y border-mist bg-[#f4f1ec] py-5" aria-hidden="true">
      <div className="page-container flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-[10px] tracking-[0.3em] text-muted sm:justify-between">
        <span>142 / 186 / 180 GSM</span>
        <span className="hidden sm:inline">/</span>
        <span>Premium Cotton</span>
        <span className="hidden sm:inline">/</span>
        <span>Internal Branding Only</span>
        <span className="hidden sm:inline">/</span>
        <span>No Visible Logo</span>
      </div>
    </div>
  );
}
