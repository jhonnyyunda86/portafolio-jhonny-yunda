import React from "react";
import { useLanguage } from "../context/LanguageContext";
import Reveal from "./Reveal";
import SpotlightCard from "./SpotlightCard";

export default function Certifications() {
  const { content } = useLanguage();
  const { certificationsSection, ui } = content;

  return (
    <section
      id="certificaciones"
      className="border-t border-slate-200/80 py-20 sm:py-24 dark:border-slate-800/80"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mb-12">
            <p className="font-mono text-sm text-cyan-600 dark:text-cyan-400">
              {certificationsSection.eyebrow}
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
              {certificationsSection.heading}
            </h2>
            <p className="mt-3 max-w-2xl text-sm text-slate-600 sm:text-base dark:text-slate-400">
              {certificationsSection.subtitle}
            </p>
          </div>
        </Reveal>

        <div className="grid gap-6 md:grid-cols-3">
          {certificationsSection.items.map((item, index) => (
            <Reveal key={item.id} delay={index * 100}>
              <SpotlightCard className="h-full rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-cyan-500/50 hover:shadow-xl dark:border-slate-800 dark:bg-slate-900/60 dark:hover:border-cyan-500/40">
                <div className="flex h-full flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-lg border border-cyan-500/30 bg-cyan-500/10 px-2.5 py-1 font-mono text-xs font-bold text-cyan-700 dark:text-cyan-300">
                        {item.badge}
                      </span>
                      <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-emerald-700 dark:text-emerald-300">
                        {item.status}
                      </span>
                    </div>

                    <h3 className="mt-4 text-lg font-bold text-slate-900 dark:text-white">
                      {item.title}
                    </h3>

                    <p className="mt-1 text-xs font-semibold text-slate-500 dark:text-slate-400">
                      {item.issuer}
                    </p>

                    <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                      {item.description}
                    </p>
                  </div>

                  {item.url && (
                    <div className="mt-5 border-t border-slate-100 pt-4 dark:border-slate-800/80">
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noreferrer"
                        className="font-mono text-xs font-semibold text-cyan-600 transition hover:text-cyan-500 dark:text-cyan-400 dark:hover:text-cyan-300"
                      >
                        {ui.viewCredential} ↗
                      </a>
                    </div>
                  )}
                </div>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
