import { cn } from "@/lib/utils";

type SectionContainerProps = {
  id: string;
  className?: string;
  children: React.ReactNode;
};

export function SectionContainer({ id, className, children }: SectionContainerProps) {
  return (
    <section id={id} className={cn("mx-auto w-full max-w-6xl px-6 py-20 sm:px-8", className)}>
      {children}
    </section>
  );
}
