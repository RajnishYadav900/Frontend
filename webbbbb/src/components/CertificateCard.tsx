import React from "react";
import { motion } from "motion/react";
import { Award, Eye, ExternalLink, AlertTriangle, ShieldCheck, CheckCircle2 } from "lucide-react";
import { CertificateItem } from "../data/certificates";

interface CertificateCardProps {
  certificate: CertificateItem;
  isDark: boolean;
  onViewCertificate: (certificate: CertificateItem) => void;
}

export const CertificateCard: React.FC<CertificateCardProps> = ({
  certificate,
  isDark,
  onViewCertificate,
}) => {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.96 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      className={`rounded-2xl border overflow-hidden flex flex-col justify-between transition-all duration-300 group hover:-translate-y-1.5 backdrop-blur-md ${
        isDark
          ? "bg-white/5 border-white/10 hover:border-cyan-500/40 hover:bg-white/[0.08] hover:shadow-2xl hover:shadow-cyan-500/10"
          : "bg-white border-slate-200 hover:border-cyan-500 hover:shadow-lg hover:shadow-cyan-600/10"
      }`}
    >
      <div>
        {/* Certificate Image Preview Header */}
        <div className={`relative aspect-[4/3] w-full overflow-hidden bg-slate-950 border-b ${isDark ? 'border-white/10' : 'border-slate-100'}`}>
          <img
            src={certificate.image}
            alt={`${certificate.title} Preview`}
            className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
          />

          {/* SAMPLE WATERMARK PILL */}
          {certificate.isSample && (
            <div className="absolute top-3 left-3 z-10">
              <span className="px-2.5 py-1 rounded-full text-[10px] font-mono-code font-bold bg-amber-500/20 backdrop-blur-md text-amber-300 border border-amber-500/40 flex items-center gap-1">
                <AlertTriangle className="w-3 h-3" />
                <span>SAMPLE CERTIFICATE</span>
              </span>
            </div>
          )}

          {/* Quick Zoom Overlay on Hover */}
          <div className="absolute inset-0 bg-slate-950/60 backdrop-blur-xs opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
            <button
              onClick={() => onViewCertificate(certificate)}
              className="px-4 py-2 rounded-xl text-xs font-semibold bg-gradient-to-r from-cyan-600 to-indigo-600 text-white flex items-center gap-1.5 shadow-lg shadow-cyan-500/30 transition-all hover:scale-105"
            >
              <Eye className="w-3.5 h-3.5" />
              <span>View Certificate</span>
            </button>
          </div>
        </div>

        {/* Card Body */}
        <div className="p-5 sm:p-6">
          <div className="flex items-center justify-between gap-2 mb-2">
            <span className="text-[11px] font-mono-code font-semibold text-cyan-400">
              {certificate.category}
            </span>
            <span className={`text-xs ${isDark ? "text-slate-400" : "text-slate-500"}`}>
              {certificate.date}
            </span>
          </div>

          <h3
            className={`font-display font-bold text-lg mb-2 transition-colors line-clamp-2 ${
              isDark ? "text-white group-hover:text-cyan-300" : "text-slate-900 group-hover:text-cyan-700"
            }`}
          >
            {certificate.title}
          </h3>

          <p className={`text-xs font-semibold mb-3 ${isDark ? "text-slate-300" : "text-slate-700"}`}>
            {certificate.issuer}
          </p>

          <p className={`text-xs leading-relaxed mb-4 line-clamp-2 ${isDark ? "text-slate-400" : "text-slate-500"}`}>
            {certificate.description}
          </p>

          {/* Credential ID */}
          <div
            className={`px-3 py-1.5 rounded-lg text-[11px] font-mono-code flex items-center justify-between ${
              isDark ? "bg-black/40 text-slate-400 border border-white/5" : "bg-slate-50 text-slate-600 border border-slate-200"
            }`}
          >
            <span>ID:</span>
            <span className="text-cyan-400 font-semibold">{certificate.credentialId}</span>
          </div>
        </div>
      </div>

      {/* Card Action Footer */}
      <div
        className={`px-5 sm:px-6 py-3.5 border-t flex items-center justify-between ${
          isDark ? "border-white/5 bg-black/20" : "border-slate-100 bg-slate-50/50"
        }`}
      >
        <button
          id={`btn-view-cert-${certificate.id}`}
          onClick={() => onViewCertificate(certificate)}
          className={`text-xs font-semibold flex items-center gap-1.5 transition-colors ${
            isDark ? "text-cyan-400 hover:text-cyan-300" : "text-cyan-600 hover:text-cyan-700"
          }`}
        >
          <Award className="w-4 h-4" />
          <span>View Full Certificate</span>
        </button>

        <span className="text-[11px] font-mono-code text-emerald-400 flex items-center gap-1">
          <CheckCircle2 className="w-3.5 h-3.5" />
          <span>Demo Asset</span>
        </span>
      </div>
    </motion.div>
  );
};
