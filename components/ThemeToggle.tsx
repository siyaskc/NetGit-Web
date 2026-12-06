"use client";

import React from "react";
import { Monitor, Moon, Sun } from "lucide-react";
import { type ThemeMode, useThemeMode } from "@/components/ThemeProvider";

const OPTIONS: Array<{
  value: ThemeMode;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  { value: "system", label: "System", icon: Monitor },
  { value: "light", label: "Light", icon: Sun },
  { value: "dark", label: "Dark", icon: Moon },
];

export function ThemeToggle({ showLabels = false }: { showLabels?: boolean }) {
  const { mode, setMode } = useThemeMode();

  return (
    <div
      role="group"
      aria-label="Theme mode selector"
      className="inline-flex items-center gap-0.5 rounded-full border border-white/80 bg-white/65 p-1 ring-1 ring-slate-200/70 backdrop-blur-xl dark:border-white/15 dark:bg-slate-900/75 dark:ring-white/10"
    >
      {OPTIONS.map((opt) => {
        const Icon = opt.icon;
        const active = mode === opt.value;
        return (
          <button
            key={opt.value}
            type="button"
            onClick={() => setMode(opt.value)}
            aria-pressed={active}
            aria-label={`Switch theme to ${opt.label}`}
            title={`${opt.label} theme`}
            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full transition-all ${
              showLabels ? "px-3 py-1 text-xs font-medium" : "px-2 py-1 text-xs font-medium"
            } ${
              active
                ? "bg-[#2563EB] text-white shadow-[0_4px_12px_rgba(37,99,235,0.35)]"
                : "text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
            }`}
          >
            <Icon className="h-3.5 w-3.5 shrink-0" />
            {showLabels && <span>{opt.label}</span>}
          </button>
        );
      })}
    </div>
  );
}
