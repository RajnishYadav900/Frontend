import React from "react";
import { motion } from "motion/react";
import { Zap, Cpu, Flame, Users, CheckCircle2, ShieldCheck, Sparkles } from "lucide-react";
import { whyChooseMeList } from "../data/generalInfo";

interface WhyChooseMeProps {
  isDark: boolean;
}

export const WhyChooseMe: React.FC<WhyChooseMeProps> = ({ isDark }) => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case "Zap":
        return <Zap className="w-6 h-6" />;
      case "Cpu":
        return <Cpu className="w-6 h-6" />;
      case "Flame":
        return <Flame className="w-6 h-6" />;
      case "Users":
        return <Users className="w-6 h-6" />;
      default:
        return <Sparkles className="w-6 h-6" />;
    }
  };

  return (
    <section id="why-choose-me" className="py-20 lg:py-24 relative">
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
            <span>09. VALUE PROPOSITION</span>
          </div>
          <h2
            className={`font-display font-bold text-3xl sm:text-4xl md:text-5xl tracking-tight mb-4 ${
              isDark ? "text-white" : "text-slate-900"
            }`}
          >
            Why Collaborate With Me
          </h2>
          <p className={`text-base sm:text-lg leading-relaxed ${isDark ? "text-slate-300" : "text-slate-600"}`}>
            Bridging technical precision, rapid adaptability, and user-centered empathy into high-quality engineering results.
          </p>
        </div>

        {/* 4 Value Proposition Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {whyChooseMeList.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className={`p-6 sm:p-7 rounded-2xl border transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1.5 backdrop-blur-md ${
                isDark
                  ? "bg-white/5 border-white/10 hover:border-cyan-500/40 hover:bg-white/[0.08] hover:shadow-2xl hover:shadow-cyan-500/10"
                  : "bg-white border-slate-200 shadow-sm hover:border-cyan-500 hover:shadow-md"
              }`}
            >
              <div>
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center bg-gradient-to-tr ${item.gradient} text-white shadow-md mb-5 group-hover:scale-105 transition-transform`}
                >
                  {getIcon(item.icon)}
                </div>

                <h3 className={`font-display font-bold text-xl mb-1 ${isDark ? "text-white" : "text-slate-900"}`}>
                  {item.title}
                </h3>

                <p className={`text-xs font-mono-code mb-3 ${isDark ? "text-cyan-400" : "text-cyan-600"}`}>
                  {item.subtitle}
                </p>

                <p className={`text-xs sm:text-sm leading-relaxed mb-6 ${isDark ? "text-slate-300" : "text-slate-600"}`}>
                  {item.description}
                </p>
              </div>

              <div className={`space-y-2 pt-4 border-t ${isDark ? 'border-white/5' : 'border-slate-100'}`}>
                {item.points.map((point, pIdx) => (
                  <div key={pIdx} className="flex items-start gap-2 text-xs">
                    <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                    <span className={isDark ? "text-slate-300" : "text-slate-700"}>{point}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
