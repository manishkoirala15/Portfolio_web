"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { isProvided, portfolioData, ProjectItem } from "@/data/portfolio";
import { SectionHeading } from "./SectionHeading";
import { getTechIconKey, TechIcon } from "./TechIcon";

function ProjectCard({ project, index }: { project: ProjectItem; index: number }) {
  const [imgError, setImgError] = useState(false);
  const prefersReduced = useReducedMotion();
  const hasImage = isProvided(project.image) && !imgError;
  const hasLive = isProvided(project.liveUrl);
  const hasGithub = isProvided(project.githubUrl);

  return (
    <motion.article
      initial={prefersReduced ? false : { opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className="flat-card flat-card-hover flex flex-col overflow-hidden"
    >
      {hasImage && project.image && (
        <div className="relative aspect-video w-full overflow-hidden border-b border-[#e2e8f0] dark:border-[#1f2c47]">
          <Image
            src={project.image}
            alt={`${project.title} screenshot`}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover"
            onError={() => setImgError(true)}
          />
        </div>
      )}

      <div className="flex flex-1 flex-col justify-between p-6">
        <div className="space-y-2.5">
          <div className="flex items-baseline justify-between gap-3">
            <h3 className="font-heading text-lg font-semibold text-[#0f172a] dark:text-[#e8edf5]">
              {project.title}
            </h3>
            <span className="shrink-0 text-xs font-medium text-[#64748b] dark:text-[#93a1b8]">
              {project.year}
            </span>
          </div>
          <p className="text-sm leading-relaxed text-[#64748b] dark:text-[#93a1b8]">
            {project.description}
          </p>
        </div>

        <div className="mt-5 space-y-4">
          {/* Tech stack as small icon + name pairs */}
          <div className="flex flex-wrap gap-x-4 gap-y-2 border-t border-[#e2e8f0] pt-4 dark:border-[#1f2c47]">
            {project.tech.map((techName) => {
              const iconKey = getTechIconKey(techName);
              return (
                <span
                  key={techName}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#0f172a] dark:text-[#e8edf5]"
                >
                  {iconKey && <TechIcon iconKey={iconKey} size={15} />}
                  <span>{techName}</span>
                </span>
              );
            })}
          </div>

          {(hasLive || hasGithub) && (
            <div className="flex flex-wrap gap-2.5">
              {hasLive && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline inline-flex items-center px-3 py-1.5 text-xs font-medium"
                >
                  View Project
                </a>
              )}
              {hasGithub && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline inline-flex items-center px-3 py-1.5 text-xs font-medium"
                >
                  GitHub
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </motion.article>
  );
}

/**
 * Projects section with flat cards and icon + name tech pairs.
 */
export function Projects() {
  const { projects } = portfolioData;

  return (
    <section id="projects" className="py-24">
      <div className="mx-auto max-w-[1100px] px-4 sm:px-6 lg:px-8">
        <SectionHeading title={projects.heading} />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.items.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
