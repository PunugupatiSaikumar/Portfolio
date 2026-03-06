import { Download, Eye } from "lucide-react";
import { SectionContainer } from "@/components/layout/section-container";
import { SectionHeading } from "@/components/ui/section-heading";

export function ResumeSection() {
  return (
    <SectionContainer id="resume">
      <SectionHeading
        eyebrow="Resume"
        title="Resume for recruiters"
        description="Upload your latest PDF to `public/resume.pdf` to activate these links."
      />
      <div className="flex flex-wrap gap-4 rounded-2xl border border-zinc-800/90 bg-zinc-900/55 p-6 shadow-[0_10px_28px_rgba(0,0,0,0.28)]">
        <a
          href="/SaikumarResume.pdf"
          target="_blank"
          className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 px-5 py-2.5 text-sm font-semibold text-slate-950"
        >
          <Eye size={16} />
          View Resume
        </a>
        <a
          href="/SaikumarResume.pdf"
          download
          className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-2.5 text-sm font-semibold text-zinc-100 hover:bg-white/10"
        >
          <Download size={16} />
          Download PDF
        </a>
        <p className="w-full text-sm text-zinc-400">
          Resume connected to your uploaded file: `SaikumarResume.pdf`.
        </p>
      </div>
    </SectionContainer>
  );
}
