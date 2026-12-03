import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Printer, Mail, Phone, MapPin, CheckCircle2, ExternalLink } from 'lucide-react';
import { PERSONAL_INFO, SERVICES_DATA } from '../data/portfolioData';

interface ProfileModalProps {
  open: boolean;
  onClose: () => void;
}

export const ProfileModal: React.FC<ProfileModalProps> = ({ open, onClose }) => {
  const handlePrintPdf = () => {
    window.print();
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          onClick={onClose}
          className="fixed inset-0 z-[62] flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm print:static print:bg-transparent print:p-0"
        >
          <motion.div
            onClick={(e) => e.stopPropagation()}
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            className="bg-th-surface border border-th-border rounded-3xl max-w-3xl w-full p-6 sm:p-8 space-y-6 shadow-2xl relative max-h-[90vh] overflow-y-auto text-th-text"
          >
            {/* Header */}
            <div className="flex flex-wrap items-start justify-between gap-4 pb-5 border-b border-th-border">
              <div className="flex items-center gap-4">
                <img
                  src={PERSONAL_INFO.avatar}
                  alt={PERSONAL_INFO.name}
                  className="w-16 h-16 rounded-2xl object-cover object-[50%_18%] border border-th-accent/40"
                />
                <div>
                  <h3 className="font-display text-2xl text-th-text tracking-tight">
                    {PERSONAL_INFO.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-th-accent-soft font-medium mt-0.5">
                    {PERSONAL_INFO.role}
                  </p>
                  <div className="flex flex-wrap items-center gap-3 text-[11px] text-th-muted mt-1.5">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-th-secondary" />
                      {PERSONAL_INFO.location}
                    </span>
                    <span className="flex items-center gap-1">
                      <Mail className="w-3 h-3 text-th-accent-soft" />
                      {PERSONAL_INFO.email}
                    </span>
                    <span className="flex items-center gap-1">
                      <Phone className="w-3 h-3 text-th-positive" />
                      {PERSONAL_INFO.phoneFormatted}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={handlePrintPdf}
                  className="px-4 py-2 rounded-full bg-th-accent hover:bg-th-accent-hover text-th-accent-fg text-xs font-medium flex items-center gap-1.5 transition-colors shadow-violet-glow"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Save / Print PDF</span>
                </button>
                <button
                  onClick={onClose}
                  className="w-8 h-8 rounded-full bg-th-inset border border-th-border text-th-muted hover:text-th-text flex items-center justify-center"
                  aria-label="Close profile"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Summary */}
            <div className="space-y-2">
              <div className="text-xs font-medium text-th-secondary uppercase tracking-wider">
                Executive Profile
              </div>
              <p className="text-xs sm:text-sm text-th-muted leading-relaxed">
                {PERSONAL_INFO.bio}
              </p>
            </div>

            {/* Key Metrics */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {PERSONAL_INFO.stats.map((stat, i) => (
                <div key={i} className="p-3.5 rounded-2xl bg-th-inset border border-th-border">
                  <div className="font-display text-xl text-th-text">{stat.value}</div>
                  <div className="text-[11px] text-th-muted">{stat.label}</div>
                </div>
              ))}
            </div>

            {/* Core Disciplines */}
            <div className="space-y-3">
              <div className="text-xs font-medium text-th-secondary uppercase tracking-wider">
                Core Capabilities &amp; Deliverables
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {SERVICES_DATA.map((service) => (
                  <div
                    key={service.id}
                    className="p-4 rounded-2xl bg-th-inset border border-th-border space-y-2"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-medium text-th-text">{service.title}</span>
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-th-accent/15 text-th-accent-soft shrink-0">
                        {service.category}
                      </span>
                    </div>
                    <ul className="space-y-1">
                      {service.highlights.slice(0, 3).map((item, idx) => (
                        <li key={idx} className="flex items-start gap-1.5 text-[11px] text-th-muted">
                          <CheckCircle2 className="w-3 h-3 text-th-positive shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* Footer Links */}
            <div className="pt-4 border-t border-th-border flex flex-wrap items-center justify-between gap-3 text-xs">
              <div className="flex flex-wrap items-center gap-4 text-th-muted">
                <a href={PERSONAL_INFO.github} target="_blank" rel="noreferrer" className="hover:text-th-text flex items-center gap-1">
                  <span>GitHub</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
                <a href={PERSONAL_INFO.linkedin} target="_blank" rel="noreferrer" className="hover:text-th-text flex items-center gap-1">
                  <span>LinkedIn</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
                <a href={PERSONAL_INFO.vercel} target="_blank" rel="noreferrer" className="hover:text-th-text flex items-center gap-1">
                  <span>Vercel</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
              <button
                onClick={onClose}
                className="px-5 py-2 rounded-full bg-th-inset hover:bg-th-elevated border border-th-border text-th-text text-xs font-medium"
              >
                Close Preview
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
