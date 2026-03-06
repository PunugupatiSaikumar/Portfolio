"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ExternalLink, Github, Sparkles } from "lucide-react";
import { SectionContainer } from "@/components/layout/section-container";
import { SectionHeading } from "@/components/ui/section-heading";
import { projects } from "@/data/portfolio-data";
import { cn } from "@/lib/utils";

const filters = ["All", "TypeScript", "JavaScript", "Python"] as const;
type Filter = (typeof filters)[number];

export function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState<Filter>("All");

  const filteredProjects = useMemo(() => {
    if (activeFilter === "All") return projects;
    return projects.filter((project) => project.category === activeFilter);
  }, [activeFilter]);

  return (
    <SectionContainer id="projects">
      <SectionHeading
        eyebrow="Projects"
        title="Selected AI and engineering work"
        description="AI-first projects and backend systems selected from resume and public GitHub repositories."
      />

      <div className="mb-6 flex flex-wrap gap-2">
        {filters.map((filter) => (
          <button
            key={filter}
            onClick={() => setActiveFilter(filter)}
            className={cn(
              "rounded-full border px-4 py-1.5 text-sm font-medium transition-colors",
              activeFilter === filter
                ? "border-cyan-400 bg-cyan-100 text-cyan-900"
                : "border-zinc-300 bg-white text-zinc-800 hover:bg-zinc-100 hover:text-zinc-900",
            )}
          >
            {filter}
          </button>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {filteredProjects.map((project, index) => (
          <motion.article
            key={project.name}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ delay: index * 0.04, duration: 0.35 }}
            className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-[0_8px_24px_rgba(15,23,42,0.08)] transition-all duration-300 hover:-translate-y-1 hover:border-cyan-200 hover:shadow-[0_18px_36px_rgba(15,23,42,0.16)]"
          >
            <div className="mb-3 flex items-start justify-between gap-2">
              <h3 className="text-lg font-semibold text-zinc-900">{project.name}</h3>
              {project.featured ? (
                <span className="inline-flex items-center gap-1 rounded-full border border-cyan-300 bg-cyan-50 px-2 py-1 text-[10px] uppercase tracking-wide text-cyan-800">
                  <Sparkles size={12} />
                  Featured
                </span>
              ) : null}
            </div>
            <p className="text-zinc-700">{project.description}</p>
            <p className="mt-3 text-sm text-zinc-600">{project.impact}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {project.tech.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-zinc-300 bg-zinc-50 px-3 py-1 text-xs text-zinc-700"
                >
                  {item}
                </span>
              ))}
            </div>
            <div className="mt-5 flex items-center gap-3">
              {project.github ? (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-medium text-cyan-200 hover:text-cyan-100"
                >
                  <Github size={14} />
                  GitHub
                </a>
              ) : (
                <span className="inline-flex items-center gap-2 text-sm text-zinc-500">
                  <Github size={14} />
                  Repo not public
                </span>
              )}
              {project.demo ? (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-medium text-zinc-700 hover:text-zinc-900"
                >
                  <ExternalLink size={14} />
                  Live Demo
                </a>
              ) : (
                <span className="inline-flex items-center gap-2 text-sm text-zinc-500">
                  <ExternalLink size={14} />
                  Demo not listed
                </span>
              )}
            </div>
          </motion.article>
        ))}
      </div>
    </SectionContainer>
  );
}
