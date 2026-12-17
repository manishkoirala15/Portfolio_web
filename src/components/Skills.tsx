"use client";

import { motion, useReducedMotion } from "framer-motion";
import { portfolioData } from "@/data/portfolio";
import { SectionHeading } from "./SectionHeading";
import { TechIcon } from "./TechIcon";

/**
 * Technical Skills grouped into four category cards with official brand-colored icon tiles.
 */
export function Skills() {
  const { skills } = portfolioData;
  const prefersReduced = useReducedMotion();

  return (
    <section id="skills" className="py-24">
      <div className="mx-auto max-w-[1100px] px-4 sm:px-6 lg:px-8">
        <SectionHeading title={skills.heading} />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {skills.categories.map((category, idx) => (
            <motion.div
              key={category.title}
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="flat-card p-6"
            >
              <h3 className="font-heading text-base font-semibold text-[#0f172a] dark:text-[#e8edf5]">
                {category.title}
              </h3>

              <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {category.skills.map((skill) => (
                  <div
                    key={skill.name}
                    className="flex flex-col items-center justify-center gap-2.5 rounded-xl border border-[#e2e8f0] bg-[#f7f9fc] px-3 py-4 text-center transition-all duration-200 hover:-translate-y-0.5 hover:border-[#2563eb] dark:border-[#1f2c47] dark:bg-[#0b1220] dark:hover:border-[#3b82f6]"
                  >
                    <TechIcon iconKey={skill.iconKey} size={32} />
                    <span className="text-xs font-medium text-[#0f172a] dark:text-[#e8edf5]">
                      {skill.name}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
