import React, { useState, useEffect } from "react";
import { TechBackground } from "./components/TechBackground";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Skills } from "./components/Skills";
import { Services } from "./components/Services";
import { Projects } from "./components/Projects";
import { Education } from "./components/Education";
import { Journey } from "./components/Journey";
import { Certificates } from "./components/Certificates";
import { Achievements } from "./components/Achievements";
import { WhyChooseMe } from "./components/WhyChooseMe";
import { Testimonials } from "./components/Testimonials";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";

export const App: React.FC = () => {
  // Theme state with localStorage persistence (Default: Dark Mode for Futuristic Tech aesthetic)
  const [isDark, setIsDark] = useState<boolean>(() => {
    const saved = localStorage.getItem("portfolio_theme");
    if (saved !== null) {
      return saved === "dark";
    }
    return true;
  });

  const [selectedService, setSelectedService] = useState<string>("");

  useEffect(() => {
    localStorage.setItem("portfolio_theme", isDark ? "dark" : "light");
    if (isDark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [isDark]);

  const toggleTheme = () => {
    setIsDark((prev) => !prev);
  };

  const handleSelectService = (serviceTitle: string) => {
    setSelectedService(`Inquiry: ${serviceTitle}`);
  };

  return (
    <div
      className={`min-h-screen relative font-sans transition-colors duration-300 ${
        isDark ? "bg-[#050A15] text-slate-100 selection:bg-cyan-500/30 selection:text-cyan-200" : "bg-slate-50 text-slate-800 selection:bg-cyan-500/20 selection:text-cyan-900"
      }`}
    >
      {/* Dynamic Interactive Tech Background */}
      <TechBackground isDark={isDark} />

      {/* Sticky Navigation Bar */}
      <Navbar isDark={isDark} toggleTheme={toggleTheme} />

      {/* Main Content Sections */}
      <main className="relative z-10">
        {/* 1. Hero Section */}
        <Hero isDark={isDark} />

        {/* 2. About Section */}
        <About isDark={isDark} />

        {/* 3. Skills Section */}
        <Skills isDark={isDark} />

        {/* 4. Services Section */}
        <Services isDark={isDark} onSelectService={handleSelectService} />

        {/* 5. Featured Projects Section */}
        <Projects isDark={isDark} />

        {/* 6. Education Section */}
        <Education isDark={isDark} />

        {/* 7. Learning Journey Roadmap */}
        <Journey isDark={isDark} />

        {/* 8. Certificates Section */}
        <Certificates isDark={isDark} />

        {/* 9. Achievements & Honors */}
        <Achievements isDark={isDark} />

        {/* 10. Why Choose Me */}
        <WhyChooseMe isDark={isDark} />

        {/* 11. Testimonials Section */}
        <Testimonials isDark={isDark} />

        {/* 12. Contact Section */}
        <Contact isDark={isDark} selectedSubject={selectedService} />
      </main>

      {/* Footer */}
      <Footer isDark={isDark} />
    </div>
  );
};

export default App;
