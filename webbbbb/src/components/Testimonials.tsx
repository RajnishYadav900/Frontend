import React from "react";
import { motion } from "motion/react";
import { MessageSquareQuote, Sparkles, MessageCircle, ArrowRight, UserPlus } from "lucide-react";
import { testimonialPlaceholders } from "../data/generalInfo";

interface TestimonialsProps {
  isDark: boolean;
}

export const Testimonials: React.FC<TestimonialsProps> = ({ isDark }) => {
  return (
    <section id="testimonials" className="py-20 lg:py-24 relative">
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
            <span>10. ENDORSEMENTS &amp; REVIEWS</span>
          </div>
          <h2
            className={`font-display font-bold text-3xl sm:text-4xl md:text-5xl tracking-tight mb-4 ${
              isDark ? "text-white" : "text-slate-900"
            }`}
          >
            Client &amp; Collaborator Feedback
          </h2>
          <p className={`text-base sm:text-lg leading-relaxed ${isDark ? "text-slate-300" : "text-slate-600"}`}>
            Open for collaborations, internships, and engineering projects. Placeholders reserved for authentic feedback.
          </p>
        </div>

        {/* Placeholder Showcase Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {testimonialPlaceholders.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className={`p-6 sm:p-8 rounded-2xl border flex flex-col justify-between transition-all duration-300 backdrop-blur-md ${
                isDark
                  ? "bg-white/5 border-dashed border-white/15 hover:border-cyan-500/40 hover:bg-white/[0.08]"
                  : "bg-slate-50/70 border-dashed border-slate-300 hover:border-cyan-500"
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                      isDark ? "bg-white/10 text-cyan-400" : "bg-white text-cyan-700 shadow-xs"
                    }`}
                  >
                    <MessageSquareQuote className="w-5 h-5" />
                  </div>
                  <span className={`text-[10px] font-mono-code px-2 py-0.5 rounded-full border ${
                    isDark ? "bg-white/5 text-slate-400 border-white/10" : "bg-slate-100 text-slate-500 border-slate-200"
                  }`}>
                    {item.badge}
                  </span>
                </div>

                <div
                  className={`text-base font-display italic font-semibold mb-3 ${
                    isDark ? "text-white" : "text-slate-900"
                  }`}
                >
                  "{item.placeholderText}"
                </div>

                <p className={`text-xs leading-relaxed mb-6 ${isDark ? "text-slate-400" : "text-slate-600"}`}>
                  {item.invitation}
                </p>
              </div>

              <div className={`pt-4 border-t border-dashed ${isDark ? 'border-white/10' : 'border-slate-200'} flex items-center justify-between`}>
                <span className="text-[11px] font-mono-code text-cyan-400">{item.type}</span>
                <span className={`text-[10px] ${isDark ? "text-slate-500" : "text-slate-400"}`}>Reserved Slot</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Call to Collaborate Banner */}
        <div
          className={`p-6 sm:p-8 rounded-2xl border flex flex-col sm:flex-row items-center justify-between gap-6 backdrop-blur-md ${
            isDark
              ? "bg-gradient-to-r from-cyan-950/30 via-slate-900/60 to-indigo-950/30 border-white/10 shadow-2xl"
              : "bg-gradient-to-r from-white via-cyan-50 to-white border-cyan-200 shadow-sm"
          }`}
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-cyan-500/10 text-cyan-400 shrink-0 border border-cyan-500/20">
              <UserPlus className="w-6 h-6" />
            </div>
            <div>
              <h3 className={`font-display font-bold text-lg ${isDark ? "text-white" : "text-slate-900"}`}>
                Ready to collaborate on a new project?
              </h3>
              <p className={`text-xs sm:text-sm ${isDark ? "text-slate-400" : "text-slate-600"}`}>
                Let's partner up to build something remarkable and feature our joint success story here.
              </p>
            </div>
          </div>

          <a
            href="#contact"
            className="px-6 py-3 rounded-xl font-semibold text-xs text-white bg-gradient-to-r from-cyan-600 to-indigo-600 hover:from-cyan-500 hover:to-indigo-500 shadow-lg shadow-cyan-500/20 transition-all flex items-center gap-2 whitespace-nowrap hover:scale-105"
          >
            <span>Start a Conversation</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
};
