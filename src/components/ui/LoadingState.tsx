export function LoadingState({ endpoint }: { endpoint: string }) {
  return (
    <div className="py-24 px-4 max-w-7xl mx-auto">
      <div className="border border-cyan-500/30 bg-slate-100 dark:bg-slate-900/60 p-8 sm:p-12 text-center space-y-4">
        <div className="inline-flex items-center gap-2 border border-cyan-600/40 dark:border-cyan-500/40 bg-cyan-500/10 px-3 py-1 text-xs font-mono font-semibold text-cyan-700 dark:text-cyan-300 uppercase tracking-wider animate-pulse">
          <span className="flex h-2 w-2 bg-cyan-500 animate-ping" />
          <span>HTTP RUNTIME API FETCH</span>
        </div>
        <div className="text-sm sm:text-base font-mono font-bold text-slate-800 dark:text-white uppercase tracking-wider">
          Fetching endpoint: <span className="text-cyan-600 dark:text-cyan-400">{endpoint}</span>
        </div>
        <p className="text-xs font-mono text-slate-500 dark:text-slate-400">
          Mengambil data JSON statis via HTTP request di runtime browser...
        </p>
        <div className="w-48 h-1 bg-slate-200 dark:bg-slate-800 mx-auto overflow-hidden">
          <div className="w-full h-full bg-cyan-500 animate-pulse" />
        </div>
      </div>
    </div>
  );
}
