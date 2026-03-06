import { SectionContainer } from "@/components/layout/section-container";
import { SectionHeading } from "@/components/ui/section-heading";
import { skillCategories } from "@/data/portfolio-data";

export function SkillsSection() {
  return (
    <SectionContainer id="skills">
      <SectionHeading
        eyebrow="Skills"
        title="Technical strengths across the stack"
        description="Grouped by domain for quick recruiter scanability."
      />
      <div className="grid gap-4 md:grid-cols-2">
        {skillCategories.map((category) => (
          <article
            key={category.title}
            className="rounded-2xl border border-zinc-800/90 bg-zinc-900/55 p-5 shadow-[0_10px_28px_rgba(0,0,0,0.28)]"
          >
            <h3 className="text-lg font-semibold text-white">{category.title}</h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {category.skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3 py-1 text-xs font-medium text-cyan-100"
                >
                  {skill}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </SectionContainer>
  );
}
