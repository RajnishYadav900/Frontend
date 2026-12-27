import React, { useState } from "react";
import { Github, Linkedin, Facebook, MessageCircle, Mail, ExternalLink, Check, Copy } from "lucide-react";
import { socialLinks, contactInfo } from "../data/socialLinks";

interface SocialLinksProps {
  isDark: boolean;
  variant?: "horizontal" | "compact" | "cards";
  className?: string;
}

export const SocialLinks: React.FC<SocialLinksProps> = ({ isDark, variant = "horizontal", className = "" }) => {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case "Github":
        return <Github className="w-5 h-5" />;
      case "Linkedin":
        return <Linkedin className="w-5 h-5" />;
      case "Facebook":
        return <Facebook className="w-5 h-5" />;
      case "MessageCircle":
        return <MessageCircle className="w-5 h-5" />;
      case "Mail":
        return <Mail className="w-5 h-5" />;
      default:
        return <ExternalLink className="w-5 h-5" />;
    }
  };

  const handleCopyEmail = (e: React.MouseEvent) => {
    e.preventDefault();
    navigator.clipboard.writeText(contactInfo.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  if (variant === "cards") {
    return (
      <div className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 ${className}`}>
        {socialLinks.map((item) => {
          const isEmail = item.id === "email";
          return (
            <a
              key={item.id}
              id={`social-card-${item.id}`}
              href={item.url}
              target={isEmail ? "_self" : "_blank"}
              rel="noopener noreferrer"
              className={`group p-4 rounded-xl border transition-all duration-300 flex items-center justify-between backdrop-blur-md ${
                isDark
                  ? "bg-white/5 border-white/10 hover:border-cyan-500/40 hover:bg-white/[0.08] hover:-translate-y-1 hover:shadow-lg hover:shadow-cyan-500/10"
                  : "bg-white border-slate-200 hover:border-cyan-500 hover:bg-slate-50 hover:-translate-y-1 hover:shadow-md hover:shadow-cyan-600/10"
              }`}
            >
              <div className="flex items-center gap-3.5">
                <div
                  className={`w-10 h-10 rounded-lg flex items-center justify-center transition-colors ${
                    isDark
                      ? "bg-white/10 text-cyan-400 group-hover:bg-cyan-500/20 group-hover:text-cyan-300"
                      : "bg-slate-100 text-cyan-600 group-hover:bg-cyan-100 group-hover:text-cyan-700"
                  }`}
                >
                  {getIcon(item.icon)}
                </div>
                <div>
                  <h4
                    className={`font-semibold text-sm transition-colors ${
                      isDark ? "text-white group-hover:text-cyan-300" : "text-slate-900 group-hover:text-cyan-700"
                    }`}
                  >
                    {item.name}
                  </h4>
                  <p className={`text-xs truncate max-w-[160px] ${isDark ? "text-slate-400" : "text-slate-500"}`}>
                    {item.description}
                  </p>
                </div>
              </div>
              <ExternalLink
                className={`w-4 h-4 opacity-40 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all ${
                  isDark ? "text-cyan-400" : "text-cyan-600"
                }`}
              />
            </a>
          );
        })}
      </div>
    );
  }

  return (
    <div className={`flex flex-wrap items-center gap-3 ${className}`}>
      {socialLinks.map((item) => {
        const isEmail = item.id === "email";
        return (
          <a
            key={item.id}
            id={`social-link-${item.id}`}
            href={item.url}
            target={isEmail ? "_self" : "_blank"}
            rel="noopener noreferrer"
            aria-label={item.label}
            title={`${item.name} (${item.isPlaceholder ? "Configurable Link" : "Direct Link"})`}
            className={`p-2.5 rounded-xl border transition-all duration-300 flex items-center justify-center group focus:outline-none focus:ring-2 focus:ring-cyan-400 backdrop-blur-md ${
              isDark
                ? "bg-white/5 border-white/10 text-slate-300 hover:text-cyan-400 hover:border-cyan-500/50 hover:bg-white/10 hover:-translate-y-1 hover:shadow-md hover:shadow-cyan-500/20"
                : "bg-white border-slate-200 text-slate-600 hover:text-cyan-600 hover:border-cyan-400 hover:bg-cyan-50/50 hover:-translate-y-1 hover:shadow-md hover:shadow-slate-300"
            }`}
          >
            {getIcon(item.icon)}
          </a>
        );
      })}

      {/* Quick Copy Email Button */}
      <button
        id="quick-copy-email-btn"
        onClick={handleCopyEmail}
        title="Copy Email Address"
        aria-label="Copy Rajnish's email address"
        className={`px-3 py-2 rounded-xl border text-xs font-mono-code flex items-center gap-1.5 transition-all duration-200 backdrop-blur-md ${
          copiedEmail
            ? "bg-emerald-500/20 border-emerald-500/50 text-emerald-400 font-semibold"
            : isDark
            ? "bg-white/5 border-white/10 text-slate-300 hover:border-cyan-500/40 hover:text-white hover:bg-white/10"
            : "bg-slate-100 border-slate-200 text-slate-700 hover:bg-slate-200"
        }`}
      >
        {copiedEmail ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
        <span>{copiedEmail ? "Email Copied!" : "Copy Email"}</span>
      </button>
    </div>
  );
};
