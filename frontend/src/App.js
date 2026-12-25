import React, { useEffect, useState } from "react";
import { ThemeProvider } from "./context/ThemeContext";
import { LanguageProvider } from "./context/LanguageContext";
import SplashScreen from "./components/SplashScreen";
import ScrollProgress from "./components/ScrollProgress";
import ParticleBackground from "./components/ParticleBackground";
import SectionDivider from "./components/SectionDivider";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import TechMarquee from "./components/TechMarquee";
import About from "./components/About";
import Services from "./components/Services";
import WorkProcess from "./components/WorkProcess";
import Projects from "./components/Projects";
import GitHubRepos from "./components/GitHubRepos";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Certifications from "./components/Certifications";
import InteractiveTerminal from "./components/InteractiveTerminal";
import Faq from "./components/Faq";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import FloatingWhatsApp from "./components/FloatingWhatsApp";
import CommandPalette from "./components/CommandPalette";
import CvModal from "./components/CvModal";
import ShareModal from "./components/ShareModal";

export default function App() {
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [cvOpen, setCvOpen] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <ThemeProvider>
      <LanguageProvider>
        <div className="relative min-h-screen bg-slate-50 text-slate-900 transition-colors duration-300 dark:bg-slate-950 dark:text-slate-100">
          <ParticleBackground />
          <SplashScreen />
          <ScrollProgress />
          <Navbar
            onOpenCommandPalette={() => setPaletteOpen(true)}
            onOpenShare={() => setShareOpen(true)}
          />
          <main className="relative z-10">
            <Hero onOpenCv={() => setCvOpen(true)} />
            <TechMarquee />
            <About />
            <SectionDivider />
            <Services />
            <SectionDivider />
            <WorkProcess />
            <SectionDivider />
            <Projects />
            <SectionDivider />
            <GitHubRepos />
            <SectionDivider />
            <Skills />
            <SectionDivider />
            <Experience />
            <SectionDivider />
            <Certifications />
            <SectionDivider />
            <InteractiveTerminal onOpenCv={() => setCvOpen(true)} />
            <SectionDivider />
            <Faq />
            <Contact />
          </main>
          <Footer onOpenShare={() => setShareOpen(true)} />
          <FloatingWhatsApp />
          <CommandPalette
            isOpen={paletteOpen}
            onClose={() => setPaletteOpen(false)}
            onOpenCv={() => setCvOpen(true)}
            onOpenShare={() => setShareOpen(true)}
          />
          <CvModal isOpen={cvOpen} onClose={() => setCvOpen(false)} />
          <ShareModal isOpen={shareOpen} onClose={() => setShareOpen(false)} />
        </div>
      </LanguageProvider>
    </ThemeProvider>
  );
}
