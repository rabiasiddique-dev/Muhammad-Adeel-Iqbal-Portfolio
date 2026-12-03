import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Printer,
  Download,
  Mail,
  Phone,
  MapPin,
  CheckCircle2,
  ExternalLink,
  Briefcase,
  GraduationCap
} from 'lucide-react';
import {
  CV_SYSTEM_PROJECTS,
  EDUCATION_DATA,
  EXPERIENCE_DATA,
  PERSONAL_INFO,
  TECHNICAL_SKILLS_DATA
} from '../data/portfolioData';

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
            className="bg-th-surface border border-th-border rounded-3xl max-w-4xl w-full p-6 sm:p-8 space-y-6 shadow-2xl relative max-h-[90vh] overflow-y-auto text-th-text print:max-h-none print:border-none print:shadow-none"
          >
            {/* Header */}
            <div className="flex flex-wrap items-start justify-between gap-4 pb-5 border-b border-th-border">
              <div className="flex items-center gap-4">
                <img
                  src={PERSONAL_INFO.avatar}
                  alt={PERSONAL_INFO.name}
                  className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover object-[50%_18%] border border-th-accent/40"
                />
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-display text-2xl text-th-text tracking-tight">
                      {PERSONAL_INFO.name}
                    </h3>
                    <span className="text-[10px] px-2.5 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/35 text-th-positive font-medium">
                      Available for Freelancing
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-th-accent-soft font-medium mt-0.5">
                    {PERSONAL_INFO.role}
                  </p>
                  <div className="flex flex-wrap items-center gap-3 text-[11px] text-th-muted mt-1.5">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-th-secondary" />
                      Islamabad, Pakistan (Remote)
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

              <div className="flex flex-wrap items-center gap-2 print:hidden">
                <a
                  href={PERSONAL_INFO.cvPdfUrl}
                  download={PERSONAL_INFO.cvFileName}
                  className="px-4 py-2 rounded-full bg-th-accent hover:bg-th-accent-hover text-th-accent-fg text-xs font-medium flex items-center gap-1.5 transition-colors shadow-violet-glow"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download PDF</span>
                </a>
                <button
                  onClick={handlePrintPdf}
                  className="px-3.5 py-2 rounded-full bg-th-inset hover:bg-th-elevated border border-th-border text-th-text text-xs font-medium flex items-center gap-1.5 transition-colors"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Print</span>
                </button>
                <button
                  onClick={onClose}
                  className="w-8 h-8 rounded-full bg-th-inset border border-th-border text-th-muted hover:text-th-text flex items-center justify-center"
                  aria-label="Close CV preview"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Professional Summary */}
            <div className="space-y-1.5">
              <div className="text-xs font-medium text-th-secondary uppercase tracking-wider">
                Professional Summary
              </div>
              <p className="text-xs sm:text-sm text-th-muted leading-relaxed">
                {PERSONAL_INFO.bio} Strong communicator with a track record of delivering results in remote, collaborative, and freelance environments.
              </p>
            </div>

            {/* Experience */}
            <div className="space-y-3">
              <div className="text-xs font-medium text-th-secondary uppercase tracking-wider flex items-center gap-1.5">
                <Briefcase className="w-3.5 h-3.5" />
                <span>Work Experience</span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {EXPERIENCE_DATA.map((exp) => (
                  <div key={exp.id} className="p-4 rounded-2xl bg-th-inset border border-th-border space-y-2">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="text-sm font-medium text-th-text">{exp.role}</div>
                        <div className="text-xs text-th-accent-soft font-medium">{exp.company}</div>
                      </div>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-th-surface border border-th-border text-th-muted shrink-0">
                        {exp.period}
                      </span>
                    </div>
                    <ul className="space-y-1 pt-1">
                      {exp.bullets.map((b, idx) => (
                        <li key={idx} className="flex items-start gap-1.5 text-[11px] text-th-muted">
                          <CheckCircle2 className="w-3 h-3 text-th-positive shrink-0 mt-0.5" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* Technical Skills & Education */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2.5">
                <div className="text-xs font-medium text-th-secondary uppercase tracking-wider">
                  Technical Skills
                </div>
                <div className="p-4 rounded-2xl bg-th-inset border border-th-border space-y-2.5">
                  {TECHNICAL_SKILLS_DATA.map((group) => (
                    <div key={group.id} className="text-xs">
                      <span className="font-medium text-th-text">{group.label}: </span>
                      <span className="text-th-muted">{group.items.join(', ')}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-2.5">
                <div className="text-xs font-medium text-th-secondary uppercase tracking-wider flex items-center gap-1.5">
                  <GraduationCap className="w-3.5 h-3.5" />
                  <span>Education</span>
                </div>
                <div className="space-y-2">
                  {EDUCATION_DATA.map((edu) => (
                    <div key={edu.id} className="p-3.5 rounded-2xl bg-th-inset border border-th-border space-y-0.5">
                      <div className="flex items-center justify-between gap-2 text-xs font-medium text-th-text">
                        <span>{edu.institution}</span>
                        <span className="font-mono text-[10px] text-th-accent-soft">{edu.period}</span>
                      </div>
                      <div className="text-[11px] text-th-muted">{edu.degree}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* CV Key Projects */}
            <div className="space-y-2.5">
              <div className="text-xs font-medium text-th-secondary uppercase tracking-wider">
                Key Projects &amp; Systems
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {CV_SYSTEM_PROJECTS.map((proj) => (
                  <div key={proj.id} className="p-3.5 rounded-2xl bg-th-inset border border-th-border space-y-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-medium text-th-text">{proj.title}</span>
                      {proj.liveUrl && (
                        <a href={proj.liveUrl} target="_blank" rel="noreferrer" className="text-th-accent-soft hover:underline text-[10px] flex items-center gap-0.5">
                          <span>Live</span>
                          <ExternalLink className="w-2.5 h-2.5" />
                        </a>
                      )}
                    </div>
                    <div className="text-[10px] font-mono text-th-secondary">{proj.stack}</div>
                    <p className="text-[11px] text-th-muted">{proj.description}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Footer Links */}
            <div className="pt-4 border-t border-th-border flex flex-wrap items-center justify-between gap-3 text-xs print:hidden">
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
