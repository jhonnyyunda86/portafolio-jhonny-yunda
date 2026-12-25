import React, { useState } from "react";
import { useLanguage } from "../context/LanguageContext";
import Reveal from "./Reveal";

export default function Faq() {
  const { content } = useLanguage();
  const { faqSection } = content;
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section
      id="faq"
      className="border-t border-slate-200/80 py-20 sm:py-24 dark:border-slate-800/80"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mb-12 text-center">
            <p className="font-mono text-sm text-cyan-600 dark:text-cyan-400">
              {faqSection.eyebrow}
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
              {faqSection.heading}
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-600 sm:text-base dark:text-slate-400">
              {faqSection.subtitle}
            </p>
          </div>
        </Reveal>

        <div className="space-y-3.5">
          {faqSection.items.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <Reveal key={index} delay={index * 50}>
                <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white transition dark:border-slate-800 dark:bg-slate-900/60">
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? -1 : index)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition hover:bg-slate-50 sm:px-6 dark:hover:bg-slate-900"
                  >
                    <span className="text-sm font-semibold text-slate-900 sm:text-base dark:text-white">
                      {item.q}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-slate-200 font-mono text-sm font-bold text-cyan-600 transition-transform duration-200 dark:border-slate-700 dark:text-cyan-400 ${
                        isOpen ? "rotate-45 bg-cyan-500/10" : ""
                      }`}
                    >
                      +
                    </span>
                  </button>

                  {isOpen && (
                    <div className="border-t border-slate-100 px-5 py-4 text-sm leading-relaxed text-slate-600 sm:px-6 dark:border-slate-800/80 dark:text-slate-300">
                      {item.a}
                    </div>
                  )}
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
