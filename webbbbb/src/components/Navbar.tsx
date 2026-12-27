import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Moon, Sun, Menu, X, ArrowUpRight, Terminal } from "lucide-react";

interface NavbarProps {
  isDark: boolean;
  onToggleTheme: () => void;
  activeSection: string;
}

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Services", href: "#services" },
  { name: "Projects", href: "#projects" },
  { name: "Education", href: "#education" },
  { name: "Certificates", href: "#certificates" },
  { name: "Contact", href: "#contact" },
];

export const Navbar: React.FC<NavbarProps> = ({ isDark, onToggleTheme, activeSection }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    const targetElement = document.querySelector(href);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? isDark
            ? "bg-[#050A15]/85 backdrop-blur-md border-b border-white/5 shadow-xl shadow-black/40 py-3"
            : "bg-white/90 backdrop-blur-md border-b border-slate-200/80 shadow-md shadow-slate-200/40 py-3"
          : isDark
          ? "bg-black/10 backdrop-blur-md border-b border-white/5 py-4"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo / Brand */}
          <a
            href="#home"
            id="nav-brand-logo"
            onClick={(e) => handleNavClick(e, "#home")}
            className="flex items-center gap-2.5 group cursor-pointer focus:outline-none"
          >
            <div
              className={`w-9 h-9 rounded-xl flex items-center justify-center font-display font-bold text-base transition-all duration-300 group-hover:scale-105 ${
                isDark
                  ? "bg-gradient-to-tr from-cyan-600 to-indigo-600 text-white shadow-lg shadow-cyan-500/25 ring-1 ring-white/10"
                  : "bg-gradient-to-tr from-cyan-500 to-blue-600 text-white shadow-md shadow-cyan-600/20"
              }`}
            >
              <Terminal className="w-4 h-4 transition-transform group-hover:rotate-6" />
            </div>
            <div className="flex flex-col">
              <span
                className={`font-display font-bold text-lg tracking-tight transition-colors ${
                  isDark
                    ? "text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-indigo-400 group-hover:from-cyan-300 group-hover:to-indigo-300"
                    : "text-slate-900 group-hover:text-cyan-600"
                }`}
              >
                RAJNISH YADAV
              </span>
              <span className="text-[10px] font-mono-code tracking-wider uppercase text-cyan-400/80 font-medium">
                Web &amp; AI/Data
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="Main Navigation">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.substring(1);
              return (
                <a
                  key={link.name}
                  id={`nav-link-${link.name.toLowerCase()}`}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`px-3 py-1.5 rounded-lg text-[11px] uppercase tracking-[0.2em] font-medium transition-all duration-200 relative ${
                    isActive
                      ? isDark
                        ? "text-cyan-400 font-semibold"
                        : "text-cyan-600 font-semibold"
                      : isDark
                      ? "text-slate-400 hover:text-slate-200 hover:bg-white/5"
                      : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <motion.div
                      layoutId="activeNavIndicator"
                      className={`absolute bottom-0 left-2 right-2 h-0.5 rounded-full ${
                        isDark ? "bg-cyan-400 shadow-sm shadow-cyan-400/50" : "bg-cyan-600"
                      }`}
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Right Actions: Theme Toggle & CTA */}
          <div className="hidden sm:flex items-center gap-3">
            {/* Theme Toggle Button */}
            <button
              id="theme-toggle-btn"
              onClick={onToggleTheme}
              aria-label={`Switch to ${isDark ? "Light" : "Dark"} mode`}
              className={`p-2 rounded-full border transition-all duration-200 flex items-center justify-center focus:outline-none focus:ring-2 focus:ring-cyan-500 ${
                isDark
                  ? "bg-white/5 border-white/10 text-amber-300 hover:bg-white/10 hover:border-cyan-500/40"
                  : "bg-slate-100 border-slate-200 text-slate-700 hover:bg-slate-200 hover:text-slate-900"
              }`}
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            {/* CTA Button */}
            <a
              id="nav-cta-talk-btn"
              href="#contact"
              onClick={(e) => handleNavClick(e, "#contact")}
              className={`inline-flex items-center gap-2 px-5 py-2 rounded-full text-xs uppercase tracking-widest font-semibold transition-all duration-300 ${
                isDark
                  ? "bg-transparent border border-cyan-500/40 text-cyan-400 hover:bg-cyan-500/10 hover:border-cyan-400 hover:shadow-lg hover:shadow-cyan-500/20"
                  : "bg-gradient-to-r from-cyan-600 to-blue-700 hover:from-cyan-500 hover:to-blue-600 text-white shadow-blue-500/20 hover:shadow-blue-500/35 hover:-translate-y-0.5"
              }`}
            >
              <span>Let's Talk</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Mobile menu trigger */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              id="mobile-theme-toggle-btn"
              onClick={onToggleTheme}
              aria-label={`Switch to ${isDark ? "Light" : "Dark"} mode`}
              className={`p-2 rounded-lg border ${
                isDark
                  ? "bg-white/5 border-white/10 text-amber-300"
                  : "bg-slate-100 border-slate-200 text-slate-700"
              }`}
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <button
              id="mobile-menu-trigger"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={isMobileMenuOpen}
              className={`p-2 rounded-lg border ${
                isDark
                  ? "bg-white/5 border-white/10 text-slate-200 hover:text-cyan-400"
                  : "bg-slate-100 border-slate-200 text-slate-700 hover:text-cyan-600"
              }`}
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Animated Dropdown Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className={`lg:hidden overflow-hidden border-b ${
              isDark
                ? "bg-[#050A15]/95 border-white/10 backdrop-blur-xl"
                : "bg-white/95 border-slate-200 backdrop-blur-xl"
            }`}
          >
            <div className="max-w-7xl mx-auto px-4 py-4 space-y-1">
              {navLinks.map((link) => {
                const isActive = activeSection === link.href.substring(1);
                return (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className={`block px-4 py-2.5 rounded-lg text-xs uppercase tracking-widest font-medium transition-all ${
                      isActive
                        ? isDark
                          ? "bg-cyan-500/10 text-cyan-400 font-semibold border-l-2 border-cyan-400"
                          : "bg-cyan-50 text-cyan-700 font-semibold border-l-2 border-cyan-600"
                        : isDark
                        ? "text-slate-300 hover:bg-white/5 hover:text-white"
                        : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                    }`}
                  >
                    {link.name}
                  </a>
                );
              })}
              <div className="pt-3">
                <a
                  href="#contact"
                  onClick={(e) => handleNavClick(e, "#contact")}
                  className={`w-full flex items-center justify-center gap-2 py-3 rounded-full font-semibold text-xs uppercase tracking-widest ${
                    isDark
                      ? "bg-gradient-to-r from-cyan-600 to-indigo-600 text-white shadow-lg shadow-cyan-500/20"
                      : "bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-md"
                  }`}
                >
                  <span>Let's Talk</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
