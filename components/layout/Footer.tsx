import { Camera, Send, Sparkles, Video } from "lucide-react";
import { navItems } from "@/lib/data";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200/80 bg-white/78 py-10 sm:py-12">
      <div className="container-premium">
        <div className="grid gap-7 sm:gap-8 md:grid-cols-[1.2fr_1fr_1fr] md:items-start">
          <div>
            <a className="mb-4 flex items-center gap-3" href="#home" aria-label="Aurelia Dental">
              <span className="flex size-11 items-center justify-center rounded-2xl bg-ink text-white">
                <Sparkles className="size-5" />
              </span>
              <span>
                <span className="block text-lg font-extrabold text-ink">Aurelia Dental</span>
                <span className="block text-sm text-slate-500">Стоматология нового поколения</span>
              </span>
            </a>
            <p className="max-w-sm text-sm leading-7 text-slate-500">
              Частная клиника с цифровой диагностикой, бережными протоколами и эстетикой
              улыбки мирового уровня.
            </p>
          </div>

          <div>
            <p className="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-slate-400">
              Навигация
            </p>
            <div className="grid gap-3 text-sm font-semibold text-slate-600">
              {navItems.map((item) => (
                <a className="transition hover:text-ink" href={item.href} key={item.href}>
                  {item.label}
                </a>
              ))}
            </div>
          </div>

          <div>
            <p className="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-slate-400">
              Соцсети
            </p>
            <div className="flex gap-3">
              {[
                { icon: Camera, label: "Instagram" },
                { icon: Send, label: "Telegram" },
                { icon: Video, label: "YouTube" }
              ].map(({ icon: Icon, label }) => (
                <a
                  aria-label={label}
                  className="flex size-11 items-center justify-center rounded-2xl border border-slate-200 bg-white text-slate-600 shadow-sm transition hover:-translate-y-1 hover:border-teal-accent/50 hover:text-ink hover:shadow-lg"
                  href="#contacts"
                  key={label}
                >
                  <Icon className="size-5" />
                </a>
              ))}
            </div>
            <a className="mt-5 block text-sm font-semibold text-slate-500 hover:text-ink" href="#">
              Политика конфиденциальности
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-3 border-t border-slate-200/80 pt-6 text-xs leading-6 text-slate-500 sm:mt-10 sm:text-sm md:flex-row md:items-center md:justify-between">
          <p>© {year} Aurelia Dental. Все права защищены.</p>
          <p>Медицинская лицензия: ЛО-77-01-000000</p>
        </div>
      </div>
    </footer>
  );
}
