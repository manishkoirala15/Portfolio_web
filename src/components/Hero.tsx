"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { portfolioData } from "@/data/portfolio";

/**
 * Two-column Hero section with Poppins heading, gold left-bordered Hult Prize line,
 * rectangular 8px buttons, and a round profile photo with 4px blue border + 1px offset ring.
 */
export function Hero() {
  const { hero } = portfolioData;
  const prefersReduced = useReducedMotion();

  return (
    <section id="home" className="py-20 sm:py-24">
      <div className="mx-auto grid max-w-[1100px] grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-8">
        {/* Left Content */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="order-2 space-y-5 lg:order-1 lg:col-span-7"
        >
          <p className="text-sm font-medium text-[#2563eb] dark:text-[#3b82f6]">
            {hero.greeting}
          </p>

          <h1 className="font-heading text-4xl font-semibold tracking-tight text-[#0f172a] dark:text-white sm:text-5xl">
            {hero.name}
          </h1>

          <p className="font-heading text-lg font-medium text-[#0f172a]/85 dark:text-[#e8edf5]/90 sm:text-xl">
            {hero.subtitle}
          </p>

          <p className="max-w-xl text-base leading-relaxed text-[#64748b] dark:text-[#93a1b8]">
            {hero.bio}
          </p>

          <p className="border-l-2 border-[#f5b942] pl-3 text-sm font-medium text-[#0f172a] dark:text-[#e8edf5]">
            {hero.badge}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href={hero.cvPath}
              download="Manish_Koirala_CV.pdf"
              className="btn-primary inline-flex items-center px-5 py-2.5 text-sm font-medium focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563eb] dark:focus-visible:ring-[#3b82f6]"
            >
              Download CV
            </a>

            <a
              href="#contact"
              className="btn-outline inline-flex items-center px-5 py-2.5 text-sm font-medium focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563eb] dark:focus-visible:ring-[#3b82f6]"
            >
              Contact Me
            </a>

            <a
              href={hero.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline inline-flex items-center px-5 py-2.5 text-sm font-medium focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563eb] dark:focus-visible:ring-[#3b82f6]"
            >
              GitHub
            </a>
          </div>
        </motion.div>

        {/* Right Round Profile Photo */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.08 }}
          className="order-1 flex justify-center py-4 lg:order-2 lg:col-span-5 lg:justify-end"
        >
          <div className="relative h-[240px] w-[240px] overflow-hidden rounded-full border-4 border-[#2563eb] shadow-[0_20px_40px_rgba(0,0,0,0.35)] outline outline-1 outline-offset-[12px] outline-[#2563eb] dark:border-[#3b82f6] dark:outline-[#3b82f6] sm:h-[300px] sm:w-[300px] lg:h-[340px] lg:w-[340px]">
            <Image
              src={hero.profileImage}
              alt={`${hero.name} profile photo`}
              fill
              quality={90}
              priority
              sizes="(max-width: 640px) 240px, (max-width: 1024px) 300px, 340px"
              className="object-cover object-[center_top]"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
