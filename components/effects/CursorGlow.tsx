"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export function CursorGlow() {
  const glowRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const node = glowRef.current;
    if (!node) {
      return;
    }

    const xTo = gsap.quickTo(node, "x", { duration: 0.5, ease: "power3.out" });
    const yTo = gsap.quickTo(node, "y", { duration: 0.5, ease: "power3.out" });

    function onMove(event: PointerEvent) {
      xTo(event.clientX - 190);
      yTo(event.clientY - 190);
    }

    window.addEventListener("pointermove", onMove);

    return () => {
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[1] hidden size-[380px] rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.16),rgba(20,184,166,0.08)_34%,transparent_68%)] blur-2xl md:block"
      ref={glowRef}
    />
  );
}
