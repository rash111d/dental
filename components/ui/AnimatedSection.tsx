"use client";

import { motion, type HTMLMotionProps } from "framer-motion";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type AnimatedSectionProps = HTMLMotionProps<"section"> & {
  children: ReactNode;
  className?: string;
  id?: string;
};

export function AnimatedSection({
  children,
  className,
  id,
  ...props
}: AnimatedSectionProps) {
  return (
    <motion.section
      className={cn("section-space relative", className)}
      id={id}
      initial={{ opacity: 0, y: 42, scale: 0.985 }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      viewport={{ once: true, amount: 0.18 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      {...props}
    >
      {children}
    </motion.section>
  );
}
