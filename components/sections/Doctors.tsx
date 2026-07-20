"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Award, CalendarCheck, Stethoscope, X } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { RippleButton } from "@/components/ui/RippleButton";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { doctors } from "@/lib/data";

export function Doctors() {
  const [selected, setSelected] = useState<(typeof doctors)[number] | null>(null);

  return (
    <AnimatedSection
      className="bg-[linear-gradient(180deg,transparent,#f7f8fa_22%,#f7f8fa_78%,transparent)]"
      id="doctors"
    >
      <div className="container-premium">
        <SectionHeading
          align="center"
          eyebrow="Наши врачи"
          text="Команда узких специалистов, которые работают вместе над одним прогнозируемым результатом."
          title="Врачи, которым доверяют сложные улыбки"
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {doctors.map((doctor, index) => (
            <motion.article
              className="premium-card group overflow-hidden rounded-[32px]"
              initial={{ opacity: 0, y: 28 }}
              key={doctor.name}
              transition={{ duration: 0.55, delay: index * 0.06 }}
              viewport={{ once: true, amount: 0.25 }}
              whileHover={{ y: -10 }}
              whileInView={{ opacity: 1, y: 0 }}
            >
              <div className="relative m-2 aspect-[0.82] overflow-hidden rounded-[26px] bg-slate-100">
                <Image
                  alt={doctor.name}
                  className="object-cover transition duration-700 group-hover:scale-110"
                  fill
                  sizes="(min-width: 1024px) 24vw, (min-width: 640px) 50vw, 92vw"
                  src={doctor.image}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/50 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 rounded-2xl bg-white/78 px-3 py-2 text-sm font-bold text-ink shadow-lg backdrop-blur-xl">
                  Опыт {doctor.experience}
                </div>
              </div>
              <div className="p-5">
                <h3 className="text-xl font-bold text-ink">{doctor.name}</h3>
                <p className="mt-2 min-h-[52px] text-sm leading-6 text-slate-600">
                  {doctor.specialization}
                </p>
                <RippleButton
                  className="mt-5 w-full"
                  onClick={() => setSelected(doctor)}
                  variant="secondary"
                >
                  Подробнее
                </RippleButton>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selected ? (
          <motion.div
            className="fixed inset-0 z-[70] flex items-center justify-center bg-ink/42 p-4 backdrop-blur-xl"
            exit={{ opacity: 0 }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            role="dialog"
            aria-modal="true"
          >
            <motion.div
              className="relative grid max-h-[94svh] w-full max-w-3xl overflow-y-auto overflow-x-hidden rounded-[28px] bg-white shadow-[0_40px_130px_rgba(0,0,0,0.28)] sm:rounded-[34px] md:grid-cols-[0.86fr_1.14fr]"
              exit={{ opacity: 0, y: 24, scale: 0.98 }}
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
            >
              <button
                aria-label="Закрыть"
                className="absolute right-4 top-4 z-10 flex size-11 items-center justify-center rounded-2xl bg-white/80 text-ink shadow-lg backdrop-blur-xl"
                onClick={() => setSelected(null)}
                type="button"
              >
                <X className="size-5" />
              </button>
              <div className="relative min-h-[300px] bg-slate-100 sm:min-h-[360px]">
                <Image alt={selected.name} className="object-cover" fill src={selected.image} />
              </div>
              <div className="p-5 sm:p-8">
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-teal-accent">
                  Специалист
                </p>
                <h3 className="mt-3 text-2xl font-semibold text-ink sm:text-3xl">{selected.name}</h3>
                <p className="mt-3 leading-7 text-slate-600">{selected.specialization}</p>
                <p className="mt-5 leading-8 text-slate-600">{selected.bio}</p>
                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  <div className="rounded-2xl bg-slate-50 p-4">
                    <Award className="mb-3 size-5 text-teal-accent" />
                    <p className="text-sm font-bold text-ink">Опыт {selected.experience}</p>
                  </div>
                  <div className="rounded-2xl bg-slate-50 p-4">
                    <Stethoscope className="mb-3 size-5 text-teal-accent" />
                    <p className="text-sm font-bold text-ink">Цифровой протокол</p>
                  </div>
                </div>
                <RippleButton className="mt-7" href="#appointment" icon={<CalendarCheck className="size-4" />}>
                  Записаться к врачу
                </RippleButton>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </AnimatedSection>
  );
}
