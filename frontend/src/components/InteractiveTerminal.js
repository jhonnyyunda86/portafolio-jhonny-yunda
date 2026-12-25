import React, { useEffect, useRef, useState } from "react";
import { useLanguage } from "../context/LanguageContext";
import { sharedConfig } from "../data/portfolioData";
import Reveal from "./Reveal";

export default function InteractiveTerminal({ onOpenCv }) {
  const { lang, content } = useLanguage();
  const { terminalSection, personalInfo, projects } = content;
  const [input, setInput] = useState("");
  const [history, setHistory] = useState([
    { type: "system", text: terminalSection.welcome },
  ]);
  const outputRef = useRef(null);

  useEffect(() => {
    setHistory([{ type: "system", text: terminalSection.welcome }]);
  }, [terminalSection.welcome]);

  useEffect(() => {
    if (outputRef.current) {
      outputRef.current.scrollTop = outputRef.current.scrollHeight;
    }
  }, [history]);

  const runCommand = (rawCmd) => {
    const cmd = rawCmd.trim().toLowerCase();
    if (!cmd) return;

    if (cmd === "clear" || cmd === "cls") {
      setHistory([{ type: "system", text: terminalSection.welcome }]);
      return;
    }

    let responseLines = [];

    if (cmd === "help" || cmd === "ayuda") {
      responseLines =
        lang === "es"
          ? [
              "Comandos disponibles:",
              "  sobre-mi   → Resumen profesional y ubicación",
              "  stack      → Lenguajes, bases de datos y herramientas",
              "  proyectos  → Enlaces a sistemas en producción",
              "  contacto   → Correo, WhatsApp y GitHub",
              "  cv         → Abre el visor de mi Hoja de Vida en PDF",
              "  clear      → Limpia la terminal",
            ]
          : [
              "Available commands:",
              "  about      → Professional summary & location",
              "  stack      → Languages, databases & tools",
              "  projects   → Live production systems",
              "  contact    → Email, WhatsApp & GitHub",
              "  cv         → Opens my PDF Resume preview",
              "  clear      → Clears the terminal",
            ];
    } else if (cmd === "sobre-mi" || cmd === "about" || cmd === "whoami") {
      responseLines = [
        `${personalInfo.name} — ${personalInfo.role}`,
        `📍 ${personalInfo.location}`,
        personalInfo.tagline,
      ];
    } else if (cmd === "stack" || cmd === "skills") {
      responseLines = [
        "Backend   : Python · PHP (MVC) · APIs REST",
        "Databases : SQL (MySQL / PostgreSQL) · NoSQL (MongoDB)",
        "Frontend  : React · Tailwind CSS · JavaScript · HTML5/CSS3",
        "DevOps    : Git & GitHub · Wasmer Edge",
      ];
    } else if (cmd === "proyectos" || cmd === "projects") {
      responseLines = projects.map(
        (p) => `• ${p.title} (${p.category}) → ${p.demoUrl}`
      );
    } else if (cmd === "contacto" || cmd === "contact") {
      responseLines = [
        `Email    : ${sharedConfig.email}`,
        `WhatsApp : ${sharedConfig.phone} (${sharedConfig.whatsappUrl})`,
        `GitHub   : ${sharedConfig.githubUrl}`,
      ];
    } else if (cmd === "cv" || cmd === "resume") {
      if (onOpenCv) onOpenCv();
      responseLines = [
        lang === "es"
          ? "Abriendo visor de Hoja de Vida (cv-jhonny-yunda.pdf)..."
          : "Opening Resume PDF viewer (cv-jhonny-yunda.pdf)...",
      ];
    } else {
      responseLines = [
        lang === "es"
          ? `Comando no reconocido: '${cmd}'. Escribe 'help' para ver las opciones.`
          : `Unknown command: '${cmd}'. Type 'help' to see available options.`,
      ];
    }

    setHistory((prev) => [
      ...prev,
      { type: "cmd", text: `jhonny@dev:~$ ${rawCmd}` },
      ...responseLines.map((line) => ({ type: "out", text: line })),
    ]);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    runCommand(input);
    setInput("");
  };

  return (
    <section
      id="terminal"
      className="border-t border-slate-200/80 py-20 sm:py-24 dark:border-slate-800/80"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mb-10">
            <p className="font-mono text-sm text-cyan-600 dark:text-cyan-400">
              {terminalSection.eyebrow}
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
              {terminalSection.heading}
            </h2>
            <p className="mt-3 max-w-2xl text-sm text-slate-600 sm:text-base dark:text-slate-400">
              {terminalSection.subtitle}
            </p>
          </div>
        </Reveal>

        <Reveal delay={100}>
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-[#071022] shadow-2xl dark:border-cyan-500/30">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 bg-[#050b16] px-4 py-3">
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-rose-500/90" />
                <span className="h-3 w-3 rounded-full bg-amber-400/90" />
                <span className="h-3 w-3 rounded-full bg-emerald-400/90" />
                <span className="ml-2 font-mono text-xs text-slate-400">
                  jhonny@dev: ~ (bash)
                </span>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {terminalSection.quickCommands.map((cmd) => (
                  <button
                    key={cmd}
                    type="button"
                    onClick={() => runCommand(cmd)}
                    className="rounded-md border border-slate-800 bg-slate-900/90 px-2.5 py-1 font-mono text-[11px] text-cyan-300 transition hover:border-cyan-400/60 hover:bg-cyan-500/10"
                  >
                    {cmd}
                  </button>
                ))}
              </div>
            </div>

            <div
              ref={outputRef}
              className="h-64 overflow-y-auto px-5 py-4 font-mono text-xs leading-6 sm:text-sm"
            >
              {history.map((entry, idx) => (
                <div
                  key={idx}
                  className={
                    entry.type === "cmd"
                      ? "mt-2 font-semibold text-cyan-400"
                      : entry.type === "system"
                      ? "text-emerald-400"
                      : "whitespace-pre-wrap text-slate-300"
                  }
                >
                  {entry.text}
                </div>
              ))}
            </div>

            <form
              onSubmit={handleSubmit}
              className="flex items-center gap-2 border-t border-slate-800 bg-[#050b16] px-5 py-3 font-mono text-xs sm:text-sm"
            >
              <span className="shrink-0 font-semibold text-emerald-400">
                jhonny@dev:~$
              </span>
              <input
                type="text"
                value={input}
                onChange={(event) => setInput(event.target.value)}
                placeholder={terminalSection.placeholder}
                aria-label="Comando de terminal"
                className="w-full bg-transparent text-slate-100 placeholder-slate-500 outline-none"
              />
            </form>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
