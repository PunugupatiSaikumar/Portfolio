import { Github, Linkedin, Mail } from "lucide-react";
import { portfolioData } from "@/data/portfolio-data";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-zinc-800/80 py-8">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-4 px-6 sm:flex-row sm:px-8">
        <p className="text-sm text-zinc-400">
          © {year} {portfolioData.shortName}. Built with Next.js and Tailwind CSS.
        </p>
        <div className="flex items-center gap-3 text-zinc-300">
          <a
            href={portfolioData.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="rounded-md border border-white/15 p-2 hover:bg-white/10"
          >
            <Github size={16} />
          </a>
          <a
            href={portfolioData.linkedin.startsWith("http") ? portfolioData.linkedin : "#"}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="rounded-md border border-white/15 p-2 hover:bg-white/10"
          >
            <Linkedin size={16} />
          </a>
          <a
            href={portfolioData.email.includes("@") ? `mailto:${portfolioData.email}` : "#"}
            aria-label="Email"
            className="rounded-md border border-white/15 p-2 hover:bg-white/10"
          >
            <Mail size={16} />
          </a>
        </div>
      </div>
    </footer>
  );
}
