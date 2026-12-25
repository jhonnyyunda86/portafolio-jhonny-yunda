import React, { useEffect, useMemo, useState } from "react";
import { useLanguage } from "../context/LanguageContext";
import { sharedConfig } from "../data/portfolioData";
import Reveal from "./Reveal";
import TiltCard from "./TiltCard";

const codeLines = [
  { num: "01", tokens: [{ text: "<?php", cls: "text-cyan-400" }, { text: " // Full Stack · Backend Architecture", cls: "text-slate-500" }] },
  { num: "02", tokens: [{ text: "namespace ", cls: "text-indigo-400" }, { text: "App\\Controllers\\Portfolio;", cls: "text-sky-300" }] },
  { num: "03", tokens: [{ text: "use ", cls: "text-indigo-400" }, { text: "App\\Services\\SigmapAquaService;", cls: "text-cyan-300" }] },
  { num: "04", tokens: [{ text: "class ", cls: "text-indigo-400" }, { text: "JhonnyController ", cls: "text-amber-300" }, { text: "extends ", cls: "text-indigo-400" }, { text: "Controller {", cls: "text-sky-300" }] },
  { num: "05", tokens: [{ text: "  public function ", cls: "text-indigo-400" }, { text: "deploy", cls: "text-cyan-300" }, { text: "(): JsonResponse {", cls: "text-slate-300" }] },
  { num: "06", tokens: [{ text: "    $projects ", cls: "text-sky-300" }, { text: "= ['LaTribu', 'SIGMAP-Aqua'];", cls: "text-emerald-300" }] },
  { num: "07", tokens: [{ text: "    $stack ", cls: "text-sky-300" }, { text: "= ['Python', 'PHP', 'SQL', 'NoSQL'];", cls: "text-emerald-300" }] },
  { num: "08", tokens: [{ text: "    return ", cls: "text-indigo-400" }, { text: "response()->json(compact('projects'));", cls: "text-slate-300" }] },
  { num: "09", tokens: [{ text: "  }", cls: "text-slate-400" }] },
  { num: "10", tokens: [{ text: "}", cls: "text-slate-400" }] },
  { num: "11", tokens: [{ text: "-- SQL · SIGMAP-AQUA & LA TRIBU", cls: "text-slate-500" }] },
  { num: "12", tokens: [{ text: "SELECT ", cls: "text-cyan-400" }, { text: "u.nombre, ", cls: "text-slate-200" }, { text: "SUM", cls: "text-amber-300" }, { text: "(l.consumo) AS total", cls: "text-slate-300" }] },
  { num: "13", tokens: [{ text: "FROM ", cls: "text-cyan-400" }, { text: "aqua_lecturas l", cls: "text-sky-300" }] },
  { num: "14", tokens: [{ text: "JOIN ", cls: "text-cyan-400" }, { text: "suscriptores u ", cls: "text-sky-300" }, { text: "ON ", cls: "text-cyan-400" }, { text: "u.id = l.suscriptor_id", cls: "text-slate-300" }] },
  { num: "15", tokens: [{ text: "WHERE ", cls: "text-cyan-400" }, { text: "l.estado = ", cls: "text-slate-300" }, { text: "'activo'", cls: "text-emerald-300" }] },
  { num: "16", tokens: [{ text: "GROUP BY ", cls: "text-cyan-400" }, { text: "u.nombre ORDER BY total DESC;", cls: "text-slate-300" }] },
  { num: "17", tokens: [{ text: "# Python · Automation & Data", cls: "text-slate-500" }] },
  { num: "18", tokens: [{ text: "def ", cls: "text-indigo-400" }, { text: "build_solution", cls: "text-cyan-300" }, { text: "(idea): return clean_code(idea)", cls: "text-slate-300" }] },
];

