"use client";

import { motion } from "framer-motion";
import gsap from "gsap";
import { ArrowRight, Check, ChevronDown, ShieldCheck, Sparkles } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { RippleButton } from "@/components/ui/RippleButton";

const heroStats = [
  { value: "15+", label: "лет практики" },
  { value: "98%", label: "рейтинг доверия" },
  { value: "24/7", label: "забота после визита" }
];

export function Hero() {
  const imageRef = useRef<HTMLDivElement | null>(null);
  const cardRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const image = imageRef.current;
    const card = cardRef.current;

    if (!image || !card) {
      return;
    }

    const imageNode = image;
    const cardNode = card;
    const imageY = gsap.quickTo(imageNode, "y", { duration: 0.75, ease: "power3.out" });
    const cardRotate = gsap.quickTo(cardNode, "rotateX", { duration: 0.6, ease: "power3.out" });
    const cardShift = gsap.quickTo(cardNode, "rotateY", { duration: 0.6, ease: "power3.out" });

    function onScroll() {
      imageY(window.scrollY * 0.055);
    }

    function onMove(event: MouseEvent) {
      const rect = cardNode.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      cardRotate(y * -4);
      cardShift(x * 5);
    }

    function onLeave() {
      cardRotate(0);
      cardShift(0);
    }

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    cardNode.addEventListener("mousemove", onMove);
    cardNode.addEventListener("mouseleave", onLeave);

    return () => {
      window.removeEventListener("scroll", onScroll);
      cardNode.removeEventListener("mousemove", onMove);
      cardNode.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <section
      className="relative flex min-h-[100svh] items-center overflow-hidden pb-16 pt-28 sm:pt-32 md:pb-28 md:pt-36"
      id="home"
    >
      <div aria-hidden="true" className="light-ribbon" />
      <div className="container-premium relative z-10 grid items-center gap-9 sm:gap-12 lg:grid-cols-[0.96fr_1.04fr]">
        <motion.div
          animate={{ opacity: 1, y: 0 }}
          initial={{ opacity: 0, y: 36 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="mb-5 inline-flex max-w-full items-start gap-2 rounded-full border border-white/70 bg-white/64 px-4 py-2 text-xs font-bold leading-5 text-slate-700 shadow-sm backdrop-blur-xl sm:mb-6 sm:items-center sm:text-sm">
            <Sparkles className="mt-0.5 size-4 shrink-0 text-teal-accent sm:mt-0" />
            Частная клиника с цифровым протоколом лечения
          </div>
          <h1 className="max-w-4xl text-4xl font-semibold leading-[1.02] tracking-[0px] text-ink sm:text-6xl sm:leading-[0.98] lg:text-7xl">
            Современная стоматология нового поколения
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-7 text-slate-600 sm:mt-7 md:text-xl md:leading-8">
            Профессиональное лечение зубов с использованием новейших технологий и опытных
            врачей.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:gap-4">
            <RippleButton href="#appointment" icon={<Check className="size-4" />} size="lg">
              Записаться
            </RippleButton>
            <RippleButton
              href="#services"
              icon={<ArrowRight className="size-4" />}
              size="lg"
              variant="secondary"
            >
              Наши услуги
            </RippleButton>
          </div>

          <div className="mt-10 grid max-w-2xl grid-cols-3 gap-2 sm:mt-12 sm:gap-3">
            {heroStats.map((stat) => (
              <motion.div
                className="rounded-[24px] border border-white/70 bg-white/58 p-3 shadow-sm backdrop-blur-xl sm:rounded-[28px] sm:p-4"
                key={stat.label}
                whileHover={{ y: -5, scale: 1.02 }}
              >
                <p className="text-xl font-extrabold text-ink sm:text-2xl md:text-3xl">{stat.value}</p>
                <p className="mt-1 text-[11px] font-semibold leading-4 text-slate-500 sm:text-xs sm:leading-5 md:text-sm">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          animate={{ opacity: 1, x: 0, scale: 1 }}
          className="relative"
          initial={{ opacity: 0, x: 46, scale: 0.98 }}
          transition={{ duration: 0.95, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        >
          <div
            className="relative mx-auto max-w-[680px] [perspective:1000px]"
            ref={cardRef}
          >
            <div
              className="relative overflow-hidden rounded-[28px] border border-white/80 bg-white/72 p-2 shadow-[0_40px_120px_rgba(15,23,42,0.18)] backdrop-blur-2xl sm:rounded-[34px] sm:p-3"
              ref={imageRef}
            >
              <div className="relative aspect-[0.98] overflow-hidden rounded-[22px] bg-slate-100 sm:aspect-[1.18] sm:rounded-[26px] md:aspect-[1.25]">
                <Image
                  alt="Счастливая девушка с красивой улыбкой в современной стоматологической клинике"
                  className="object-cover"
                  fill
                  priority
                  sizes="(min-width: 1024px) 52vw, 92vw"
                  src="/images/hero-smile.png"
                />
                <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(255,255,255,0.18),transparent_40%),linear-gradient(0deg,rgba(15,23,42,0.18),transparent_38%)]" />
              </div>
            </div>

            <motion.div
              animate={{ y: [0, -10, 0] }}
              className="glass-panel mt-3 rounded-[24px] p-4 sm:absolute sm:-bottom-6 sm:left-4 sm:mt-0 sm:max-w-[270px] sm:rounded-[28px] md:left-8"
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            >
              <div className="flex items-start gap-3">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-ink text-white">
                  <ShieldCheck className="size-5" />
                </span>
                <div>
                  <p className="font-bold text-ink">Комфорт без тревоги</p>
                  <p className="mt-1 text-sm leading-5 text-slate-500">
                    Бережная анестезия и персональный врач-координатор.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>

      <motion.a
        animate={{ y: [0, 10, 0] }}
        aria-label="Прокрутить ниже"
        className="absolute bottom-5 left-1/2 z-20 hidden -translate-x-1/2 items-center gap-2 rounded-full border border-white/70 bg-white/58 px-4 py-2 text-sm font-semibold text-slate-500 shadow-sm backdrop-blur-xl md:flex"
        href="#benefits"
        transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
      >
        <ChevronDown className="size-4" />
        Пролистайте
      </motion.a>
    </section>
  );
}
