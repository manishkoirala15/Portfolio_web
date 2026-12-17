"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Trophy } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { SectionHeading } from "./SectionHeading";

/**
 * Minimal vertical timeline for Experience (1px line + blue dots)
 * and Achievements cards (gold top border + trophy for Hult Prize, blue top border for AI Hackathon).
 */
export function Experience() {
  const { experience } = portfolioData;
  const prefersReduced = useReducedMotion();

  return (
    <section id="experience" className="py-24">
      <div className="mx-auto max-w-[1100px] px-4 sm:px-6 lg:px-8">
        <SectionHeading title={experience.heading} />

        <div className="relative max-w-3xl space-y-10 pl-7">
          {/* 1px vertical line */}
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-[4px] top-2 w-px bg-[#e2e8f0] dark:bg-[#1f2c47]"
          />

          {experience.timeline.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="relative"
            >
              {/* Small blue dot */}
              <span
                aria-hidden="true"
                className="absolute -left-7 top-1.5 h-2.5 w-2.5 rounded-full bg-[#2563eb] dark:bg-[#3b82f6]"
              />

              <div className="space-y-1.5">
                <p className="text-xs font-medium text-[#64748b] dark:text-[#93a1b8]">
                  {item.period}
                </p>
                <h3 className="font-heading text-base font-semibold text-[#0f172a] dark:text-[#e8edf5]">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#64748b] dark:text-[#93a1b8]">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Achievements */}
        <div id="achievements" className="mt-24">
          <h3 className="font-heading text-xl font-semibold text-[#0f172a] dark:text-[#e8edf5] sm:text-2xl">
            {experience.achievementsHeading}
          </h3>
          <div className="mt-3 h-[3px] w-10 bg-[#2563eb] dark:bg-[#3b82f6]" />

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {experience.achievements.map((ach, idx) => {
              const isHultPrize = ach.title.toLowerCase().includes("hult prize");
              return (
                <motion.div
                  key={ach.id}
                  initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  className={`flat-card flat-card-hover border-t-2 p-6 ${
                    isHultPrize
                      ? "border-t-[#f5b942] dark:border-t-[#f5b942]"
                      : "border-t-[#2563eb] dark:border-t-[#3b82f6]"
                  }`}
                >
                  {isHultPrize && (
                    <Trophy
                      className="mb-3 h-4 w-4 text-[#f5b942]"
                      aria-hidden="true"
                    />
                  )}
                  <h4 className="font-heading text-sm font-semibold leading-snug text-[#0f172a] dark:text-[#e8edf5]">
                    {ach.title}
                  </h4>
                  {ach.detail && (
                    <p className="mt-2 text-xs text-[#64748b] dark:text-[#93a1b8]">
                      {ach.detail}
                    </p>
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
