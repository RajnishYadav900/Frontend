import React from "react";
import { ArrowUp, Terminal, Heart, Code2, Sparkles, Mail, ShieldCheck } from "lucide-react";
import { contactInfo } from "../data/socialLinks";
import { SocialLinks } from "./SocialLinks";

interface FooterProps {
  isDark: boolean;
}

export const Footer: React.FC<FooterProps> = ({ isDark }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const navLinks = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Services", href: "#services" },
    { label: "Projects", href: "#projects" },
    { label: "Education", href: "#education" },
    { label: "Roadmap", href: "#journey" },
    { label: "Certificates", href: "#certificates" },
    { label: "Honors", href: "#achievements" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <footer
      className={`border-t relative z-10 transition-colors backdrop-blur-md ${
        isDark ? "bg-[#050A15]/90 border-white/10 text-slate-400" : "bg-slate-50 border-slate-200 text-slate-600"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 mb-12">
          {/* Col 1: Brand & Professional Summary */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-cyan-600 to-indigo-600 flex items-center justify-center text-white font-mono-code font-bold text-sm shadow-md shadow-cyan-500/20">
                &lt;R/&gt;
              </div>
              <span className={`font-display font-bold text-xl tracking-tight ${isDark ? "text-white" : "text-slate-900"}`}>
                RAJNISH KUMAR YADAV
              </span>
            </div>

            <p className="text-sm font-semibold text-cyan-400">
              Web Developer &amp; Aspiring AI/Data Engineer
            </p>

            <p className={`text-xs leading-relaxed max-w-md ${isDark ? "text-slate-300" : "text-slate-600"}`}>
              Engineering responsive frontend architectures with React and Tailwind while advancing practical expertise in Python data pipelines and applied AI systems.
            </p>

            <div className="pt-2">
              <SocialLinks isDark={isDark} variant="horizontal" />
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div className="lg:col-span-4 space-y-3">
            <h4 className={`text-xs font-mono-code uppercase tracking-wider font-semibold ${isDark ? "text-white" : "text-slate-900"}`}>
              Directory &amp; Navigation
            </h4>
            <div className="grid grid-cols-2 gap-2 text-xs">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className={`transition-colors hover:translate-x-0.5 inline-block py-1 ${
                    isDark ? "text-slate-400 hover:text-cyan-300" : "text-slate-600 hover:text-cyan-700"
                  }`}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Col 3: Direct Inquiry & Back to Top */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className={`text-xs font-mono-code uppercase tracking-wider font-semibold ${isDark ? "text-white" : "text-slate-900"}`}>
              Direct Contact
            </h4>
            <a
              href={`mailto:${contactInfo.email}`}
              className={`text-xs font-mono-code break-all block hover:underline ${
                isDark ? "text-cyan-400" : "text-cyan-600"
              }`}
            >
              {contactInfo.email}
            </a>

            <p className="text-xs">Kathmandu &amp; Janakpur, Nepal</p>

            <button
              id="footer-back-to-top-btn"
              onClick={scrollToTop}
              className={`mt-4 px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 border transition-all ${
                isDark
                  ? "bg-white/5 border-white/10 text-slate-300 hover:text-white hover:border-cyan-400 hover:bg-white/10"
                  : "bg-white border-slate-200 text-slate-700 hover:text-slate-900 hover:border-cyan-600 hover:bg-slate-50 shadow-xs"
              }`}
            >
              <ArrowUp className="w-3.5 h-3.5" />
              <span>Back to Top</span>
            </button>
          </div>
        </div>

        {/* Bottom Copyright & Tech Stack */}
        <div className={`pt-8 border-t flex flex-col sm:flex-row items-center justify-between gap-4 text-xs ${
          isDark ? "border-white/5 text-slate-400" : "border-slate-200 text-slate-500"
        }`}>
          <div>
            © {new Date().getFullYear()} Rajnish Kumar Yadav. All rights reserved.
          </div>

          <div className="flex items-center gap-2">
            <span>Built with React, Vite &amp; Tailwind CSS</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
