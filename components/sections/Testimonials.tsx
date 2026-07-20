"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Quote, Star } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { testimonials } from "@/lib/data";
import { cn } from "@/lib/utils";

export function Testimonials() {
  const [active, setActive] = useState(0);
  const current = testimonials[active];

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActive((index) => (index + 1) % testimonials.length);
    }, 4200);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <AnimatedSection
      className="bg-[linear-gradient(180deg,transparent,#f7f8fa_20%,#f7f8fa_82%,transparent)]"
      id="reviews"
    >
      <div className="container-premium">
        <SectionHeading
          align="center"
          eyebrow="Отзывы"
          text="Пациенты чаще всего отмечают спокойствие, прозрачность плана и естественную эстетику результата."
          title="Репутация строится на ощущении заботы"
        />

        <div className="mx-auto max-w-4xl">
          <div className="premium-card relative overflow-hidden rounded-[28px] p-5 sm:rounded-[34px] sm:p-6 md:p-9">
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-teal-accent/80 to-transparent" />
            <Quote className="mb-5 size-8 text-teal-accent sm:mb-6 sm:size-10" />

            <AnimatePresence mode="wait">
              <motion.div
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -18 }}
                initial={{ opacity: 0, y: 18 }}
                key={current.name}
                transition={{ duration: 0.35 }}
              >
                <div className="mb-5 flex gap-1 text-sky-accent sm:mb-6">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Star className="size-4 fill-current sm:size-5" key={index} />
                  ))}
                </div>
                <p className="text-xl font-semibold leading-snug text-ink sm:text-2xl md:text-3xl">
                  “{current.comment}”
                </p>
                <div className="mt-6 flex items-center gap-3 sm:mt-8 sm:gap-4">
                  <div className="relative size-14 overflow-hidden rounded-2xl bg-slate-100">
                    <Image alt={current.name} className="object-cover" fill src={current.image} />
                  </div>
                  <div>
                    <p className="font-bold text-ink">{current.name}</p>
                    <p className="text-sm text-slate-500">Пациент Aurelia Dental</p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="mt-6 flex justify-center gap-3">
            {testimonials.map((item, index) => (
              <button
                aria-label={`Показать отзыв: ${item.name}`}
                className={cn(
                  "h-2.5 rounded-full transition-all",
                  active === index ? "w-10 bg-ink" : "w-2.5 bg-slate-300 hover:bg-slate-400"
                )}
                key={item.name}
                onClick={() => setActive(index)}
                type="button"
              />
            ))}
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
