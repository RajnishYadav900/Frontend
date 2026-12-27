import React from "react";
import { motion } from "motion/react";
import {
  GraduationCap,
  Code2,
  Brain,
  Database,
  Shield,
  Layers,
  Sparkles,
  Award,
  Terminal,
  Target,
  ArrowRight,
  Download,
} from "lucide-react";

interface AboutProps {
  isDark: boolean;
}

const technicalInterests = [
  { name: "Web Development", icon: Layers, tag: "Core" },
  { name: "React Ecosystem", icon: Code2, tag: "Specialty" },
  { name: "Full Stack Development", icon: Terminal, tag: "Architecture" },
  { name: "Python Programming", icon: Code2, tag: "Core Language" },
  { name: "Artificial Intelligence", icon: Brain, tag: "Future Focus" },
  { name: "Data Engineering", icon: Database, tag: "Data Pipelines" },
  { name: "Data Science & ML", icon: Sparkles, tag: "Analytics" },
  { name: "Cybersecurity", icon: Shield, tag: "Security" },
  { name: "Problem Solving", icon: Target, tag: "Mindset" },
];

export const About: React.FC<AboutProps> = ({ isDark }) => {
  return (
    <section id="about" className="py-20 lg:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div
            className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-[10px] uppercase tracking-wider font-mono-code mb-3 border backdrop-blur-md ${
              isDark
                ? "bg-cyan-500/10 border-cyan-500/20 text-cyan-400 shadow-sm"
                : "bg-cyan-50 border-cyan-200 text-cyan-700"
            }`}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
            <span>01. ABOUT ME</span>
          </div>
          <h2
            className={`font-display font-bold text-3xl sm:text-4xl md:text-5xl tracking-tight mb-4 ${
              isDark ? "text-white" : "text-slate-900"
            }`}
          >
            Engineering With Purpose &amp; Relentless Curiosity
          </h2>
          <p className={`text-base sm:text-lg leading-relaxed ${isDark ? "text-slate-300" : "text-slate-600"}`}>
            A look into my background, academic journey, technology focus areas, and future engineering ambitions.
          </p>
        </div>

        {/* Grid Layout: Main Story & Statistics */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-16">
          {/* Main Story Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className={`lg:col-span-7 p-6 sm:p-8 rounded-2xl border transition-all ${
              isDark
                ? "bg-white/5 border-white/10 backdrop-blur-md hover:border-white/20"
                : "bg-white border-slate-200 shadow-sm"
            }`}
          >
            <h3
              className={`font-display font-bold text-2xl mb-4 flex items-center gap-2.5 ${
                isDark ? "text-white" : "text-slate-900"
              }`}
            >
              <span className="w-2 h-6 rounded-full bg-cyan-500 inline-block" />
              Development Journey &amp; Passion
            </h3>

            <div className={`space-y-4 text-sm sm:text-base leading-relaxed ${isDark ? "text-slate-300" : "text-slate-600"}`}>
              <p>
                My passion for computing began with a deep curiosity for how software transforms abstract logic into
                tools that solve everyday challenges. Starting from foundational principles in{" "}
                <strong className={isDark ? "text-cyan-400 font-semibold" : "text-cyan-700 font-semibold"}>+2 Science at Dhanusha Science Campus</strong>,
                I advanced into my{" "}
                <strong className={isDark ? "text-cyan-400 font-semibold" : "text-cyan-700 font-semibold"}>
                  Bachelor of Information Technology (BIT)
                </strong>{" "}
                at Lincoln International College, affiliated with Lincoln University Malaysia.
              </p>

              <p>
                As a Web Developer, I specialize in crafting clean, high-performance, and responsive user interfaces
                using <span className="font-semibold text-slate-100">React, JavaScript, and Tailwind CSS</span>. I treat frontend
                development not merely as visuals, but as a deliberate discipline of accessibility, performance, and
                architectural elegance.
              </p>

              <p>
                Simultaneously, I am passionately advancing into{" "}
                <strong className={isDark ? "text-indigo-300 font-semibold" : "text-indigo-700 font-semibold"}>
                  Artificial Intelligence and Data Engineering
                </strong>
                . From exploring Python data pipelines and ETL workflows to understanding machine learning models and
                AI integrations, my ultimate goal is to build intelligent, data-driven systems that deliver real-world
                impact.
              </p>
            </div>

            {/* Quick Highlights / Education Tags */}
            <div className={`mt-6 pt-6 border-t ${isDark ? 'border-white/5' : 'border-slate-100'} flex flex-wrap items-center gap-3`}>
              <div className="flex items-center gap-2 text-xs font-mono-code font-semibold px-3 py-1.5 rounded-lg bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                <GraduationCap className="w-4 h-4" />
                <span>BIT Undergraduate</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-mono-code font-semibold px-3 py-1.5 rounded-lg bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                <Brain className="w-4 h-4" />
                <span>AI &amp; Data Aspirant</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-mono-code font-semibold px-3 py-1.5 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                <Sparkles className="w-4 h-4" />
                <span>Always Learning</span>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Key Statistics & Mindset Cards */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-4"
          >
            {/* Stat 1 */}
            <div
              className={`p-6 rounded-2xl border transition-all hover:-translate-y-1 ${
                isDark
                  ? "bg-white/5 border-white/10 hover:border-cyan-500/30 hover:bg-white/[0.08]"
                  : "bg-white border-slate-200 shadow-sm hover:border-cyan-400"
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-3xl sm:text-4xl font-display font-extrabold text-cyan-400">20+</span>
                <Code2 className="w-6 h-6 text-cyan-400 opacity-75" />
              </div>
              <h4 className={`font-semibold text-base mb-1 ${isDark ? "text-white" : "text-slate-900"}`}>
                Technologies Explored
              </h4>
              <p className={`text-xs ${isDark ? "text-slate-400" : "text-slate-500"}`}>
                Spanning Frontend, Backend, Databases, and AI libraries.
              </p>
            </div>

            {/* Stat 2 */}
            <div
              className={`p-6 rounded-2xl border transition-all hover:-translate-y-1 ${
                isDark
                  ? "bg-white/5 border-white/10 hover:border-indigo-500/30 hover:bg-white/[0.08]"
                  : "bg-white border-slate-200 shadow-sm hover:border-indigo-400"
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-3xl sm:text-4xl font-display font-extrabold text-indigo-400">5+</span>
                <Layers className="w-6 h-6 text-indigo-400 opacity-75" />
              </div>
              <h4 className={`font-semibold text-base mb-1 ${isDark ? "text-white" : "text-slate-900"}`}>
                Built Projects
              </h4>
              <p className={`text-xs ${isDark ? "text-slate-400" : "text-slate-500"}`}>
                Real-world web apps, hospital portals, and IoT prototypes.
              </p>
            </div>

            {/* Stat 3 */}
            <div
              className={`p-6 rounded-2xl border transition-all hover:-translate-y-1 ${
                isDark
                  ? "bg-white/5 border-white/10 hover:border-purple-500/30 hover:bg-white/[0.08]"
                  : "bg-white border-slate-200 shadow-sm hover:border-purple-400"
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-3xl sm:text-4xl font-display font-extrabold text-purple-400">BIT</span>
                <GraduationCap className="w-6 h-6 text-purple-400 opacity-75" />
              </div>
              <h4 className={`font-semibold text-base mb-1 ${isDark ? "text-white" : "text-slate-900"}`}>
                Student at Lincoln
              </h4>
              <p className={`text-xs ${isDark ? "text-slate-400" : "text-slate-500"}`}>
                Lincoln International College / Lincoln University Malaysia.
              </p>
            </div>

            {/* Stat 4 */}
            <div
              className={`p-6 rounded-2xl border transition-all hover:-translate-y-1 ${
                isDark
                  ? "bg-white/5 border-white/10 hover:border-emerald-500/30 hover:bg-white/[0.08]"
                  : "bg-white border-slate-200 shadow-sm hover:border-emerald-400"
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-3xl sm:text-4xl font-display font-extrabold text-emerald-400">100%</span>
                <Sparkles className="w-6 h-6 text-emerald-400 opacity-75" />
              </div>
              <h4 className={`font-semibold text-base mb-1 ${isDark ? "text-white" : "text-slate-900"}`}>
                Always Learning
              </h4>
              <p className={`text-xs ${isDark ? "text-slate-400" : "text-slate-500"}`}>
                Dedicated growth mindset and rapid technical adoption.
              </p>
            </div>
          </motion.div>
        </div>

        {/* Technical Interests Badge Cloud */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className={`p-6 sm:p-8 rounded-2xl border ${
            isDark ? "bg-white/5 border-white/10 backdrop-blur-md" : "bg-slate-50 border-slate-200"
          }`}
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div>
              <h4 className={`font-display font-bold text-lg ${isDark ? "text-white" : "text-slate-900"}`}>
                Current Technical Focus &amp; Interests
              </h4>
              <p className={`text-xs sm:text-sm ${isDark ? "text-slate-400" : "text-slate-500"}`}>
                Domains and toolchains I actively build with and explore on a daily basis.
              </p>
            </div>
            <a
              href="#skills"
              className="inline-flex items-center gap-1.5 text-xs font-mono-code font-semibold text-cyan-400 hover:underline"
            >
              <span>Explore Detailed Skills</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {technicalInterests.map((interest) => {
              const Icon = interest.icon;
              return (
                <div
                  key={interest.name}
                  className={`p-3 rounded-xl border flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 ${
                    isDark
                      ? "bg-white/5 border-white/5 hover:border-cyan-500/40 hover:bg-white/[0.08]"
                      : "bg-white border-slate-200 hover:border-cyan-500 hover:bg-white shadow-xs"
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <div
                      className={`w-7 h-7 rounded-lg flex items-center justify-center ${
                        isDark ? "bg-cyan-500/10 text-cyan-400 border border-cyan-500/20" : "bg-cyan-100 text-cyan-700"
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className="text-[10px] font-mono-code uppercase px-1.5 py-0.5 rounded bg-black/40 text-slate-400 border border-white/5">
                      {interest.tag}
                    </span>
                  </div>
                  <span className={`text-xs font-semibold ${isDark ? "text-slate-200" : "text-slate-800"}`}>
                    {interest.name}
                  </span>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
