"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Box,
  ChevronLeft,
  ChevronRight,
  Compass,
  Maximize2,
  MoveHorizontal,
  Pause,
  Play,
  Sparkles,
} from "lucide-react";
import { LazyWalkthrough3D } from "@/components/WalkthroughLoader";

type TourMode = "homestyler" | "dollhouse";

interface Hotspot {
  id: string;
  targetRoomId: string;
  label: string;
  xPercent: number; // Position across stitched room canvas (0-100%)
  yPercent: number;
}

interface TourRoom {
  id: string;
  label: string;
  title: string;
  priceTag: string;
  sizeTag: string;
  primarySrc: string;
  beforeSrc?: string;
  // Stitched neighboring images blended seamlessly left/right like a continuous room pan
  leftNeighborSrc: string;
  rightNeighborSrc: string;
  mapX: number;
  mapY: number;
  hotspots: Hotspot[];
}

const TOUR_ROOMS: TourRoom[] = [
  {
    id: "living",
    label: "Living Room",
    title: "Alabaster & Fluted Teak Living",
    priceTag: "From ₹1.4 L",
    sizeTag: "320 sq. ft.",
    primarySrc: "/images/after-space.jpg",
    beforeSrc: "/images/before-space.jpg",
    leftNeighborSrc: "/images/concept-living.jpg",
    rightNeighborSrc: "/images/after-balcony.jpg",
    mapX: 48,
    mapY: 102,
    hotspots: [
      { id: "l-to-d", targetRoomId: "dining", label: "Dining & Foyer", xPercent: 78, yPercent: 62 },
      { id: "l-to-b", targetRoomId: "balcony", label: "Step to Balcony", xPercent: 22, yPercent: 66 },
      { id: "l-to-m", targetRoomId: "master", label: "Master Bedroom", xPercent: 50, yPercent: 58 },
    ],
  },
  {
    id: "dining",
    label: "Dining & Foyer",
    title: "Oak Dining & Slatted Foyer",
    priceTag: "From ₹55,000",
    sizeTag: "160 sq. ft.",
    primarySrc: "/images/after-dining.jpg",
    beforeSrc: "/images/before-dining.jpg",
    leftNeighborSrc: "/images/concept-2bhk.jpg",
    rightNeighborSrc: "/images/concept-kitchen.jpg",
    mapX: 112,
    mapY: 102,
    hotspots: [
      { id: "d-to-k", targetRoomId: "kitchen", label: "Modular Kitchen", xPercent: 78, yPercent: 60 },
      { id: "d-to-l", targetRoomId: "living", label: "Living Room", xPercent: 20, yPercent: 62 },
      { id: "d-to-kid", targetRoomId: "kids", label: "Kids / Study Room", xPercent: 50, yPercent: 54 },
    ],
  },
  {
    id: "kitchen",
    label: "Modular Kitchen",
    title: "Sage & Fluted Oak L-Kitchen",
    priceTag: "From ₹1.6 L",
    sizeTag: "110 sq. ft.",
    primarySrc: "/images/concept-kitchen.jpg",
    beforeSrc: "/images/before-kitchen.jpg",
    leftNeighborSrc: "/images/after-dining.jpg",
    rightNeighborSrc: "/images/concept-2bhk.jpg",
    mapX: 150,
    mapY: 102,
    hotspots: [
      { id: "k-to-d", targetRoomId: "dining", label: "Dining Area", xPercent: 22, yPercent: 62 },
      { id: "k-to-kid", targetRoomId: "kids", label: "Kids / Study Room", xPercent: 68, yPercent: 54 },
    ],
  },
  {
    id: "master",
    label: "Master Bed",
    title: "Quiet Linen Master Suite",
    priceTag: "From ₹1.8 L",
    sizeTag: "180 sq. ft.",
    primarySrc: "/images/concept-bedroom.jpg",
    beforeSrc: "/images/before-bedroom.jpg",
    leftNeighborSrc: "/images/service-wardrobe.jpg",
    rightNeighborSrc: "/images/after-bathroom.jpg",
    mapX: 46,
    mapY: 38,
    hotspots: [
      { id: "m-to-w", targetRoomId: "wardrobe", label: "Wardrobe Alcove", xPercent: 22, yPercent: 58 },
      { id: "m-to-bath", targetRoomId: "bathroom", label: "Bath Vanity", xPercent: 78, yPercent: 60 },
      { id: "m-to-l", targetRoomId: "living", label: "Back to Living", xPercent: 50, yPercent: 70 },
    ],
  },
  {
    id: "wardrobe",
    label: "Wardrobe",
    title: "Taupe Matte Wardrobe & Dresser",
    priceTag: "From ₹85,000",
    sizeTag: "Full Height",
    primarySrc: "/images/service-wardrobe.jpg",
    leftNeighborSrc: "/images/concept-bedroom.jpg",
    rightNeighborSrc: "/images/after-bathroom.jpg",
    mapX: 20,
    mapY: 38,
    hotspots: [
      { id: "w-to-m", targetRoomId: "master", label: "Master Bedroom", xPercent: 30, yPercent: 62 },
      { id: "w-to-bath", targetRoomId: "bathroom", label: "Bath Vanity", xPercent: 76, yPercent: 60 },
    ],
  },
  {
    id: "kids",
    label: "Kids Room",
    title: "Smart Study & Kids Bedroom",
    priceTag: "From ₹80,000",
    sizeTag: "145 sq. ft.",
    primarySrc: "/images/after-study.jpg",
    beforeSrc: "/images/before-study.jpg",
    leftNeighborSrc: "/images/concept-2bhk.jpg",
    rightNeighborSrc: "/images/service-wardrobe.jpg",
    mapX: 134,
    mapY: 38,
    hotspots: [
      { id: "kid-to-d", targetRoomId: "dining", label: "Dining & Kitchen", xPercent: 24, yPercent: 66 },
      { id: "kid-to-m", targetRoomId: "master", label: "Master Bed", xPercent: 76, yPercent: 60 },
    ],
  },
  {
    id: "balcony",
    label: "Balcony",
    title: "Interlocking Teak Morning Deck",
    priceTag: "From ₹35,000",
    sizeTag: "65 sq. ft.",
    primarySrc: "/images/after-balcony.jpg",
    beforeSrc: "/images/before-balcony.jpg",
    leftNeighborSrc: "/images/hero.jpg",
    rightNeighborSrc: "/images/after-space.jpg",
    mapX: 74,
    mapY: 146,
    hotspots: [
      { id: "b-to-l", targetRoomId: "living", label: "Enter Living Room", xPercent: 52, yPercent: 62 },
    ],
  },
  {
    id: "bathroom",
    label: "Bath Vanity",
    title: "Fluted Oak BWP Wash Area",
    priceTag: "From ₹25,000",
    sizeTag: "42 sq. ft.",
    primarySrc: "/images/after-bathroom.jpg",
    beforeSrc: "/images/before-bathroom.jpg",
    leftNeighborSrc: "/images/service-wardrobe.jpg",
    rightNeighborSrc: "/images/concept-bedroom.jpg",
    mapX: 74,
    mapY: 20,
    hotspots: [
      { id: "ba-to-m", targetRoomId: "master", label: "Master Bedroom", xPercent: 50, yPercent: 68 },
    ],
  },
];

function loadHtmlImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new window.Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

/**
 * Stitches three real room photos (left neighbor | main hero room | right neighbor)
 * onto an offscreen wide panorama canvas with soft feathered overlap seams so
 * panning left/right feels like one continuous Homestyler 360° apartment sweep!
 */
async function buildStitchedPanorama(
  canvas: HTMLCanvasElement,
  leftSrc: string,
  centerSrc: string,
  rightSrc: string
) {
  const [leftImg, centerImg, rightImg] = await Promise.all([
    loadHtmlImage(leftSrc),
    loadHtmlImage(centerSrc),
    loadHtmlImage(rightSrc),
  ]);

  const panelW = 1024;
  const height = 768;
  const overlap = 180;
  const totalW = panelW * 3 - overlap * 2;

  canvas.width = totalW;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  ctx.fillStyle = "#efeae2";
  ctx.fillRect(0, 0, totalW, height);

  const drawCover = (img: HTMLImageElement, dx: number, dw: number, dh: number) => {
    const ir = img.width / img.height;
    const dr = dw / dh;
    let sx = 0, sy = 0, sw = img.width, sh = img.height;
    if (ir > dr) {
      sw = img.height * dr;
      sx = (img.width - sw) / 2;
    } else {
      sh = img.width / dr;
      sy = (img.height - sh) / 2;
    }
    ctx.drawImage(img, sx, sy, sw, sh, dx, 0, dw, dh);
  };

  // Draw left & right adjacent rooms first
  drawCover(leftImg, 0, panelW, height);
  drawCover(rightImg, totalW - panelW, panelW, height);

  // Softly darken edges of neighbors slightly for depth focus on main room
  const leftShade = ctx.createLinearGradient(0, 0, panelW - overlap, 0);
  leftShade.addColorStop(0, "rgba(25,22,19,0.22)");
  leftShade.addColorStop(1, "rgba(25,22,19,0.02)");
  ctx.fillStyle = leftShade;
  ctx.fillRect(0, 0, panelW, height);

  const rightShade = ctx.createLinearGradient(totalW - panelW, 0, totalW, 0);
  rightShade.addColorStop(0, "rgba(25,22,19,0.02)");
  rightShade.addColorStop(1, "rgba(25,22,19,0.22)");
  ctx.fillStyle = rightShade;
  ctx.fillRect(totalW - panelW, 0, panelW, height);

  // Prepare feathered center image on temp canvas for seamless architectural blend
  const temp = document.createElement("canvas");
  temp.width = panelW;
  temp.height = height;
  const tctx = temp.getContext("2d");
  if (!tctx) return;

  const ir = centerImg.width / centerImg.height;
  const dr = panelW / height;
  let sx = 0, sy = 0, sw = centerImg.width, sh = centerImg.height;
  if (ir > dr) {
    sw = centerImg.height * dr;
    sx = (centerImg.width - sw) / 2;
  } else {
    sh = centerImg.width / dr;
    sy = (centerImg.height - sh) / 2;
  }
  tctx.drawImage(centerImg, sx, sy, sw, sh, 0, 0, panelW, height);

  tctx.globalCompositeOperation = "destination-in";
  const mask = tctx.createLinearGradient(0, 0, panelW, 0);
  const featherRatio = overlap / panelW;
  mask.addColorStop(0, "rgba(0,0,0,0)");
  mask.addColorStop(featherRatio, "rgba(0,0,0,1)");
  mask.addColorStop(1 - featherRatio, "rgba(0,0,0,1)");
  mask.addColorStop(1, "rgba(0,0,0,0)");
  tctx.fillStyle = mask;
  tctx.fillRect(0, 0, panelW, height);

  ctx.drawImage(temp, panelW - overlap, 0);
}

