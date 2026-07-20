import { Camera, Mail, MapPin, MessageCircle, Phone, Send, Video } from "lucide-react";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { RippleButton } from "@/components/ui/RippleButton";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { contactItems } from "@/lib/data";

const contactIcons = [MapPin, Phone, MessageCircle, Mail];

export function Contacts() {
  return (
    <AnimatedSection className="pb-20" id="contacts">
      <div className="container-premium">
        <SectionHeading
          eyebrow="Контакты"
          text="Находимся в тихом центре, принимаем по записи и всегда оставляем время на спокойную консультацию."
          title="Запланируйте визит в Aurelia Dental"
        />

        <div className="grid gap-6 lg:grid-cols-[0.82fr_1.18fr]">
          <div className="grid gap-4">
            {contactItems.map((item, index) => {
              const Icon = contactIcons[index] ?? Phone;
              return (
                <div className="premium-card rounded-[24px] p-4 sm:rounded-[28px] sm:p-5" key={item.label}>
                  <div className="flex items-center gap-4">
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-sky-accent/12 text-ink sm:size-12">
                      <Icon className="size-5" />
                    </span>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-[0.14em] text-slate-400 sm:text-sm sm:tracking-[0.18em]">
                        {item.label}
                      </p>
                      <p className="mt-1 font-bold text-ink">{item.value}</p>
                    </div>
                  </div>
                </div>
              );
            })}

            <div className="premium-card rounded-[24px] p-4 sm:rounded-[28px] sm:p-5">
              <p className="mb-4 text-sm font-bold uppercase tracking-[0.18em] text-slate-400">
                Соцсети
              </p>
              <div className="mb-5 flex gap-3">
                {[
                  { icon: Camera, label: "Instagram" },
                  { icon: Send, label: "Telegram" },
                  { icon: Video, label: "YouTube" }
                ].map(({ icon: Icon, label }) => (
                  <a
                    aria-label={label}
                    className="flex size-12 items-center justify-center rounded-2xl border border-slate-200 bg-white text-slate-600 shadow-sm transition hover:-translate-y-1 hover:border-teal-accent/50 hover:text-ink hover:shadow-lg"
                    href="#contacts"
                    key={label}
                  >
                    <Icon className="size-5" />
                  </a>
                ))}
              </div>
              <RippleButton className="w-full" href="#appointment">
                Записаться
              </RippleButton>
            </div>
          </div>

          <div className="premium-card overflow-hidden rounded-[28px] p-2 sm:rounded-[34px] sm:p-3">
            <iframe
              aria-label="Google Map"
              className="map-frame h-[360px] w-full rounded-[22px] border-0 sm:h-[520px] sm:rounded-[26px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              src="https://www.google.com/maps?q=%D0%9C%D0%BE%D1%81%D0%BA%D0%B2%D0%B0%20%D0%9F%D1%80%D0%B5%D1%87%D0%B8%D1%81%D1%82%D0%B5%D0%BD%D0%BA%D0%B0%2024&output=embed"
              title="Aurelia Dental на карте"
            />
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
