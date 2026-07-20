"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { useState } from "react";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { faq } from "@/lib/data";
import { cn } from "@/lib/utils";

export function FAQ() {
  const [open, setOpen] = useState(0);

  return (
    <AnimatedSection id="faq">
      <div className="container-premium grid gap-8 sm:gap-10 lg:grid-cols-[0.82fr_1.18fr]">
        <SectionHeading
          eyebrow="FAQ"
          text="Собрали вопросы, которые чаще всего задают перед первым визитом и комплексным лечением."
          title="Короткие ответы на важные вопросы"
        />

        <div className="grid gap-3">
          {faq.map((item, index) => {
            const isOpen = open === index;

            return (
              <motion.div
                className="overflow-hidden rounded-[22px] border border-slate-200/80 bg-white/76 shadow-sm backdrop-blur-xl sm:rounded-[28px]"
                key={item.question}
                layout
              >
                <button
                  className="flex w-full items-center justify-between gap-3 px-4 py-4 text-left text-sm font-bold text-ink sm:gap-4 sm:px-5 sm:py-5 sm:text-base"
                  onClick={() => setOpen(isOpen ? -1 : index)}
                  type="button"
                >
                  <span>{item.question}</span>
                  <span
                    className={cn(
                      "flex size-8 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-ink transition sm:size-9 sm:rounded-2xl",
                      isOpen && "rotate-45 bg-ink text-white"
                    )}
                  >
                    <Plus className="size-5" />
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen ? (
                    <motion.div
                      animate={{ height: "auto", opacity: 1 }}
                      className="overflow-hidden"
                      exit={{ height: 0, opacity: 0 }}
                      initial={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28 }}
                    >
                      <p className="px-4 pb-4 text-sm leading-6 text-slate-600 sm:px-5 sm:pb-5 sm:text-base sm:leading-7">{item.answer}</p>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </AnimatedSection>
  );
}
