"use client";

import { motion, useReducedMotion } from "framer-motion";
import { portfolioData } from "@/data/portfolio";
import { SectionHeading } from "./SectionHeading";

/**
 * Two-column About section with bio paragraphs on the left
 * and plain label/value info rows on the right.
 */
export function About() {
  const { about } = portfolioData;
  const prefersReduced = useReducedMotion();

  return (
    <section id="about" className="py-24">
      <div className="mx-auto max-w-[1100px] px-4 sm:px-6 lg:px-8">
        <SectionHeading title={about.heading} />

        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4 }}
          className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start"
        >
          {/* Left: Bio Text */}
          <div className="space-y-4 lg:col-span-7">
            {about.paragraphs.map((paragraph, idx) => (
              <p
                key={idx}
                className="text-base leading-relaxed text-[#64748b] dark:text-[#93a1b8]"
              >
                {paragraph}
              </p>
            ))}
          </div>

          {/* Right: Info Card */}
          <div className="flat-card p-6 sm:p-7 lg:col-span-5">
            <dl className="divide-y divide-[#e2e8f0] dark:divide-[#1f2c47]">
              {about.infoCard.map((item) => (
                <div key={item.label} className="py-3 first:pt-0 last:pb-0">
                  <dt className="text-xs font-medium text-[#64748b] dark:text-[#93a1b8]">
                    {item.label}
                  </dt>
                  <dd className="mt-1 break-words text-sm font-medium text-[#0f172a] dark:text-[#e8edf5]">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
