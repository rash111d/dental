import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  text?: string;
  align?: "left" | "center";
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  text,
  align = "left",
  className
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "mb-10 max-w-3xl",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      <p className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-teal-accent sm:mb-4 sm:tracking-[0.22em]">
        {eyebrow}
      </p>
      <h2 className="text-3xl font-semibold leading-[1.08] tracking-[0px] text-ink sm:text-4xl md:text-5xl">
        {title}
      </h2>
      {text ? (
        <p className="mt-4 text-base leading-7 text-slate-600 sm:mt-5 md:text-lg md:leading-8">{text}</p>
      ) : null}
    </div>
  );
}
