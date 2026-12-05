import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Printer,
  Mail,
  Phone,
  MapPin,
  CheckCircle2,
  Briefcase,
  GraduationCap,
  BookOpen,
  Languages,
  Layers
} from 'lucide-react';
import {
  CORE_SKILLS,
  COURSES_DATA,
  EDUCATION_DATA,
  EXPERIENCE_DATA,
  LANGUAGES_DATA,
  PERSONAL_INFO
} from '../data/portfolioData';
import { ProtectedAvatar } from './ProtectedAvatar';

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
          className="fixed inset-0 z-[62] flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm print:static print:bg-transparent print:p-0 print:block"
        >
          <motion.div
            onClick={(e) => e.stopPropagation()}
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            className="bg-th-surface border border-th-border rounded-3xl max-w-4xl w-full p-6 sm:p-8 space-y-6 shadow-2xl relative max-h-[92vh] overflow-y-auto text-th-text print:max-h-none print:border-none print:shadow-none print:rounded-none print:p-0"
          >
            {/* Top Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-th-border">
              <div className="flex items-center gap-3">
                <ProtectedAvatar className="w-12 h-12 rounded-xl border border-th-accent/40 shrink-0 text-lg print:hidden" />
                <div>
                  <h3 className="font-display text-xl sm:text-2xl text-th-text tracking-tight">
                    {PERSONAL_INFO.name}
                  </h3>
                  <p className="text-xs text-th-muted">
                    {PERSONAL_INFO.role}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 print:hidden">
                <button
                  onClick={handlePrintPdf}
                  className="px-4 py-2 rounded-full bg-th-accent hover:bg-th-accent-hover text-th-accent-fg text-xs font-medium flex items-center gap-1.5 transition-colors shadow-violet-glow"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Print / Save as PDF</span>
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

            {/* Contact Meta Strip */}
            <div className="flex flex-wrap items-center gap-4 text-xs text-th-muted pb-4 border-b border-th-border">
              <span className="flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-th-accent-soft" />
                {PERSONAL_INFO.email}
              </span>
              <span className="flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-th-positive" />
                {PERSONAL_INFO.phone}
              </span>
              <span className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-th-secondary" />
                {PERSONAL_INFO.shortLocation}
              </span>
            </div>

            {/* Summary */}
            <div className="space-y-1.5">
              <div className="text-xs font-medium text-th-secondary uppercase tracking-wider">
                Summary
              </div>
              <p className="text-xs sm:text-sm text-th-muted leading-relaxed">
                {PERSONAL_INFO.summary}
              </p>
            </div>

            {/* Work Experience */}
            <div className="space-y-3">
              <div className="text-xs font-medium text-th-secondary uppercase tracking-wider flex items-center gap-1.5">
                <Briefcase className="w-3.5 h-3.5" />
                <span>Work Experience</span>
              </div>
              <div className="space-y-3">
                {EXPERIENCE_DATA.map((exp) => (
                  <div key={exp.id} className="p-4 rounded-2xl bg-th-inset border border-th-border space-y-2">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <div className="text-sm font-medium text-th-text">
                          {exp.role}, <span className="text-th-accent-soft">{exp.company}</span>
                        </div>
                      </div>
                      <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-th-surface border border-th-border text-th-muted shrink-0">
                        {exp.period} | {exp.location}
                      </span>
                    </div>
                    <ul className="space-y-1 pt-1">
                      {exp.bullets.map((b, idx) => (
                        <li key={idx} className="flex items-start gap-1.5 text-xs text-th-muted">
                          <CheckCircle2 className="w-3.5 h-3.5 text-th-positive shrink-0 mt-0.5" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* Education & Skills */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2.5">
                <div className="text-xs font-medium text-th-secondary uppercase tracking-wider flex items-center gap-1.5">
                  <GraduationCap className="w-3.5 h-3.5" />
                  <span>Education</span>
                </div>
                <div className="space-y-2">
                  {EDUCATION_DATA.map((edu) => (
                    <div key={edu.id} className="p-4 rounded-2xl bg-th-inset border border-th-border space-y-1">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-th-text">
                        <span>{edu.degree}</span>
                        <span className="font-mono text-[10px] text-th-accent-soft">{edu.period}</span>
                      </div>
                      <div className="text-xs text-th-muted">{edu.institution}</div>
                      {edu.location && (
                        <div className="text-[11px] text-th-subtle">{edu.location}</div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-2.5">
                <div className="text-xs font-medium text-th-secondary uppercase tracking-wider flex items-center gap-1.5">
                  <Layers className="w-3.5 h-3.5" />
                  <span>Skills</span>
                </div>
                <div className="p-4 rounded-2xl bg-th-inset border border-th-border flex flex-wrap gap-2">
                  {CORE_SKILLS.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1 rounded-full bg-th-surface border border-th-border text-xs font-medium text-th-text"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Languages & Courses */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2.5">
                <div className="text-xs font-medium text-th-secondary uppercase tracking-wider flex items-center gap-1.5">
                  <Languages className="w-3.5 h-3.5" />
                  <span>Languages</span>
                </div>
                <div className="p-4 rounded-2xl bg-th-inset border border-th-border flex flex-wrap gap-2">
                  {LANGUAGES_DATA.map((lang) => (
                    <span
                      key={lang}
                      className="px-3 py-1 rounded-full bg-th-surface border border-th-border text-xs font-medium text-th-text"
                    >
                      {lang}
                    </span>
                  ))}
                </div>
              </div>

              <div className="space-y-2.5">
                <div className="text-xs font-medium text-th-secondary uppercase tracking-wider flex items-center gap-1.5">
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>Courses</span>
                </div>
                <div className="p-4 rounded-2xl bg-th-inset border border-th-border">
                  {COURSES_DATA.map((course) => (
                    <div key={course.id} className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-medium text-th-text">{course.title}</span>
                      <span className="text-th-muted">{course.duration}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
