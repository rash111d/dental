"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  Baby,
  BadgeCheck,
  CheckCircle2,
  Clock3,
  ScanLine,
  ShieldCheck,
  Smile,
  Sparkles,
  X
} from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { RippleButton } from "@/components/ui/RippleButton";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { services } from "@/lib/data";

const serviceIcons = [Sparkles, ShieldCheck, ScanLine, Smile, BadgeCheck, ScanLine, Baby, Smile];

export function Services() {
  const [selected, setSelected] = useState<(typeof services)[number] | null>(null);

  return (
    <AnimatedSection id="services">
      <div className="container-premium">
        <SectionHeading
          eyebrow="Наши услуги"
          text="Каждое направление построено вокруг диагностики, эстетики и бережного лечения, а не вокруг шаблонного прайса."
          title="Комплексная стоматология в одном цифровом маршруте"
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, index) => {
            const Icon = serviceIcons[index] ?? Sparkles;

            return (
              <motion.article
                className="premium-card group flex min-h-[350px] flex-col overflow-hidden rounded-[28px] sm:min-h-[390px] sm:rounded-[32px]"
                initial={{ opacity: 0, y: 30 }}
                key={service.id}
                transition={{ duration: 0.55, delay: index * 0.035 }}
                viewport={{ once: true, amount: 0.2 }}
                whileHover={{ y: -10, boxShadow: "var(--shadow-lift)" }}
                whileInView={{ opacity: 1, y: 0 }}
              >
                <button
                  className="flex h-full flex-col text-left"
                  onClick={() => setSelected(service)}
                  type="button"
                >
                  <div className="relative m-2 mb-0 aspect-[1.35] overflow-hidden rounded-[22px] bg-slate-100 sm:aspect-[1.18] sm:rounded-[26px]">
                    <Image
                      alt={service.title}
                      className="object-cover transition duration-700 group-hover:scale-110"
                      fill
                      sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 92vw"
                      src={service.image}
                    />
                    <div className={`absolute inset-0 bg-gradient-to-br ${service.accent}`} />
                    <div className="absolute right-4 top-4 flex size-12 items-center justify-center rounded-2xl border border-white/60 bg-white/70 text-ink shadow-lg backdrop-blur-xl">
                      <Icon className="size-5" />
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col p-4 sm:p-5">
                    <h3 className="text-xl font-bold leading-tight text-ink">{service.title}</h3>
                    <p className="mt-3 line-clamp-3 leading-7 text-slate-600">
                      {service.description}
                    </p>
                    <span className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-bold text-teal-accent">
                      Подробнее
                      <span className="size-1.5 rounded-full bg-teal-accent transition group-hover:translate-x-2" />
                    </span>
                  </div>
                </button>
              </motion.article>
            );
          })}
        </div>
      </div>

      <AnimatePresence>
        {selected ? (
          <motion.div
            aria-modal="true"
            className="fixed inset-0 z-[70] flex items-center justify-center bg-ink/42 p-2 backdrop-blur-xl sm:p-4"
            exit={{ opacity: 0 }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            role="dialog"
          >
            <motion.div
              className="relative max-h-[94svh] w-full max-w-4xl overflow-hidden rounded-[28px] bg-white shadow-[0_40px_130px_rgba(0,0,0,0.28)] sm:max-h-[92vh] sm:rounded-[34px]"
              exit={{ opacity: 0, y: 30, scale: 0.97 }}
              initial={{ opacity: 0, y: 30, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.26 }}
            >
              <button
                aria-label="Закрыть"
                className="absolute right-4 top-4 z-10 flex size-11 items-center justify-center rounded-2xl bg-white/80 text-ink shadow-lg backdrop-blur-xl"
                onClick={() => setSelected(null)}
                type="button"
              >
                <X className="size-5" />
              </button>
              <div className="grid max-h-[94svh] overflow-y-auto sm:max-h-[92vh] lg:grid-cols-[0.95fr_1.05fr]">
                <div className="relative min-h-[220px] bg-slate-100 sm:min-h-[320px]">
                  <Image
                    alt={selected.title}
                    className="object-cover"
                    fill
                    sizes="(min-width: 1024px) 42vw, 92vw"
                    src={selected.image}
                  />
                  <div className={`absolute inset-0 bg-gradient-to-br ${selected.accent}`} />
                </div>
                <div className="p-5 sm:p-7 md:p-9">
                  <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-teal-accent">
                    Услуга
                  </p>
                  <h3 className="text-2xl font-semibold leading-tight text-ink sm:text-3xl md:text-4xl">
                    {selected.title}
                  </h3>
                  <p className="mt-5 leading-8 text-slate-600">{selected.details}</p>

                  <div className="mt-7 flex flex-wrap gap-3">
                    <div className="flex items-center gap-2 rounded-full bg-slate-100 px-4 py-2 text-sm font-bold text-slate-700">
                      <Clock3 className="size-4 text-teal-accent" />
                      {selected.duration}
                    </div>
                    <div className="flex items-center gap-2 rounded-full bg-sky-accent/10 px-4 py-2 text-sm font-bold text-slate-700">
                      <CheckCircle2 className="size-4 text-teal-accent" />
                      План до лечения
                    </div>
                  </div>

                  <div className="mt-7 grid gap-3">
                    {selected.bullets.map((item) => (
                      <div
                        className="flex items-center gap-3 rounded-2xl border border-slate-200/80 bg-slate-50 px-4 py-3"
                        key={item}
                      >
                        <span className="flex size-8 items-center justify-center rounded-xl bg-white text-teal-accent shadow-sm">
                          <CheckCircle2 className="size-4" />
                        </span>
                        <span className="font-semibold text-slate-700">{item}</span>
                      </div>
                    ))}
                  </div>

                  <RippleButton className="mt-8 w-full sm:w-auto" href="#appointment">
                    Записаться на услугу
                  </RippleButton>
                </div>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </AnimatedSection>
  );
}
