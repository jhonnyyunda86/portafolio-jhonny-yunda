import React, { useEffect, useRef, useState } from "react";
import { useLanguage } from "../context/LanguageContext";
import Reveal from "./Reveal";
import SpotlightCard from "./SpotlightCard";

const levelStyles = {
  Avanzado:
    "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",
  Advanced:
    "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",
  Intermedio:
    "border-cyan-500/30 bg-cyan-500/10 text-cyan-700 dark:text-cyan-300",
  Intermediate:
    "border-cyan-500/30 bg-cyan-500/10 text-cyan-700 dark:text-cyan-300",
  Básico:
    "border-slate-300 bg-slate-100 text-slate-600 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-300",
};

const levelPercent = {
  Avanzado: 92,
  Advanced: 92,
  Intermedio: 76,
  Intermediate: 76,
  Básico: 58,
};

export default function Skills() {
  const { content } = useLanguage();
  const { skillGroups, skillsSection } = content;
  const sectionRef = useRef(null);
  const [animateBars, setAnimateBars] = useState(false);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      setAnimateBars(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setAnimateBars(true);
          observer.unobserve(node);
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="habilidades"
      ref={sectionRef}
      className="py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mb-12">
            <p className="font-mono text-sm text-cyan-600 dark:text-cyan-400">
              {skillsSection.eyebrow}
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
              {skillsSection.heading}
            </h2>
          </div>
        </Reveal>

        <div className="grid gap-6 md:grid-cols-3">
          {skillGroups.map((group, index) => (
            <Reveal key={group.title} delay={index * 100}>
              <SpotlightCard className="h-full rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-cyan-500/40 dark:border-slate-800 dark:bg-slate-900/50">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                  {group.title}
                </h3>
                <ul className="mt-5 space-y-3.5">
                  {group.items.map((skill, sIdx) => {
                    const pct = levelPercent[skill.level] || 75;
                    return (
                      <li
                        key={skill.name}
                        className="rounded-xl border border-slate-200/80 bg-slate-50 px-3.5 py-3 dark:border-slate-800/80 dark:bg-slate-950/60"
                      >
                        <div className="flex items-center justify-between gap-3">
                          <span className="text-sm font-medium text-slate-800 dark:text-slate-200">
                            {skill.name}
                          </span>
                          <span
                            className={`rounded-md border px-2 py-0.5 font-mono text-[11px] ${
                              levelStyles[skill.level] || levelStyles.Intermedio
                            }`}
                          >
                            {skill.level}
                          </span>
                        </div>
                        <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                          <div
                            className="h-full rounded-full transition-all duration-1000 ease-out"
                            style={{
                              width: animateBars ? `${pct}%` : "0%",
                              transitionDelay: `${sIdx * 90}ms`,
                              backgroundImage:
                                "linear-gradient(90deg, var(--accent-hex), var(--accent-2-hex))",
                            }}
                          />
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
