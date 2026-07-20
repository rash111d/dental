"use client";

import { motion } from "framer-motion";
import { ArrowDown, MoveRight } from "lucide-react";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { timeline } from "@/lib/data";

export function TreatmentTimeline() {
  return (
    <AnimatedSection id="process">
      <div className="container-premium">
        <SectionHeading
          align="center"
          eyebrow="Как проходит лечение"
          text="У пациента всегда есть понятная карта движения: от диагностики до контрольного визита."
          title="Пять этапов вместо хаотичных визитов"
        />

        <div className="relative grid gap-3 sm:gap-4 lg:grid-cols-5">
          <div className="absolute left-1/2 top-12 hidden h-px w-[78%] -translate-x-1/2 bg-gradient-to-r from-transparent via-sky-accent/70 to-transparent lg:block" />
          <div className="absolute bottom-8 left-6 top-8 w-px bg-gradient-to-b from-sky-accent via-teal-accent to-transparent sm:left-7 lg:hidden" />
          {timeline.map((item, index) => (
            <motion.article
              className="premium-card relative rounded-[26px] p-4 pl-5 sm:rounded-[30px] sm:p-5"
              initial={{ opacity: 0, y: 24 }}
              key={item.title}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              viewport={{ once: true, amount: 0.35 }}
              whileHover={{ y: -7 }}
              whileInView={{ opacity: 1, y: 0 }}
            >
              <div className="relative z-10 mb-4 flex size-12 items-center justify-center rounded-[20px] bg-ink text-base font-extrabold text-white shadow-[0_16px_44px_rgba(15,23,42,0.22)] sm:mb-5 sm:size-14 sm:rounded-[22px] sm:text-lg">
                {item.step}
              </div>
              <h3 className="text-lg font-bold text-ink">{item.title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">{item.text}</p>
              {index < timeline.length - 1 ? (
                <>
                  <MoveRight className="absolute -right-4 top-[48px] z-20 hidden size-6 text-teal-accent lg:block" />
                  <ArrowDown className="absolute -bottom-4 left-[18px] z-20 size-6 text-teal-accent lg:hidden" />
                </>
              ) : null}
            </motion.article>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
