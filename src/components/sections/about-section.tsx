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
      <div className="grid gap-4 text-zinc-300">
        {portfolioData.about.map((paragraph) => (
          <p
            key={paragraph}
            className="rounded-2xl border border-zinc-800/90 bg-zinc-900/55 p-5 leading-relaxed shadow-[0_10px_28px_rgba(0,0,0,0.28)]"
          >
            {paragraph}
          </p>
        ))}
      </div>
    </SectionContainer>
  );
}
