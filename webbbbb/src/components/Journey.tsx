import React, { useState } from "react";
import { motion } from "motion/react";
import {
  Compass,
  CheckCircle2,
  Clock,
  Sparkles,
  ArrowRight,
  Code2,
  Cpu,
  Layers,
  Brain,
  Database,
} from "lucide-react";
import { journeySteps, JourneyStep } from "../data/journey";

interface JourneyProps {
  isDark: boolean;
}

export const Journey: React.FC<JourneyProps> = ({ isDark }) => {
  const [filterCategory, setFilterCategory] = useState<string>("All");

  const categories = ["All", "Foundations", "Frontend", "Backend", "Data & AI", "Next Horizon"];

  const filteredSteps = journeySteps.filter((step) => {
    if (filterCategory === "All") return true;
    return step.category === filterCategory;
  });

  return (
    <section id="journey" className="py-20 lg:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div
            className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-[10px] uppercase tracking-wider font-mono-code mb-3 border backdrop-blur-md ${
              isDark
                ? "bg-cyan-500/10 border-cyan-500/20 text-cyan-400 shadow-sm"
                : "bg-cyan-50 border-cyan-200 text-cyan-700"
            }`}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
            <span>06. LEARNING ROADMAP</span>
          </div>
          <h2
            className={`font-display font-bold text-3xl sm:text-4xl md:text-5xl tracking-tight mb-4 ${
              isDark ? "text-white" : "text-slate-900"
            }`}
          >
            Technical Evolution &amp; Continuous Growth
          </h2>
          <p className={`text-base sm:text-lg leading-relaxed ${isDark ? "text-slate-300" : "text-slate-600"}`}>
            A transparent progression map documenting completed milestones, current explorations, and future engineering frontiers.
          </p>
        </div>

        {/* Category Pills */}
        <div className="flex items-center justify-center gap-2 flex-wrap mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilterCategory(cat)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                filterCategory === cat
                  ? isDark
                    ? "bg-gradient-to-r from-cyan-600 to-indigo-600 text-white shadow-md shadow-cyan-500/20"
                    : "bg-cyan-600 text-white shadow-md"
                  : isDark
                  ? "bg-white/5 border border-white/10 text-slate-400 hover:bg-white/10 hover:text-white"
                  : "bg-white border border-slate-200 text-slate-700 hover:bg-slate-100"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Roadmap Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSteps.map((step, idx) => (
            <motion.div
              key={step.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className={`p-6 rounded-2xl border transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1 backdrop-blur-md ${
                isDark
                  ? "bg-white/5 border-white/10 hover:border-cyan-500/40 hover:bg-white/[0.08]"
                  : "bg-white border-slate-200 shadow-sm hover:border-cyan-400 hover:shadow-md"
              }`}
            >
              <div>
                {/* Step number & Category */}
                <div className="flex items-center justify-between mb-4">
                  <span className="w-8 h-8 rounded-lg flex items-center justify-center font-mono-code font-bold text-xs bg-cyan-500/10 text-cyan-400 border border-cyan-500/25">
                    {String(step.stepNumber).padStart(2, "0")}
                  </span>
                  <span
                    className={`text-[11px] font-mono-code px-2.5 py-0.5 rounded-full border ${
                      step.status === "Mastered"
                        ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-400"
                        : step.status === "Proficient"
                        ? "bg-cyan-500/10 border-cyan-500/30 text-cyan-400"
                        : step.status === "In Progress"
                        ? "bg-amber-500/10 border-amber-500/30 text-amber-400"
                        : "bg-purple-500/10 border-purple-500/30 text-purple-400"
                    }`}
                  >
                    {step.status}
                  </span>
                </div>

                <h3 className={`font-display font-bold text-lg mb-2 ${isDark ? "text-white" : "text-slate-900"}`}>
                  {step.title}
                </h3>

                <p className={`text-xs sm:text-sm leading-relaxed mb-4 ${isDark ? "text-slate-300" : "text-slate-600"}`}>
                  {step.description}
                </p>
              </div>

              {/* Skills Tags */}
              <div className={`pt-4 border-t ${isDark ? 'border-white/5' : 'border-slate-100'}`}>
                <div className="flex flex-wrap gap-1.5">
                  {step.skills.map((skill, sIdx) => (
                    <span
                      key={sIdx}
                      className={`text-[10px] font-mono-code px-2 py-0.5 rounded ${
                        isDark ? "bg-black/30 text-slate-300 border border-white/5" : "bg-slate-100 text-slate-700"
                      }`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
