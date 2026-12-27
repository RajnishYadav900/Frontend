import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, ExternalLink, ZoomIn, ZoomOut, CheckCircle2, ShieldCheck, AlertTriangle } from "lucide-react";
import { CertificateItem } from "../data/certificates";

interface CertificateModalProps {
  certificate: CertificateItem | null;
  isOpen: boolean;
  onClose: () => void;
  isDark: boolean;
}

export const CertificateModal: React.FC<CertificateModalProps> = ({
  certificate,
  isOpen,
  onClose,
  isDark,
}) => {
  const [zoomLevel, setZoomLevel] = useState<number>(1);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    if (isOpen) {
      document.body.style.overflow = "hidden";
      setZoomLevel(1);
      window.addEventListener("keydown", handleKeyDown);
    }

    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen || !certificate) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 lg:p-8 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-slate-950/85 backdrop-blur-md"
        />

        {/* Modal Content */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ type: "spring", damping: 25, stiffness: 300 }}
          className={`relative w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-2xl border shadow-2xl z-10 my-auto ${
            isDark ? "bg-[#050A15]/95 border-white/10 text-white backdrop-blur-2xl" : "bg-white border-slate-200 text-slate-900"
          }`}
        >
          {/* Header Bar */}
          <div
            className={`sticky top-0 z-20 flex items-center justify-between p-4 sm:p-5 border-b backdrop-blur-md ${
              isDark ? "bg-[#050A15]/90 border-white/10" : "bg-white/95 border-slate-200"
            }`}
          >
            <div className="flex items-center gap-2.5">
              {certificate.isSample && (
                <span className="px-2.5 py-1 rounded-full text-xs font-mono-code font-bold bg-amber-500/15 border border-amber-500/40 text-amber-400 flex items-center gap-1">
                  <AlertTriangle className="w-3.5 h-3.5" />
                  <span>SAMPLE CERTIFICATE</span>
                </span>
              )}
              <span className={`text-xs font-mono-code ${isDark ? "text-slate-400" : "text-slate-500"}`}>
                ID: {certificate.credentialId}
              </span>
            </div>

            {/* Controls */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => setZoomLevel((prev) => Math.max(0.8, prev - 0.2))}
                aria-label="Zoom out certificate"
                className={`p-2 rounded-lg border text-xs transition-colors ${
                  isDark ? "bg-white/5 border-white/10 text-slate-300 hover:text-white hover:bg-white/10" : "bg-slate-100 border-slate-200 text-slate-700 hover:bg-slate-200"
                }`}
              >
                <ZoomOut className="w-4 h-4" />
              </button>
              <button
                onClick={() => setZoomLevel((prev) => Math.min(1.8, prev + 0.2))}
                aria-label="Zoom in certificate"
                className={`p-2 rounded-lg border text-xs transition-colors ${
                  isDark ? "bg-white/5 border-white/10 text-slate-300 hover:text-white hover:bg-white/10" : "bg-slate-100 border-slate-200 text-slate-700 hover:bg-slate-200"
                }`}
              >
                <ZoomIn className="w-4 h-4" />
              </button>
              <button
                onClick={onClose}
                aria-label="Close modal"
                className={`p-2 rounded-lg border transition-colors ${
                  isDark ? "bg-white/5 border-white/10 text-slate-400 hover:text-white hover:bg-white/10" : "bg-slate-100 border-slate-200 text-slate-600 hover:text-slate-900"
                }`}
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="p-6 sm:p-8 space-y-6">
            {/* Title & Issuer */}
            <div>
              <h2 className="font-display font-bold text-2xl sm:text-3xl mb-1">{certificate.title}</h2>
              <div className="flex flex-wrap items-center gap-3 text-sm">
                <span className={isDark ? "text-cyan-400 font-semibold" : "text-cyan-600 font-semibold"}>
                  {certificate.issuer}
                </span>
                <span className={isDark ? "text-slate-500" : "text-slate-400"}>•</span>
                <span className={isDark ? "text-slate-300" : "text-slate-600"}>Issued: {certificate.date}</span>
              </div>
            </div>

            {/* Certificate High-Res Viewer */}
            <div className="overflow-hidden rounded-xl border border-white/10 bg-slate-950 flex items-center justify-center p-2 sm:p-4">
              <div
                style={{ transform: `scale(${zoomLevel})`, transformOrigin: "center center" }}
                className="transition-transform duration-200 max-w-full"
              >
                <img
                  src={certificate.image}
                  alt={`${certificate.title} - Sample Certificate Preview`}
                  className="w-full max-h-[500px] object-contain rounded-lg shadow-xl"
                />
              </div>
            </div>

            {/* Description & Competencies */}
            <div className="space-y-4">
              <p className={`text-sm leading-relaxed ${isDark ? "text-slate-300" : "text-slate-600"}`}>
                {certificate.description}
              </p>

              <div>
                <h4 className="font-display font-semibold text-xs uppercase tracking-wider text-cyan-400 mb-2">
                  Skills &amp; Competencies Evaluated:
                </h4>
                <div className="flex flex-wrap gap-2">
                  {certificate.skillsCovered.map((skill, sIdx) => (
                    <span
                      key={sIdx}
                      className={`px-3 py-1 rounded-lg text-xs font-mono-code border ${
                        isDark
                          ? "bg-white/5 border-white/10 text-cyan-300"
                          : "bg-slate-100 border-slate-200 text-slate-800"
                      }`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Sample Notice Banner */}
            <div
              className={`p-4 rounded-xl border flex items-start gap-3 text-xs ${
                isDark ? "bg-amber-500/10 border-amber-500/30 text-amber-300" : "bg-amber-50 border-amber-200 text-amber-900"
              }`}
            >
              <AlertTriangle className="w-5 h-5 shrink-0 text-amber-400 mt-0.5" />
              <div>
                <strong className="block mb-0.5 font-semibold">Sample Credential Preview Notice:</strong>
                This card is a sample placeholder design prepared for credential verification. Once official diploma and course completion certificates are finalized, this viewer will automatically display the authentic credentials.
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
