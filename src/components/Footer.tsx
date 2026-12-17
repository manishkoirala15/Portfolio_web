import { FaLinkedin } from "react-icons/fa6";
import { SiGithub } from "react-icons/si";
import { isProvided, portfolioData } from "@/data/portfolio";

/**
 * Minimal footer with copyright on the left and social icons on the right.
 */
export function Footer() {
  const { contact } = portfolioData;
  const hasLinkedIn = isProvided(contact.socials.linkedin);

  return (
    <footer className="border-t border-[#e2e8f0] bg-[#f7f9fc] py-8 dark:border-[#1f2c47] dark:bg-[#0b1220]">
      <div className="mx-auto flex max-w-[1100px] flex-wrap items-center justify-between gap-4 px-4 text-sm text-[#64748b] dark:text-[#93a1b8] sm:px-6 lg:px-8">
        <span>© 2026 Manish Koirala</span>

        <div className="flex items-center gap-4">
          <a
            href={contact.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="text-[#0f172a] transition-colors hover:text-[#2563eb] dark:text-[#e8edf5] dark:hover:text-[#3b82f6]"
          >
            <SiGithub size={18} />
          </a>

          {hasLinkedIn && (
            <a
              href={contact.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="text-[#0f172a] transition-colors hover:text-[#2563eb] dark:text-[#e8edf5] dark:hover:text-[#3b82f6]"
            >
              <FaLinkedin size={18} />
            </a>
          )}
        </div>
      </div>
    </footer>
  );
}
