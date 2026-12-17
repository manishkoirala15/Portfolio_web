"use client";

import { motion, useReducedMotion } from "framer-motion";

interface SectionHeadingProps {
  title: string;
}

/**
 * Poppins section heading with a 40px x 3px blue underline.
 */
export function SectionHeading({ title }: SectionHeadingProps) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      initial={prefersReduced ? false : { opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.4 }}
      className="mb-10"
    >
      <h2 className="font-heading text-2xl font-semibold tracking-tight text-[#0f172a] dark:text-[#e8edf5] sm:text-3xl">
        {title}
      </h2>
      <div className="mt-3 h-[3px] w-10 bg-[#2563eb] dark:bg-[#3b82f6]" />
    </motion.div>
  );
}
