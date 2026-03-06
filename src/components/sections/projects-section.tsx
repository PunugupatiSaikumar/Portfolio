"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ExternalLink, Github, Sparkles, X } from "lucide-react";
import { SectionContainer } from "@/components/layout/section-container";
import { SectionHeading } from "@/components/ui/section-heading";
import { projects, type ProjectItem } from "@/data/portfolio-data";
import { cn } from "@/lib/utils";

const filters = ["All", "TypeScript", "JavaScript", "Python"] as const;
type Filter = (typeof filters)[number];

export function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState<Filter>("All");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const filteredProjects = useMemo(() => {
    if (activeFilter === "All") return projects;
    return projects.filter((project) => project.category === activeFilter);
  }, [activeFilter]);

  useEffect(() => {
    const onEsc = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedProject(null);
      }
    };

    window.addEventListener("keydown", onEsc);
    return () => window.removeEventListener("keydown", onEsc);
  }, []);

  const getRealWorldUsefulness = (project: ProjectItem) => {
    const name = project.name.toLowerCase();

    if (name.includes("interview")) {
      return [
        "Helps students and job seekers practice interviews with structured feedback instead of random preparation.",
        "Makes preparation repeatable so users can improve communication and technical responses over time.",
        "Useful for coaching platforms, placement cells, and candidates preparing for software roles.",
      ];
    }

    if (name.includes("fulfillment")) {
      return [
        "Improves order and fulfillment tracking by keeping downstream systems in sync in near real time.",
        "Reduces manual reconciliation work for operations teams and lowers incident risk from duplicate updates.",
        "Useful in e-commerce, logistics, and supply chain workflows where event speed and reliability matter.",
      ];
    }

    if (name.includes("ci") || name.includes("testing pipeline")) {
      return [
        "Standardizes quality checks so teams catch issues early before code reaches production.",
        "Improves developer velocity by giving faster and more reliable feedback in pull requests.",
        "Useful for any engineering team managing multiple services and frequent releases.",
      ];
    }

    if (name.includes("integration layer") || name.includes("ai and ml")) {
      return [
        "Connects AI model outputs into business systems in a safe and auditable way.",
        "Helps teams automate decision-heavy tasks while keeping fallback paths for reliability.",
        "Useful in document processing, classification, and workflow automation products.",
      ];
    }

    if (name.includes("schedule")) {
      return [
        "Improves planning visibility by making scheduling updates easier to track and adjust.",
        "Helps teams reduce delays caused by manual planning and communication gaps.",
        "Useful in production, operations, and resource planning environments.",
      ];
    }

    if (name.includes("productivity")) {
      return [
        "Supports distributed teams with clearer workflows and reduced coordination overhead.",
        "Makes engineering collaboration more predictable across remote-first environments.",
        "Useful for organizations scaling async development and multi-timezone execution.",
      ];
    }

    return [
      "Solves practical workflow issues by reducing manual effort and improving consistency.",
      "Supports faster delivery with cleaner developer and user experiences.",
      "Useful as a base for real products where reliability and usability both matter.",
    ];
  };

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
            className="cursor-pointer rounded-2xl border border-zinc-200 bg-white p-5 shadow-[0_8px_24px_rgba(15,23,42,0.08)] transition-all duration-300 hover:-translate-y-1 hover:border-cyan-200 hover:shadow-[0_18px_36px_rgba(15,23,42,0.16)]"
            onClick={() => setSelectedProject(project)}
            role="button"
            tabIndex={0}
            onKeyDown={(event) => {
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                setSelectedProject(project);
              }
            }}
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
                  onClick={(event) => event.stopPropagation()}
                  className="inline-flex items-center gap-2 text-sm font-medium text-cyan-700 hover:text-cyan-800"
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
                  onClick={(event) => event.stopPropagation()}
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
              <span className="ml-auto text-xs font-medium text-cyan-700">Click card for details</span>
            </div>
          </motion.article>
        ))}
      </div>

      <AnimatePresence>
        {selectedProject ? (
          <motion.div
            className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-950/45 px-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 14, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.98 }}
              transition={{ duration: 0.2 }}
              className="max-h-[86vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-zinc-200 bg-white p-6 shadow-2xl"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="mb-4 flex items-start justify-between gap-4">
                <h3 className="text-2xl font-semibold text-zinc-900">{selectedProject.name}</h3>
                <button
                  onClick={() => setSelectedProject(null)}
                  className="rounded-md border border-zinc-300 p-2 text-zinc-600 hover:bg-zinc-100"
                  aria-label="Close project details"
                >
                  <X size={16} />
                </button>
              </div>

              <div className="space-y-4 text-zinc-700">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-wide text-cyan-700">
                    In Simple Terms
                  </p>
                  <p className="mt-2 leading-relaxed">{selectedProject.description}</p>
                </div>

                <div>
                  <p className="text-sm font-semibold uppercase tracking-wide text-cyan-700">
                    Why It Matters
                  </p>
                  <p className="mt-2 leading-relaxed">{selectedProject.impact}</p>
                </div>

                <div>
                  <p className="text-sm font-semibold uppercase tracking-wide text-cyan-700">
                    Real-World Usefulness
                  </p>
                  <ul className="mt-2 space-y-2">
                    {getRealWorldUsefulness(selectedProject).map((point) => (
                      <li key={point} className="flex gap-2">
                        <span className="mt-[8px] h-1.5 w-1.5 rounded-full bg-cyan-500" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap gap-2">
                  {selectedProject.tech.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-zinc-300 bg-zinc-50 px-3 py-1 text-xs text-zinc-700"
                    >
                      {item}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-4 pt-2">
                  {selectedProject.github ? (
                    <a
                      href={selectedProject.github}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-semibold text-cyan-700 hover:text-cyan-800"
                    >
                      <Github size={14} />
                      GitHub Repository
                    </a>
                  ) : null}
                  {selectedProject.demo ? (
                    <a
                      href={selectedProject.demo}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-semibold text-zinc-700 hover:text-zinc-900"
                    >
                      <ExternalLink size={14} />
                      Live Demo
                    </a>
                  ) : null}
                </div>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </SectionContainer>
  );
}
