import React, { useState } from 'react';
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
  GraduationCap,
  FileText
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
  const [viewMode, setViewMode] = useState<'pdf' | 'interactive'>('pdf');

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
            className="bg-th-surface border border-th-border rounded-3xl max-w-4xl w-full p-5 sm:p-7 space-y-5 shadow-2xl relative max-h-[92vh] overflow-y-auto text-th-text print:max-h-none print:border-none print:shadow-none"
          >
            {/* Top Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-th-border print:hidden">
              <div className="flex items-center gap-3">
                <img
                  src={PERSONAL_INFO.avatar}
                  alt={PERSONAL_INFO.name}
                  className="w-11 h-11 rounded-xl object-cover object-[50%_18%] border border-th-accent/40"
                />
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-display text-lg sm:text-xl text-th-text tracking-tight">
                      {PERSONAL_INFO.name} — Curriculum Vitae
                    </h3>
                    <span className="text-[10px] px-2.5 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/35 text-th-positive font-medium">
                      Available for Freelancing
                    </span>
                  </div>
                  <p className="text-xs text-th-muted">
                    {PERSONAL_INFO.role}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <div className="inline-flex items-center p-0.5 rounded-full bg-th-inset border border-th-border">
                  <button
                    type="button"
                    onClick={() => setViewMode('pdf')}
                    className={`px-3 py-1 rounded-full text-[11px] font-medium flex items-center gap-1 transition-colors ${
                      viewMode === 'pdf'
                        ? 'bg-th-accent text-th-accent-fg'
                        : 'text-th-muted hover:text-th-text'
                    }`}
                  >
                    <FileText className="w-3 h-3" />
                    <span>PDF Document</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode('interactive')}
                    className={`px-3 py-1 rounded-full text-[11px] font-medium transition-colors ${
                      viewMode === 'interactive'
                        ? 'bg-th-accent text-th-accent-fg'
                        : 'text-th-muted hover:text-th-text'
                    }`}
                  >
                    Interactive View
                  </button>
                </div>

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

            {viewMode === 'pdf' ? (
              <div className="space-y-3">
                <div className="rounded-2xl overflow-hidden border border-th-border bg-white h-[66vh] min-h-[460px]">
                  <iframe
                    src={`${PERSONAL_INFO.cvPdfUrl}#view=FitH`}
                    title="Rabia Siddique CV PDF"
                    className="w-full h-full"
                  />
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-th-muted print:hidden">
                  <span>
                    PDF preview not showing on mobile? Use the Download PDF button or switch to Interactive View.
                  </span>
                  <a
                    href={PERSONAL_INFO.cvPdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-th-accent-soft hover:underline flex items-center gap-1 font-medium"
                  >
                    <span>Open PDF in New Tab</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            ) : (
              <div className="space-y-6">
                {/* Contact Meta Strip */}
                <div className="flex flex-wrap items-center gap-4 text-xs text-th-muted pb-4 border-b border-th-border">
                  <span className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-th-secondary" />
                    Islamabad, Pakistan
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Mail className="w-3.5 h-3.5 text-th-accent-soft" />
                    {PERSONAL_INFO.email}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5 text-th-positive" />
                    {PERSONAL_INFO.phone}
                  </span>
                </div>

                {/* Professional Summary */}
                <div className="space-y-1.5">
                  <div className="text-xs font-medium text-th-secondary uppercase tracking-wider">
                    Professional Summary
                  </div>
                  <p className="text-xs sm:text-sm text-th-muted leading-relaxed">
                    Dual-skilled professional with hands-on experience in both social media management and frontend development. Proficient in creating engaging content, managing multiple platforms, designing graphics, and building responsive web applications using React, Node.js, and MongoDB. Strong communicator with a track record of delivering results in remote and collaborative environments. Eager to contribute a blend of creative and technical abilities to a generalist or cross-functional role.
                  </p>
                </div>

                {/* Experience */}
                <div className="space-y-3">
                  <div className="text-xs font-medium text-th-secondary uppercase tracking-wider flex items-center gap-1.5">
                    <Briefcase className="w-3.5 h-3.5" />
                    <span>Experience</span>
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
                    Projects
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
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
