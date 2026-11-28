/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html"],
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        mono: ["JetBrains Mono", "monospace"]
      },
      colors: {
        bg: "#09090b",
        card: "#121215",
        dim: "#71717a",
        muted: "#a1a1aa",
        borderMuted: "#27272a"
      }
    }
  },
  safelist: [
    'text-zinc-200',
    'text-amber-300',
    'text-zinc-500',
    'text-zinc-600',
    'text-emerald-400',
    'text-rose-400',
    'text-amber-400',
    'text-emerald-500',
    'bg-emerald-400',
    'bg-emerald-500',
    'bg-amber-400',
    'bg-amber-500',
    'bg-zinc-600',
    'bg-emerald-500/80',
    'bg-amber-500/80',
    'text-emerald-400/80',
    'ring-1',
    'ring-emerald-500/40',
    'hidden',
    'animate-ping',
    'tabular-nums'
  ],
  plugins: []
};
