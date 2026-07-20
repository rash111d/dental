"use client";

import { motion } from "framer-motion";
import { ChevronsLeftRight } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cases } from "@/lib/data";
import { cn } from "@/lib/utils";

export function BeforeAfter() {
  const [position, setPosition] = useState(58);
  const [active, setActive] = useState(0);
  const current = cases[active];

  return (
    <AnimatedSection id="before-after">
      <div className="container-premium">
        <div className="grid gap-10 lg:grid-cols-[0.78fr_1.22fr] lg:items-end">
          <SectionHeading
            eyebrow="До / После"
            text="Сравнение показывает не только белизну, но и форму, симметрию, светопроводимость и общую гармонию улыбки."
            title="Видимый результат без перегруженной эстетики"
          />
          <div className="flex flex-wrap gap-2 sm:gap-3 lg:justify-end">
            {cases.map((item, index) => (
              <button
                className={cn(
                  "rounded-full border px-3 py-2 text-xs font-bold transition sm:px-4 sm:text-sm",
                  active === index
                    ? "border-ink bg-ink text-white"
                    : "border-slate-200 bg-white/70 text-slate-600 hover:bg-white"
                )}
                key={item.title}
                onClick={() => {
                  setActive(index);
                  setPosition(58);
                }}
                type="button"
              >
                {item.title}
              </button>
            ))}
          </div>
        </div>

        <motion.div
          className="premium-card relative mt-8 overflow-hidden rounded-[34px] p-3"
          whileHover={{ y: -4 }}
        >
          <div className="relative aspect-[0.78] overflow-hidden rounded-[26px] bg-slate-100 md:aspect-[1.62] md:min-h-[360px]">
            <Image
              alt="До лечения"
              className="object-cover"
              fill
              priority={false}
              sizes="92vw"
              src="/images/hero-smile.png"
              style={{
                filter:
                  active === 0
                    ? "grayscale(0.2) sepia(0.22) saturate(0.78) brightness(0.9)"
                    : active === 1
                      ? "grayscale(0.1) sepia(0.36) saturate(0.72) brightness(0.86)"
                      : "grayscale(0.18) sepia(0.2) saturate(0.72) contrast(0.92)"
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-amber-100/24 to-transparent" />

            <div
              className="absolute inset-0 overflow-hidden"
              style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
            >
              <Image
                alt="После лечения"
                className="object-cover"
                fill
                sizes="92vw"
                src="/images/hero-smile.png"
              />
              <div className="absolute inset-0 bg-gradient-to-l from-sky-accent/12 to-transparent" />
            </div>

            <div
              className="absolute inset-y-0 z-10 w-px bg-white shadow-[0_0_0_1px_rgba(15,23,42,0.12),0_0_36px_rgba(56,189,248,0.45)]"
              style={{ left: `${position}%` }}
            >
              <div className="absolute left-1/2 top-1/2 flex size-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/80 bg-white text-ink shadow-[0_18px_50px_rgba(15,23,42,0.22)]">
                <ChevronsLeftRight className="size-6" />
              </div>
            </div>

            <div className="absolute left-3 top-3 rounded-full bg-ink/72 px-3 py-2 text-xs font-bold text-white backdrop-blur-xl sm:left-5 sm:top-5 sm:px-4 sm:text-sm">
              До лечения
            </div>
            <div className="absolute right-3 top-3 rounded-full bg-white/78 px-3 py-2 text-xs font-bold text-ink backdrop-blur-xl sm:right-5 sm:top-5 sm:px-4 sm:text-sm">
              После лечения
            </div>
            <div className="absolute bottom-3 left-3 right-3 rounded-[20px] border border-white/60 bg-white/72 p-3 shadow-lg backdrop-blur-xl sm:bottom-5 sm:left-5 sm:right-5 sm:rounded-[24px] sm:p-4">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-teal-accent sm:text-sm sm:tracking-[0.18em]">
                {current.title}
              </p>
              <div className="mt-2 grid gap-1 text-xs text-slate-600 sm:gap-2 sm:text-sm md:grid-cols-2">
                <p>{current.before}</p>
                <p className="md:text-right">{current.after}</p>
              </div>
            </div>
          </div>
          <input
            aria-label="Ползунок сравнения до и после"
            className="mt-5 h-2 w-full cursor-ew-resize appearance-none rounded-full bg-slate-200 accent-teal-accent"
            max="88"
            min="12"
            onChange={(event) => setPosition(Number(event.target.value))}
            type="range"
            value={position}
          />
        </motion.div>
      </div>
    </AnimatedSection>
  );
}
