import React, { useEffect } from "react";
import { useLanguage } from "../context/LanguageContext";
import { sharedConfig } from "../data/portfolioData";

export default function CvModal({ isOpen, onClose }) {
  const { content } = useLanguage();
  const { ui, personalInfo } = content;

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[85] flex items-center justify-center bg-slate-950/80 p-3 backdrop-blur-sm sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cv-modal-title"
      onClick={onClose}
    >
      <div
        className="flex h-[88vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-slate-900"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-5 py-3.5 dark:border-slate-800">
          <div>
            <h3
              id="cv-modal-title"
              className="text-base font-bold text-slate-900 dark:text-white"
            >
              {ui.previewCv} — {personalInfo.name}
            </h3>
            <p className="font-mono text-xs text-slate-500 dark:text-slate-400">
              cv-jhonny-yunda.pdf
            </p>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={sharedConfig.cvUrl}
              target="_blank"
              rel="noreferrer"
              className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-cyan-500 hover:text-cyan-600 dark:border-slate-700 dark:text-slate-200 dark:hover:border-cyan-400 dark:hover:text-cyan-300"
            >
              {ui.openNewTab} ↗
            </a>
            <a
              href={sharedConfig.cvUrl}
              download
              className="rounded-lg bg-cyan-600 px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-cyan-500 dark:bg-cyan-500 dark:text-slate-950 dark:hover:bg-cyan-400"
            >
              {ui.downloadCv}
            </a>
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-slate-200 p-1.5 text-slate-500 transition hover:text-slate-900 dark:border-slate-700 dark:text-slate-400 dark:hover:text-white"
              aria-label={ui.close}
            >
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        <div className="flex-1 bg-slate-100 dark:bg-slate-950">
          <iframe
            title={`CV ${personalInfo.name}`}
            src={`${sharedConfig.cvUrl}#view=FitH`}
            className="h-full w-full border-0"
          />
        </div>
      </div>
    </div>
  );
}
