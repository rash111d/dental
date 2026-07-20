"use client";

import { AnimatePresence, motion } from "framer-motion";
import { CalendarCheck, CheckCircle2, X } from "lucide-react";
import { FormEvent, useState } from "react";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { RippleButton } from "@/components/ui/RippleButton";
import { services } from "@/lib/data";

const fieldClass =
  "w-full rounded-[18px] border border-slate-200 bg-white/78 px-4 py-3.5 text-ink outline-none transition placeholder:text-slate-400 focus:border-sky-accent focus:ring-4 focus:ring-sky-accent/12 sm:rounded-[22px] sm:py-4";

export function AppointmentForm() {
  const [success, setSuccess] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    event.currentTarget.reset();
    setSuccess(true);
  }

  return (
    <AnimatedSection
      className="overflow-hidden bg-[linear-gradient(135deg,#0f172a,#105264_48%,#14b8a6)] text-white"
      id="appointment"
    >
      <div className="container-premium grid gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:items-start">
        <div>
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.22em] text-sky-200">
            Форма записи
          </p>
          <h2 className="text-3xl font-semibold leading-[1.08] tracking-[0px] sm:text-4xl md:text-5xl">
            Выберите удобное время, а мы соберем лучший маршрут лечения
          </h2>
          <p className="mt-4 text-base leading-7 text-white/74 sm:mt-5 sm:text-lg sm:leading-8">
            Администратор свяжется с вами, уточнит запрос и предложит врача по специализации.
          </p>
          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {["Ответ в течение 15 минут", "Персональный врач-координатор"].map((item) => (
              <div
                className="rounded-[24px] border border-white/14 bg-white/10 p-4 backdrop-blur-xl"
                key={item}
              >
                <CheckCircle2 className="mb-3 size-5 text-sky-200" />
                <p className="font-bold">{item}</p>
              </div>
            ))}
          </div>
        </div>

        <form
          className="rounded-[28px] border border-white/18 bg-white/88 p-4 text-ink shadow-[0_40px_120px_rgba(0,0,0,0.2)] backdrop-blur-2xl sm:rounded-[34px] sm:p-5 md:p-7"
          onSubmit={handleSubmit}
        >
          <div className="grid gap-4 md:grid-cols-2">
            <label>
              <span className="mb-2 block text-sm font-bold text-slate-600">Имя</span>
              <input className={fieldClass} name="name" placeholder="Ваше имя" required />
            </label>
            <label>
              <span className="mb-2 block text-sm font-bold text-slate-600">Телефон</span>
              <input className={fieldClass} name="phone" placeholder="+7 900 000-00-00" required />
            </label>
            <label className="md:col-span-2">
              <span className="mb-2 block text-sm font-bold text-slate-600">Услуга</span>
              <select className={fieldClass} defaultValue="" name="service" required>
                <option disabled value="">
                  Выберите услугу
                </option>
                {services.map((service) => (
                  <option key={service.id} value={service.title}>
                    {service.title}
                  </option>
                ))}
              </select>
            </label>
            <label>
              <span className="mb-2 block text-sm font-bold text-slate-600">Дата</span>
              <input className={fieldClass} name="date" required type="date" />
            </label>
            <label>
              <span className="mb-2 block text-sm font-bold text-slate-600">Время</span>
              <input className={fieldClass} name="time" required type="time" />
            </label>
            <label className="md:col-span-2">
              <span className="mb-2 block text-sm font-bold text-slate-600">Комментарий</span>
              <textarea
                className={`${fieldClass} min-h-32 resize-none`}
                name="comment"
                placeholder="Коротко опишите запрос"
              />
            </label>
          </div>
          <RippleButton
            className="mt-6 w-full"
            icon={<CalendarCheck className="size-4" />}
            size="lg"
            type="submit"
          >
            Записаться
          </RippleButton>
        </form>
      </div>

      <AnimatePresence>
        {success ? (
          <motion.div
            className="fixed inset-0 z-[80] flex items-center justify-center bg-ink/46 p-4 text-ink backdrop-blur-xl"
            exit={{ opacity: 0 }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            role="dialog"
            aria-modal="true"
          >
            <motion.div
              className="relative w-full max-w-md rounded-[34px] bg-white p-8 text-center shadow-[0_40px_120px_rgba(0,0,0,0.26)]"
              exit={{ opacity: 0, y: 24, scale: 0.96 }}
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
            >
              <button
                aria-label="Закрыть"
                className="absolute right-4 top-4 flex size-10 items-center justify-center rounded-2xl bg-slate-100 text-ink"
                onClick={() => setSuccess(false)}
                type="button"
              >
                <X className="size-5" />
              </button>
              <div className="mx-auto mb-5 flex size-16 items-center justify-center rounded-[24px] bg-teal-accent/12 text-teal-accent">
                <CheckCircle2 className="size-8" />
              </div>
              <h3 className="text-3xl font-semibold text-ink">Заявка отправлена</h3>
              <p className="mt-4 leading-7 text-slate-600">
                Мы свяжемся с вами и подберем удобное время визита.
              </p>
              <RippleButton className="mt-7 w-full" onClick={() => setSuccess(false)}>
                Отлично
              </RippleButton>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </AnimatedSection>
  );
}
