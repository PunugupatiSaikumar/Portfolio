import { SectionContainer } from "@/components/layout/section-container";
import { SectionHeading } from "@/components/ui/section-heading";
import { portfolioData } from "@/data/portfolio-data";

export function AboutSection() {
  return (
    <SectionContainer id="about">
      <SectionHeading
        eyebrow="About"
        title="Backend engineer focused on reliable systems"
        description="A concise profile tailored for software engineering hiring teams."
      />
      <div className="grid gap-4 text-zinc-700">
        {portfolioData.about.map((paragraph) => (
          <p
            key={paragraph}
            className="rounded-2xl border border-zinc-200 bg-white p-5 leading-relaxed shadow-[0_8px_24px_rgba(15,23,42,0.08)] transition-all duration-300 hover:-translate-y-0.5 hover:border-cyan-200 hover:shadow-[0_14px_30px_rgba(15,23,42,0.14)]"
          >
            {paragraph}
          </p>
        ))}
      </div>
    </SectionContainer>
  );
}
