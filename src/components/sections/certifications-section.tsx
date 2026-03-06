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
            className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-[0_8px_24px_rgba(15,23,42,0.08)] transition-all duration-300 hover:-translate-y-0.5 hover:border-cyan-200 hover:shadow-[0_14px_30px_rgba(15,23,42,0.14)]"
          >
            <div className="flex items-start gap-4">
              <div className="rounded-xl border border-cyan-200 bg-cyan-50 p-3 text-cyan-700">
                <BadgeCheck size={20} />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-zinc-900">{certification.name}</h3>
                <p className="mt-1 text-zinc-700">{certification.issuer}</p>
                <p className="mt-1 text-sm text-zinc-600">{certification.date}</p>
                <p className="mt-2 text-sm text-zinc-600">{certification.details}</p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </SectionContainer>
  );
}
