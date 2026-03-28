import AboutSection from "@/components/AboutSection";
import {
  AdvantagesSection,
  BackendCodeSection,
  ConclusionSection,
  ReferencesSection,
  TeamSection,
} from "@/components/AdvTeamRefCode";
import { ContactSection, Footer } from "@/components/ContactFooter";
import DemoSection from "@/components/DemoSection";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import ProblemSection from "@/components/ProblemSection";
import {
  PrototypeSection,
  ResearchSection,
  SolutionSection,
} from "@/components/ResearchSolutionPrototype";
import { Toaster } from "@/components/ui/sonner";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useEffect, useState } from "react";

const queryClient = new QueryClient();

function AppContent() {
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    const stored = localStorage.getItem("signbridge-theme");
    if (stored) return stored === "dark";
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  });

  useEffect(() => {
    if (darkMode) document.documentElement.classList.add("dark");
    else document.documentElement.classList.remove("dark");
    localStorage.setItem("signbridge-theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  return (
    <div className="min-h-screen bg-background">
      <Navbar darkMode={darkMode} toggleDark={() => setDarkMode((p) => !p)} />
      <main>
        <Hero />
        <AboutSection />
        <ProblemSection />
        <ResearchSection />
        <SolutionSection />
        <PrototypeSection />
        <DemoSection />
        <AdvantagesSection />
        <ConclusionSection />
        <ReferencesSection />
        <TeamSection />
        <BackendCodeSection />
        <ContactSection />
      </main>
      <Footer />
      <Toaster />
    </div>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AppContent />
    </QueryClientProvider>
  );
}