export function HomestylerTour() {
  const [tourMode, setTourMode] = useState<TourMode>("homestyler");
  const [activeIndex, setActiveIndex] = useState(0);
  const [showBefore, setShowBefore] = useState(false);
  const [splitPos, setSplitPos] = useState(50);
  const [autoPlay, setAutoPlay] = useState(false);
  const [stitchLoading, setStitchLoading] = useState(true);
  const [transitioning, setTransitioning] = useState(false);

  // Smooth pan & zoom state (0 = center, -1 = left neighbor, +1 = right neighbor)
  const [panX, setPanX] = useState(0);
  const [panY, setPanY] = useState(0);
  const [zoom, setZoom] = useState(1);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const beforeCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const dragRef = useRef({ active: false, startX: 0, startY: 0, basePanX: 0, basePanY: 0 });
  const splitDragRef = useRef(false);
  const autoPanRef = useRef<number>(0);

  const activeRoom = TOUR_ROOMS[activeIndex] || TOUR_ROOMS[0];

  // Rebuild seamless stitched Finished panorama (+ aligned Bare-Shell panorama for drag compare!)
  useEffect(() => {
    if (tourMode !== "homestyler") return;
    const canvas = canvasRef.current;
    if (!canvas) return;

    let cancelled = false;
    setStitchLoading(true);

    const tasks: Promise<void>[] = [
      buildStitchedPanorama(
        canvas,
        activeRoom.leftNeighborSrc,
        activeRoom.primarySrc,
        activeRoom.rightNeighborSrc
      ),
    ];

    if (activeRoom.beforeSrc && beforeCanvasRef.current) {
      tasks.push(
        buildStitchedPanorama(
          beforeCanvasRef.current,
          activeRoom.leftNeighborSrc,
          activeRoom.beforeSrc,
          activeRoom.rightNeighborSrc
        )
      );
    }

    Promise.all(tasks)
      .then(() => {
        if (!cancelled) setStitchLoading(false);
      })
      .catch(() => {
        if (!cancelled) setStitchLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [activeRoom, tourMode]);

  // Auto-play gentle panoramic sweep & room rotation
  useEffect(() => {
    if (!autoPlay || tourMode !== "homestyler") return;
    const start = performance.now();
    const tick = (now: number) => {
      const t = (now - start) / 1000;
      setPanX(Math.sin(t * 0.45) * 26);
      autoPanRef.current = window.requestAnimationFrame(tick);
    };
    autoPanRef.current = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(autoPanRef.current);
  }, [autoPlay, tourMode]);

  const jumpToRoom = useCallback((roomId: string) => {
    const idx = TOUR_ROOMS.findIndex((r) => r.id === roomId);
    if (idx === -1) return;
    setAutoPlay(false);
    setTransitioning(true);
    setShowBefore(false);
    window.setTimeout(() => {
      setActiveIndex(idx);
      setPanX(0);
      setPanY(0);
      setZoom(1);
      setTransitioning(false);
    }, 220);
  }, []);

  const stepRoom = useCallback((delta: number) => {
    setAutoPlay(false);
    setTransitioning(true);
    setShowBefore(false);
    window.setTimeout(() => {
      setActiveIndex((prev) => (prev + delta + TOUR_ROOMS.length) % TOUR_ROOMS.length);
      setPanX(0);
      setPanY(0);
      setZoom(1);
      setTransitioning(false);
    }, 200);
  }, []);

  const updateSplitFromClientX = useCallback((clientX: number) => {
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setSplitPos(Math.min(100, Math.max(0, Math.round(pct * 10) / 10)));
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("button")) return;
    setAutoPlay(false);
    if (showBefore && activeRoom.beforeSrc) {
      splitDragRef.current = true;
      updateSplitFromClientX(e.clientX);
      e.currentTarget.setPointerCapture(e.pointerId);
      return;
    }
    dragRef.current = {
      active: true,
      startX: e.clientX,
      startY: e.clientY,
      basePanX: panX,
      basePanY: panY,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (splitDragRef.current) {
      updateSplitFromClientX(e.clientX);
      return;
    }
    if (!dragRef.current.active) return;
    const dx = e.clientX - dragRef.current.startX;
    const dy = e.clientY - dragRef.current.startY;
    // Clamp horizontal pan cleanly across stitched panorama
    setPanX(Math.max(-34, Math.min(34, dragRef.current.basePanX + dx * 0.085)));
    setPanY(Math.max(-8, Math.min(8, dragRef.current.basePanY + dy * 0.04)));
  };

  const handlePointerUp = () => {
    dragRef.current.active = false;
    splitDragRef.current = false;
  };

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    setZoom((z) => Math.max(1, Math.min(1.45, z - e.deltaY * 0.0008)));
  };

  return (
    <div className="space-y-4">
      {/* Top Mode Switcher: Homestyler Photorealistic Tour vs Dollhouse 3D */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-3">
        <div className="inline-flex rounded-md border border-[var(--color-border-strong)] bg-[var(--color-bg)] p-0.5 text-xs font-semibold">
          <button
            type="button"
            onClick={() => setTourMode("homestyler")}
            className={`inline-flex cursor-pointer items-center gap-1.5 rounded px-3.5 py-2 transition-colors ${
              tourMode === "homestyler"
                ? "bg-[var(--color-sage)] text-[var(--color-bg)]"
                : "text-[var(--color-text-muted)] hover:text-[var(--color-text)]"
            }`}
          >
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            Photorealistic Stitched Tour
          </button>
          <button
            type="button"
            onClick={() => setTourMode("dollhouse")}
            className={`inline-flex cursor-pointer items-center gap-1.5 rounded px-3.5 py-2 transition-colors ${
              tourMode === "dollhouse"
                ? "bg-[var(--color-sage)] text-[var(--color-bg)]"
                : "text-[var(--color-text-muted)] hover:text-[var(--color-text)]"
            }`}
          >
            <Box className="h-3.5 w-3.5" aria-hidden="true" />
            Playable 3D Model
          </button>
        </div>

        {tourMode === "homestyler" && (
          <div className="flex flex-wrap items-center gap-2">
            {activeRoom.beforeSrc && (
              <button
                type="button"
                onClick={() => {
                  setAutoPlay(false);
                  setPanX(0);
                  setPanY(0);
                  setZoom(1);
                  setSplitPos(50);
                  setShowBefore((b) => !b);
                }}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-semibold transition-colors ${
                  showBefore
                    ? "border-[var(--color-accent)] bg-[var(--color-accent)] text-[var(--color-bg)]"
                    : "border-[var(--color-border-strong)] bg-[var(--color-bg)] text-[var(--color-text)] hover:bg-[var(--color-surface-muted)]"
                }`}
              >
                <MoveHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
                {showBefore ? "Exit Before / After Drag" : "Drag Before / After"}
              </button>
            )}

            <button
              type="button"
              onClick={() => setAutoPlay((a) => !a)}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-[var(--color-border-strong)] bg-[var(--color-bg)] px-3 py-1.5 text-xs font-semibold text-[var(--color-text)] hover:bg-[var(--color-surface-muted)]"
            >
              {autoPlay ? (
                <>
                  <Pause className="h-3.5 w-3.5 text-[var(--color-accent-text)]" aria-hidden="true" />
                  Pause Pan
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5 text-[var(--color-sage)]" aria-hidden="true" />
                  Auto-Pan Tour
                </>
              )}
            </button>
          </div>
        )}
      </div>

      {tourMode === "dollhouse" ? (
        <LazyWalkthrough3D />
      ) : (
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          {/* Stitched Photorealistic Homestyler Stage */}
          <div className="lg:col-span-9">
            <div
              ref={stageRef}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              onWheel={handleWheel}
              data-cursor={showBefore ? "Drag" : "Pan"}
              className={`relative h-[400px] w-full select-none overflow-hidden rounded-xl border border-[var(--color-border-strong)] bg-[#e8e1d7] touch-pan-y sm:h-[520px] lg:h-[580px] ${
                showBefore ? "cursor-ew-resize" : "cursor-grab active:cursor-grabbing"
              }`}
            >
              {/* Base Layer: Stitched Finished Panorama Canvas */}
              <div
                className={`absolute inset-0 flex items-center justify-center transition-all duration-300 ${
                  transitioning ? "scale-105 opacity-40" : "opacity-100"
                }`}
              >
                <canvas
                  ref={canvasRef}
                  className="h-full max-w-none will-change-transform"
                  style={{
                    width: "265%",
                    objectFit: "cover",
                    transform: `translate3d(${panX}%, ${panY}%, 0) scale(${zoom})`,
                    transition: dragRef.current.active
                      ? "none"
                      : "transform 0.25s cubic-bezier(0.22, 1, 0.36, 1)",
                  }}
                />
              </div>

              {/* Aligned Overlay Layer: Stitched Bare-Shell Panorama clipped for live Before/After drag! */}
              <div
                className={`pointer-events-none absolute inset-0 flex items-center justify-center ${
                  showBefore && activeRoom.beforeSrc ? "opacity-100" : "opacity-0"
                }`}
                style={{
                  clipPath: `inset(0 ${100 - splitPos}% 0 0)`,
                }}
              >
                <canvas
                  ref={beforeCanvasRef}
                  className="h-full max-w-none will-change-transform"
                  style={{
                    width: "265%",
                    objectFit: "cover",
                    transform: `translate3d(${panX}%, ${panY}%, 0) scale(${zoom})`,
                  }}
                />
              </div>

              {/* Live Vertical Drag Divider & Handle when Comparing Before / After */}
              {showBefore && activeRoom.beforeSrc && !stitchLoading && (
                <>
                  <span className="pointer-events-none absolute bottom-14 left-3 z-20 rounded bg-[var(--color-text)]/80 px-2.5 py-1 text-[11px] font-medium uppercase tracking-wider text-[var(--color-bg)]">
                    Bare Shell
                  </span>
                  <span className="pointer-events-none absolute bottom-14 right-3 z-20 rounded bg-[var(--color-sage)]/90 px-2.5 py-1 text-[11px] font-medium uppercase tracking-wider text-[var(--color-bg)]">
                    Dheera Concept
                  </span>
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 z-20 w-0.5 bg-[var(--color-bg)] shadow-[0_0_10px_rgba(31,30,28,0.45)]"
                    style={{ left: `${splitPos}%` }}
                  >
                    <div className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[var(--color-bg)] bg-[var(--color-sage)] text-[var(--color-bg)] shadow-lg">
                      <MoveHorizontal className="h-4 w-4" />
                    </div>
                  </div>
                </>
              )}

              {/* Loading Skeleton Overlay while stitching high-res photos */}
              {stitchLoading && (
                <div
                  role="status"
                  aria-label="Stitching room panorama"
                  className="dheera-skeleton absolute inset-0 z-20 flex items-center justify-center"
                >
                  <span className="rounded-full bg-[var(--color-bg)]/90 px-4 py-1.5 text-xs font-semibold text-[var(--color-text)] shadow-sm">
                    Stitching photorealistic room view...
                  </span>
                </div>
              )}

              {/* Room Top Info Bar */}
              <div className="pointer-events-none absolute inset-x-3 top-3 z-10 flex flex-wrap items-center justify-between gap-2 sm:inset-x-4 sm:top-4">
                <div className="rounded-lg bg-[var(--color-text)]/78 px-3.5 py-2 text-[var(--color-bg)] backdrop-blur-xs">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--color-bg)]/75">
                    {showBefore ? "Possession-Day Shell" : "Homestyler-Style Stitched Tour"} · {activeRoom.sizeTag}
                  </p>
                  <p className="font-heading text-lg font-semibold leading-tight sm:text-xl">
                    {activeRoom.title}
                  </p>
                </div>
                <span className="rounded-full bg-[var(--color-sage)] px-3.5 py-1.5 text-xs font-semibold text-[var(--color-bg)] shadow-md">
                  {activeRoom.priceTag}
                </span>
              </div>

              {/* Interactive Floating Homestyler-Style Floor Hotspot Pins (hidden during Before/After drag) */}
              {!stitchLoading && !transitioning && !showBefore && (
                <div className="pointer-events-none absolute inset-0 z-10">
                  {activeRoom.hotspots.map((spot) => (
                    <button
                      key={spot.id}
                      type="button"
                      onClick={() => jumpToRoom(spot.targetRoomId)}
                      style={{
                        left: `${Math.min(88, Math.max(12, spot.xPercent + panX * 0.55))}%`,
                        top: `${Math.min(82, Math.max(30, spot.yPercent + panY * 0.4))}%`,
                      }}
                      className="pointer-events-auto absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer group flex items-center gap-1.5 rounded-full border border-white/80 bg-[var(--color-text)]/78 px-3 py-1.5 text-[11px] font-semibold text-[var(--color-bg)] shadow-lg backdrop-blur-xs transition-all hover:scale-105 hover:bg-[var(--color-sage)]"
                    >
                      <span className="relative flex h-2.5 w-2.5">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--color-accent)] opacity-80" />
                        <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-white" />
                      </span>
                      <span>{spot.label}</span>
                      <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
                    </button>
                  ))}
                </div>
              )}

              {/* Bottom Left/Right Room Stepper + Hint */}
              <div className="pointer-events-none absolute inset-x-3 bottom-3 z-10 flex items-center justify-between gap-2 sm:inset-x-4 sm:bottom-4">
                <button
                  type="button"
                  onClick={() => stepRoom(-1)}
                  aria-label="Previous room"
                  className="pointer-events-auto inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/60 bg-[var(--color-text)]/75 text-[var(--color-bg)] backdrop-blur-xs hover:bg-[var(--color-sage)]"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>

                <span className="rounded-full bg-[var(--color-text)]/72 px-3 py-1 text-[11px] font-medium text-[var(--color-bg)] backdrop-blur-xs">
                  {showBefore
                    ? "Drag handle left/right to compare Bare Shell vs Finished"
                    : "Drag left/right to pan across stitched rooms · Tap pins to walk"}
                </span>

                <button
                  type="button"
                  onClick={() => stepRoom(1)}
                  aria-label="Next room"
                  className="pointer-events-auto inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/60 bg-[var(--color-text)]/75 text-[var(--color-bg)] backdrop-blur-xs hover:bg-[var(--color-sage)]"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Accessible Range Slider when in Before/After Compare Mode */}
            {showBefore && activeRoom.beforeSrc && (
              <div className="mt-2.5 flex items-center justify-between gap-3 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-2.5">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[var(--color-text-subtle)]">
                  Before
                </span>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={Math.round(splitPos)}
                  onChange={(e) => setSplitPos(Number(e.target.value))}
                  aria-label="Drag to compare Bare Shell and Dheera Concept"
                  className="dheera-slider"
                />
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[var(--color-text-subtle)]">
                  After
                </span>
              </div>
            )}

            {/* Thumbnail Room Reel below panorama */}
            <div className="mt-3 grid grid-cols-4 gap-2 sm:grid-cols-8">
              {TOUR_ROOMS.map((room, idx) => {
                const active = idx === activeIndex;
                return (
                  <button
                    key={room.id}
                    type="button"
                    onClick={() => jumpToRoom(room.id)}
                    className={`group cursor-pointer overflow-hidden rounded-lg border text-left transition-all ${
                      active
                        ? "border-[var(--color-sage)] ring-2 ring-[var(--color-sage)]/30"
                        : "border-[var(--color-border)] opacity-80 hover:opacity-100"
                    }`}
                  >
                    <Image
                      src={room.primarySrc}
                      alt={room.label}
                      width={240}
                      height={180}
                      loading="lazy"
                      className="aspect-[4/3] w-full object-cover"
                    />
                    <span className="block truncate bg-[var(--color-surface)] px-1.5 py-1 text-center text-[10px] font-semibold text-[var(--color-text)]">
                      {room.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Side-by-Side Live Interactive 2BHK Floorplan Map */}
          <aside className="flex flex-col gap-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4 lg:col-span-3">
            <div className="flex items-center justify-between">
              <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-accent-text)]">
                <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                2BHK Floorplan
              </p>
              <span className="text-[10px] font-medium text-[var(--color-text-subtle)]">
                {activeIndex + 1} / {TOUR_ROOMS.length} Rooms
              </span>
            </div>

            <svg
              viewBox="0 0 180 164"
              role="img"
              aria-label="Interactive 2BHK and Kids Room floorplan map"
              className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)]"
            >
              {/* Rooms */}
              <rect x="8" y="8" width="80" height="60" rx="2" fill="#EFE5DE" stroke="#C8BFB0" strokeWidth="1.2" className="cursor-pointer hover:opacity-80" onClick={() => jumpToRoom("master")} />
              <rect x="92" y="8" width="80" height="60" rx="2" fill="#E3EBE5" stroke="#C8BFB0" strokeWidth="1.2" className="cursor-pointer hover:opacity-80" onClick={() => jumpToRoom("kids")} />
              <rect x="8" y="72" width="86" height="60" rx="2" fill="#F7F3EC" stroke="#C8BFB0" strokeWidth="1.2" className="cursor-pointer hover:opacity-80" onClick={() => jumpToRoom("living")} />
              <rect x="98" y="72" width="74" height="60" rx="2" fill="#EEF0EC" stroke="#C8BFB0" strokeWidth="1.2" className="cursor-pointer hover:opacity-80" onClick={() => jumpToRoom("dining")} />
              <rect x="8" y="136" width="80" height="20" rx="2" fill="#E6D8C7" stroke="#C8BFB0" strokeWidth="1.2" className="cursor-pointer hover:opacity-80" onClick={() => jumpToRoom("balcony")} />

              <text x="48" y="29" fontSize="8" fontWeight="600" fill="#57524A" textAnchor="middle">Master Bed</text>
              <text x="132" y="29" fontSize="8" fontWeight="600" fill="#57524A" textAnchor="middle">Kids / Study</text>
              <text x="51" y="92" fontSize="8" fontWeight="600" fill="#57524A" textAnchor="middle">Living</text>
              <text x="135" y="92" fontSize="8" fontWeight="600" fill="#57524A" textAnchor="middle">Dining/Kitchen</text>
              <text x="48" y="149" fontSize="7" fontWeight="600" fill="#57524A" textAnchor="middle">Balcony</text>

              {/* Clickable Camera Pins */}
              {TOUR_ROOMS.map((room) => {
                const isActive = room.id === activeRoom.id;
                return (
                  <g
                    key={room.id}
                    className="cursor-pointer"
                    onClick={() => jumpToRoom(room.id)}
                  >
                    {isActive && (
                      <circle cx={room.mapX} cy={room.mapY} r="10" fill="rgba(44,62,53,0.22)" />
                    )}
                    <circle
                      cx={room.mapX}
                      cy={room.mapY}
                      r={isActive ? 5.5 : 3.8}
                      fill={isActive ? "#2C3E35" : "#9E6B4F"}
                      stroke="#FAF8F5"
                      strokeWidth="1.4"
                    />
                  </g>
                );
              })}
            </svg>

            <div className="space-y-1.5">
              {TOUR_ROOMS.map((room) => {
                const active = room.id === activeRoom.id;
                return (
                  <button
                    key={room.id}
                    type="button"
                    onClick={() => jumpToRoom(room.id)}
                    className={`flex w-full cursor-pointer items-center justify-between rounded-md border px-3 py-1.5 text-left text-xs transition-colors ${
                      active
                        ? "border-[var(--color-sage)] bg-[var(--color-sage)] text-[var(--color-bg)]"
                        : "border-[var(--color-border)] bg-[var(--color-bg)] text-[var(--color-text)] hover:border-[var(--color-border-strong)]"
                    }`}
                  >
                    <span className="font-semibold">{room.label}</span>
                    <span
                      className={`text-[10px] ${
                        active ? "text-[var(--color-bg)]/85" : "text-[var(--color-accent-text)]"
                      }`}
                    >
                      {room.priceTag}
                    </span>
                  </button>
                );
              })}
            </div>

            <Link
              href="/estimator"
              className="mt-auto inline-flex items-center justify-center gap-1.5 rounded-md bg-[var(--color-sage)] px-4 py-2.5 text-xs font-semibold text-[var(--color-bg)] hover:bg-[var(--color-sage-hover)]"
            >
              <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
              Price This 2BHK (From ₹5.5 L)
            </Link>
          </aside>
        </div>
      )}
    </div>
  );
}
