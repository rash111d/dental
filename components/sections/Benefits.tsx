"use client";

import {
  Award,
  BadgeCheck,
  ScanSearch,
  ShieldCheck,
  Sparkles,
  UsersRound
} from "lucide-react";
import { motion } from "framer-motion";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { benefits } from "@/lib/data";

const iconMap = {
  shield: ShieldCheck,
  award: Award,
  scan: ScanSearch,
  badge: BadgeCheck,
  sparkles: Sparkles,
  users: UsersRound
};

export function Benefits() {
  return (
    <AnimatedSection className="pt-12 sm:pt-16" id="benefits">
      <div className="container-premium">
        <SectionHeading
          align="center"
          eyebrow="Преимущества"
          text="Комфорт пациента, технологичность и предсказуемый результат собраны в одном клиническом маршруте."
          title="Сервис, который чувствуется до, во время и после лечения"
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map((benefit, index) => {
            const Icon = iconMap[benefit.icon as keyof typeof iconMap];

            return (
              <motion.article
                className="premium-card group relative overflow-hidden rounded-[26px] p-5 sm:rounded-[30px] sm:p-6"
                initial={{ opacity: 0, y: 30 }}
                key={benefit.title}
                transition={{ duration: 0.55, delay: index * 0.05 }}
                viewport={{ once: true, amount: 0.35 }}
                whileHover={{
                  y: -10,
                  boxShadow: "0 32px 90px rgba(20, 184, 166, 0.18)"
                }}
                whileInView={{ opacity: 1, y: 0 }}
              >
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-sky-accent/60 to-transparent opacity-0 transition group-hover:opacity-100" />
                <div className="mb-5 flex size-12 items-center justify-center rounded-[20px] bg-gradient-to-br from-sky-accent/18 to-teal-accent/18 text-ink ring-1 ring-white/80 sm:mb-6 sm:size-14 sm:rounded-[22px]">
                  <Icon className="size-5 sm:size-6" />
                </div>
                <h3 className="text-lg font-bold text-ink sm:text-xl">{benefit.title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-600 sm:text-base sm:leading-7">{benefit.description}</p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </AnimatedSection>
  );
}
