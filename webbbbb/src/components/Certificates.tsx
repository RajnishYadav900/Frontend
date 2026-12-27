import React, { useState } from "react";
import { Award, Sparkles, ShieldCheck, AlertTriangle } from "lucide-react";
import { certificates, CertificateItem } from "../data/certificates";
import { CertificateCard } from "./CertificateCard";
import { CertificateModal } from "./CertificateModal";

interface CertificatesProps {
  isDark: boolean;
}

export const Certificates: React.FC<CertificatesProps> = ({ isDark }) => {
  const [selectedCert, setSelectedCert] = useState<CertificateItem | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleOpenModal = (cert: CertificateItem) => {
    setSelectedCert(cert);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  return (
    <section id="certificates" className="py-20 lg:py-28 relative">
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
            <span>07. CERTIFICATIONS &amp; CREDENTIALS</span>
          </div>
          <h2
            className={`font-display font-bold text-3xl sm:text-4xl md:text-5xl tracking-tight mb-3 ${
              isDark ? "text-white" : "text-slate-900"
            }`}
          >
            Certificates &amp; Certifications
          </h2>
          <p className={`text-base sm:text-lg leading-relaxed ${isDark ? "text-slate-300" : "text-slate-600"}`}>
            "Continuous learning and professional development"
          </p>
        </div>

        {/* Notice on Sample Assets */}
        <div
          className={`max-w-3xl mx-auto mb-12 p-4 rounded-xl border flex items-center justify-between gap-4 text-xs backdrop-blur-md ${
            isDark
              ? "bg-white/5 border-white/10 text-slate-300"
              : "bg-cyan-50 border-cyan-200 text-cyan-900"
          }`}
        >
          <div className="flex items-center gap-3">
            <ShieldCheck className="w-5 h-5 text-cyan-400 shrink-0" />
            <div>
              <span className="font-semibold block text-cyan-400 mb-0.5">Transparent Credential Showcase</span>
              <span>
                All sample credentials below are marked as <strong>SAMPLE CERTIFICATE</strong>. Real verified credentials will replace these placeholder assets as official course completion certificates are issued.
              </span>
            </div>
          </div>
        </div>

        {/* Certificates Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {certificates.map((cert) => (
            <CertificateCard
              key={cert.id}
              certificate={cert}
              isDark={isDark}
              onViewCertificate={handleOpenModal}
            />
          ))}
        </div>

        {/* High-Res Certificate Modal */}
        <CertificateModal
          certificate={selectedCert}
          isOpen={isModalOpen}
          onClose={handleCloseModal}
          isDark={isDark}
        />
      </div>
    </section>
  );
};
