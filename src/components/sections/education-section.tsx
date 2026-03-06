import { GraduationCap } from "lucide-react";
import { SectionContainer } from "@/components/layout/section-container";
import { SectionHeading } from "@/components/ui/section-heading";
import { educationHistory } from "@/data/portfolio-data";

export function EducationSection() {
  return (
    <SectionContainer id="education">
      <SectionHeading
        eyebrow="Education"
        title="Academic background"
        description="Keep this concise and aligned with your target software roles."
      />
      <div className="grid gap-4">
        {educationHistory.map((education) => (
          <article
            key={`${education.institution}-${education.degree}`}
            className="rounded-2xl border border-zinc-800/90 bg-zinc-900/55 p-6 shadow-[0_10px_28px_rgba(0,0,0,0.28)]"
          >
            <div className="flex items-start gap-4">
              <div className="rounded-xl border border-cyan-400/35 bg-cyan-500/10 p-3 text-cyan-200">
                <GraduationCap size={20} />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white">{education.institution}</h3>
                <p className="mt-1 text-zinc-300">{education.degree}</p>
                <p className="mt-1 text-sm text-zinc-400">Graduation: {education.graduation}</p>
                <p className="mt-1 text-sm text-zinc-400">GPA: {education.gpa}</p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </SectionContainer>
  );
}
