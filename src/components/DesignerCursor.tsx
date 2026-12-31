"use client";

import { useEffect, useRef, useState } from "react";

/**
 * 120fps GPU-accelerated designer cursor using requestAnimationFrame + translate3d.
 * Zero React state updates per mousemove. Automatically disabled on touch screens
 * and when prefers-reduced-motion is enabled.
 */
export function DesignerCursor() {
  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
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
    let visible = false;
    let rafId = 0;

    const setHoverState = (target: EventTarget | null) => {
      const ring = ringRef.current;
      const dot = dotRef.current;
      const labelEl = labelRef.current;
      if (!ring || !dot || !labelEl) return;

      const el = target instanceof Element ? target : null;
      const cursorHost = el?.closest("[data-cursor]");
      const customLabel = cursorHost?.getAttribute("data-cursor") || "";
      const interactive = Boolean(
        el?.closest(
          'a, button, input, select, textarea, label, [role="tab"], [role="button"]'
        )
      );

      ring.dataset.label = customLabel ? "true" : "false";
      ring.dataset.hover = !customLabel && interactive ? "true" : "false";
      labelEl.textContent = customLabel;
      dot.style.opacity = customLabel ? "0" : visible ? "1" : "0";
    };

    const onMouseMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (!visible) {
        visible = true;
        currentX = targetX;
        currentY = targetY;
        if (dotRef.current) dotRef.current.style.opacity = "1";
        if (ringRef.current) ringRef.current.style.opacity = "1";
      }
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${targetX}px, ${targetY}px, 0)`;
      }
      setHoverState(e.target);
    };

    const onMouseDown = () => {
      if (ringRef.current) ringRef.current.dataset.pressed = "true";
    };

    const onMouseUp = () => {
      if (ringRef.current) ringRef.current.dataset.pressed = "false";
    };

    const onMouseLeave = () => {
      visible = false;
      if (dotRef.current) dotRef.current.style.opacity = "0";
      if (ringRef.current) ringRef.current.style.opacity = "0";
    };

    const animate = () => {
      // Smooth exponential damping tuned for 60Hz–120Hz+ monitors
      currentX += (targetX - currentX) * 0.24;
      currentY += (targetY - currentY) * 0.24;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`;
      }
      rafId = window.requestAnimationFrame(animate);
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("mousedown", onMouseDown, { passive: true });
    window.addEventListener("mouseup", onMouseUp, { passive: true });
    document.addEventListener("mouseleave", onMouseLeave);
    rafId = window.requestAnimationFrame(animate);

    return () => {
      document.body.classList.remove("dheera-cursor-active");
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mouseup", onMouseUp);
      document.removeEventListener("mouseleave", onMouseLeave);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  if (!enabled) return null;

  return (
    <div aria-hidden="true">
      <div
        ref={ringRef}
        className="dheera-cursor-ring"
        style={{ opacity: 0 }}
        data-hover="false"
        data-label="false"
        data-pressed="false"
      >
        <span
          ref={labelRef}
          className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--color-bg)]"
        />
      </div>
      <div ref={dotRef} className="dheera-cursor-dot" style={{ opacity: 0 }} />
    </div>
  );
}
