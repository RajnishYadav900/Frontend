import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Code2,
  Terminal,
  Server,
  Database,
  Wrench,
  BrainCircuit,
  Sparkles,
  Layout,
  Search,
  Filter,
  CheckCircle2,
  Cpu,
  Layers,
  FileCode,
  Palette,
  Atom,
  FileTerminal,
  Coffee,
  Network,
  Boxes,
  GitBranch,
  Github,
  Code,
  Workflow,
  LineChart,
  Binary,
  ShieldCheck,
} from "lucide-react";
import { skillCategories, SkillItem } from "../data/skills";

interface SkillsProps {
  isDark: boolean;
}

export const Skills: React.FC<SkillsProps> = ({ isDark }) => {
  const [activeTab, setActiveTab] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const getSkillIcon = (iconName: string) => {
    const props = { className: "w-5 h-5" };
    switch (iconName) {
      case "Atom":
        return <Atom {...props} />;
      case "Code2":
        return <Code2 {...props} />;
      case "Palette":
        return <Palette {...props} />;
      case "FileCode":
        return <FileCode {...props} />;
      case "Layers":
        return <Layers {...props} />;
      case "FileTerminal":
        return <FileTerminal {...props} />;
      case "Cpu":
        return <Cpu {...props} />;
      case "Coffee":
        return <Coffee {...props} />;
      case "Server":
        return <Server {...props} />;
      case "Network":
        return <Network {...props} />;
      case "Database":
        return <Database {...props} />;
      case "Boxes":
        return <Boxes {...props} />;
      case "GitBranch":
        return <GitBranch {...props} />;
      case "Github":
        return <Github {...props} />;
      case "Code":
        return <Code {...props} />;
      case "Sparkles":
        return <Sparkles {...props} />;
      case "Workflow":
        return <Workflow {...props} />;
      case "LineChart":
        return <LineChart {...props} />;
      case "Binary":
        return <Binary {...props} />;
      case "ShieldCheck":
        return <ShieldCheck {...props} />;
      case "CheckCircle2":
        return <CheckCircle2 {...props} />;
      default:
        return <Code2 {...props} />;
    }
  };

  const getCategoryIcon = (categoryId: string) => {
    switch (categoryId) {
      case "frontend":
        return <Layout className="w-4 h-4" />;
      case "programming":
        return <Terminal className="w-4 h-4" />;
      case "backend":
        return <Server className="w-4 h-4" />;
      case "database":
        return <Database className="w-4 h-4" />;
      case "tools":
        return <Wrench className="w-4 h-4" />;
      case "future-focus":
        return <BrainCircuit className="w-4 h-4" />;
      default:
        return <Sparkles className="w-4 h-4" />;
    }
  };

  // Filter categories based on activeTab
  const displayedCategories = skillCategories.filter((cat) => {
    if (activeTab === "all") return true;
    return cat.id === activeTab;
  });

  return (
    <section id="skills" className="py-20 lg:py-28 relative">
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
            <span>02. TECHNICAL SKILLS</span>
          </div>
          <h2
            className={`font-display font-bold text-3xl sm:text-4xl md:text-5xl tracking-tight mb-4 ${
              isDark ? "text-white" : "text-slate-900"
            }`}
          >
            Technical Stack &amp; Tooling
          </h2>
          <p className={`text-base sm:text-lg leading-relaxed ${isDark ? "text-slate-300" : "text-slate-600"}`}>
            Interactive overview of core languages, frontend architectures, backend foundations, and future AI/Data focus.
          </p>
        </div>

        {/* Filter Controls & Search */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-10">
          {/* Category Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-2 md:pb-0 w-full md:w-auto scrollbar-none">
            <button
              id="skill-tab-all"
              onClick={() => setActiveTab("all")}
              className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition-all flex items-center gap-2 ${
                activeTab === "all"
                  ? isDark
                    ? "bg-gradient-to-r from-cyan-600 to-indigo-600 text-white shadow-lg shadow-cyan-500/20"
                    : "bg-cyan-600 text-white shadow-md shadow-cyan-600/20"
                  : isDark
                  ? "bg-white/5 border border-white/10 text-slate-400 hover:text-white hover:bg-white/10"
                  : "bg-white border border-slate-200 text-slate-700 hover:bg-slate-100"
              }`}
            >
              <Sparkles className="w-4 h-4" />
              <span>All Skills</span>
            </button>
            {skillCategories.map((cat) => (
              <button
                key={cat.id}
                id={`skill-tab-${cat.id}`}
                onClick={() => setActiveTab(cat.id)}
                className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition-all flex items-center gap-2 ${
                  activeTab === cat.id
                    ? isDark
                      ? "bg-gradient-to-r from-cyan-600 to-indigo-600 text-white shadow-lg shadow-cyan-500/20"
                      : "bg-cyan-600 text-white shadow-md shadow-cyan-600/20"
                    : isDark
                    ? "bg-white/5 border border-white/10 text-slate-400 hover:text-white hover:bg-white/10"
                    : "bg-white border border-slate-200 text-slate-700 hover:bg-slate-100"
                }`}
              >
                {getCategoryIcon(cat.id)}
                <span>{cat.category.split(" ")[0]}</span>
              </button>
            ))}
          </div>

          {/* Search Input */}
          <div className="relative w-full md:w-64">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              id="skill-search-input"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search skill (e.g., React, Python)..."
              className={`w-full pl-9 pr-4 py-2 rounded-xl text-xs sm:text-sm border transition-all focus:outline-none focus:ring-2 focus:ring-cyan-500 ${
                isDark
                  ? "bg-white/5 border-white/10 text-white placeholder-slate-500 focus:border-cyan-500/50"
                  : "bg-white border-slate-200 text-slate-900 placeholder-slate-400 focus:border-cyan-500"
              }`}
            />
          </div>
        </div>

        {/* Skills Categories Display */}
        <div className="space-y-12">
          {displayedCategories.map((category) => {
            const filteredSkills = category.skills.filter((skill) =>
              skill.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
              skill.description.toLowerCase().includes(searchQuery.toLowerCase())
            );

            if (filteredSkills.length === 0) return null;

            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className={`p-6 sm:p-8 rounded-2xl border ${
                  isDark ? "bg-white/5 border-white/10 backdrop-blur-md" : "bg-white border-slate-200 shadow-sm"
                }`}
              >
                {/* Category Title & Description */}
                <div className={`flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6 pb-4 border-b ${isDark ? 'border-white/5' : 'border-slate-100'}`}>
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center bg-gradient-to-tr ${category.accentColor} text-white shadow-md`}
                    >
                      {getCategoryIcon(category.id)}
                    </div>
                    <div>
                      <h3 className={`font-display font-bold text-xl ${isDark ? "text-white" : "text-slate-900"}`}>
                        {category.category}
                      </h3>
                      <p className={`text-xs sm:text-sm ${isDark ? "text-slate-400" : "text-slate-500"}`}>
                        {category.description}
                      </p>
                    </div>
                  </div>
                  <span className={`text-xs font-mono-code px-2.5 py-1 rounded-full border w-fit ${
                    isDark ? "bg-cyan-500/10 text-cyan-400 border-cyan-500/20" : "bg-slate-100 text-slate-700 border-slate-200"
                  }`}>
                    {filteredSkills.length} Skills
                  </span>
                </div>

                {/* Skills Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {filteredSkills.map((skill) => (
                    <div
                      key={skill.name}
                      className={`p-4 rounded-xl border transition-all duration-300 group hover:-translate-y-1 ${
                        isDark
                          ? "bg-white/5 border-white/5 hover:border-cyan-500/30 hover:bg-white/[0.08] hover:shadow-lg hover:shadow-cyan-500/5"
                          : "bg-slate-50/70 border-slate-200 hover:border-cyan-500 hover:bg-white hover:shadow-md"
                      }`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2.5">
                          <div
                            className={`p-2 rounded-lg transition-colors ${
                              isDark
                                ? "bg-white/5 text-cyan-400 group-hover:bg-cyan-500/20"
                                : "bg-white text-cyan-700 group-hover:bg-cyan-100 shadow-2xs"
                            }`}
                          >
                            {getSkillIcon(skill.iconName)}
                          </div>
                          <div>
                            <h4
                              className={`font-semibold text-sm transition-colors ${
                                isDark ? "text-white group-hover:text-cyan-300" : "text-slate-900 group-hover:text-cyan-700"
                              }`}
                            >
                              {skill.name}
                            </h4>
                          </div>
                        </div>

                        {/* Proficiency Tag */}
                        <span
                          className={`text-[10px] font-mono-code px-2 py-0.5 rounded-full border ${
                            skill.proficiency === "Advanced"
                              ? "bg-cyan-500/15 border-cyan-500/40 text-cyan-400"
                              : skill.proficiency === "Proficient"
                              ? "bg-indigo-500/15 border-indigo-500/40 text-indigo-400"
                              : skill.proficiency === "Intermediate"
                              ? "bg-amber-500/15 border-amber-500/40 text-amber-400"
                              : "bg-purple-500/15 border-purple-500/40 text-purple-400"
                          }`}
                        >
                          {skill.proficiency}
                        </span>
                      </div>

                      <p className={`text-xs mb-3 line-clamp-2 leading-relaxed ${isDark ? "text-slate-400" : "text-slate-500"}`}>
                        {skill.description}
                      </p>

                      {/* Progress Visual */}
                      <div className="space-y-1">
                        <div className="flex justify-between text-[11px] font-mono-code">
                          <span className={isDark ? "text-slate-500" : "text-slate-400"}>Proficiency Indicator</span>
                          <span className={`font-semibold ${isDark ? "text-cyan-400" : "text-cyan-600"}`}>
                            {skill.level}%
                          </span>
                        </div>
                        <div className={`h-1.5 w-full rounded-full overflow-hidden ${isDark ? "bg-white/10" : "bg-slate-200"}`}>
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${skill.level}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.9, ease: "easeOut" }}
                            className={`h-full rounded-full bg-gradient-to-r ${category.accentColor}`}
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
