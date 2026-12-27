import React, { useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, ExternalLink, Github, CheckCircle2, AlertCircle, Sparkles, Layers, ArrowUpRight } from "lucide-react";
import { ProjectItem } from "../data/projects";

interface ProjectModalProps {
  project: ProjectItem | null;
  isOpen: boolean;
  onClose: () => void;
  isDark: boolean;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, isOpen, onClose, isDark }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    }

    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen || !project) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 lg:p-8 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-slate-950/80 backdrop-blur-md transition-opacity"
        />

        {/* Modal Window Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.94, y: 20 }}
          transition={{ type: "spring", damping: 25, stiffness: 300 }}
          className={`relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl border shadow-2xl z-10 my-auto ${
            isDark ? "bg-[#050A15]/95 border-white/10 text-white backdrop-blur-2xl" : "bg-white border-slate-200 text-slate-900"
          }`}
        >
          {/* Header Bar */}
          <div
            className={`sticky top-0 z-20 flex items-center justify-between p-4 sm:p-6 border-b backdrop-blur-md ${
              isDark ? "bg-[#050A15]/90 border-white/10" : "bg-white/95 border-slate-200"
            }`}
          >
            <div className="flex items-center gap-3">
              <span className="text-xs font-mono-code px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 font-semibold">
                {project.category}
              </span>
              <span className={`text-xs font-medium ${isDark ? "text-slate-400" : "text-slate-500"}`}>
                Status: <strong className="text-emerald-400">{project.status}</strong>
              </span>
            </div>

            <button
              id="close-project-modal-btn"
              onClick={onClose}
              aria-label="Close project modal"
              className={`p-2 rounded-xl border transition-all ${
                isDark
                  ? "bg-white/5 border-white/10 text-slate-400 hover:text-white hover:bg-white/10"
                  : "bg-slate-100 border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-200"
              }`}
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="p-6 sm:p-8 space-y-8">
            {/* Title & Preview Banner */}
            <div>
              <h2 className="font-display font-extrabold text-2xl sm:text-3xl lg:text-4xl tracking-tight mb-3">
                {project.title}
              </h2>
              <p className={`text-base leading-relaxed ${isDark ? "text-slate-300" : "text-slate-600"}`}>
                {project.shortDescription}
              </p>
            </div>

            {/* Visual Image / Preview */}
            <div className="rounded-xl overflow-hidden border border-white/10 bg-slate-950 aspect-video max-h-80 w-full relative">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover object-center"
              />
            </div>

            {/* Action Links Bar */}
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-xs border transition-all ${
                  isDark
                    ? "bg-white/5 border-white/10 text-white hover:bg-white/10 hover:border-cyan-400"
                    : "bg-slate-100 border-slate-300 text-slate-800 hover:bg-slate-200"
                }`}
              >
                <Github className="w-4 h-4" />
                <span>View Source on GitHub</span>
              </a>

              <a
                href={project.liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-xs text-white bg-gradient-to-r from-cyan-600 to-indigo-600 hover:from-cyan-500 hover:to-indigo-500 shadow-md shadow-cyan-500/20"
              >
                <span>Live Demo / Preview</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>

            {/* Problem & Solution Breakdown */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div
                className={`p-5 rounded-xl border ${
                  isDark ? "bg-white/5 border-white/10" : "bg-slate-50 border-slate-200"
                }`}
              >
                <div className="flex items-center gap-2 mb-2 text-rose-400 font-semibold text-sm font-display">
                  <AlertCircle className="w-4 h-4" />
                  <span>The Problem / Challenge</span>
                </div>
                <p className={`text-xs sm:text-sm leading-relaxed ${isDark ? "text-slate-300" : "text-slate-700"}`}>
                  {project.problem}
                </p>
              </div>

              <div
                className={`p-5 rounded-xl border ${
                  isDark ? "bg-white/5 border-white/10" : "bg-slate-50 border-slate-200"
                }`}
              >
                <div className="flex items-center gap-2 mb-2 text-emerald-400 font-semibold text-sm font-display">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>The Engineered Solution</span>
                </div>
                <p className={`text-xs sm:text-sm leading-relaxed ${isDark ? "text-slate-300" : "text-slate-700"}`}>
                  {project.solution}
                </p>
              </div>
            </div>

            {/* Key Features List */}
            <div>
              <h3 className="font-display font-bold text-lg mb-3 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-cyan-400" />
                <span>Key Features &amp; Architecture</span>
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {project.features.map((feat, idx) => (
                  <div
                    key={idx}
                    className={`p-3 rounded-lg border flex items-start gap-2.5 text-xs ${
                      isDark ? "bg-white/5 border-white/5" : "bg-slate-50 border-slate-200"
                    }`}
                  >
                    <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                    <span className={isDark ? "text-slate-300" : "text-slate-700"}>{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Technologies Used */}
            <div>
              <h3 className="font-display font-bold text-lg mb-3 flex items-center gap-2">
                <Layers className="w-4 h-4 text-indigo-400" />
                <span>Technologies &amp; Toolchain</span>
              </h3>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech, idx) => (
                  <span
                    key={idx}
                    className={`px-3 py-1 rounded-lg text-xs font-mono-code border ${
                      isDark
                        ? "bg-white/5 border-white/10 text-cyan-300"
                        : "bg-slate-100 border-slate-300 text-slate-800"
                    }`}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Engineering Challenges & Takeaways */}
            <div
              className={`p-5 rounded-xl border ${
                isDark ? "bg-cyan-500/5 border-cyan-500/20" : "bg-cyan-50/50 border-cyan-200"
              }`}
            >
              <h4 className="font-display font-semibold text-sm mb-1 text-cyan-400">Engineering Takeaways:</h4>
              <p className={`text-xs sm:text-sm leading-relaxed ${isDark ? "text-slate-300" : "text-slate-700"}`}>
                {project.challenges}
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
