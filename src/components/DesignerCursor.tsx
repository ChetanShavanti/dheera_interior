"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Pure GPU-composited 120Hz/144Hz+ custom designer cursor.
 * - Zero React state updates per mousemove.
 * - Zero layout-triggering CSS properties (uses translate3d + scale3d only).
 * - Delta-time corrected damping so feel is identical on 60Hz, 120Hz & 240Hz displays.
 * - Subtle directional velocity stretch + magnetic label morphing.
 * - Strictly disabled on mobile/touch (<1024px) and prefers-reduced-motion.
 */
export function DesignerCursor() {
  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const ringBgRef = useRef<HTMLDivElement | null>(null);
  const labelRef = useRef<HTMLSpanElement | null>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)");
    const desktopWidth = window.matchMedia("(min-width: 1024px)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (!finePointer.matches || !desktopWidth.matches || reducedMotion.matches) {
      return;
    }

    setEnabled(true);
    document.body.classList.add("dheera-cursor-active");

    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 2;
    let currentX = targetX;
    let currentY = targetY;
    let lastX = targetX;
    let lastY = targetY;
    let scale = 1;
    let targetScale = 1;
    let visible = false;
    let pressed = false;
    let activeLabel = "";
    let lastTime = performance.now();
    let rafId = 0;

    const updateModeFromTarget = (target: EventTarget | null) => {
      const ringBg = ringBgRef.current;
      const dot = dotRef.current;
      const labelEl = labelRef.current;
      if (!ringBg || !dot || !labelEl) return;

      const el = target instanceof Element ? target : null;
      const cursorHost = el?.closest("[data-cursor]");
      const customLabel = cursorHost?.getAttribute("data-cursor")?.trim() || "";
      const interactive = Boolean(
        el?.closest(
          'a, button, input, select, textarea, label, [role="tab"], [role="button"]'
        )
      );

      activeLabel = customLabel;
      if (customLabel) {
        targetScale = 2.05;
        ringBg.dataset.mode = "label";
        labelEl.textContent = customLabel;
        labelEl.style.opacity = "1";
        dot.style.opacity = "0";
      } else if (interactive) {
        targetScale = 1.5;
        ringBg.dataset.mode = "hover";
        labelEl.textContent = "";
        labelEl.style.opacity = "0";
        dot.style.opacity = visible ? "1" : "0";
      } else {
        targetScale = 1;
        ringBg.dataset.mode = "idle";
        labelEl.textContent = "";
        labelEl.style.opacity = "0";
        dot.style.opacity = visible ? "1" : "0";
      }
    };

    const onMouseMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (!visible) {
        visible = true;
        currentX = targetX;
        currentY = targetY;
        lastX = targetX;
        lastY = targetY;
        if (dotRef.current) dotRef.current.style.opacity = activeLabel ? "0" : "1";
        if (ringRef.current) ringRef.current.style.opacity = "1";
      }
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${targetX}px, ${targetY}px, 0) translate(-50%, -50%)`;
      }
      updateModeFromTarget(e.target);
    };

    const onMouseDown = () => {
      pressed = true;
    };

    const onMouseUp = () => {
      pressed = false;
    };

    const onMouseLeave = () => {
      visible = false;
      if (dotRef.current) dotRef.current.style.opacity = "0";
      if (ringRef.current) ringRef.current.style.opacity = "0";
    };

    const onResize = () => {
      if (window.innerWidth < 1024) {
        document.body.classList.remove("dheera-cursor-active");
        if (dotRef.current) dotRef.current.style.opacity = "0";
        if (ringRef.current) ringRef.current.style.opacity = "0";
      } else {
        document.body.classList.add("dheera-cursor-active");
      }
    };

    const animate = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      // Frame-rate independent exponential smoothing (silky on 60Hz–240Hz)
      const posEase = 1 - Math.exp(-18 * dt);
      const scaleEase = 1 - Math.exp(-15 * dt);

      currentX += (targetX - currentX) * posEase;
      currentY += (targetY - currentY) * posEase;

      const vx = currentX - lastX;
      const vy = currentY - lastY;
      lastX = currentX;
      lastY = currentY;

      const speed = Math.min(18, Math.hypot(vx, vy));
      const pressMul = pressed ? 0.84 : 1;
      scale += (targetScale * pressMul - scale) * scaleEase;

      if (ringRef.current && ringBgRef.current) {
        ringRef.current.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) translate(-50%, -50%)`;

        // Subtle organic squash/stretch only when moving freely (not showing label text)
        if (!activeLabel && speed > 0.35) {
          const angle = Math.atan2(vy, vx);
          const stretch = 1 + speed * 0.018;
          const squash = 1 / Math.sqrt(stretch);
          ringBgRef.current.style.transform = `rotate(${angle}rad) scale3d(${scale * stretch}, ${scale * squash}, 1)`;
        } else {
          ringBgRef.current.style.transform = `scale3d(${scale}, ${scale}, 1)`;
        }
      }

      rafId = window.requestAnimationFrame(animate);
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("mousedown", onMouseDown, { passive: true });
    window.addEventListener("mouseup", onMouseUp, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });
    document.addEventListener("mouseleave", onMouseLeave);
    rafId = window.requestAnimationFrame(animate);

    return () => {
      document.body.classList.remove("dheera-cursor-active");
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mouseup", onMouseUp);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("mouseleave", onMouseLeave);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  if (!enabled) return null;

  return (
    <div aria-hidden="true">
      {/* Outer trailing halo + label (GPU transform-only) */}
      <div
        ref={ringRef}
        className="dheera-cursor-ring-wrap"
        style={{ opacity: 0 }}
      >
        <div
          ref={ringBgRef}
          className="dheera-cursor-ring-bg"
          data-mode="idle"
        />
        <span ref={labelRef} className="dheera-cursor-label" />
      </div>

      {/* Crisp center precision dot */}
      <div
        ref={dotRef}
        className="dheera-cursor-dot"
        style={{ opacity: 0 }}
      />
    </div>
  );
}
