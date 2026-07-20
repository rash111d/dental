"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { useEffect, useState } from "react";

export function LoadingScreen() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => setVisible(false), 980);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          className="fixed inset-0 z-[90] flex items-center justify-center bg-white"
          exit={{ opacity: 0, scale: 1.015 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
        >
          <div className="absolute inset-0 bg-[linear-gradient(115deg,rgba(56,189,248,0.14),transparent_36rem),linear-gradient(245deg,rgba(20,184,166,0.12),transparent_34rem)]" />
          <motion.div
            animate={{ opacity: 1, y: 0 }}
            className="relative w-[min(90vw,440px)] rounded-[26px] border border-slate-200/70 bg-white/72 p-5 shadow-[0_32px_100px_rgba(15,23,42,0.14)] backdrop-blur-2xl sm:rounded-[32px] sm:p-7"
            initial={{ opacity: 0, y: 18 }}
          >
            <div className="mb-6 flex items-center gap-3 sm:mb-7">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-ink text-white sm:size-12">
                <Sparkles className="size-5" />
              </span>
              <div>
                <p className="text-base font-bold text-ink sm:text-lg">Aurelia Dental</p>
                <p className="text-sm text-slate-500">Подготавливаем премиальный интерфейс</p>
              </div>
            </div>
            <div className="space-y-3">
              <div className="skeleton-shimmer h-4 w-4/5 rounded-full" />
              <div className="skeleton-shimmer h-4 w-2/3 rounded-full" />
              <div className="grid grid-cols-3 gap-3 pt-3">
                <div className="skeleton-shimmer h-16 rounded-[20px] sm:h-20 sm:rounded-[24px]" />
                <div className="skeleton-shimmer h-16 rounded-[20px] sm:h-20 sm:rounded-[24px]" />
                <div className="skeleton-shimmer h-16 rounded-[20px] sm:h-20 sm:rounded-[24px]" />
              </div>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
