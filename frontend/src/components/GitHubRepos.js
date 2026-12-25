import React, { useEffect, useState } from "react";
import { useLanguage } from "../context/LanguageContext";
import { sharedConfig } from "../data/portfolioData";
import Reveal from "./Reveal";

const languageColors = {
  PHP: "bg-indigo-400",
  Python: "bg-amber-400",
  JavaScript: "bg-yellow-400",
  TypeScript: "bg-blue-400",
  HTML: "bg-orange-400",
  CSS: "bg-sky-400",
};

export default function GitHubRepos() {
  const { lang, content } = useLanguage();
  const { githubSection } = content;
  const [repos, setRepos] = useState([]);
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    let active = true;

    async function fetchRepos() {
      try {
        const response = await fetch(
          `https://api.github.com/users/${sharedConfig.githubUsername}/repos?sort=updated&per_page=6`
        );
        if (!response.ok) throw new Error("GitHub API error");
        const data = await response.json();
        if (!active) return;

        const filtered = Array.isArray(data)
          ? data.filter((repo) => !repo.fork).slice(0, 6)
          : [];
        setRepos(filtered);
        setStatus("success");
      } catch {
        if (active) setStatus("error");
      }
    }

    fetchRepos();
    return () => {
      active = false;
    };
  }, []);

  return (
    <section
      id="github"
      className="border-t border-slate-200/80 py-20 sm:py-24 dark:border-slate-800/80"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-sm text-cyan-600 dark:text-cyan-400">
                {githubSection.eyebrow}
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
                {githubSection.heading}
              </h2>
              <p className="mt-3 max-w-2xl text-sm text-slate-600 sm:text-base dark:text-slate-400">
                {githubSection.subtitle}
              </p>
            </div>
            <a
              href={sharedConfig.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="font-mono text-sm font-semibold text-cyan-600 transition hover:text-cyan-500 dark:text-cyan-400 dark:hover:text-cyan-300"
            >
              {githubSection.viewProfile}
            </a>
          </div>
        </Reveal>

        {status === "loading" && (
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="h-40 animate-pulse rounded-2xl border border-slate-200 bg-slate-100 p-5 dark:border-slate-800 dark:bg-slate-900/50"
              />
            ))}
          </div>
        )}

        {status === "error" && (
          <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-6 text-sm text-slate-600 dark:border-slate-800 dark:bg-slate-900/50 dark:text-slate-400">
            <p>{githubSection.error}</p>
            <a
              href={sharedConfig.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-3 inline-block font-semibold text-cyan-600 hover:underline dark:text-cyan-400"
            >
              {sharedConfig.githubUrl} ↗
            </a>
          </div>
        )}

        {status === "success" && repos.length === 0 && (
          <p className="mt-10 text-sm text-slate-500 dark:text-slate-400">
            {githubSection.empty}
          </p>
        )}

        {status === "success" && repos.length > 0 && (
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {repos.map((repo, index) => {
              const updatedDate = new Date(repo.updated_at).toLocaleDateString(
                lang === "es" ? "es-CO" : "en-US",
                { year: "numeric", month: "short" }
              );
              return (
                <Reveal key={repo.id} delay={index * 60}>
                  <a
                    href={repo.html_url}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-cyan-500/50 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900/50 dark:hover:border-cyan-500/40"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="truncate font-mono text-sm font-bold text-slate-900 transition group-hover:text-cyan-600 dark:text-white dark:group-hover:text-cyan-300">
                          {repo.name}
                        </h3>
                        <span className="text-xs text-slate-400 group-hover:text-cyan-400">
                          ↗
                        </span>
                      </div>
                      <p className="mt-2.5 line-clamp-2 text-xs leading-relaxed text-slate-600 sm:text-sm dark:text-slate-400">
                        {repo.description || githubSection.noDescription}
                      </p>
                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-3 font-mono text-xs text-slate-500 dark:border-slate-800/80 dark:text-slate-400">
                      <span className="inline-flex items-center gap-1.5">
                        <span
                          className={`h-2.5 w-2.5 rounded-full ${
                            languageColors[repo.language] || "bg-cyan-400"
                          }`}
                        />
                        {repo.language || "Code"}
                      </span>
                      <div className="flex items-center gap-3">
                        <span>★ {repo.stargazers_count}</span>
                        <span>{updatedDate}</span>
                      </div>
                    </div>
                  </a>
                </Reveal>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
