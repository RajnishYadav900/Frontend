import React, { useState } from "react";
import { motion } from "motion/react";
import {
  ArrowDown,
  ArrowRight,
  Download,
  Terminal,
  Sparkles,
  Code2,
  BrainCircuit,
  Database,
  ShieldCheck,
  CheckCircle2,
  FileText,
  Info,
} from "lucide-react";
import { SocialLinks } from "./SocialLinks";

interface HeroProps {
  isDark: boolean;
}

export const Hero: React.FC<HeroProps> = ({ isDark }) => {
  const [imageError, setImageError] = useState(false);
  const [showResumeHelp, setShowResumeHelp] = useState(false);

  const handleDownloadResume = (e: React.MouseEvent<HTMLAnchorElement>) => {
    // Check if the resume link exists
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-28 pb-16 lg:pt-36 lg:pb-24 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Headline, Titles, Intro, Buttons, Social */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="lg:col-span-7 flex flex-col justify-center text-left"
          >
            {/* Status / Availability Badge */}
            <div
              className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-[10px] uppercase tracking-wider font-mono-code mb-6 w-fit border backdrop-blur-md transition-all ${
                isDark
                  ? "bg-cyan-500/10 border-cyan-500/20 text-cyan-400 shadow-sm"
                  : "bg-cyan-50 border-cyan-200 text-cyan-800"
              }`}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse inline-block" />
              <span className="font-semibold tracking-wider">Available for New Opportunities</span>
            </div>

            {/* Greeting & Name */}
            <div className="space-y-2 mb-4">
              <span
                className={`text-xs sm:text-sm font-mono-code font-semibold tracking-widest uppercase block ${
                  isDark ? "text-cyan-400" : "text-cyan-600"
                }`}
              >
                Portfolio
              </span>
              <h1
                id="hero-developer-name"
                className={`font-display font-extrabold text-4xl sm:text-5xl md:text-6xl lg:text-7xl tracking-tight leading-[0.95] ${
                  isDark
                    ? "text-white drop-shadow-[0_4px_24px_rgba(56,189,248,0.15)]"
                    : "text-slate-900 drop-shadow-sm"
                }`}
              >
                RAJNISH <br className="hidden sm:inline" />
                KUMAR YADAV
              </h1>
            </div>

            {/* Professional Title with Indigo Accent Line */}
            <div className="mb-6">
              <div className="flex items-center gap-3">
                {isDark && <span className="h-px w-8 bg-indigo-500 shrink-0" />}
                <p
                  className={`text-lg sm:text-xl md:text-2xl font-light tracking-tight ${
                    isDark ? "text-slate-300" : "text-slate-700"
                  }`}
                >
                  Web Developer &amp; Aspiring AI/Data Engineer
                </p>
              </div>
            </div>

            {/* Introduction Bio with Left Accent Border */}
            <p
              className={`text-sm sm:text-base leading-relaxed max-w-xl mb-8 ${
                isDark
                  ? "text-slate-400 border-l-2 border-slate-800 pl-5"
                  : "text-slate-600 border-l-2 border-cyan-300 pl-5"
              }`}
            >
              I build modern, responsive and user-focused digital experiences while continuously exploring
              Artificial Intelligence, Data Engineering and emerging technologies.
            </p>

            {/* Quick Metrics Pills */}
            <div className="grid grid-cols-3 gap-3 max-w-lg mb-8">
              <div
                className={`p-4 sm:p-5 rounded-2xl border text-center transition-all ${
                  isDark
                    ? "bg-white/5 border-white/10 hover:border-cyan-500/30 hover:bg-white/[0.08]"
                    : "bg-white border-slate-200/90 shadow-sm"
                }`}
              >
                <div className={`text-2xl sm:text-3xl font-display font-bold ${isDark ? "text-cyan-400" : "text-cyan-600"}`}>
                  20+
                </div>
                <div className={`text-[10px] uppercase tracking-wider font-medium ${isDark ? "text-slate-400" : "text-slate-500"}`}>
                  Techs Explored
                </div>
              </div>
              <div
                className={`p-4 sm:p-5 rounded-2xl border text-center transition-all ${
                  isDark
                    ? "bg-white/5 border-white/10 hover:border-indigo-500/30 hover:bg-white/[0.08]"
                    : "bg-white border-slate-200/90 shadow-sm"
                }`}
              >
                <div className={`text-2xl sm:text-3xl font-display font-bold ${isDark ? "text-indigo-400" : "text-indigo-600"}`}>
                  05+
                </div>
                <div className={`text-[10px] uppercase tracking-wider font-medium ${isDark ? "text-slate-400" : "text-slate-500"}`}>
                  Projects Built
                </div>
              </div>
              <div
                className={`p-4 sm:p-5 rounded-2xl border text-center transition-all ${
                  isDark
                    ? "bg-white/5 border-white/10 hover:border-emerald-500/30 hover:bg-white/[0.08]"
                    : "bg-white border-slate-200/90 shadow-sm"
                }`}
              >
                <div className={`text-2xl sm:text-3xl font-display font-bold ${isDark ? "text-emerald-400" : "text-emerald-600"}`}>
                  BIT
                </div>
                <div className={`text-[10px] uppercase tracking-wider font-medium ${isDark ? "text-slate-400" : "text-slate-500"}`}>
                  Lincoln College
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 mb-8">
              {/* View My Work */}
              <a
                id="hero-btn-view-work"
                href="#projects"
                className={`inline-flex items-center gap-2 px-7 py-3 rounded-lg font-semibold text-sm transition-all duration-300 ${
                  isDark
                    ? "bg-gradient-to-r from-cyan-600 to-indigo-600 hover:from-cyan-500 hover:to-indigo-500 text-white shadow-lg shadow-cyan-500/20 hover:shadow-cyan-500/30 hover:-translate-y-0.5"
                    : "bg-gradient-to-r from-cyan-600 to-blue-700 hover:from-cyan-500 hover:to-blue-600 text-white shadow-cyan-600/20 hover:shadow-cyan-600/35 hover:-translate-y-0.5"
                }`}
              >
                <span>View My Work</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              {/* Contact Me */}
              <a
                id="hero-btn-contact-me"
                href="#contact"
                className={`inline-flex items-center gap-2 px-7 py-3 rounded-lg font-semibold text-sm border transition-all duration-300 ${
                  isDark
                    ? "bg-white/5 border-white/10 text-slate-200 hover:bg-white/10 hover:border-white/20 hover:-translate-y-0.5"
                    : "bg-white border-slate-300 text-slate-800 hover:bg-slate-50 hover:border-cyan-600 hover:-translate-y-0.5 shadow-sm"
                }`}
              >
                <span>Let's Talk</span>
              </a>

              {/* Download Resume */}
              <a
                id="hero-btn-download-resume"
                href="/Rajnish-Kumar-Yadav-Resume.pdf"
                download="Rajnish-Kumar-Yadav-Resume.pdf"
                onClick={handleDownloadResume}
                className={`inline-flex items-center gap-2 px-5 py-3 rounded-lg font-semibold text-sm border transition-all duration-300 ${
                  isDark
                    ? "bg-cyan-500/10 border-cyan-500/30 text-cyan-300 hover:bg-cyan-500/20 hover:text-cyan-200 hover:-translate-y-0.5"
                    : "bg-cyan-50 border-cyan-200 text-cyan-800 hover:bg-cyan-100 hover:-translate-y-0.5"
                }`}
              >
                <Download className="w-4 h-4" />
                <span>Download Resume</span>
              </a>
            </div>

            {/* Social Links */}
            <div className={`pt-3 border-t ${isDark ? 'border-white/5' : 'border-slate-200'}`}>
              <span className={`text-[11px] font-mono-code uppercase tracking-widest block mb-3 ${isDark ? "text-slate-500" : "text-slate-500"}`}>
                CONNECT DIRECTLY:
              </span>
              <SocialLinks isDark={isDark} />
            </div>
          </motion.div>

          {/* Right Column: Profile Photo with Futuristic Cyber Frame */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.15, ease: "easeOut" }}
            className="lg:col-span-5 flex justify-center items-center relative"
          >
            <div className="relative w-72 sm:w-80 md:w-96 aspect-square group">
              {/* Outer Pulsing Cyber Rings */}
              <div
                className={`absolute -inset-4 rounded-full border border-cyan-500/25 transition-transform duration-700 group-hover:scale-105 ${
                  isDark ? "animate-pulse-slow shadow-2xl shadow-cyan-500/20" : "opacity-60"
                }`}
              />
              <div
                className="absolute -inset-8 rounded-full border border-indigo-500/20 animate-spin"
                style={{ animationDuration: "25s" }}
              />

              {/* Glowing Ambient Halo */}
              <div
                className={`absolute inset-2 rounded-full blur-2xl opacity-50 group-hover:opacity-75 transition-opacity duration-500 ${
                  isDark ? "bg-gradient-to-tr from-cyan-600 via-indigo-600 to-purple-600" : "bg-cyan-400/40"
                }`}
              />

              {/* Main Photo Frame Container */}
              <div
                className={`relative w-full h-full rounded-full overflow-hidden border-2 p-1.5 transition-all duration-500 ${
                  isDark
                    ? "bg-slate-900/80 border-cyan-500/40 shadow-2xl shadow-cyan-950 group-hover:border-cyan-400"
                    : "bg-white border-cyan-500 shadow-xl shadow-slate-300 group-hover:border-cyan-600"
                }`}
              >
                <div className="w-full h-full rounded-full overflow-hidden bg-slate-950 flex items-center justify-center relative">
                  {/* Photo or SVG representation */}
                  <img
                    id="hero-profile-photo"
                    src={imageError ? "/src/assets/profile.svg" : "/src/assets/profile.jpg"}
                    onError={() => setImageError(true)}
                    alt="Rajnish Kumar Yadav - Web Developer & Aspiring AI/Data Engineer"
                    className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  />

                  {/* Scanline light effect overlay */}
                  <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-400/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                </div>
              </div>

              {/* Floating Orbiting Tech Badges */}
              {/* Badge 1: React & Frontend */}
              <motion.div
                animate={{ y: [-4, 4, -4] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className={`absolute -top-2 -left-2 px-3 py-1.5 rounded-full border text-[11px] font-mono-code font-semibold flex items-center gap-1.5 shadow-lg backdrop-blur-md ${
                  isDark
                    ? "bg-black/60 border-white/10 text-cyan-300 shadow-cyan-500/10"
                    : "bg-white/95 border-cyan-300 text-cyan-700 shadow-slate-300"
                }`}
              >
                <Code2 className="w-3.5 h-3.5 text-cyan-400" />
                <span>React / Web</span>
              </motion.div>

              {/* Badge 2: AI & ML */}
              <motion.div
                animate={{ y: [4, -4, 4] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                className={`absolute top-1/4 -right-6 px-3 py-1.5 rounded-full border text-[11px] font-mono-code font-semibold flex items-center gap-1.5 shadow-lg backdrop-blur-md ${
                  isDark
                    ? "bg-black/60 border-white/10 text-indigo-300 shadow-indigo-500/10"
                    : "bg-white/95 border-indigo-300 text-indigo-700 shadow-slate-300"
                }`}
              >
                <BrainCircuit className="w-3.5 h-3.5 text-indigo-400" />
                <span>AI &amp; Data</span>
              </motion.div>

              {/* Badge 3: Python & Data */}
              <motion.div
                animate={{ y: [-3, 5, -3] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className={`absolute -bottom-3 left-4 px-3 py-1.5 rounded-full border text-[11px] font-mono-code font-semibold flex items-center gap-1.5 shadow-lg backdrop-blur-md ${
                  isDark
                    ? "bg-black/60 border-white/10 text-purple-300 shadow-purple-500/10"
                    : "bg-white/95 border-purple-300 text-purple-700 shadow-slate-300"
                }`}
              >
                <Database className="w-3.5 h-3.5 text-purple-400" />
                <span>Python &amp; SQL</span>
              </motion.div>

              {/* Badge 4: Clean Problem Solving */}
              <motion.div
                animate={{ y: [3, -5, 3] }}
                transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
                className={`absolute bottom-10 -right-4 px-3 py-1.5 rounded-full border text-[11px] font-mono-code font-semibold flex items-center gap-1.5 shadow-lg backdrop-blur-md ${
                  isDark
                    ? "bg-black/60 border-white/10 text-emerald-300 shadow-emerald-500/10"
                    : "bg-white/95 border-emerald-300 text-emerald-700 shadow-slate-300"
                }`}
              >
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                <span>Problem Solver</span>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <div className="flex justify-center mt-12 lg:mt-16">
          <a
            href="#about"
            aria-label="Scroll down to About section"
            className={`p-2.5 rounded-full border transition-all duration-300 animate-bounce ${
              isDark
                ? "bg-white/5 border-white/10 text-cyan-400 hover:border-cyan-400/50 hover:bg-white/10"
                : "bg-white border-slate-200 text-cyan-600 hover:border-cyan-600 shadow-sm"
            }`}
          >
            <ArrowDown className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
};
