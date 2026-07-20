"use client";

import { motion } from "framer-motion";
import type { MouseEvent, ReactNode } from "react";
import { useState } from "react";
import { cn } from "@/lib/utils";

type RippleButtonProps = {
  children: ReactNode;
  href?: string;
  onClick?: (event: MouseEvent<HTMLElement>) => void;
  type?: "button" | "submit" | "reset";
  variant?: "primary" | "secondary" | "ghost" | "dark";
  size?: "md" | "lg";
  icon?: ReactNode;
  className?: string;
  ariaLabel?: string;
};

type Ripple = {
  id: number;
  x: number;
  y: number;
};

const variants = {
  primary:
    "bg-ink text-white shadow-[0_20px_48px_rgba(15,23,42,0.22)] hover:shadow-[0_24px_70px_rgba(20,184,166,0.28)]",
  secondary:
    "border border-white/70 bg-white/72 text-ink shadow-[0_18px_44px_rgba(15,23,42,0.1)] backdrop-blur-xl hover:bg-white",
  ghost: "border border-slate-200/80 bg-white/38 text-ink backdrop-blur-xl hover:bg-white/80",
  dark: "bg-white text-ink shadow-[0_20px_60px_rgba(255,255,255,0.24)] hover:bg-sky-50"
};

const sizes = {
  md: "min-h-12 px-5 text-sm",
  lg: "min-h-14 px-6 text-base"
};

export function RippleButton({
  children,
  href,
  onClick,
  type = "button",
  variant = "primary",
  size = "md",
  icon,
  className,
  ariaLabel
}: RippleButtonProps) {
  const [ripples, setRipples] = useState<Ripple[]>([]);

  function handleClick(event: MouseEvent<HTMLElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    const ripple = {
      id: Date.now(),
      x: event.clientX - rect.left,
      y: event.clientY - rect.top
    };

    setRipples((current) => [...current, ripple]);
    window.setTimeout(() => {
      setRipples((current) => current.filter((item) => item.id !== ripple.id));
    }, 720);

    onClick?.(event);
  }

  const baseClass = cn(
    "group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-[999px] font-semibold tracking-[0px] transition duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-accent",
    sizes[size],
    variants[variant],
    className
  );

  const content = (
    <>
      <span className="absolute inset-0 opacity-0 transition duration-300 group-hover:opacity-100">
        <span className="absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-white/70 to-transparent" />
      </span>
      {icon ? <span className="relative z-10 flex size-4 items-center justify-center">{icon}</span> : null}
      <span className="relative z-10">{children}</span>
      {ripples.map((ripple) => (
        <span
          className="ripple"
          key={ripple.id}
          style={{ left: ripple.x, top: ripple.y }}
        />
      ))}
    </>
  );

  if (href) {
    return (
      <motion.a
        aria-label={ariaLabel}
        className={baseClass}
        href={href}
        onClick={handleClick}
        whileHover={{ y: -2, scale: 1.015 }}
        whileTap={{ scale: 0.98 }}
      >
        {content}
      </motion.a>
    );
  }

  return (
    <motion.button
      aria-label={ariaLabel}
      className={baseClass}
      onClick={handleClick}
      type={type}
      whileHover={{ y: -2, scale: 1.015 }}
      whileTap={{ scale: 0.98 }}
    >
      {content}
    </motion.button>
  );
}
