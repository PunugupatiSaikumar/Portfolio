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
      <div className="relative space-y-4 border-l border-white/15 pl-5">
        {experiences.map((item) => (
          <article
            key={`${item.role}-${item.company}`}
            className="rounded-2xl border border-zinc-800/90 bg-zinc-900/55 p-5 shadow-[0_10px_28px_rgba(0,0,0,0.28)]"
          >
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-lg font-semibold text-white">
                {item.role} <span className="text-cyan-200">@ {item.company}</span>
              </h3>
              <p className="text-sm text-zinc-300">{item.duration}</p>
            </div>
            <p className="text-sm text-zinc-400">{item.location}</p>
            <ul className="mt-4 space-y-2 text-zinc-300">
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
