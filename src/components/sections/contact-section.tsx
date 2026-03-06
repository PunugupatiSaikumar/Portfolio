import { Github, Linkedin, Mail } from "lucide-react";
import { SectionContainer } from "@/components/layout/section-container";
import { SectionHeading } from "@/components/ui/section-heading";
import { portfolioData } from "@/data/portfolio-data";

export function ContactSection() {
  const hasEmail = portfolioData.email.includes("@");
  const hasLinkedIn = portfolioData.linkedin.startsWith("http");

  return (
    <SectionContainer id="contact" className="pb-24">
      <SectionHeading
        eyebrow="Contact"
        title="Open to interviews and engineering roles"
        description="Best ways to reach me for full-time software engineering roles and engineering collaborations."
      />
      <div className="grid gap-4 md:grid-cols-3">
        <a
          href={hasEmail ? `mailto:${portfolioData.email}` : "#"}
          className="rounded-2xl border border-zinc-800/90 bg-zinc-900/55 p-5 shadow-[0_10px_28px_rgba(0,0,0,0.28)] transition-colors hover:border-zinc-700 hover:bg-zinc-900/80"
        >
          <Mail className="text-cyan-200" size={20} />
          <h3 className="mt-4 text-lg font-semibold text-white">Email</h3>
          <p className="mt-2 text-sm text-zinc-300">{portfolioData.email}</p>
        </a>
        <a
          href={hasLinkedIn ? portfolioData.linkedin : "#"}
          target="_blank"
          rel="noreferrer"
          className="rounded-2xl border border-zinc-800/90 bg-zinc-900/55 p-5 shadow-[0_10px_28px_rgba(0,0,0,0.28)] transition-colors hover:border-zinc-700 hover:bg-zinc-900/80"
        >
          <Linkedin className="text-cyan-200" size={20} />
          <h3 className="mt-4 text-lg font-semibold text-white">LinkedIn</h3>
          <p className="mt-2 text-sm text-zinc-300">
            {hasLinkedIn ? "Visit profile" : "Placeholder: add LinkedIn URL"}
          </p>
        </a>
        <a
          href={portfolioData.github}
          target="_blank"
          rel="noreferrer"
          className="rounded-2xl border border-zinc-800/90 bg-zinc-900/55 p-5 shadow-[0_10px_28px_rgba(0,0,0,0.28)] transition-colors hover:border-zinc-700 hover:bg-zinc-900/80"
        >
          <Github className="text-cyan-200" size={20} />
          <h3 className="mt-4 text-lg font-semibold text-white">GitHub</h3>
          <p className="mt-2 text-sm text-zinc-300">Explore code and project history</p>
        </a>
      </div>
    </SectionContainer>
  );
}
