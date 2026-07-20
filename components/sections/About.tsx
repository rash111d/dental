"use client";

import { motion, useInView } from "framer-motion";
import { Microscope, Play, ScanLine } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { stats } from "@/lib/data";

function AnimatedCounter({
  value,
  suffix
}: {
  value: number;
  suffix: string;
}) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) {
      return;
    }

    const duration = 1450;
    const start = performance.now();

    function tick(now: number) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.floor(eased * value));

      if (progress < 1) {
        requestAnimationFrame(tick);
      }
    }

    requestAnimationFrame(tick);
  }, [inView, value]);

  return (
    <span ref={ref}>
      {display.toLocaleString("ru-RU")}
      {suffix}
    </span>
  );
}

export function About() {
  return (
    <AnimatedSection className="overflow-hidden bg-[linear-gradient(180deg,transparent,#f7f8fa_24%,#f7f8fa_76%,transparent)]" id="about">
      <div className="container-premium grid items-center gap-10 sm:gap-12 lg:grid-cols-[1.05fr_0.95fr]">
        <motion.div className="relative" whileHover={{ scale: 1.01 }}>
          <div className="relative overflow-hidden rounded-[28px] border border-white/80 bg-white p-2 shadow-[0_38px_110px_rgba(15,23,42,0.14)] sm:rounded-[34px] sm:p-3">
            <div className="relative aspect-[0.96] overflow-hidden rounded-[22px] sm:aspect-[1.16] sm:rounded-[26px]">
              <Image
                alt="Современный стоматологический кабинет с цифровым оборудованием"
                className="object-cover"
                fill
                sizes="(min-width: 1024px) 50vw, 92vw"
                src="/images/clinic-interior.png"
              />
            </div>
          </div>

          <motion.div
            className="glass-panel mt-3 rounded-[24px] p-4 sm:absolute sm:-right-3 sm:top-7 sm:mt-0 sm:max-w-[250px] sm:rounded-[28px] md:right-6"
            initial={{ opacity: 0, x: 22 }}
            transition={{ delay: 0.3, duration: 0.55 }}
            viewport={{ once: true }}
            whileInView={{ opacity: 1, x: 0 }}
          >
            <div className="flex items-center gap-3">
              <span className="flex size-11 items-center justify-center rounded-2xl bg-ink text-white">
                <ScanLine className="size-5" />
              </span>
              <div>
                <p className="font-bold text-ink">3D-диагностика</p>
                <p className="text-sm text-slate-500">план лечения до первого вмешательства</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="glass-panel mt-3 rounded-[24px] p-4 sm:absolute sm:-bottom-6 sm:left-4 sm:mt-0 sm:rounded-[28px]"
            initial={{ opacity: 0, y: 22 }}
            transition={{ delay: 0.42, duration: 0.55 }}
            viewport={{ once: true }}
            whileInView={{ opacity: 1, y: 0 }}
          >
            <div className="flex items-center gap-3">
              <span className="flex size-11 items-center justify-center rounded-2xl bg-white text-ink shadow-inner">
                <Play className="size-5 fill-current" />
              </span>
              <div>
                <p className="font-bold text-ink">Фото-протокол</p>
                <p className="text-sm text-slate-500">каждый этап прозрачен</p>
              </div>
            </div>
          </motion.div>
        </motion.div>

        <div>
          <SectionHeading
            eyebrow="О клинике"
            text="Aurelia Dental объединяет точную диагностику, цифровое планирование и человеческое отношение. Мы не продаем процедуры, а собираем персональный маршрут к здоровой и красивой улыбке."
            title="Клиника, где технологии работают на спокойствие пациента"
          />

          <div className="mb-6 grid gap-4 rounded-[26px] border border-slate-200/80 bg-white/72 p-4 shadow-sm backdrop-blur-xl sm:mb-8 sm:grid-cols-2 sm:rounded-[30px] sm:p-5">
            <div className="flex gap-3">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-sky-accent/12 text-ink">
                <Microscope className="size-5" />
              </span>
              <p className="text-sm leading-7 text-slate-600">
                Лечение под микроскопом помогает сохранить здоровые ткани и контролировать
                точность.
              </p>
            </div>
            <div className="flex gap-3">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-teal-accent/12 text-ink">
                <ScanLine className="size-5" />
              </span>
              <p className="text-sm leading-7 text-slate-600">
                Цифровые слепки и КТ уменьшают количество примерок и повышают предсказуемость.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            {stats.map((stat, index) => (
              <motion.div
                className="premium-card rounded-[24px] p-4 sm:rounded-[28px] sm:p-5"
                initial={{ opacity: 0, y: 20 }}
                key={stat.label}
                transition={{ delay: index * 0.06, duration: 0.52 }}
                viewport={{ once: true }}
                whileHover={{ y: -6 }}
                whileInView={{ opacity: 1, y: 0 }}
              >
                <p className="text-2xl font-extrabold text-ink sm:text-3xl md:text-4xl">
                  <AnimatedCounter suffix={stat.suffix} value={stat.value} />
                </p>
                <p className="mt-2 text-xs font-semibold leading-5 text-slate-500 sm:text-sm">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
