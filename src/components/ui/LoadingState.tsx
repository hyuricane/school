export function LoadingState({ endpoint: _endpoint }: { endpoint?: string }) {
  return (
    <div className="py-24 px-4 max-w-7xl mx-auto flex flex-col items-center justify-center gap-3">
      <div className="w-32 h-1 bg-slate-200 dark:bg-white/10 overflow-hidden">
        <div className="w-full h-full bg-[#0f480a] dark:bg-emerald-500 animate-pulse" />
      </div>
      <span className="text-xs tracking-wider uppercase text-slate-500 dark:text-slate-400">
        Memuat...
      </span>
    </div>
  );
}
