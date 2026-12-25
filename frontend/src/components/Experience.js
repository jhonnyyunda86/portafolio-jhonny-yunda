import React from "react";
import { useLanguage } from "../context/LanguageContext";
import Reveal from "./Reveal";

export default function Experience() {
  const { content } = useLanguage();
  const { experience, education, experienceSection } = content;

  return (
    <section
      id="experiencia"
      className="border-t border-slate-200/80 py-20 sm:py-24 dark:border-slate-800/80"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mb-12">
            <p className="font-mono text-sm text-cyan-600 dark:text-cyan-400">
              {experienceSection.eyebrow}
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
              {experienceSection.heading}
            </h2>
          </div>
        </Reveal>

        <div className="grid gap-12 lg:grid-cols-2">
          <Reveal>
            <h3 className="mb-6 flex items-center gap-2 text-xl font-bold text-slate-900 dark:text-white">
              <span className="h-2.5 w-2.5 rounded-full bg-cyan-500 dark:bg-cyan-400" />
              {experienceSection.workTitle}
            </h3>
            <div className="space-y-6 border-l border-slate-200 pl-6 dark:border-slate-800">
              {experience.map((item) => (
                <div key={item.id} className="relative">
                  <span className="absolute -left-[31px] top-1.5 h-3 w-3 rounded-full border-2 border-cyan-500 bg-slate-50 dark:border-cyan-400 dark:bg-slate-950" />
                  <p className="font-mono text-xs text-cyan-600 dark:text-cyan-400">
                    {item.period}
                  </p>
                  <h4 className="mt-1 text-lg font-semibold text-slate-900 dark:text-white">
                    {item.role}
                  </h4>
                  <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
                    {item.company}
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {item.description}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded bg-slate-100 px-2 py-0.5 font-mono text-xs text-slate-600 dark:bg-slate-900 dark:text-slate-400"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={120}>
            <h3 className="mb-6 flex items-center gap-2 text-xl font-bold text-slate-900 dark:text-white">
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-500 dark:bg-emerald-400" />
              {experienceSection.eduTitle}
            </h3>
            <div className="space-y-6 border-l border-slate-200 pl-6 dark:border-slate-800">
              {education.map((item) => (
                <div key={item.id} className="relative">
                  <span className="absolute -left-[31px] top-1.5 h-3 w-3 rounded-full border-2 border-emerald-500 bg-slate-50 dark:border-emerald-400 dark:bg-slate-950" />
                  <p className="font-mono text-xs text-emerald-600 dark:text-emerald-400">
                    {item.period}
                  </p>
                  <h4 className="mt-1 text-lg font-semibold text-slate-900 dark:text-white">
                    {item.degree}
                  </h4>
                  <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
                    {item.institution}
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
