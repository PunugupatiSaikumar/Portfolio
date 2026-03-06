import { BadgeCheck } from "lucide-react";
import { SectionContainer } from "@/components/layout/section-container";
import { SectionHeading } from "@/components/ui/section-heading";
import { certifications } from "@/data/portfolio-data";

export function CertificationsSection() {
  return (
    <SectionContainer id="certifications">
      <SectionHeading
        eyebrow="Certifications"
        title="Professional credentials"
        description="Certifications aligned with modern software engineering workflows."
      />
      <div className="grid gap-4">
        {certifications.map((certification) => (
          <article
            key={certification.name}
            className="rounded-2xl border border-zinc-800/90 bg-zinc-900/55 p-6 shadow-[0_10px_28px_rgba(0,0,0,0.28)]"
          >
            <div className="flex items-start gap-4">
              <div className="rounded-xl border border-cyan-400/35 bg-cyan-500/10 p-3 text-cyan-200">
                <BadgeCheck size={20} />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white">{certification.name}</h3>
                <p className="mt-1 text-zinc-300">{certification.issuer}</p>
                <p className="mt-1 text-sm text-zinc-400">{certification.date}</p>
                <p className="mt-2 text-sm text-zinc-400">{certification.details}</p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </SectionContainer>
  );
}
