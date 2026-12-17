"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ExternalLink, FileText, X } from "lucide-react";
import { CertificateItem, portfolioData } from "@/data/portfolio";
import { SectionHeading } from "./SectionHeading";

function isPdf(filePath: string) {
  return filePath.toLowerCase().endsWith(".pdf");
}

/**
 * Certificates grid with framed images, captions, blue hover outline,
 * PDF support, and lightbox modal.
 */
export function Certificates() {
  const { certificates } = portfolioData;
  const [selected, setSelected] = useState<CertificateItem | null>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  if (certificates.items.length === 0) return null;

  return (
    <section id="certificates" className="py-24">
      <div className="mx-auto max-w-[1100px] px-4 sm:px-6 lg:px-8">
        <SectionHeading title={certificates.heading} />

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {certificates.items.map((cert, idx) => {
            const pdf = isPdf(cert.filePath);

            if (pdf) {
              return (
                <motion.div
                  key={cert.id}
                  initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  className="flat-card flat-card-hover flex flex-col justify-between p-6"
                >
                  <div className="space-y-2">
                    <FileText className="h-6 w-6 text-[#2563eb] dark:text-[#3b82f6]" />
                    <h3 className="font-heading text-sm font-semibold text-[#0f172a] dark:text-[#e8edf5]">
                      {cert.title}
                    </h3>
                    <p className="text-xs text-[#64748b] dark:text-[#93a1b8]">
                      {cert.issuer} · {cert.year}
                    </p>
                  </div>

                  <a
                    href={cert.filePath}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-outline mt-5 inline-flex w-fit items-center gap-1.5 px-3.5 py-2 text-xs font-medium"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    <span>View Certificate</span>
                  </a>
                </motion.div>
              );
            }

            return (
              <motion.button
                key={cert.id}
                type="button"
                onClick={() => setSelected(cert)}
                initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="flat-card flat-card-hover group flex flex-col overflow-hidden text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563eb] dark:focus-visible:ring-[#3b82f6]"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-[#e2e8f0] bg-[#f7f9fc] dark:border-[#1f2c47] dark:bg-[#0b1220]">
                  <Image
                    src={cert.filePath}
                    alt={cert.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-4">
                  <p className="font-heading text-sm font-medium text-[#0f172a] dark:text-[#e8edf5]">
                    {cert.title}
                  </p>
                  <p className="mt-0.5 text-xs text-[#64748b] dark:text-[#93a1b8]">
                    {cert.issuer} · {cert.year}
                  </p>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Certificate preview for ${selected.title}`}
          onClick={() => setSelected(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="flat-card relative w-full max-w-2xl overflow-hidden"
          >
            <button
              type="button"
              onClick={() => setSelected(null)}
              aria-label="Close certificate preview"
              className="absolute right-3 top-3 z-10 inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#e2e8f0] bg-white text-[#0f172a] transition-colors hover:border-[#2563eb] hover:text-[#2563eb] dark:border-[#1f2c47] dark:bg-[#111a2e] dark:text-[#e8edf5] dark:hover:border-[#3b82f6]"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="relative aspect-[16/10] w-full bg-[#f7f9fc] dark:bg-[#0b1220]">
              <Image
                src={selected.filePath}
                alt={selected.title}
                fill
                sizes="(max-width: 768px) 100vw, 672px"
                className="object-contain"
              />
            </div>

            <div className="border-t border-[#e2e8f0] p-5 dark:border-[#1f2c47]">
              <h3 className="font-heading text-base font-semibold text-[#0f172a] dark:text-[#e8edf5]">
                {selected.title}
              </h3>
              <p className="mt-1 text-xs text-[#64748b] dark:text-[#93a1b8]">
                {selected.issuer} · {selected.year}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
