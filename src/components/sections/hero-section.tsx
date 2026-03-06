"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Github, Linkedin, Mail } from "lucide-react";
import { SectionContainer } from "@/components/layout/section-container";
import { portfolioData } from "@/data/portfolio-data";

const rotatingTitles = [
  "AI Product Engineer",
  "LLM Workflow Builder",
  "Backend + AI Integrator",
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
        className="rounded-3xl border border-zinc-200 bg-white/90 p-8 shadow-[0_20px_48px_rgba(15,23,42,0.12)] backdrop-blur-xl sm:p-12"
      >
        <div className="grid items-start gap-8 md:grid-cols-[1fr_auto]">
          <div>
            <p className="text-sm uppercase tracking-[0.25em] text-cyan-700">Open to opportunities</p>
            <h1 className="mt-5 text-4xl font-bold tracking-tight text-zinc-900 sm:text-6xl">
              {portfolioData.name}
            </h1>
            <p className="mt-4 text-xl font-medium text-zinc-700 sm:text-2xl">
              {portfolioData.title}
            </p>
            <motion.p
              key={titleIndex}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="mt-3 text-cyan-700"
            >
              {rotatingTitles[titleIndex]}
            </motion.p>

            <p className="mt-6 max-w-2xl text-zinc-700">{portfolioData.summary}</p>
            <p className="mt-3 text-sm font-medium text-cyan-700">{portfolioData.availability}</p>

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
                className="rounded-full border border-zinc-300 px-5 py-2.5 text-sm font-semibold text-zinc-800 hover:bg-zinc-100"
              >
                View Resume
              </a>
              <a
                href="#contact"
                className="rounded-full border border-zinc-300 px-5 py-2.5 text-sm font-semibold text-zinc-800 hover:bg-zinc-100"
              >
                Contact
              </a>
            </div>

            <div className="mt-6 flex flex-wrap gap-2 text-xs">
              <span className="rounded-full border border-zinc-200 bg-zinc-100 px-3 py-1 text-zinc-700">
                2+ Years Experience
              </span>
              <span className="rounded-full border border-zinc-200 bg-zinc-100 px-3 py-1 text-zinc-700">
                AI + Full-Stack Systems
              </span>
              <span className="rounded-full border border-zinc-200 bg-zinc-100 px-3 py-1 text-zinc-700">
                Java + Spring Boot + AWS
              </span>
            </div>

            <div className="mt-8 flex items-center gap-3">
              <a
                href={portfolioData.github}
                target="_blank"
                rel="noreferrer"
                className="rounded-lg border border-zinc-300 p-2 text-zinc-700 hover:bg-zinc-100"
                aria-label="GitHub"
              >
                <Github size={18} />
              </a>
              <a
                href={portfolioData.linkedin.startsWith("http") ? portfolioData.linkedin : "#"}
                target="_blank"
                rel="noreferrer"
                className="rounded-lg border border-zinc-300 p-2 text-zinc-700 hover:bg-zinc-100"
                aria-label="LinkedIn"
              >
                <Linkedin size={18} />
              </a>
              <a
                href={portfolioData.email.includes("@") ? `mailto:${portfolioData.email}` : "#"}
                className="rounded-lg border border-zinc-300 p-2 text-zinc-700 hover:bg-zinc-100"
                aria-label="Email"
              >
                <Mail size={18} />
              </a>
            </div>
          </div>

          <div className="mx-auto md:mx-0">
            <div className="rounded-full bg-gradient-to-br from-cyan-400 via-blue-500 to-indigo-500 p-1.5 shadow-[0_12px_32px_rgba(56,189,248,0.35)] transition-transform duration-300 hover:scale-[1.03]">
              <Image
                src="/profile.jpeg"
                alt="Sai Kumar profile photo"
                width={190}
                height={190}
                className="h-[190px] w-[190px] rounded-full object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </motion.div>
    </SectionContainer>
  );
}
