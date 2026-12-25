import React, { useEffect, useState } from "react";
import { useLanguage } from "../context/LanguageContext";
import Reveal from "./Reveal";
import SpotlightCard from "./SpotlightCard";
import TiltCard from "./TiltCard";

export default function Projects() {
  const { content } = useLanguage();
  const { projects, projectsSection, ui } = content;
  const [activeCategory, setActiveCategory] = useState("ALL");
  const [selectedProject, setSelectedProject] = useState(null);

  const uniqueCategories = Array.from(
    new Set(projects.map((project) => project.category))
  );
  const categories =
    uniqueCategories.length > 1 ? ["ALL", ...uniqueCategories] : [];

  const filteredProjects =
    activeCategory === "ALL"
      ? projects
      : projects.filter((project) => project.category === activeCategory);

  useEffect(() => {
    if (!selectedProject) return;
    const handleKeyDown = (event) => {
      if (event.key === "Escape") setSelectedProject(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedProject]);

  return (
    <section
      id="proyectos"
      className="border-t border-slate-200/80 py-20 sm:py-24 dark:border-slate-800/80"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-sm text-cyan-600 dark:text-cyan-400">
                {projectsSection.eyebrow}
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
                {projectsSection.heading}
              </h2>
              <p className="mt-3 max-w-2xl text-sm text-slate-600 sm:text-base dark:text-slate-400">
                {projectsSection.subtitle}
              </p>
            </div>

            {categories.length > 0 && (
              <div
                className="flex flex-wrap gap-2"
                role="group"
                aria-label="Filtrar proyectos"
              >
                {categories.map((category) => {
                  const isActive = activeCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      onClick={() => setActiveCategory(category)}
                      className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition sm:text-sm ${
                        isActive
                          ? "bg-cyan-600 text-white dark:bg-cyan-500 dark:text-slate-950"
                          : "border border-slate-200 bg-white text-slate-700 hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-300 dark:hover:border-slate-700 dark:hover:text-white"
                      }`}
                    >
                      {category === "ALL" ? ui.allCategories : category}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </Reveal>

        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {filteredProjects.map((project, index) => (
            <Reveal key={project.id} delay={index * 100}>
              <TiltCard maxTilt={4} className="h-full">
                <SpotlightCard className="h-full rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:border-cyan-500/50 hover:shadow-xl dark:border-slate-800 dark:bg-slate-900/60 dark:hover:border-cyan-500/40">
                  <article className="group flex h-full flex-col overflow-hidden">
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="relative block w-full text-left focus:outline-none"
                  aria-label={`${ui.viewDetails}: ${project.title}`}
                >
                  <div
                    className={`relative h-52 w-full overflow-hidden border-b border-slate-200 bg-gradient-to-br ${project.gradient} dark:border-slate-800 ${
                      project.image ? "p-0" : "p-5"
                    }`}
                  >
                    {project.image ? (
                      <div className="relative h-full w-full overflow-hidden bg-slate-950">
                        <img
                          src={project.image}
                          alt={project.title}
                          className="h-full w-full object-cover object-top transition duration-500 ease-out group-hover:scale-105"
                        />
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent"
                        />
                        <div className="absolute inset-x-3 bottom-2.5 flex items-center justify-between gap-2">
                          <span className="truncate rounded-md border border-white/15 bg-slate-950/80 px-2.5 py-1 font-mono text-[11px] text-slate-200 backdrop-blur-md">
                            ● {project.domain}
                          </span>
                          <span className="rounded-md bg-cyan-500/90 px-2.5 py-1 font-mono text-[11px] font-semibold text-slate-950">
                            {ui.viewDetails} →
                          </span>
                        </div>
                      </div>
                    ) : (
                      <div className="flex h-full flex-col justify-between rounded-xl border border-white/15 bg-slate-950/75 p-4 text-left shadow-lg backdrop-blur-sm transition duration-300 group-hover:scale-[1.02]">
                        <div className="flex items-center justify-between border-b border-slate-800 pb-2.5">
                          <div className="flex items-center gap-1.5">
                            <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
                            <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                          </div>
                          <span className="truncate rounded bg-slate-900 px-2 py-0.5 font-mono text-[11px] text-slate-400">
                            {project.domain}
                          </span>
                        </div>
                        <div className="my-auto pt-2">
                          <p className="font-mono text-xs text-cyan-400">
                            {project.shortTag}
                          </p>
                          <p className="mt-1 text-lg font-bold text-white">
                            {project.title}
                          </p>
                        </div>
                        <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
                          <span>● Online · Wasmer</span>
                          <span className="text-cyan-400 group-hover:translate-x-0.5 transition">
                            {ui.viewDetails} →
                          </span>
                        </div>
                      </div>
                    )}
                  </div>
                </button>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="rounded-md bg-cyan-500/10 px-2.5 py-1 font-mono text-xs font-medium text-cyan-700 dark:text-cyan-300">
                        {project.category}
                      </span>
                      {project.featured && (
                        <span className="text-xs font-medium text-emerald-600 dark:text-emerald-400">
                          ★ {ui.featured}
                        </span>
                      )}
                    </div>

                    <h3 className="mt-4 text-xl font-bold text-slate-900 transition group-hover:text-cyan-600 dark:text-white dark:group-hover:text-cyan-300">
                      {project.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                      {project.description}
                    </p>

                    <ul className="mt-5 flex flex-wrap gap-2">
                      {project.tech.map((item) => (
                        <li
                          key={item}
                          className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-xs text-slate-700 dark:border-slate-800 dark:bg-slate-950/70 dark:text-slate-300"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200/80 pt-4 text-sm font-medium dark:border-slate-800/80">
                    <div className="flex items-center gap-4">
                      {project.demoUrl && (
                        <a
                          href={project.demoUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="text-cyan-600 transition hover:text-cyan-500 dark:text-cyan-400 dark:hover:text-cyan-300"
                        >
                          {ui.viewDemo} ↗
                        </a>
                      )}
                      {project.repoUrl && (
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="text-slate-600 transition hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
                        >
                          {ui.viewCode} ↗
                        </a>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-cyan-500 hover:text-cyan-600 dark:border-slate-700 dark:text-slate-200 dark:hover:border-cyan-400 dark:hover:text-cyan-300"
                    >
                      {ui.viewDetails}
                    </button>
                  </div>
                </div>
                </article>
                </SpotlightCard>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>

      {selectedProject && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl sm:p-8 dark:border-slate-800 dark:bg-slate-900"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="rounded-md bg-cyan-500/10 px-2.5 py-1 font-mono text-xs font-medium text-cyan-700 dark:text-cyan-300">
                  {selectedProject.shortTag}
                </span>
                <h3
                  id="project-modal-title"
                  className="mt-3 text-2xl font-bold text-slate-900 dark:text-white"
                >
                  {selectedProject.title}
                </h3>
                <p className="mt-1 font-mono text-xs text-slate-500 dark:text-slate-400">
                  {selectedProject.domain}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="rounded-lg border border-slate-200 p-2 text-slate-500 transition hover:text-slate-900 dark:border-slate-700 dark:text-slate-400 dark:hover:text-white"
                aria-label={ui.close}
              >
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {selectedProject.image && (
              <div className="mt-5 overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="block h-auto w-full object-cover"
                />
              </div>
            )}

            <p className="mt-5 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
              {selectedProject.description}
            </p>

            <div className="mt-6">
              <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-cyan-600 dark:text-cyan-400">
                {ui.architectureLabel}
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {selectedProject.architecture}
              </p>
            </div>

            <div className="mt-6">
              <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-cyan-600 dark:text-cyan-400">
                {ui.keyFeatures}
              </h4>
              <ul className="mt-3 space-y-2.5 text-sm text-slate-600 dark:text-slate-300">
                {selectedProject.highlights.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500 dark:bg-emerald-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6">
              <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-cyan-600 dark:text-cyan-400">
                {ui.techUsed}
              </h4>
              <div className="mt-3 flex flex-wrap gap-2">
                {selectedProject.tech.map((item) => (
                  <span
                    key={item}
                    className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-xs text-slate-700 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-300"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-slate-200 pt-5 dark:border-slate-800">
              {selectedProject.demoUrl && (
                <a
                  href={selectedProject.demoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-lg bg-cyan-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-cyan-500 dark:bg-cyan-500 dark:text-slate-950 dark:hover:bg-cyan-400"
                >
                  {ui.viewDemo} ↗
                </a>
              )}
              {selectedProject.repoUrl && (
                <a
                  href={selectedProject.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-800 transition hover:border-cyan-500 hover:text-cyan-600 dark:border-slate-700 dark:text-slate-200 dark:hover:border-cyan-400 dark:hover:text-cyan-300"
                >
                  {ui.viewCode} ↗
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
