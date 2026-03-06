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
            className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-[0_8px_24px_rgba(15,23,42,0.08)] transition-all duration-300 hover:-translate-y-0.5 hover:border-cyan-200 hover:shadow-[0_14px_30px_rgba(15,23,42,0.14)]"
          >
            <h3 className="text-lg font-semibold text-zinc-900">{category.title}</h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {category.skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full border border-cyan-200 bg-cyan-50 px-3 py-1 text-xs font-medium text-cyan-800"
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
