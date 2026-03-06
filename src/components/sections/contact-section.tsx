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
          className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-[0_8px_24px_rgba(15,23,42,0.08)] transition-all duration-300 hover:-translate-y-0.5 hover:border-cyan-200 hover:bg-zinc-50 hover:shadow-[0_14px_30px_rgba(15,23,42,0.14)]"
        >
          <Mail className="text-cyan-700" size={20} />
          <h3 className="mt-4 text-lg font-semibold text-zinc-900">Email</h3>
          <p className="mt-2 text-sm text-zinc-700">{portfolioData.email}</p>
        </a>
        <a
          href={hasLinkedIn ? portfolioData.linkedin : "#"}
          target="_blank"
          rel="noreferrer"
          className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-[0_8px_24px_rgba(15,23,42,0.08)] transition-all duration-300 hover:-translate-y-0.5 hover:border-cyan-200 hover:bg-zinc-50 hover:shadow-[0_14px_30px_rgba(15,23,42,0.14)]"
        >
          <Linkedin className="text-cyan-700" size={20} />
          <h3 className="mt-4 text-lg font-semibold text-zinc-900">LinkedIn</h3>
          <p className="mt-2 text-sm text-zinc-700">
            {hasLinkedIn ? "Visit profile" : "Placeholder: add LinkedIn URL"}
          </p>
        </a>
        <a
          href={portfolioData.github}
          target="_blank"
          rel="noreferrer"
          className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-[0_8px_24px_rgba(15,23,42,0.08)] transition-all duration-300 hover:-translate-y-0.5 hover:border-cyan-200 hover:bg-zinc-50 hover:shadow-[0_14px_30px_rgba(15,23,42,0.14)]"
        >
          <Github className="text-cyan-700" size={20} />
          <h3 className="mt-4 text-lg font-semibold text-zinc-900">GitHub</h3>
          <p className="mt-2 text-sm text-zinc-700">Explore code and project history</p>
        </a>
      </div>
    </SectionContainer>
  );
}
