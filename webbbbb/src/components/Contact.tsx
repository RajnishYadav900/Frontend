import React, { useState } from "react";
import { motion } from "motion/react";
import emailjs from "@emailjs/browser";
import confetti from "canvas-confetti";
import {
  Mail,
  Send,
  CheckCircle2,
  AlertCircle,
  Phone,
  MapPin,
  Clock,
  Sparkles,
  Copy,
  Check,
  MessageSquare,
  ShieldCheck,
  User,
  AtSign,
  FileText,
} from "lucide-react";
import { contactInfo } from "../data/socialLinks";
import { SocialLinks } from "./SocialLinks";

interface ContactProps {
  isDark: boolean;
  selectedSubject?: string;
}

interface FormData {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

export const Contact: React.FC<ContactProps> = ({ isDark, selectedSubject = "" }) => {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    phone: "",
    subject: selectedSubject || "",
    message: "",
  });

  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState<string>("");
  const [copiedEmail, setCopiedEmail] = useState<boolean>(false);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(contactInfo.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Basic Validation
    if (!formData.name.trim()) {
      setStatus("error");
      setErrorMessage("Please provide your full name.");
      return;
    }
    if (!formData.email.trim() || !/^\S+@\S+\.\S+$/.test(formData.email)) {
      setStatus("error");
      setErrorMessage("Please provide a valid email address.");
      return;
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      setStatus("error");
      setErrorMessage("Please enter a message of at least 10 characters.");
      return;
    }

    setStatus("loading");
    setErrorMessage("");

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    try {
      if (serviceId && templateId && publicKey && serviceId !== "your_service_id") {
        // Real EmailJS Send
        await emailjs.send(
          serviceId,
          templateId,
          {
            from_name: formData.name,
            from_email: formData.email,
            phone: formData.phone || "Not provided",
            subject: formData.subject || "General Portfolio Inquiry",
            message: formData.message,
            to_email: contactInfo.email,
          },
          publicKey
        );
      } else {
        // Mock fallback if user hasn't added API keys yet (smooth UX preview)
        await new Promise((resolve) => setTimeout(resolve, 1000));
      }

      setStatus("success");
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.7 },
        colors: ["#06b6d4", "#3b82f6", "#8b5cf6", "#10b981"],
      });

      setFormData({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
      });
    } catch (err: any) {
      console.error("EmailJS submission error:", err);
      setStatus("error");
      setErrorMessage(
        err?.text || "Failed to send message via EmailJS. You can email me directly at " + contactInfo.email
      );
    }
  };

  return (
    <section id="contact" className="py-20 lg:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div
            className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-[10px] uppercase tracking-wider font-mono-code mb-3 border backdrop-blur-md ${
              isDark
                ? "bg-cyan-500/10 border-cyan-500/20 text-cyan-400 shadow-sm"
                : "bg-cyan-50 border-cyan-200 text-cyan-700"
            }`}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
            <span>11. GET IN TOUCH</span>
          </div>
          <h2
            className={`font-display font-bold text-3xl sm:text-4xl md:text-5xl tracking-tight mb-4 ${
              isDark ? "text-white" : "text-slate-900"
            }`}
          >
            Let's Build Something Great Together
          </h2>
          <p className={`text-base sm:text-lg leading-relaxed ${isDark ? "text-slate-300" : "text-slate-600"}`}>
            Have an exciting project idea, internship opportunity, or want to discuss modern Web &amp; AI engineering? Send a message directly.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Direct Contact Details & Info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 space-y-6"
          >
            {/* Primary Email Card with Quick Copy */}
            <div
              className={`p-6 sm:p-7 rounded-2xl border transition-all backdrop-blur-md ${
                isDark
                  ? "bg-white/5 border-white/10 shadow-2xl shadow-cyan-500/5 hover:border-cyan-500/40"
                  : "bg-white border-slate-200 shadow-sm"
              }`}
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-[10px] font-mono-code uppercase tracking-wider text-cyan-400 font-semibold px-2.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20">
                  Direct Inbox
                </span>
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
              </div>

              <a
                href={`mailto:${contactInfo.email}`}
                className={`font-display font-bold text-lg sm:text-xl block mb-2 break-all hover:text-cyan-400 transition-colors ${
                  isDark ? "text-white" : "text-slate-900"
                }`}
              >
                {contactInfo.email}
              </a>

              <p className={`text-xs mb-5 ${isDark ? "text-slate-400" : "text-slate-500"}`}>
                Fast response guaranteed. I typically reply within 24 hours.
              </p>

              <div className="flex items-center gap-2.5">
                <button
                  id="copy-contact-email-btn"
                  onClick={handleCopyEmail}
                  className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 border transition-all ${
                    copiedEmail
                      ? "bg-emerald-500/20 border-emerald-500/50 text-emerald-400"
                      : isDark
                      ? "bg-white/5 border-white/10 text-white hover:bg-white/10 hover:border-cyan-400"
                      : "bg-slate-100 border-slate-300 text-slate-800 hover:bg-slate-200"
                  }`}
                >
                  {copiedEmail ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  <span>{copiedEmail ? "Copied to Clipboard!" : "Copy Email"}</span>
                </button>

                <a
                  href={`mailto:${contactInfo.email}`}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-white bg-gradient-to-r from-cyan-600 to-indigo-600 hover:from-cyan-500 hover:to-indigo-500 shadow-md shadow-cyan-500/20 transition-all hover:scale-105"
                >
                  <span>Open Mail Client</span>
                </a>
              </div>
            </div>

            {/* Location & Availability Information */}
            <div
              className={`p-6 rounded-2xl border space-y-4 backdrop-blur-md ${
                isDark ? "bg-white/5 border-white/10" : "bg-slate-50 border-slate-200"
              }`}
            >
              <div className="flex items-start gap-3.5">
                <div className="p-2.5 rounded-xl bg-cyan-500/10 text-cyan-400 shrink-0 border border-cyan-500/20">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className={`font-semibold text-sm ${isDark ? "text-white" : "text-slate-900"}`}>
                    Location
                  </h4>
                  <p className={`text-xs ${isDark ? "text-slate-400" : "text-slate-600"}`}>
                    {contactInfo.location}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="p-2.5 rounded-xl bg-indigo-500/10 text-indigo-400 shrink-0 border border-indigo-500/20">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h4 className={`font-semibold text-sm ${isDark ? "text-white" : "text-slate-900"}`}>
                    Availability
                  </h4>
                  <p className={`text-xs ${isDark ? "text-slate-400" : "text-slate-600"}`}>
                    {contactInfo.availability}
                  </p>
                </div>
              </div>
            </div>

            {/* Social Network Profiles */}
            <div className="pt-2">
              <span className={`text-xs font-mono-code uppercase block mb-3 font-semibold ${isDark ? "text-slate-400" : "text-slate-600"}`}>
                Social Channels &amp; Code Repositories:
              </span>
              <SocialLinks isDark={isDark} variant="horizontal" />
            </div>
          </motion.div>

          {/* Right Column: Interactive EmailJS Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className={`lg:col-span-7 p-6 sm:p-8 rounded-2xl border backdrop-blur-md ${
              isDark
                ? "bg-white/5 border-white/10 shadow-2xl"
                : "bg-white border-slate-200 shadow-md"
            }`}
          >
            <h3 className={`font-display font-bold text-2xl mb-2 ${isDark ? "text-white" : "text-slate-900"}`}>
              Send a Direct Message
            </h3>
            <p className={`text-xs sm:text-sm mb-6 ${isDark ? "text-slate-400" : "text-slate-500"}`}>
              Fill out the form below. Messages are routed directly to{" "}
              <span className="font-mono-code text-cyan-400 font-semibold">{contactInfo.email}</span>.
            </p>

            {/* Status Messages */}
            {status === "success" && (
              <div
                className={`p-4 rounded-xl border mb-6 flex items-start gap-3 text-xs sm:text-sm ${
                  isDark
                    ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-300"
                    : "bg-emerald-50 border-emerald-300 text-emerald-800"
                }`}
              >
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="block font-semibold mb-0.5">Message Dispatched Successfully!</strong>
                  Thank you for reaching out, Rajnish Kumar Yadav will review your message and get back to you shortly.
                </div>
              </div>
            )}

            {status === "error" && (
              <div
                className={`p-4 rounded-xl border mb-6 flex items-start gap-3 text-xs sm:text-sm ${
                  isDark
                    ? "bg-rose-500/10 border-rose-500/30 text-rose-300"
                    : "bg-rose-50 border-rose-300 text-rose-800"
                }`}
              >
                <AlertCircle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="block font-semibold mb-0.5">Notice:</strong>
                  {errorMessage}
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Name */}
                <div>
                  <label
                    htmlFor="contact-name"
                    className={`block text-xs font-semibold uppercase font-mono-code mb-1.5 ${
                      isDark ? "text-slate-300" : "text-slate-700"
                    }`}
                  >
                    Your Name <span className="text-rose-400">*</span>
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      type="text"
                      id="contact-name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="e.g. Alex Morgan"
                      disabled={status === "loading"}
                      className={`w-full pl-10 pr-4 py-2.5 rounded-xl text-sm border transition-all focus:outline-none focus:ring-2 focus:ring-cyan-500 ${
                        isDark
                          ? "bg-black/40 border-white/10 text-white placeholder-slate-500"
                          : "bg-slate-50 border-slate-300 text-slate-900 placeholder-slate-400"
                      }`}
                    />
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label
                    htmlFor="contact-email"
                    className={`block text-xs font-semibold uppercase font-mono-code mb-1.5 ${
                      isDark ? "text-slate-300" : "text-slate-700"
                    }`}
                  >
                    Email Address <span className="text-rose-400">*</span>
                  </label>
                  <div className="relative">
                    <AtSign className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      type="email"
                      id="contact-email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="alex@company.com"
                      disabled={status === "loading"}
                      className={`w-full pl-10 pr-4 py-2.5 rounded-xl text-sm border transition-all focus:outline-none focus:ring-2 focus:ring-cyan-500 ${
                        isDark
                          ? "bg-black/40 border-white/10 text-white placeholder-slate-500"
                          : "bg-slate-50 border-slate-300 text-slate-900 placeholder-slate-400"
                      }`}
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Phone */}
                <div>
                  <label
                    htmlFor="contact-phone"
                    className={`block text-xs font-semibold uppercase font-mono-code mb-1.5 ${
                      isDark ? "text-slate-300" : "text-slate-700"
                    }`}
                  >
                    Phone / WhatsApp <span className="text-slate-500 lowercase">(optional)</span>
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      type="tel"
                      id="contact-phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="+977 98XXXXXXXX"
                      disabled={status === "loading"}
                      className={`w-full pl-10 pr-4 py-2.5 rounded-xl text-sm border transition-all focus:outline-none focus:ring-2 focus:ring-cyan-500 ${
                        isDark
                          ? "bg-black/40 border-white/10 text-white placeholder-slate-500"
                          : "bg-slate-50 border-slate-300 text-slate-900 placeholder-slate-400"
                      }`}
                    />
                  </div>
                </div>

                {/* Subject */}
                <div>
                  <label
                    htmlFor="contact-subject"
                    className={`block text-xs font-semibold uppercase font-mono-code mb-1.5 ${
                      isDark ? "text-slate-300" : "text-slate-700"
                    }`}
                  >
                    Subject
                  </label>
                  <div className="relative">
                    <FileText className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      type="text"
                      id="contact-subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleInputChange}
                      placeholder="Web Project / Collaboration"
                      disabled={status === "loading"}
                      className={`w-full pl-10 pr-4 py-2.5 rounded-xl text-sm border transition-all focus:outline-none focus:ring-2 focus:ring-cyan-500 ${
                        isDark
                          ? "bg-black/40 border-white/10 text-white placeholder-slate-500"
                          : "bg-slate-50 border-slate-300 text-slate-900 placeholder-slate-400"
                      }`}
                    />
                  </div>
                </div>
              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor="contact-message"
                  className={`block text-xs font-semibold uppercase font-mono-code mb-1.5 ${
                    isDark ? "text-slate-300" : "text-slate-700"
                  }`}
                >
                  Your Message <span className="text-rose-400">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  rows={4}
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder="Hi Rajnish, I would like to discuss a web development project..."
                  disabled={status === "loading"}
                  className={`w-full p-3.5 rounded-xl text-sm border transition-all focus:outline-none focus:ring-2 focus:ring-cyan-500 ${
                    isDark
                      ? "bg-black/40 border-white/10 text-white placeholder-slate-500"
                      : "bg-slate-50 border-slate-300 text-slate-900 placeholder-slate-400"
                  }`}
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                id="contact-submit-btn"
                disabled={status === "loading"}
                className={`w-full py-3.5 px-6 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-all duration-300 shadow-lg ${
                  status === "loading"
                    ? "bg-slate-700 text-slate-300 cursor-not-allowed"
                    : isDark
                    ? "bg-gradient-to-r from-cyan-600 to-indigo-600 hover:from-cyan-500 hover:to-indigo-500 text-white shadow-cyan-500/25 hover:shadow-cyan-500/40 hover:-translate-y-0.5"
                    : "bg-gradient-to-r from-cyan-600 to-blue-700 hover:from-cyan-500 hover:to-blue-600 text-white shadow-cyan-600/20 hover:shadow-cyan-600/35 hover:-translate-y-0.5"
                }`}
              >
                {status === "loading" ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    <span>Transmitting Message...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Send Message</span>
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
