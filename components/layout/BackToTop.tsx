"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";

export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    function onScroll() {
      setVisible(window.scrollY > 720);
    }

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible ? (
        <motion.a
          aria-label="Наверх"
          className="fixed bottom-5 right-5 z-40 flex size-12 items-center justify-center rounded-2xl border border-white/70 bg-ink text-white shadow-[0_20px_60px_rgba(15,23,42,0.26)] backdrop-blur-xl"
          exit={{ opacity: 0, y: 16, scale: 0.9 }}
          href="#home"
          initial={{ opacity: 0, y: 16, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          whileHover={{ y: -3 }}
        >
          <ArrowUp className="size-5" />
        </motion.a>
      ) : null}
    </AnimatePresence>
  );
}
