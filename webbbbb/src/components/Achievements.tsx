import React from "react";
import { motion } from "motion/react";
import { Award, Medal, Trophy, Code2, Sparkles, CheckCircle2 } from "lucide-react";
import { achievements } from "../data/generalInfo";

interface AchievementsProps {
  isDark: boolean;
}

export const Achievements: React.FC<AchievementsProps> = ({ isDark }) => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case "Award":
        return <Award className="w-6 h-6 text-cyan-400" />;
      case "Medal":
        return <Medal className="w-6 h-6 text-amber-400" />;
      case "Trophy":
        return <Trophy className="w-6 h-6 text-indigo-400" />;
      case "Code2":
        return <Code2 className="w-6 h-6 text-emerald-400" />;
      default:
        return <Award className="w-6 h-6 text-cyan-400" />;
    }
  };

  return (
    <section id="achievements" className="py-20 lg:py-24 relative">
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
            <span>08. HONORS &amp; RECOGNITION</span>
          </div>
          <h2
            className={`font-display font-bold text-3xl sm:text-4xl md:text-5xl tracking-tight mb-4 ${
              isDark ? "text-white" : "text-slate-900"
            }`}
          >
            Academic &amp; Technical Achievements
          </h2>
          <p className={`text-base sm:text-lg leading-relaxed ${isDark ? "text-slate-300" : "text-slate-600"}`}>
            Genuine academic excellence recognitions, competitive merit scholarships, and engineering exhibition milestones.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {achievements.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className={`p-6 rounded-2xl border transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1.5 backdrop-blur-md ${
                isDark
                  ? "bg-white/5 border-white/10 hover:border-cyan-500/40 hover:bg-white/[0.08] hover:shadow-2xl hover:shadow-cyan-500/10"
                  : "bg-white border-slate-200 shadow-sm hover:border-cyan-500 hover:shadow-md"
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                      isDark ? "bg-white/10 text-cyan-400" : "bg-slate-100"
                    }`}
                  >
                    {getIcon(item.icon)}
                  </div>
                  <span className={`text-[10px] font-mono-code px-2 py-0.5 rounded-full border uppercase tracking-wider ${
                    isDark ? "bg-cyan-500/10 text-cyan-400 border-cyan-500/20" : "bg-slate-100 text-slate-700 border-slate-200"
                  }`}>
                    {item.year}
                  </span>
                </div>

                <h3
                  className={`font-display font-bold text-lg mb-2 transition-colors ${
                    isDark ? "text-white group-hover:text-cyan-300" : "text-slate-900 group-hover:text-cyan-700"
                  }`}
                >
                  {item.title}
                </h3>

                <p className={`text-xs font-semibold mb-3 ${isDark ? "text-cyan-400" : "text-cyan-600"}`}>
                  {item.organization}
                </p>

                <p className={`text-xs leading-relaxed mb-4 ${isDark ? "text-slate-400" : "text-slate-600"}`}>
                  {item.description}
                </p>
              </div>

              <div className={`pt-3 border-t ${isDark ? 'border-white/5' : 'border-slate-100'}`}>
                <span className="text-[11px] font-mono-code text-slate-400 flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  <span>{item.badge}</span>
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
