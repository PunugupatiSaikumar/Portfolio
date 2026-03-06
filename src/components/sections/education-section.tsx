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
            className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-[0_8px_24px_rgba(15,23,42,0.08)] transition-all duration-300 hover:-translate-y-0.5 hover:border-cyan-200 hover:shadow-[0_14px_30px_rgba(15,23,42,0.14)]"
          >
            <div className="flex items-start gap-4">
              <div className="rounded-xl border border-cyan-200 bg-cyan-50 p-3 text-cyan-700">
                <GraduationCap size={20} />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-zinc-900">{education.institution}</h3>
                <p className="mt-1 text-zinc-700">{education.degree}</p>
                <p className="mt-1 text-sm text-zinc-600">Graduation: {education.graduation}</p>
                <p className="mt-1 text-sm text-zinc-600">GPA: {education.gpa}</p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </SectionContainer>
  );
}
