import React from "react";
import { motion } from "motion/react";
import {
  Globe,
  Layout,
  Smartphone,
  Atom,
  Sparkles,
  Paintbrush,
  BrainCircuit,
  ArrowRight,
  CheckCircle2,
  Briefcase,
} from "lucide-react";
import { services, ServiceItem } from "../data/services";

interface ServicesProps {
  isDark: boolean;
  onSelectService?: (serviceName: string) => void;
}

export const Services: React.FC<ServicesProps> = ({ isDark, onSelectService }) => {
  const getServiceIcon = (iconName: string) => {
    const props = { className: "w-6 h-6" };
    switch (iconName) {
      case "Globe":
        return <Globe {...props} />;
      case "Layout":
        return <Layout {...props} />;
      case "Smartphone":
        return <Smartphone {...props} />;
      case "Atom":
        return <Atom {...props} />;
      case "Sparkles":
        return <Sparkles {...props} />;
      case "Paintbrush":
        return <Paintbrush {...props} />;
      case "BrainCircuit":
        return <BrainCircuit {...props} />;
      default:
        return <Globe {...props} />;
    }
  };

  const handleCtaClick = (serviceTitle: string) => {
    if (onSelectService) {
      onSelectService(serviceTitle);
    }
    const contactElement = document.getElementById("contact");
    if (contactElement) {
      contactElement.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="services" className="py-20 lg:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div
            className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-[10px] uppercase tracking-wider font-mono-code mb-3 border backdrop-blur-md ${
              isDark
                ? "bg-cyan-500/10 border-cyan-500/20 text-cyan-400 shadow-sm"
                : "bg-cyan-50 border-cyan-200 text-cyan-700"
            }`}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
            <span>03. SERVICES &amp; CAPABILITIES</span>
          </div>
          <h2
            className={`font-display font-bold text-3xl sm:text-4xl md:text-5xl tracking-tight mb-4 ${
              isDark ? "text-white" : "text-slate-900"
            }`}
          >
            Solutions Tailored for the Digital Age
          </h2>
          <p className={`text-base sm:text-lg leading-relaxed ${isDark ? "text-slate-300" : "text-slate-600"}`}>
            From pixel-perfect React client applications to forward-looking AI integrations and data workflows.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className={`p-6 sm:p-7 rounded-2xl border transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1.5 backdrop-blur-md ${
                isDark
                  ? "bg-white/5 border-white/10 hover:border-cyan-500/40 hover:bg-white/[0.08] hover:shadow-2xl hover:shadow-cyan-500/10"
                  : "bg-white border-slate-200 hover:border-cyan-500 hover:shadow-lg hover:shadow-cyan-600/10"
              }`}
            >
              <div>
                {/* Header Icon & Tag */}
                <div className="flex items-center justify-between mb-5">
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center bg-gradient-to-tr ${service.gradient} text-white shadow-md group-hover:scale-105 transition-transform duration-300`}
                  >
                    {getServiceIcon(service.icon)}
                  </div>
                  <span className={`text-[10px] font-mono-code px-2.5 py-1 rounded-full border uppercase tracking-wider ${
                    isDark ? "bg-black/30 text-slate-400 border-white/5" : "bg-slate-100 text-slate-600 border-slate-200"
                  }`}>
                    {service.category}
                  </span>
                </div>

                {/* Title */}
                <h3
                  className={`font-display font-bold text-xl mb-3 transition-colors ${
                    isDark ? "text-white group-hover:text-cyan-300" : "text-slate-900 group-hover:text-cyan-700"
                  }`}
                >
                  {service.title}
                </h3>

                {/* Description */}
                <p className={`text-sm leading-relaxed mb-6 ${isDark ? "text-slate-300" : "text-slate-600"}`}>
                  {service.description}
                </p>

                {/* Features list */}
                <ul className="space-y-2.5 mb-8">
                  {service.features.map((feature, fIdx) => (
                    <li key={fIdx} className="flex items-center gap-2.5 text-xs">
                      <CheckCircle2 className={`w-4 h-4 shrink-0 ${isDark ? "text-cyan-400" : "text-cyan-600"}`} />
                      <span className={isDark ? "text-slate-300" : "text-slate-700"}>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Bottom CTA Button */}
              <button
                id={`service-cta-btn-${service.id}`}
                onClick={() => handleCtaClick(service.title)}
                className={`w-full py-2.5 px-4 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 border transition-all duration-200 focus:outline-none ${
                  isDark
                    ? "bg-white/5 border-white/10 text-cyan-300 hover:bg-gradient-to-r hover:from-cyan-600 hover:to-indigo-600 hover:text-white hover:border-cyan-400 group-hover:border-cyan-500/50"
                    : "bg-slate-50 border-slate-200 text-cyan-700 hover:bg-cyan-600 hover:text-white hover:border-cyan-600"
                }`}
              >
                <span>{service.ctaText}</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
