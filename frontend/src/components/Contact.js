import React, { useState } from "react";
import { useLanguage } from "../context/LanguageContext";
import { sharedConfig } from "../data/portfolioData";
import Reveal from "./Reveal";

export default function Contact() {
  const { content } = useLanguage();
  const { contactSection, personalInfo, ui } = content;

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [submitState, setSubmitState] = useState("idle");
  const [statusDetail, setStatusDetail] = useState("");
  const [copied, setCopied] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(sharedConfig.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${sharedConfig.email}`;
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitState("sending");
    setStatusDetail("");

    try {
      if (sharedConfig.web3formsAccessKey) {
        const response = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            access_key: sharedConfig.web3formsAccessKey,
            name: formData.name,
            email: formData.email,
            message: formData.message,
            subject: `Nuevo mensaje desde tu portafolio — ${formData.name}`,
            from_name: "Portafolio Jhonny Yunda",
          }),
        });
        const data = await response.json();
        if (!response.ok || !data.success) {
          throw new Error(data.message || "Error al enviar");
        }
      } else {
        const response = await fetch(
          `https://formsubmit.co/ajax/${sharedConfig.email}`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Accept: "application/json",
            },
            body: JSON.stringify({
              name: formData.name,
              email: formData.email,
              message: formData.message,
              _replyto: formData.email,
              _subject: `Nuevo mensaje desde tu portafolio — ${formData.name}`,
              _template: "table",
              _captcha: "false",
            }),
          }
        );

        const data = await response.json().catch(() => ({}));
        if (
          !response.ok ||
          data.success === false ||
          data.success === "false"
        ) {
          if (
            typeof data.message === "string" &&
            data.message.toLowerCase().includes("activat")
          ) {
            setStatusDetail(
              "Revisa tu bandeja de jhonnyyunda86@gmail.com (y Spam) para hacer clic en el correo de activación única de FormSubmit."
            );
          }
          throw new Error(data.message || "Failed");
        }
      }

      setSubmitState("success");
      setFormData({ name: "", email: "", message: "" });
    } catch {
      setSubmitState("error");
    }
  };

  const handleMailtoFallback = () => {
    const subject = encodeURIComponent(
      `Contacto desde portafolio — ${formData.name || "Nuevo mensaje"}`
    );
    const body = encodeURIComponent(
      `Nombre: ${formData.name}\nCorreo: ${formData.email}\n\nMensaje:\n${formData.message}`
    );
    window.location.href = `mailto:${sharedConfig.email}?subject=${subject}&body=${body}`;
  };

  const handleWhatsAppDirect = () => {
    const text = formData.message
      ? `Hola Jhonny, soy ${formData.name || "un visitante"} (${formData.email || "sin correo"}). ${formData.message}`
      : "Hola Jhonny, vi tu portafolio y me gustaría conversar contigo.";
    const url = `https://wa.me/${sharedConfig.whatsappNumber}?text=${encodeURIComponent(
      text
    )}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <section
      id="contacto"
      className="relative isolate overflow-hidden border-t border-slate-800/80 bg-[#050b16] py-20 sm:py-24"
    >
      {/* Foto panorámica 16:9 del desarrollador programando bien visible en todo el ancho */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-20 bg-cover bg-center bg-no-repeat opacity-95"
        style={{ backgroundImage: `url(${sharedConfig.workspacePhotoUrl})` }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-[#050b16]/85 via-[#050b16]/15 to-[#050b16]/85"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-[#050b16]/55 via-[#050b16]/15 to-transparent"
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mb-12">
            <p className="font-mono text-sm text-cyan-400">
              {contactSection.eyebrow}
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              {contactSection.heading}
            </h2>
            <p className="mt-3 max-w-2xl text-base text-slate-300">
              {contactSection.subtitle}
            </p>
          </div>
        </Reveal>

        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <Reveal className="space-y-4 lg:col-span-5">
            <div className="rounded-2xl border border-white/15 bg-slate-950/55 p-5 shadow-lg backdrop-blur-sm">
              <p className="font-mono text-xs text-cyan-400">
                {contactSection.emailLabel}
              </p>
              <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
                <a
                  href={`mailto:${sharedConfig.email}`}
                  className="break-all text-base font-semibold text-white transition hover:text-cyan-300"
                >
                  {sharedConfig.email}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="rounded-md border border-slate-700 bg-slate-900/90 px-2.5 py-1 font-mono text-xs font-medium text-slate-200 transition hover:border-cyan-400 hover:text-cyan-300"
                >
                  {copied ? ui.copied : ui.copyEmail}
                </button>
              </div>
            </div>

            <div className="rounded-2xl border border-white/15 bg-slate-950/55 p-5 shadow-lg backdrop-blur-sm">
              <p className="font-mono text-xs text-cyan-400">
                {contactSection.phoneLabel}
              </p>
              <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
                <a
                  href={`tel:${sharedConfig.phone.replace(/\s+/g, "")}`}
                  className="text-base font-semibold text-white transition hover:text-cyan-300"
                >
                  {sharedConfig.phone}
                </a>
                <a
                  href={sharedConfig.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-md border border-emerald-500/40 bg-emerald-500/15 px-2.5 py-1 text-xs font-semibold text-emerald-300 transition hover:bg-emerald-500/25"
                >
                  WhatsApp ↗
                </a>
              </div>
            </div>

            <div className="rounded-2xl border border-white/15 bg-slate-950/55 p-5 shadow-lg backdrop-blur-sm">
              <p className="font-mono text-xs text-cyan-400">
                {contactSection.locationLabel}
              </p>
              <p className="mt-1 text-base font-semibold text-white">
                {personalInfo.location}
              </p>
            </div>

            <div className="rounded-2xl border border-white/15 bg-slate-950/55 p-5 shadow-lg backdrop-blur-sm">
              <p className="font-mono text-xs text-cyan-400">
                {contactSection.socialLabel}
              </p>
              <div className="mt-3 flex gap-4 text-sm font-semibold">
                {sharedConfig.githubUrl && (
                  <a
                    href={sharedConfig.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-slate-200 transition hover:text-cyan-400"
                  >
                    GitHub ↗
                  </a>
                )}
                {sharedConfig.linkedinUrl && (
                  <a
                    href={sharedConfig.linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-slate-200 transition hover:text-cyan-400"
                  >
                    LinkedIn ↗
                  </a>
                )}
              </div>
            </div>
          </Reveal>

          <Reveal delay={120} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="space-y-5 rounded-2xl border border-white/15 bg-slate-950/55 p-6 shadow-2xl backdrop-blur-sm sm:p-8"
            >
              {submitState === "success" && (
                <div className="rounded-lg border border-emerald-500/40 bg-emerald-500/15 px-4 py-3 text-sm text-emerald-300">
                  {contactSection.successMessage}
                </div>
              )}

              {submitState === "error" && (
                <div className="rounded-lg border border-amber-500/40 bg-amber-500/15 px-4 py-3 text-sm text-amber-200">
                  <p>{statusDetail || contactSection.errorMessage}</p>
                  <button
                    type="button"
                    onClick={handleMailtoFallback}
                    className="mt-2 inline-block font-semibold text-cyan-300 underline hover:text-cyan-200"
                  >
                    Abrir en mi aplicación de correo ↗
                  </button>
                </div>
              )}

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-slate-200"
                  >
                    {contactSection.nameField}
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder={contactSection.namePlaceholder}
                    className="mt-2 w-full rounded-lg border border-slate-700/90 bg-slate-900/80 px-4 py-2.5 text-sm text-white placeholder-slate-400 outline-none transition focus:border-cyan-400"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-slate-200"
                  >
                    {contactSection.emailField}
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder={contactSection.emailPlaceholder}
                    className="mt-2 w-full rounded-lg border border-slate-700/90 bg-slate-900/80 px-4 py-2.5 text-sm text-white placeholder-slate-400 outline-none transition focus:border-cyan-400"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium text-slate-200"
                >
                  {contactSection.messageField}
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  required
                  value={formData.message}
                  onChange={handleChange}
                  placeholder={contactSection.messagePlaceholder}
                  className="mt-2 w-full rounded-lg border border-slate-700/90 bg-slate-900/80 px-4 py-2.5 text-sm text-white placeholder-slate-400 outline-none transition focus:border-cyan-400"
                />
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="submit"
                  disabled={submitState === "sending"}
                  className="rounded-lg bg-cyan-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400 disabled:opacity-60"
                >
                  {submitState === "sending" ? ui.sending : ui.sendEmail}
                </button>

                <button
                  type="button"
                  onClick={handleWhatsAppDirect}
                  className="rounded-lg border border-emerald-500/40 bg-emerald-500/15 px-5 py-3 text-sm font-semibold text-emerald-300 transition hover:bg-emerald-500/25"
                >
                  {ui.sendWhatsapp} ↗
                </button>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
