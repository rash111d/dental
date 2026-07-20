"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Menu, Sparkles, X } from "lucide-react";
import { useEffect, useState } from "react";
import { navItems } from "@/lib/data";
import { cn } from "@/lib/utils";
import { RippleButton } from "@/components/ui/RippleButton";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 24);
    }

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled ? "py-2 sm:py-3" : "py-4 sm:py-5"
      )}
    >
      <div className="container-premium">
        <nav
          aria-label="Основная навигация"
          className={cn(
            "flex items-center justify-between rounded-[24px] border px-4 py-3 transition-all duration-300 sm:rounded-[28px] md:px-5",
            scrolled
              ? "border-white/60 bg-white/72 shadow-[0_18px_70px_rgba(15,23,42,0.11)] backdrop-blur-2xl"
              : "border-transparent bg-white/20"
          )}
        >
          <a className="flex items-center gap-3" href="#home" aria-label="Aurelia Dental">
            <span className="flex size-11 items-center justify-center rounded-2xl bg-ink text-white shadow-lg shadow-slate-900/20">
              <Sparkles className="size-5" />
            </span>
            <span className="leading-none">
              <span className="block text-base font-extrabold text-ink">Aurelia</span>
              <span className="block text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
                Dental
              </span>
            </span>
          </a>

          <div className="hidden items-center gap-1 rounded-full border border-slate-200/70 bg-white/48 p-1 text-sm font-semibold text-slate-600 backdrop-blur-xl lg:flex">
            {navItems.map((item) => (
              <a
                className="rounded-full px-4 py-2 transition hover:bg-white hover:text-ink"
                href={item.href}
                key={item.href}
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="hidden items-center gap-3 lg:flex">
            <RippleButton href="#appointment" size="md">
              Записаться
            </RippleButton>
          </div>

          <button
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Закрыть меню" : "Открыть меню"}
            className="flex size-11 items-center justify-center rounded-2xl border border-slate-200/80 bg-white/70 text-ink shadow-sm lg:hidden"
            onClick={() => setMenuOpen((current) => !current)}
            type="button"
          >
            {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </nav>
      </div>

      <AnimatePresence>
        {menuOpen ? (
          <motion.div
            animate={{ opacity: 1, y: 0 }}
            className="container-premium lg:hidden"
            exit={{ opacity: 0, y: -14 }}
            initial={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.24 }}
          >
            <div className="mt-3 max-h-[calc(100svh-112px)] overflow-y-auto rounded-[24px] border border-white/70 bg-white/90 p-3 shadow-[0_20px_70px_rgba(15,23,42,0.12)] backdrop-blur-2xl sm:rounded-[28px]">
              {navItems.map((item) => (
                <a
                  className="block rounded-2xl px-4 py-3 font-semibold text-slate-700 transition hover:bg-slate-50 hover:text-ink"
                  href={item.href}
                  key={item.href}
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                </a>
              ))}
              <RippleButton
                className="mt-2 w-full"
                href="#appointment"
                onClick={() => setMenuOpen(false)}
              >
                Записаться
              </RippleButton>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
