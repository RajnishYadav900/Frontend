import React from "react";
import { motion } from "motion/react";
import { Github, ExternalLink, ArrowRight, Eye, Code2 } from "lucide-react";
import { ProjectItem } from "../data/projects";

interface ProjectCardProps {
  project: ProjectItem;
  isDark: boolean;
  onViewDetails: (project: ProjectItem) => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, isDark, onViewDetails }) => {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.4 }}
      className={`rounded-2xl border overflow-hidden flex flex-col justify-between transition-all duration-300 group hover:-translate-y-2 ${
        isDark
          ? "bg-white/5 border-white/10 hover:border-cyan-500/30 hover:bg-white/[0.08] hover:shadow-2xl hover:shadow-cyan-500/10 backdrop-blur-md"
          : "bg-white border-slate-200 hover:border-cyan-500 hover:shadow-xl hover:shadow-cyan-600/10"
      }`}
    >
      <div>
        {/* Project Visual Image Header */}
        <div className="relative aspect-video w-full overflow-hidden bg-slate-950">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
          />
          {/* Category Pill Tag */}
          <div className="absolute top-3 left-3 z-10">
            <span className="px-2.5 py-1 rounded-full text-[10px] font-mono-code font-semibold bg-slate-950/80 backdrop-blur-md text-cyan-400 border border-cyan-500/30 uppercase tracking-wider">
              {project.category}
            </span>
          </div>

          {/* Quick Hover Action Overlay */}
          <div className="absolute inset-0 bg-slate-950/60 backdrop-blur-xs opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
            <button
              onClick={() => onViewDetails(project)}
              className="px-4 py-2 rounded-lg text-xs font-semibold bg-gradient-to-r from-cyan-600 to-indigo-600 text-white hover:from-cyan-500 hover:to-indigo-500 flex items-center gap-1.5 shadow-lg shadow-cyan-500/30 transition-all hover:scale-105"
            >
              <Eye className="w-3.5 h-3.5" />
              <span>Details</span>
            </button>
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg text-xs font-semibold bg-white/10 text-white hover:bg-white/20 border border-white/20 shadow-md transition-all hover:scale-105"
              title="GitHub Repo"
            >
              <Github className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Card Body */}
        <div className="p-5 sm:p-6">
          <h3
            className={`font-display font-bold text-xl mb-2 transition-colors ${
              isDark ? "text-white group-hover:text-cyan-300" : "text-slate-900 group-hover:text-cyan-700"
            }`}
          >
            {project.title}
          </h3>

          <p className={`text-xs sm:text-sm leading-relaxed mb-4 line-clamp-2 ${isDark ? "text-slate-300" : "text-slate-600"}`}>
            {project.shortDescription}
          </p>

          {/* Tech Badges */}
          <div className="flex flex-wrap gap-1.5 mb-5">
            {project.tags.slice(0, 4).map((tag, idx) => (
              <span
                key={idx}
                className={`px-2 py-0.5 rounded-md text-[11px] font-mono-code ${
                  isDark ? "bg-black/40 text-slate-300 border border-white/5" : "bg-slate-100 text-slate-700 border border-slate-200"
                }`}
              >
                {tag}
              </span>
            ))}
            {project.tags.length > 4 && (
              <span className={`text-[10px] font-mono-code px-1.5 py-0.5 rounded self-center ${isDark ? "text-slate-400" : "text-slate-500"}`}>
                +{project.tags.length - 4}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Card Footer Actions */}
      <div
        className={`px-5 sm:px-6 py-4 border-t flex items-center justify-between gap-3 ${
          isDark ? "border-white/5 bg-black/20" : "border-slate-100 bg-slate-50/50"
        }`}
      >
        <button
          id={`view-details-${project.id}`}
          onClick={() => onViewDetails(project)}
          className={`text-xs font-semibold flex items-center gap-1.5 transition-colors ${
            isDark ? "text-cyan-400 hover:text-cyan-300" : "text-cyan-600 hover:text-cyan-700"
          }`}
        >
          <span>View Details</span>
          <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
        </button>

        <div className="flex items-center gap-2">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${project.title} GitHub Source`}
            className={`p-2 rounded-lg border transition-all ${
              isDark
                ? "bg-white/5 border-white/10 text-slate-300 hover:text-cyan-400 hover:border-cyan-500/40 hover:bg-white/10"
                : "bg-white border-slate-200 text-slate-700 hover:text-cyan-600 hover:border-cyan-400"
            }`}
          >
            <Github className="w-4 h-4" />
          </a>
          <a
            href={project.liveDemoUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${project.title} Live Preview`}
            className={`p-2 rounded-lg border transition-all ${
              isDark
                ? "bg-white/5 border-white/10 text-slate-300 hover:text-cyan-400 hover:border-cyan-500/40 hover:bg-white/10"
                : "bg-white border-slate-200 text-slate-700 hover:text-cyan-600 hover:border-cyan-400"
            }`}
          >
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>
    </motion.div>
  );
};
