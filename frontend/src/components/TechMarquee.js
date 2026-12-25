import React from "react";

const techItems = [
  { name: "Python", badge: "Py", color: "text-amber-400 border-amber-400/30 bg-amber-400/10" },
  { name: "PHP", badge: "PHP", color: "text-indigo-400 border-indigo-400/30 bg-indigo-400/10" },
  { name: "Arquitectura MVC", badge: "MVC", color: "text-cyan-400 border-cyan-400/30 bg-cyan-400/10" },
  { name: "SQL", badge: "SQL", color: "text-sky-400 border-sky-400/30 bg-sky-400/10" },
  { name: "PostgreSQL", badge: "PG", color: "text-blue-400 border-blue-400/30 bg-blue-400/10" },
  { name: "NoSQL · MongoDB", badge: "DB", color: "text-emerald-400 border-emerald-400/30 bg-emerald-400/10" },
  { name: "React", badge: "⚛", color: "text-cyan-300 border-cyan-400/30 bg-cyan-400/10" },
  { name: "Tailwind CSS", badge: "TW", color: "text-teal-400 border-teal-400/30 bg-teal-400/10" },
  { name: "JavaScript", badge: "JS", color: "text-yellow-400 border-yellow-400/30 bg-yellow-400/10" },
  { name: "Git & GitHub", badge: "Git", color: "text-orange-400 border-orange-400/30 bg-orange-400/10" },
  { name: "Wasmer Edge", badge: "☁", color: "text-purple-400 border-purple-400/30 bg-purple-400/10" },
];

export default function TechMarquee() {
  const doubled = [...techItems, ...techItems];

  return (
    <div
      aria-label="Tecnologías principales"
      className="relative overflow-hidden border-y border-slate-200/80 bg-white/70 py-5 backdrop-blur-sm dark:border-slate-800/80 dark:bg-slate-900/40"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-slate-50 to-transparent sm:w-28 dark:from-slate-950"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-slate-50 to-transparent sm:w-28 dark:from-slate-950"
      />

      <div className="animate-marquee gap-4">
        {doubled.map((item, idx) => (
          <div
            key={`${item.name}-${idx}`}
            className="inline-flex items-center gap-2.5 rounded-xl border border-slate-200/90 bg-white px-4 py-2 shadow-sm dark:border-slate-800 dark:bg-slate-950/80"
          >
            <span
              className={`inline-flex h-6 min-w-[26px] items-center justify-center rounded-md border px-1.5 font-mono text-[11px] font-bold ${item.color}`}
            >
              {item.badge}
            </span>
            <span className="whitespace-nowrap text-xs font-semibold text-slate-700 sm:text-sm dark:text-slate-200">
              {item.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
