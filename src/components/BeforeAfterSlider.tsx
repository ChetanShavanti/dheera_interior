"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import Image from "next/image";
import { MoveHorizontal } from "lucide-react";

interface BeforeAfterSliderProps {
  beforeSrc: string;
  afterSrc: string;
  beforeAlt: string;
  afterAlt: string;
  width: number;
  height: number;
  priority?: boolean;
  compactCaption?: boolean;
}

const HINT_STORAGE_KEY = "dheera_drag_hint_seen";

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

export function BeforeAfterSlider({
  beforeSrc,
  afterSrc,
  beforeAlt,
  afterAlt,
  width,
  height,
  priority = false,
  compactCaption = false,
}: BeforeAfterSliderProps) {
  const [position, setPosition] = useState(52);
  const [showHint, setShowHint] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const draggingRef = useRef(false);
  const hintCancelledRef = useRef(false);
  const rafRef = useRef<number>(0);

  const cancelHint = useCallback(() => {
    hintCancelledRef.current = true;
    setShowHint(false);
    if (rafRef.current) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
    }
  }, []);

  // First-visit guided sweep animation on the hero transformation slider
  useEffect(() => {
    if (!priority) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reducedMotion) return;

    try {
      if (window.sessionStorage.getItem(HINT_STORAGE_KEY) === "1") {
        return;
      }
      window.sessionStorage.setItem(HINT_STORAGE_KEY, "1");
    } catch {
      return;
    }

    const startDelay = window.setTimeout(() => {
      if (hintCancelledRef.current) return;
      setShowHint(true);

      // Keyframes: start 52% -> reveal After (20%) -> reveal Before (80%) -> settle 50%
      const waypoints = [
        { at: 0.0, value: 52 },
        { at: 0.34, value: 20 },
        { at: 0.72, value: 80 },
        { at: 1.0, value: 50 },
      ];
      const duration = 2400;
      const startTime = performance.now();

      const step = (now: number) => {
        if (hintCancelledRef.current) return;
        const elapsed = now - startTime;
        const progress = Math.min(1, elapsed / duration);

        // Locate segment
        let segStart = waypoints[0];
        let segEnd = waypoints[waypoints.length - 1];
        for (let i = 0; i < waypoints.length - 1; i++) {
          if (progress >= waypoints[i].at && progress <= waypoints[i + 1].at) {
            segStart = waypoints[i];
            segEnd = waypoints[i + 1];
            break;
          }
        }

        const segProgress =
          segEnd.at === segStart.at
            ? 1
            : (progress - segStart.at) / (segEnd.at - segStart.at);
        const eased = easeInOutCubic(segProgress);
        const nextVal = segStart.value + (segEnd.value - segStart.value) * eased;
        setPosition(Math.round(nextVal * 10) / 10);

        if (progress < 1) {
          rafRef.current = window.requestAnimationFrame(step);
        } else {
          // Keep hint visible briefly after settling, then fade out
          window.setTimeout(() => {
            if (!hintCancelledRef.current) setShowHint(false);
          }, 900);
        }
      };

      rafRef.current = window.requestAnimationFrame(step);
    }, 1050);

    return () => {
      window.clearTimeout(startDelay);
      if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
    };
  }, [priority]);

  const updateFromClientX = useCallback((clientX: number) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.min(100, Math.max(0, Math.round(pct * 10) / 10)));
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    cancelHint();
    draggingRef.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = () => {
    draggingRef.current = false;
  };

  return (
    <div className="space-y-4">
      <div
        ref={containerRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        data-cursor="Drag"
        className="relative aspect-[16/9] w-full cursor-ew-resize select-none overflow-hidden rounded-lg border border-[var(--color-border)] bg-[var(--color-surface-muted)] touch-pan-y"
      >
        {/* Base Layer: After (Finished Space) */}
        <Image
          src={afterSrc}
          alt={afterAlt}
          width={width}
          height={height}
          priority={priority}
          loading={priority ? "eager" : "lazy"}
          sizes="(max-width: 1024px) 100vw, 1152px"
          className="h-full w-full object-cover"
          draggable={false}
        />

        {/* Overlay Layer: Before (Bare-shell) clipped via clip-path for smooth 120fps drag */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <Image
            src={beforeSrc}
            alt={beforeAlt}
            width={width}
            height={height}
            priority={priority}
            loading={priority ? "eager" : "lazy"}
            sizes="(max-width: 1024px) 100vw, 1152px"
            className="h-full w-full object-cover"
            draggable={false}
          />
        </div>

        {/* Labels */}
        <span className="pointer-events-none absolute left-3 top-3 rounded bg-[var(--color-text)]/80 px-2.5 py-1 text-[11px] font-medium uppercase tracking-wider text-[var(--color-bg)] backdrop-blur-xs sm:left-4 sm:top-4">
          Bare Shell
        </span>
        <span className="pointer-events-none absolute right-3 top-3 rounded bg-[var(--color-sage)]/90 px-2.5 py-1 text-[11px] font-medium uppercase tracking-wider text-[var(--color-bg)] backdrop-blur-xs sm:right-4 sm:top-4">
          Dheera Concept
        </span>

        {/* Divider Line & Handle */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 w-0.5 bg-[var(--color-bg)] shadow-[0_0_8px_rgba(31,30,28,0.4)]"
          style={{ left: `${position}%` }}
        >
          {/* Pulse halo during first-visit guide */}
          {showHint && (
            <span className="absolute left-1/2 top-1/2 h-14 w-14 -translate-x-1/2 -translate-y-1/2 animate-ping rounded-full bg-[var(--color-accent)]/45" />
          )}

          <div
            className={`absolute left-1/2 top-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[var(--color-bg)] text-[var(--color-bg)] shadow-lg transition-colors duration-300 ${
              showHint ? "bg-[var(--color-accent)]" : "bg-[var(--color-sage)]"
            }`}
          >
            <MoveHorizontal className="h-4 w-4" />
          </div>

          {/* Floating drag guide badge */}
          <div
            className={`absolute left-1/2 top-[calc(50%+34px)] -translate-x-1/2 whitespace-nowrap rounded-full bg-[var(--color-text)]/90 px-3 py-1 text-[11px] font-semibold tracking-wide text-[var(--color-bg)] shadow-md backdrop-blur-xs transition-opacity duration-300 ${
              showHint ? "opacity-100" : "opacity-0"
            }`}
          >
            ← Drag to compare →
          </div>
        </div>
      </div>

      {/* Accessible Keyboard Slider Control */}
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <label
          htmlFor={priority ? "hero-before-after-range" : "before-after-range"}
          className="text-xs font-medium text-[var(--color-text-muted)]"
        >
          {compactCaption
            ? "Drag to transform bare shell → finished home"
            : "Drag the image or use the slider to compare possession-day shell vs. finished concept"}
        </label>
        <div className="flex items-center gap-3 sm:w-56">
          <span className="text-[11px] uppercase tracking-wider text-[var(--color-text-subtle)]">
            Before
          </span>
          <input
            id={priority ? "hero-before-after-range" : "before-after-range"}
            type="range"
            min={0}
            max={100}
            value={Math.round(position)}
            onChange={(e) => {
              cancelHint();
              setPosition(Number(e.target.value));
            }}
            aria-label="Compare bare shell and Dheera concept"
            className="dheera-slider"
          />
          <span className="text-[11px] uppercase tracking-wider text-[var(--color-text-subtle)]">
            After
          </span>
        </div>
      </div>
    </div>
  );
}
