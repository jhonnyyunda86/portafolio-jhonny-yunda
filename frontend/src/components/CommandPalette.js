import React, { useEffect, useMemo, useRef, useState } from "react";
import { useLanguage } from "../context/LanguageContext";
import { useTheme } from "../context/ThemeContext";
import { sharedConfig } from "../data/portfolioData";

export default function CommandPalette({ isOpen, onClose, onOpenCv, onOpenShare }) {
  const { lang, toggleLang, content } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef(null);

  const actions = useMemo(() => {
    const navActions = content.nav.map((item) => ({
      id: `nav-${item.id}`,
      label: `${lang === "es" ? "Ir a" : "Go to"} ${item.label}`,
      group: lang === "es" ? "Navegación" : "Navigation",
      shortcut: `#${item.id}`,
      run: () => {
        const el = document.getElementById(item.id);
        if (el) el.scrollIntoView({ behavior: "smooth" });
      },
    }));

    const utilityActions = [
      {
        id: "open-cv",
        label: content.ui.previewCv,
        group: lang === "es" ? "Acciones" : "Actions",
        shortcut: "PDF",
        run: () => onOpenCv && onOpenCv(),
      },
      {
        id: "open-share",
        label: content.ui.sharePortfolio,
        group: lang === "es" ? "Acciones" : "Actions",
        shortcut: "QR",
        run: () => onOpenShare && onOpenShare(),
      },
      {
        id: "toggle-theme",
        label:
          theme === "dark"
            ? content.ui.toggleThemeLight
            : content.ui.toggleThemeDark,
        group: lang === "es" ? "Acciones" : "Actions",
        shortcut: theme === "dark" ? "Light" : "Dark",
        run: () => toggleTheme(),
      },
      {
        id: "toggle-lang",
        label: lang === "es" ? "Switch to English (EN)" : "Cambiar a Español (ES)",
        group: lang === "es" ? "Acciones" : "Actions",
        shortcut: lang === "es" ? "EN" : "ES",
        run: () => toggleLang(),
      },
      {
        id: "copy-email",
        label: `${content.ui.copyEmail} (${sharedConfig.email})`,
        group: lang === "es" ? "Contacto" : "Contact",
        shortcut: "Copy",
        run: () => {
          if (navigator.clipboard) {
            navigator.clipboard.writeText(sharedConfig.email).catch(() => {});
          }
        },
      },
      {
        id: "open-github",
        label: "GitHub (jhonnyyunda86)",
        group: lang === "es" ? "Enlaces" : "Links",
        shortcut: "↗",
        run: () => window.open(sharedConfig.githubUrl, "_blank", "noopener,noreferrer"),
      },
      {
        id: "open-whatsapp",
        label: "WhatsApp (+57 322 453 2789)",
        group: lang === "es" ? "Enlaces" : "Links",
        shortcut: "↗",
        run: () => window.open(sharedConfig.whatsappUrl, "_blank", "noopener,noreferrer"),
      },
    ];

    return [...utilityActions, ...navActions];
  }, [content, lang, onOpenCv, onOpenShare, theme, toggleLang, toggleTheme]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q)
    );
  }, [actions, query]);

  useEffect(() => {
    if (!isOpen) return;
    setQuery("");
    setSelectedIndex(0);
    setTimeout(() => inputRef.current?.focus(), 20);
  }, [isOpen]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
      } else if (event.key === "ArrowDown") {
        event.preventDefault();
        setSelectedIndex((prev) =>
          filtered.length ? (prev + 1) % filtered.length : 0
        );
      } else if (event.key === "ArrowUp") {
        event.preventDefault();
        setSelectedIndex((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (event.key === "Enter" && filtered[selectedIndex]) {
        event.preventDefault();
        filtered[selectedIndex].run();
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [filtered, isOpen, onClose, selectedIndex]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[80] flex items-start justify-center bg-slate-950/70 px-4 pt-20 backdrop-blur-sm sm:pt-28"
      role="dialog"
      aria-modal="true"
      aria-label={content.ui.quickCommandsHint}
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-slate-900"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-slate-200 px-4 py-3.5 dark:border-slate-800">
          <svg
            className="h-4 w-4 text-slate-400"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M21 21l-4.35-4.35M17 11a6 6 0 11-12 0 6 6 0 0112 0z"
            />
          </svg>
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={content.ui.quickSearch}
            className="w-full bg-transparent text-sm text-slate-900 placeholder-slate-400 outline-none dark:text-white dark:placeholder-slate-500"
          />
          <kbd className="rounded border border-slate-200 bg-slate-100 px-1.5 py-0.5 font-mono text-[10px] text-slate-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400">
            ESC
          </kbd>
        </div>

        <ul className="max-h-80 overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <li className="px-4 py-8 text-center text-sm text-slate-500 dark:text-slate-400">
              {content.ui.noResults}
            </li>
          ) : (
            filtered.map((item, idx) => {
              const isSelected = idx === selectedIndex;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onMouseEnter={() => setSelectedIndex(idx)}
                    onClick={() => {
                      item.run();
                      onClose();
                    }}
                    className={`flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-sm transition ${
                      isSelected
                        ? "bg-cyan-500/15 text-cyan-700 dark:text-cyan-300"
                        : "text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800/70"
                    }`}
                  >
                    <div>
                      <span className="font-medium">{item.label}</span>
                      <span className="ml-2 font-mono text-[10px] uppercase text-slate-400">
                        {item.group}
                      </span>
                    </div>
                    <span className="font-mono text-xs text-slate-400">
                      {item.shortcut}
                    </span>
                  </button>
                </li>
              );
            })
          )}
        </ul>
      </div>
    </div>
  );
}
