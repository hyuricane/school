"use client";

import { useTheme } from "./ThemeProvider";
import { Sun, Moon, Monitor } from "lucide-react";
import { useSyncExternalStore } from "react";

const emptySubscribe = () => () => {};

export function ThemeSwitch() {
  const { theme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  if (!mounted) {
    return (
      <div className="flex border border-slate-300 dark:border-white/10 bg-slate-100 dark:bg-slate-900 h-8 w-24 animate-pulse" />
    );
  }

  const options = [
    { value: "light", label: "Light", icon: Sun },
    { value: "dark", label: "Dark", icon: Moon },
    { value: "system", label: "Sys", icon: Monitor },
  ] as const;

  return (
    <div className="inline-flex items-center border border-slate-300 dark:border-white/15 bg-slate-100 dark:bg-slate-950 p-0.5 font-mono text-[10px]">
      {options.map((opt) => {
        const Icon = opt.icon;
        const isActive = theme === opt.value;
        return (
          <button
            key={opt.value}
            onClick={() => setTheme(opt.value)}
            className={`flex items-center gap-1 px-2 py-1 uppercase tracking-wider transition-colors ${
              isActive
                ? "bg-white dark:bg-cyan-950 text-cyan-700 dark:text-cyan-300 font-bold border border-slate-300 dark:border-cyan-500/40 shadow-xs"
                : "text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
            }`}
            title={`Switch to ${opt.label} mode`}
            aria-label={`Switch to ${opt.label} mode`}
          >
            <Icon className="h-3 w-3 shrink-0" />
            <span className="hidden sm:inline">{opt.label}</span>
          </button>
        );
      })}
    </div>
  );
}
