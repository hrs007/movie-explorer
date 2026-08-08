export default function SkeletonCard() {
  return (
    <div className="shrink-0 w-36 md:w-52 flex flex-col gap-2 animate-pulse">
      <div className="h-52 md:h-76 w-full rounded-2xl bg-slate-800 animate-shimmer" />
      <div className="h-4 w-3/4 bg-slate-800 rounded mt-1" />
      <div className="h-3 w-1/2 bg-slate-800/60 rounded" />
    </div>
  );
}

export function SkeletonHero() {
  return (
    <div className="w-full h-[60vh] min-h-[400px] max-h-[650px] bg-slate-900 animate-shimmer rounded-3xl relative overflow-hidden" />
  );
}
