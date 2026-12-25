import React, { useEffect, useState } from "react";
import { useLanguage } from "../context/LanguageContext";
import { sharedConfig } from "../data/portfolioData";

export default function SplashScreen() {
  const { lang } = useLanguage();
  const [fading, setFading] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let fadeTimer;
    let hideTimer;

    const finishLoading = () => {
      setFading(true);
      hideTimer = setTimeout(() => {
        setHidden(true);
      }, 500);
    };

    const startTime = Date.now();
    const minDuration = 1100;

    const handleLoad = () => {
      const elapsed = Date.now() - startTime;
      const remaining = Math.max(0, minDuration - elapsed);
      fadeTimer = setTimeout(finishLoading, remaining);
    };

    if (document.readyState === "complete") {
      handleLoad();
    } else {
      window.addEventListener("load", handleLoad);
      fadeTimer = setTimeout(finishLoading, 1900);
    }

    return () => {
      window.removeEventListener("load", handleLoad);
      clearTimeout(fadeTimer);
      clearTimeout(hideTimer);
    };
  }, []);

  if (hidden) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label={lang === "es" ? "Cargando portafolio" : "Loading portfolio"}
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black transition-opacity duration-500 ${
        fading ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      {/* Halo cian y violeta a juego con tu logo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-80 w-80 rounded-full bg-gradient-to-tr from-cyan-500/20 via-transparent to-purple-600/25 blur-3xl"
      />

      {/* Logo oficial animado */}
      <div className="relative flex flex-col items-center">
        <div className="relative flex h-44 w-44 items-center justify-center sm:h-52 sm:w-52">
          <span
            aria-hidden="true"
            className="absolute inset-0 animate-spin rounded-3xl border-2 border-transparent border-t-cyan-400 border-r-purple-500"
            style={{ animationDuration: "2.4s" }}
          />
          <div className="flex h-40 w-40 items-center justify-center overflow-hidden rounded-3xl border border-cyan-400/25 bg-black p-2 shadow-[0_0_45px_rgba(34,211,238,0.25)] sm:h-48 sm:w-48">
            <img
              src={sharedConfig.logoUrl}
              alt="Jhonny Yunda — Software Developer"
              className="h-full w-full object-contain"
            />
          </div>
        </div>

        {/* Barra de progreso */}
        <div className="mt-7 h-1 w-48 overflow-hidden rounded-full bg-slate-800">
          <div className="animate-splash-bar h-full rounded-full bg-gradient-to-r from-cyan-400 via-sky-400 to-purple-500" />
        </div>

        <p className="mt-3 font-mono text-[11px] tracking-wider text-slate-400">
          {lang === "es" ? "Cargando portafolio..." : "Loading portfolio..."}
        </p>
      </div>
    </div>
  );
}
