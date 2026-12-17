"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { ThemeToggle } from "./ThemeToggle";

/**
 * Flat navbar with small round avatar + name on the left,
 * text links with active blue underline on the right, and theme toggle.
 */
export function Navbar() {
  const [activeId, setActiveId] = useState<string>("home");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const sectionIds = portfolioData.navItems.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0 && visible[0].target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-30% 0px -55% 0px",
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleLinkClick = (id: string) => {
    setActiveId(id);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-[#e2e8f0] bg-[#ffffff] dark:border-[#1f2c47] dark:bg-[#0b1220]">
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-16 max-w-[1100px] items-center justify-between px-4 sm:px-6 lg:px-8"
      >
        {/* Left: Small round avatar + Name */}
        <a
          href="#home"
          onClick={() => handleLinkClick("home")}
          className="flex items-center gap-3 font-heading text-base font-semibold tracking-tight text-[#0f172a] transition-colors hover:text-[#2563eb] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563eb] dark:text-[#e8edf5] dark:hover:text-[#60a5fa] dark:focus-visible:ring-[#3b82f6]"
        >
          <span className="relative h-8 w-8 overflow-hidden rounded-full border border-[#2563eb] dark:border-[#3b82f6]">
            <Image
              src={portfolioData.hero.profileImage}
              alt={portfolioData.hero.name}
              fill
              sizes="32px"
              className="object-cover object-top"
              priority
            />
          </span>
          <span>{portfolioData.hero.name}</span>
        </a>

        {/* Right: Desktop Links + Theme Toggle */}
        <div className="flex items-center gap-6">
          <ul className="hidden items-center gap-6 md:flex">
            {portfolioData.navItems.map((item) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={item.href}
                    onClick={() => handleLinkClick(item.id)}
                    className={`border-b-2 py-1 text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563eb] dark:focus-visible:ring-[#3b82f6] ${
                      isActive
                        ? "border-[#2563eb] text-[#2563eb] dark:border-[#3b82f6] dark:text-[#3b82f6]"
                        : "border-transparent text-[#64748b] hover:text-[#0f172a] dark:text-[#93a1b8] dark:hover:text-[#e8edf5]"
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileOpen}
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#e2e8f0] bg-white text-[#64748b] transition-colors hover:border-[#2563eb] dark:border-[#1f2c47] dark:bg-[#111a2e] dark:text-[#93a1b8] dark:hover:border-[#3b82f6] md:hidden"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#e2e8f0] bg-[#ffffff] px-4 py-3 dark:border-[#1f2c47] dark:bg-[#0b1220] md:hidden">
          <ul className="flex flex-col space-y-1">
            {portfolioData.navItems.map((item) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={item.href}
                    onClick={() => handleLinkClick(item.id)}
                    className={`block rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                      isActive
                        ? "text-[#2563eb] dark:text-[#3b82f6]"
                        : "text-[#64748b] hover:text-[#0f172a] dark:text-[#93a1b8] dark:hover:text-[#e8edf5]"
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </header>
  );
}
