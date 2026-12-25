import React, { useEffect, useRef, useState } from "react";
import { useLanguage } from "../context/LanguageContext";
import { sharedConfig } from "../data/portfolioData";
import Reveal from "./Reveal";

function AnimatedStatValue({ value }) {
  const ref = useRef(null);
  const match = String(value).match(/^(\d+)(.*)$/);
  const targetNum = match ? parseInt(match[1], 10) : null;
  const suffix = match ? match[2] : "";
  const [display, setDisplay] = useState(targetNum !== null ? `0${suffix}` : value);

  useEffect(() => {
    if (targetNum === null) {
      setDisplay(value);
      return;
    }

    const node = ref.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      setDisplay(value);
      return;
    }

    let frameId;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.unobserve(node);

        const duration = 900;
        const start = performance.now();
        const step = (now) => {
          const progress = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - progress, 3);
          const current = Math.max(0, Math.round(eased * targetNum));
          setDisplay(`${current}${suffix}`);
          if (progress < 1) {
            frameId = requestAnimationFrame(step);
          }
        };
        frameId = requestAnimationFrame(step);
      },
      { threshold: 0.3 }
    );

    observer.observe(node);
    return () => {
      observer.disconnect();
      if (frameId) cancelAnimationFrame(frameId);
    };
  }, [suffix, targetNum, value]);

  return <span ref={ref}>{display}</span>;
}

export default function About() {
  const { lang, content } = useLanguage();
  const { personalInfo } = content;

  return (
    <section
      id="sobre-mi"
      className="relative overflow-hidden border-t border-slate-200/80 py-20 sm:py-24 dark:border-slate-800/80"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-1/2 -z-10 h-80 w-80 -translate-y-1/2 rounded-full bg-cyan-500/10 blur-3xl dark:bg-indigo-500/15"
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mb-12">
            <p className="font-mono text-sm text-cyan-600 dark:text-cyan-400">
              {personalInfo.aboutTitle}
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
              {personalInfo.aboutHeading}
            </h2>
          </div>
        </Reveal>

        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <Reveal className="space-y-5 lg:col-span-6">
            {personalInfo.about.map((paragraph, index) => (
              <p
                key={index}
                className="text-base leading-relaxed text-slate-600 dark:text-slate-300"
              >
                {paragraph}
              </p>
            ))}

            <div className="grid grid-cols-3 gap-4 pt-2">
              {personalInfo.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900/60"
                >
                  <p className="accent-gradient-text text-xl font-bold sm:text-3xl">
                    <AnimatedStatValue value={stat.value} />
                  </p>
                  <p className="mt-1 text-xs text-slate-500 sm:text-sm dark:text-slate-400">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-900 shadow-lg dark:border-slate-800">
              <div className="flex items-center gap-2 border-b border-slate-800 bg-slate-950/90 px-4 py-2.5">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                <span className="ml-2 font-mono text-xs text-slate-400">
                  perfil.json
                </span>
              </div>
              <pre className="overflow-x-auto p-4 font-mono text-xs leading-6 text-slate-200">
                <code>{`{
  "enfoque": [
    "${personalInfo.profileCodeFocus[0]}",
    "${personalInfo.profileCodeFocus[1]}",
    "${personalInfo.profileCodeFocus[2]}"
  ],
  "disponible": true
}`}</code>
              </pre>
            </div>
          </Reveal>

          <Reveal delay={140} className="lg:col-span-6">
            <div className="group relative">
              <div
                aria-hidden="true"
                className="absolute -inset-1.5 rounded-3xl bg-gradient-to-tr from-cyan-500/40 via-sky-500/20 to-indigo-500/40 opacity-50 blur-xl transition duration-500 group-hover:opacity-85"
              />
              <div className="relative overflow-hidden rounded-2xl border border-slate-200/80 bg-slate-950 shadow-2xl dark:border-cyan-500/25">
                <div className="w-full overflow-hidden bg-slate-950">
                  <img
                    src={sharedConfig.contactPhotoUrl}
                    alt={`${personalInfo.name}`}
                    className="block h-auto w-full object-contain transition duration-700 ease-out group-hover:scale-[1.02]"
                  />
                </div>

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent"
                />

                <div className="absolute inset-x-4 bottom-4 rounded-xl border border-white/10 bg-slate-950/75 p-4 backdrop-blur-md">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 font-mono text-xs font-medium text-cyan-300">
                      <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
                      {lang === "es"
                        ? "En acción · Desarrollo Full Stack"
                        : "In action · Full Stack Development"}
                    </span>
                    <span className="font-mono text-[11px] text-slate-400">
                      Python · PHP · SQL · NoSQL
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs text-slate-300">
                    {lang === "es"
                      ? "Construyendo sistemas reales con arquitectura limpia y enfoque en resultados."
                      : "Building real-world systems with clean architecture and results in mind."}
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
