export function BackgroundEffects() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute top-[-12%] left-[-8%] h-80 w-80 rounded-full bg-sky-300/16 blur-3xl" />
      <div className="absolute right-[-10%] bottom-[6%] h-96 w-96 rounded-full bg-violet-300/14 blur-3xl" />
      <div className="absolute top-[38%] left-[36%] h-72 w-72 rounded-full bg-cyan-200/12 blur-3xl" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.3),_transparent_52%)]" />
    </div>
  );
}
