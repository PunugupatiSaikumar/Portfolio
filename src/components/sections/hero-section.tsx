"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Github, Linkedin, Mail } from "lucide-react";
import { SectionContainer } from "@/components/layout/section-container";
import { portfolioData } from "@/data/portfolio-data";

const rotatingTitles = [
  "Backend Engineer",
  "Microservices Developer",
  "Event-Driven Systems Builder",
];

export function HeroSection() {
  const [titleIndex, setTitleIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setTitleIndex((prev) => (prev + 1) % rotatingTitles.length);
    }, 2600);

    return () => clearInterval(timer);
  }, []);

  return (
    <SectionContainer id="home" className="pt-24 sm:pt-28">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="rounded-3xl border border-zinc-800/90 bg-zinc-900/60 p-8 shadow-[0_24px_64px_rgba(0,0,0,0.45)] backdrop-blur-xl sm:p-12"
      >
        <p className="text-sm uppercase tracking-[0.25em] text-cyan-300">Open to opportunities</p>
        <h1 className="mt-5 text-4xl font-bold tracking-tight text-white sm:text-6xl">
          {portfolioData.name}
        </h1>
        <p className="mt-4 text-xl font-medium text-zinc-200 sm:text-2xl">
          {portfolioData.title}
        </p>
        <motion.p
          key={titleIndex}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="mt-3 text-cyan-300"
        >
          {rotatingTitles[titleIndex]}
        </motion.p>

        <p className="mt-6 max-w-2xl text-zinc-300">{portfolioData.summary}</p>
        <p className="mt-3 text-sm font-medium text-cyan-200">{portfolioData.availability}</p>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <a
            href="#projects"
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition-transform hover:scale-[1.02]"
          >
            View Projects
            <ArrowRight size={16} />
          </a>
          <a
            href="#resume"
            className="rounded-full border border-white/20 px-5 py-2.5 text-sm font-semibold text-zinc-100 hover:bg-white/10"
          >
            View Resume
          </a>
          <a
            href="#contact"
            className="rounded-full border border-white/20 px-5 py-2.5 text-sm font-semibold text-zinc-100 hover:bg-white/10"
          >
            Contact
          </a>
        </div>

        <div className="mt-6 flex flex-wrap gap-2 text-xs">
          <span className="rounded-full border border-zinc-700/80 bg-zinc-900/80 px-3 py-1 text-zinc-200">
            2+ Years Experience
          </span>
          <span className="rounded-full border border-zinc-700/80 bg-zinc-900/80 px-3 py-1 text-zinc-200">
            Java + Spring Boot
          </span>
          <span className="rounded-full border border-zinc-700/80 bg-zinc-900/80 px-3 py-1 text-zinc-200">
            AWS + SQL + CI/CD
          </span>
        </div>

        <div className="mt-8 flex items-center gap-3">
          <a
            href={portfolioData.github}
            target="_blank"
            rel="noreferrer"
            className="rounded-lg border border-white/15 p-2 text-zinc-200 hover:bg-white/10"
            aria-label="GitHub"
          >
            <Github size={18} />
          </a>
          <a
            href={portfolioData.linkedin.startsWith("http") ? portfolioData.linkedin : "#"}
            target="_blank"
            rel="noreferrer"
            className="rounded-lg border border-white/15 p-2 text-zinc-200 hover:bg-white/10"
            aria-label="LinkedIn"
          >
            <Linkedin size={18} />
          </a>
          <a
            href={portfolioData.email.includes("@") ? `mailto:${portfolioData.email}` : "#"}
            className="rounded-lg border border-white/15 p-2 text-zinc-200 hover:bg-white/10"
            aria-label="Email"
          >
            <Mail size={18} />
          </a>
        </div>
      </motion.div>
    </SectionContainer>
  );
}
