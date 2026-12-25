import React from "react";
import { useLanguage } from "../context/LanguageContext";
import Reveal from "./Reveal";
import SpotlightCard from "./SpotlightCard";

export default function WorkProcess() {
  const { content } = useLanguage();
  const { processSection } = content;

  return (
    <section
      id="proceso"
      className="border-t border-slate-200/80 py-20 sm:py-24 dark:border-slate-800/80"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mb-12">
            <p className="font-mono text-sm text-cyan-600 dark:text-cyan-400">
              {processSection.eyebrow}
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
              {processSection.heading}
            </h2>
            <p className="mt-3 max-w-2xl text-sm text-slate-600 sm:text-base dark:text-slate-400">
              {processSection.subtitle}
            </p>
          </div>
        </Reveal>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {processSection.steps.map((step, index) => (
            <Reveal key={step.number} delay={index * 90}>
              <SpotlightCard className="h-full rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-cyan-500/50 hover:shadow-xl dark:border-slate-800 dark:bg-slate-900/60 dark:hover:border-cyan-500/40">
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500/20 to-indigo-500/20 font-mono text-sm font-bold text-cyan-600 ring-1 ring-cyan-500/30 dark:text-cyan-300">
                    {step.number}
                  </span>
                  {index < processSection.steps.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="hidden font-mono text-slate-300 lg:inline dark:text-slate-700"
                    >
                      ───→
                    </span>
                  )}
                </div>

                <h3 className="mt-5 text-base font-bold text-slate-900 dark:text-white">
                  {step.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {step.description}
                </p>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
