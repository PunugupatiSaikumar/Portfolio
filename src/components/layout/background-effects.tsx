export function BackgroundEffects() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute top-[-10%] left-[-10%] h-72 w-72 rounded-full bg-cyan-500/12 blur-3xl" />
      <div className="absolute right-[-8%] bottom-[10%] h-80 w-80 rounded-full bg-blue-500/10 blur-3xl" />
      <div className="absolute top-[35%] left-[40%] h-64 w-64 rounded-full bg-indigo-500/8 blur-3xl" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.05),_transparent_35%)]" />
    </div>
  );
}
