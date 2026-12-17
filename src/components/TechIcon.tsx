import { FaJava } from "react-icons/fa6";
import {
  SiC,
  SiCplusplus,
  SiCss,
  SiExpress,
  SiFlask,
  SiFramer,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPython,
  SiReact,
  SiTailwindcss,
} from "react-icons/si";
import type { TechIconKey } from "@/data/portfolio";

interface TechIconProps {
  iconKey: TechIconKey;
  size?: number;
  className?: string;
}

/**
 * Renders the brand icon for a given technology key with official colors
 * and automatic light/dark adaptation for monochrome logos.
 */
export function TechIcon({ iconKey, size = 32, className = "" }: TechIconProps) {
  switch (iconKey) {
    case "nodejs":
      return <SiNodedotjs size={size} color="#5FA04E" className={className} />;
    case "express":
      return (
        <SiExpress
          size={size}
          className={`text-black dark:text-white ${className}`}
        />
      );
    case "postgresql":
      return <SiPostgresql size={size} color="#4169E1" className={className} />;
    case "flask":
      return (
        <SiFlask
          size={size}
          className={`text-black dark:text-white ${className}`}
        />
      );
    case "html":
      return <SiHtml5 size={size} color="#E34F26" className={className} />;
    case "css":
      return <SiCss size={size} color="#1572B6" className={className} />;
    case "javascript":
      return <SiJavascript size={size} color="#F7DF1E" className={className} />;
    case "react":
      return <SiReact size={size} color="#61DAFB" className={className} />;
    case "nextjs":
      return (
        <SiNextdotjs
          size={size}
          className={`text-black dark:text-white ${className}`}
        />
      );
    case "tailwind":
      return <SiTailwindcss size={size} color="#38BDF8" className={className} />;
    case "python":
      return <SiPython size={size} color="#3776AB" className={className} />;
    case "c":
      return <SiC size={size} color="#00599C" className={className} />;
    case "cplusplus":
      return <SiCplusplus size={size} color="#00599C" className={className} />;
    case "java":
      return <FaJava size={size} color="#ED8B00" className={className} />;
    case "git":
      return <SiGit size={size} color="#F05032" className={className} />;
    case "github":
      return (
        <SiGithub
          size={size}
          className={`text-black dark:text-white ${className}`}
        />
      );
    case "framer":
      return (
        <SiFramer
          size={size}
          className={`text-black dark:text-white ${className}`}
        />
      );
  }
}

/** Maps a tech display name (used in project tech arrays) to its TechIconKey. */
export function getTechIconKey(name: string): TechIconKey | null {
  const normalized = name.toLowerCase().trim();
  const map: Record<string, TechIconKey> = {
    "node.js": "nodejs",
    "express.js": "express",
    postgresql: "postgresql",
    flask: "flask",
    html: "html",
    css: "css",
    javascript: "javascript",
    "react.js": "react",
    "next.js": "nextjs",
    "tailwind css": "tailwind",
    python: "python",
    c: "c",
    "c++": "cplusplus",
    java: "java",
    git: "git",
    github: "github",
    "framer motion": "framer",
  };
  return map[normalized] ?? null;
}
