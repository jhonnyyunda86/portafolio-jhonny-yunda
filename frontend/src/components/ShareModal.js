import React, { useEffect, useState } from "react";
import { useLanguage } from "../context/LanguageContext";

export default function ShareModal({ isOpen, onClose }) {
  const { content } = useLanguage();
  const { ui, personalInfo } = content;
  const [copied, setCopied] = useState(false);

  const shareUrl =
    typeof window !== "undefined" ? window.location.origin : "https://github.com/jhonnyyunda86";
  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=240x240&margin=10&data=${encodeURIComponent(
    shareUrl
  )}`;

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {}
  };

  const whatsappShare = `https://wa.me/?text=${encodeURIComponent(
    `Mira el portafolio de ${personalInfo.name}: ${shareUrl}`
  )}`;
  const linkedinShare = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
    shareUrl
  )}`;

  return (
    <div
      className="fixed inset-0 z-[85] flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="share-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-800 dark:bg-slate-900"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3
              id="share-modal-title"
              className="text-lg font-bold text-slate-900 dark:text-white"
            >
              {ui.shareTitle}
            </h3>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              {ui.shareSubtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-slate-200 p-1.5 text-slate-500 transition hover:text-slate-900 dark:border-slate-700 dark:text-slate-400 dark:hover:text-white"
            aria-label={ui.close}
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="mt-5 flex flex-col items-center rounded-2xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-950/70">
          <div className="overflow-hidden rounded-xl bg-white p-2 shadow-md">
            <img
              src={qrUrl}
              alt={`QR ${personalInfo.name}`}
              className="h-44 w-44"
            />
          </div>
          <p className="mt-3 max-w-full truncate font-mono text-xs text-slate-500 dark:text-slate-400">
            {shareUrl}
          </p>
        </div>

        <div className="mt-5 flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={handleCopy}
            className="flex-1 rounded-lg bg-cyan-600 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-cyan-500 dark:bg-cyan-500 dark:text-slate-950 dark:hover:bg-cyan-400"
          >
            {copied ? ui.linkCopied : ui.copyLink}
          </button>
          <a
            href={qrUrl}
            download="qr-portafolio-jhonny-yunda.png"
            target="_blank"
            rel="noreferrer"
            className="rounded-lg border border-slate-300 px-4 py-2.5 text-xs font-semibold text-slate-700 transition hover:border-cyan-500 hover:text-cyan-600 dark:border-slate-700 dark:text-slate-200 dark:hover:border-cyan-400 dark:hover:text-cyan-300"
          >
            {ui.downloadQr} ↗
          </a>
        </div>

        <div className="mt-3 flex items-center justify-center gap-4 border-t border-slate-200 pt-3 text-xs font-semibold dark:border-slate-800">
          <a
            href={whatsappShare}
            target="_blank"
            rel="noreferrer"
            className="text-emerald-600 transition hover:text-emerald-500 dark:text-emerald-400"
          >
            WhatsApp ↗
          </a>
          <a
            href={linkedinShare}
            target="_blank"
            rel="noreferrer"
            className="text-sky-600 transition hover:text-sky-500 dark:text-sky-400"
          >
            LinkedIn ↗
          </a>
        </div>
      </div>
    </div>
  );
}
