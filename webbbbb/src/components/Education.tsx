import React from "react";
import { motion } from "motion/react";
import { GraduationCap, BookOpen, MapPin, Calendar, CheckCircle2, Award, Building, Sparkles } from "lucide-react";
import { educationList } from "../data/journey";

interface EducationProps {
  isDark: boolean;
}

export const Education: React.FC<EducationProps> = ({ isDark }) => {
  return (
    <section id="education" className="py-20 lg:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div
            className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-[10px] uppercase tracking-wider font-mono-code mb-3 border backdrop-blur-md ${
              isDark
                ? "bg-cyan-500/10 border-cyan-500/20 text-cyan-400 shadow-sm"
                : "bg-cyan-50 border-cyan-200 text-cyan-700"
            }`}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
            <span>05. ACADEMIC BACKGROUND</span>
          </div>
          <h2
            className={`font-display font-bold text-3xl sm:text-4xl md:text-5xl tracking-tight mb-4 ${
              isDark ? "text-white" : "text-slate-900"
            }`}
          >
            Education &amp; Academic Milestones
          </h2>
          <p className={`text-base sm:text-lg leading-relaxed ${isDark ? "text-slate-300" : "text-slate-600"}`}>
            Formal technical education building foundational computing, scientific inquiry, and algorithmic problem-solving skills.
          </p>
        </div>

        {/* Timeline Cards Container */}
        <div className="max-w-4xl mx-auto space-y-8 relative">
          {/* Vertical Connecting Line */}
          <div
            className={`absolute top-4 bottom-4 left-6 sm:left-8 w-0.5 ${
              isDark ? "bg-gradient-to-b from-cyan-500 via-indigo-500 to-transparent" : "bg-gradient-to-b from-cyan-600 via-indigo-400 to-slate-200"
            }`}
          />

          {educationList.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="relative pl-14 sm:pl-20 group"
            >
              {/* Timeline Bullet Node */}
              <div
                className={`absolute left-4 sm:left-6 -translate-x-1/2 top-6 w-5 h-5 rounded-full border-4 transition-all duration-300 group-hover:scale-125 ${
                  isDark
                    ? "bg-[#050A15] border-cyan-400 shadow-lg shadow-cyan-500/50"
                    : "bg-white border-cyan-600 shadow-md shadow-cyan-600/30"
                }`}
              />

              {/* Card Container */}
              <div
                className={`p-6 sm:p-8 rounded-2xl border transition-all duration-300 hover:-translate-y-1 backdrop-blur-md ${
                  isDark
                    ? "bg-white/5 border-white/10 hover:border-cyan-500/40 hover:bg-white/[0.08] hover:shadow-2xl hover:shadow-cyan-500/5"
                    : "bg-white border-slate-200 shadow-sm hover:border-cyan-400 hover:shadow-md"
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono-code font-semibold px-2.5 py-0.5 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/30">
                      {item.status}
                    </span>
                    <span className={`text-xs flex items-center gap-1 ${isDark ? "text-slate-400" : "text-slate-500"}`}>
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{item.period}</span>
                    </span>
                  </div>

                  <div className={`text-xs flex items-center gap-1 font-medium ${isDark ? "text-slate-400" : "text-slate-500"}`}>
                    <MapPin className="w-3.5 h-3.5 text-rose-400" />
                    <span>{item.location}</span>
                  </div>
                </div>

                <h3 className={`font-display font-bold text-2xl mb-1 ${isDark ? "text-white" : "text-slate-900"}`}>
                  {item.degree}
                </h3>

                {/* Institution & Affiliation */}
                <div className="space-y-1 mb-4">
                  <div className={`text-base font-semibold flex items-center gap-2 ${isDark ? "text-cyan-300" : "text-cyan-700"}`}>
                    <Building className="w-4 h-4" />
                    <span>{item.institution}</span>
                  </div>
                  {item.affiliation && (
                    <p className={`text-xs font-mono-code ${isDark ? "text-slate-400" : "text-slate-500"}`}>
                      {item.affiliation}
                    </p>
                  )}
                </div>

                <p className={`text-sm leading-relaxed mb-6 ${isDark ? "text-slate-300" : "text-slate-600"}`}>
                  {item.description}
                </p>

                {/* Key Coursework / Highlights */}
                <div className={`space-y-2 pt-4 border-t ${isDark ? 'border-white/5' : 'border-slate-100'}`}>
                  <h4 className={`text-xs font-mono-code uppercase font-semibold ${isDark ? "text-slate-400" : "text-slate-500"}`}>
                    Key Focus &amp; Highlights:
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {item.highlights.map((highlight, hIdx) => (
                      <div key={hIdx} className="flex items-start gap-2 text-xs">
                        <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                        <span className={isDark ? "text-slate-300" : "text-slate-700"}>{highlight}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
