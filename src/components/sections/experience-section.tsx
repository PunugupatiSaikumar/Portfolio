import { SectionContainer } from "@/components/layout/section-container";
import { SectionHeading } from "@/components/ui/section-heading";
import { experiences } from "@/data/portfolio-data";

export function ExperienceSection() {
  return (
    <SectionContainer id="experience">
      <SectionHeading
        eyebrow="Experience"
        title="Impact-focused professional experience"
        description="Delivered backend and platform outcomes with measurable reliability and delivery impact."
      />
      <div className="relative space-y-4 border-l border-zinc-300 pl-5">
        {experiences.map((item) => (
          <article
            key={`${item.role}-${item.company}`}
            className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-[0_8px_24px_rgba(15,23,42,0.08)] transition-all duration-300 hover:-translate-y-0.5 hover:border-cyan-200 hover:shadow-[0_14px_30px_rgba(15,23,42,0.14)]"
          >
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-lg font-semibold text-zinc-900">
                {item.role} <span className="text-cyan-700">@ {item.company}</span>
              </h3>
              <p className="text-sm text-zinc-600">{item.duration}</p>
            </div>
            <p className="text-sm text-zinc-600">{item.location}</p>
            <ul className="mt-4 space-y-2 text-zinc-700">
              {item.points.map((point) => (
                <li key={point} className="flex gap-2">
                  <span className="mt-[6px] h-1.5 w-1.5 rounded-full bg-cyan-300" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
            {item.placeholder ? (
              <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-amber-300">
                Placeholder - update from resume
              </p>
            ) : null}
          </article>
        ))}
      </div>
    </SectionContainer>
  );
}
