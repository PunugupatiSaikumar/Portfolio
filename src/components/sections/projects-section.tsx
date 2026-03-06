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
        title="Selected engineering work"
        description="Selected from resume projects and public GitHub repositories."
      />

      <div className="mb-6 flex flex-wrap gap-2">
        {filters.map((filter) => (
          <button
            key={filter}
            onClick={() => setActiveFilter(filter)}
            className={cn(
              "rounded-full border px-4 py-1.5 text-sm font-medium transition-colors",
              activeFilter === filter
                ? "border-cyan-300/40 bg-cyan-300/15 text-cyan-100"
                : "border-white/15 text-zinc-300 hover:text-white",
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
            className="rounded-2xl border border-zinc-800/90 bg-zinc-900/55 p-5 shadow-[0_10px_28px_rgba(0,0,0,0.28)]"
          >
            <div className="mb-3 flex items-start justify-between gap-2">
              <h3 className="text-lg font-semibold text-white">{project.name}</h3>
              {project.featured ? (
                <span className="inline-flex items-center gap-1 rounded-full border border-cyan-400/35 bg-cyan-500/10 px-2 py-1 text-[10px] uppercase tracking-wide text-cyan-200">
                  <Sparkles size={12} />
                  Featured
                </span>
              ) : null}
            </div>
            <p className="text-zinc-300">{project.description}</p>
            <p className="mt-3 text-sm text-zinc-400">{project.impact}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {project.tech.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-white/15 bg-slate-900/60 px-3 py-1 text-xs text-zinc-200"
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
                  className="inline-flex items-center gap-2 text-sm font-medium text-zinc-200 hover:text-white"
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
