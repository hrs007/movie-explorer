import { create } from "zustand";
import { persist } from "zustand/middleware";

export type ThemeAccent = "crimson" | "cyan" | "purple" | "emerald" | "amber";

interface ThemeState {
  accent: ThemeAccent;
  setAccent: (accent: ThemeAccent) => void;
}

export const ACCENT_CONFIG: Record<
  ThemeAccent,
  { name: string; hex: string; bgClass: string; textClass: string; borderClass: string }
> = {
  crimson: {
    name: "Crimson Red",
    hex: "#e11d48",
    bgClass: "bg-rose-600",
    textClass: "text-rose-500",
    borderClass: "border-rose-500",
  },
  cyan: {
    name: "Cyber Cyan",
    hex: "#06b6d4",
    bgClass: "bg-cyan-600",
    textClass: "text-cyan-400",
    borderClass: "border-cyan-500",
  },
  purple: {
    name: "Neon Purple",
    hex: "#9333ea",
    bgClass: "bg-purple-600",
    textClass: "text-purple-400",
    borderClass: "border-purple-500",
  },
  emerald: {
    name: "Emerald Green",
    hex: "#10b981",
    bgClass: "bg-emerald-600",
    textClass: "text-emerald-400",
    borderClass: "border-emerald-500",
  },
  amber: {
    name: "Amber Gold",
    hex: "#f59e0b",
    bgClass: "bg-amber-600",
    textClass: "text-amber-400",
    borderClass: "border-amber-500",
  },
};

export const useThemeStore = create<ThemeState>()(
  persist(
    (set) => ({
      accent: "crimson",
      setAccent: (accent) => set({ accent }),
    }),
    {
      name: "movie-explorer-theme",
    }
  )
);