export default function Hero({ onOpenCv }) {
  const { content } = useLanguage();
  const { personalInfo, ui } = content;
  const [photoError, setPhotoError] = useState(false);

  const roles = useMemo(
    () => personalInfo.typewriterRoles || [personalInfo.role],
    [personalInfo.role, personalInfo.typewriterRoles]
  );
  const [roleIndex, setRoleIndex] = useState(0);
  const [typedText, setTypedText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    setRoleIndex(0);
    setTypedText("");
    setDeleting(false);
  }, [personalInfo.role]);

  useEffect(() => {
    const currentRole = roles[roleIndex % roles.length];
    let timeout;

    if (!deleting && typedText.length < currentRole.length) {
      timeout = setTimeout(() => {
        setTypedText(currentRole.slice(0, typedText.length + 1));
      }, 65);
    } else if (!deleting && typedText.length === currentRole.length) {
      timeout = setTimeout(() => setDeleting(true), 1800);
    } else if (deleting && typedText.length > 0) {
      timeout = setTimeout(() => {
        setTypedText(currentRole.slice(0, typedText.length - 1));
      }, 35);
    } else if (deleting && typedText.length === 0) {
      setDeleting(false);
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }

    return () => clearTimeout(timeout);
  }, [deleting, roleIndex, roles, typedText]);

  return (
    <section
      id="inicio"
      className="relative overflow-hidden py-16 sm:py-24"
    >
      {/* Fondo ambiental estilo IDE oscuro con brillo cian e índigo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/3 -z-10 h-[28rem] w-[38rem] -translate-x-1/2 rounded-full bg-cyan-500/15 blur-3xl dark:bg-cyan-500/15"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-12 -z-10 h-[26rem] w-[26rem] rounded-full bg-indigo-600/15 blur-3xl dark:bg-indigo-600/20"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-20 opacity-[0.04] dark:opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #38bdf8 1px, transparent 1px), linear-gradient(to bottom, #38bdf8 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-6">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3.5 py-1.5 text-xs font-medium text-cyan-700 dark:text-cyan-300">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500 dark:bg-emerald-400" />
              {personalInfo.availability}
            </div>

            <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl dark:text-white">
              {personalInfo.greeting}{" "}
              <span className="accent-gradient-text">
                {personalInfo.name}
              </span>
            </h1>

            <p className="mt-4 flex min-h-[1.75rem] items-center font-mono text-base font-medium text-cyan-700 sm:text-lg dark:text-cyan-300">
              <span>{typedText}</span>
              <span
                aria-hidden="true"
                className="animate-cursor-blink ml-1 inline-block h-5 w-0.5 bg-cyan-500 dark:bg-cyan-400"
              />
            </p>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-400">
              {personalInfo.tagline}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#proyectos"
                className="btn-shimmer rounded-lg px-5 py-3 text-sm font-semibold text-slate-950 transition hover:brightness-110"
              >
                {ui.viewProjects}
              </a>
              <button
                type="button"
                onClick={onOpenCv}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition hover:border-cyan-500 hover:text-cyan-600 dark:border-slate-700/90 dark:bg-slate-900/80 dark:text-slate-100 dark:hover:border-cyan-400/60 dark:hover:text-cyan-300"
              >
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                  />
                </svg>
                {ui.previewCv}
              </button>
              <a
                href="#contacto"
                className="rounded-lg px-4 py-3 text-sm font-semibold text-slate-700 transition hover:text-cyan-600 dark:text-slate-300 dark:hover:text-cyan-400"
              >
                {ui.contactMe} →
              </a>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-5 text-sm font-medium text-slate-500 dark:text-slate-400">
              <span>📍 {personalInfo.location}</span>
              {sharedConfig.githubUrl && (
                <a
                  href={sharedConfig.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="transition hover:text-slate-900 dark:hover:text-white"
                >
                  GitHub ↗
                </a>
              )}
              {sharedConfig.whatsappUrl && (
                <a
                  href={sharedConfig.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="transition hover:text-emerald-600 dark:hover:text-emerald-400"
                >
                  WhatsApp ↗
                </a>
              )}
            </div>
          </Reveal>

          {/* Ventana IDE flotante con efecto 3D Tilt, código real de fondo y foto recortada al frente */}
          <Reveal delay={150} className="flex justify-center lg:col-span-6 lg:justify-end">
            <TiltCard maxTilt={6} className="w-full max-w-[430px]">
              <div className="animate-float-slow group relative w-full">
              {/* Resplandor exterior de la ventana flotante */}
              <div
                aria-hidden="true"
                className="absolute -inset-2 rounded-[26px] bg-gradient-to-tr from-cyan-500/40 via-sky-500/20 to-indigo-600/45 opacity-70 blur-2xl transition duration-500 group-hover:opacity-100"
              />

              <div className="relative overflow-hidden rounded-2xl border border-cyan-400/30 bg-[#071124] shadow-[0_25px_70px_-15px_rgba(6,182,212,0.35)]">
                {/* Barra superior estilo macOS / IDE */}
                <div className="relative z-20 flex items-center justify-between border-b border-cyan-500/20 bg-[#050c1b]/95 px-4 py-3 backdrop-blur-md">
                  <div className="flex items-center gap-2">
                    <span className="h-3 w-3 rounded-full bg-rose-500/90" />
                    <span className="h-3 w-3 rounded-full bg-amber-400/90" />
                    <span className="h-3 w-3 rounded-full bg-emerald-400/90" />
                  </div>
                  <span className="truncate font-mono text-[11px] text-slate-300 sm:text-xs">
                    JhonnyController.php — Python · PHP · SQL
                  </span>
                  <span className="hidden h-2 w-2 rounded-full bg-cyan-400 sm:inline-block" />
                </div>

                {/* Cuerpo de la ventana: código detrás + foto PNG transparente al frente */}
                <div className="relative h-[430px] overflow-hidden bg-gradient-to-br from-[#071226] via-[#0b1833] to-[#131d47] sm:h-[470px]">
                  {/* Luz radial azul/índigo detrás del retrato */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute right-6 top-16 h-56 w-56 rounded-full bg-indigo-500/30 blur-3xl"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute left-4 top-10 h-44 w-44 rounded-full bg-cyan-500/20 blur-3xl"
                  />

                  {/* Capas de código de programación en el fondo */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 select-none overflow-hidden px-4 py-4 font-mono text-[11px] leading-[1.65] opacity-75 sm:text-xs"
                  >
                    {codeLines.map((line) => (
                      <div key={line.num} className="flex gap-3 whitespace-nowrap">
                        <span className="w-5 shrink-0 text-right text-slate-600">
                          {line.num}
                        </span>
                        <span className="truncate">
                          {line.tokens.map((token, idx) => (
                            <span key={idx} className={token.cls}>
                              {token.text}
                            </span>
                          ))}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Foto PNG sin fondo superpuesta frente al código */}
                  {!photoError ? (
                    <div className="relative z-10 flex h-full items-end justify-center pt-6">
                      <img
                        src={sharedConfig.photoUrl}
                        alt={personalInfo.name}
                        onError={() => setPhotoError(true)}
                        className="max-h-full w-auto max-w-[92%] object-contain object-bottom drop-shadow-[0_12px_28px_rgba(2,6,23,0.85)] transition duration-500 group-hover:scale-[1.02]"
                      />
                    </div>
                  ) : (
                    <div className="relative z-10 flex h-full flex-col items-center justify-center p-6 text-center">
                      <div className="flex h-24 w-24 items-center justify-center rounded-2xl border border-cyan-500/40 bg-cyan-500/10 font-mono text-3xl font-bold text-cyan-400">
                        &lt;JY/&gt;
                      </div>
                    </div>
                  )}

                  {/* Degradado inferior para integrar suavemente el borde inferior */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-24 bg-gradient-to-t from-[#050c1b] via-[#050c1b]/75 to-transparent"
                  />

                  {/* Etiqueta flotante inferior estilo componente */}
                  <div className="absolute inset-x-4 bottom-3.5 z-20 flex justify-center">
                    <div className="w-full rounded-xl border border-cyan-400/35 bg-[#050c1b]/90 px-3.5 py-2 text-center font-mono text-[11px] text-cyan-300 shadow-lg backdrop-blur-md sm:text-xs">
                      &lt;FullStackDev{" "}
                      <span className="text-slate-300">stack=</span>
                      <span className="text-emerald-300">
                        &quot;Python · PHP · SQL · NoSQL · React&quot;
                      </span>{" "}
                      /&gt;
                    </div>
                  </div>
                </div>
              </div>
              </div>
            </TiltCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
