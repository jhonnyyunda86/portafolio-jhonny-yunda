import React from "react";
import { useLanguage } from "../context/LanguageContext";

export default function Footer({ onOpenShare }) {
  const { content } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200/80 py-8 dark:border-slate-800/80">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-sm text-slate-500 sm:flex-row sm:px-6 lg:px-8 dark:text-slate-400">
        <p>
          © {year} {content.personalInfo.name}. {content.ui.rightsReserved}
        </p>
        <div className="flex items-center gap-5">
          {onOpenShare && (
            <button
              type="button"
              onClick={onOpenShare}
              className="font-mono text-xs text-slate-500 transition hover:text-cyan-600 dark:text-slate-400 dark:hover:text-cyan-400"
            >
              {content.ui.sharePortfolio}
            </button>
          )}
          <a
            href="#inicio"
            className="font-mono text-xs text-slate-500 transition hover:text-cyan-600 dark:text-slate-400 dark:hover:text-cyan-400"
          >
            {content.ui.backToTop}
          </a>
        </div>
      </div>
    </footer>
  );
}
