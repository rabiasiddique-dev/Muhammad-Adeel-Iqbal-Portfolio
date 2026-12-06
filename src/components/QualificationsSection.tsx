import React from 'react';
import { motion } from 'framer-motion';
import {
  Award,
  BookOpen,
  GraduationCap,
  Languages,
  Layers,
  MapPin
} from 'lucide-react';
import {
  COURSES_DATA,
  EDUCATION_DATA,
  LANGUAGES_DATA,
  PERSONAL_INFO,
  SKILL_GROUPS_DATA
} from '../data/portfolioData';

export const QualificationsSection: React.FC = () => {
  return (
    <section id="qualifications" className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
        <div className="space-y-3 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-th-accent/10 border border-th-accent/30 text-th-accent-soft text-xs font-medium">
            <Award className="w-3.5 h-3.5 text-th-secondary" />
            <span>Skills, Education, Courses &amp; Languages</span>
          </div>
          <h2 className="font-display text-3xl sm:text-5xl text-th-text tracking-[-0.025em] leading-[1.12]">
            Academic foundation &amp;{' '}
            <span className="font-editorial text-[1.06em] text-gradient-clear">
              ERP proficiency.
            </span>
          </h2>
        </div>

        <p className="text-sm sm:text-base text-th-muted font-normal max-w-md leading-relaxed">
          Bachelor of Business Administration (Hon&apos;s) in Finance paired with practical command over leading accounting and ERP software.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Skills & Accounting Operations with Editorial Photo Header */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.35 }}
          className="lg:col-span-7 clean-card rounded-3xl overflow-hidden flex flex-col justify-between"
        >
          {/* Visual Cover Strip */}
          <div className="relative h-36 overflow-hidden border-b border-th-border">
            <img
              src={PERSONAL_INFO.accountingBg}
              alt="Accounting and ERP Systems"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/20" />
            <div className="absolute bottom-4 left-6 right-6 flex items-center justify-between text-white">
              <div className="flex items-center gap-2.5 font-medium text-sm sm:text-base">
                <div className="w-9 h-9 rounded-xl bg-white/15 backdrop-blur-md border border-white/25 flex items-center justify-center">
                  <Layers className="w-4 h-4" />
                </div>
                <span>Skills &amp; Software Proficiency</span>
              </div>
              <span className="text-[11px] px-2.5 py-1 rounded-full bg-white/15 backdrop-blur-md border border-white/20">
                5 Core Tools
              </span>
            </div>
          </div>

          <div className="p-6 sm:p-8 space-y-6 flex-1">
            {SKILL_GROUPS_DATA.map((group) => (
              <div key={group.id} className="space-y-3">
                <div className="text-xs font-medium uppercase tracking-wider text-th-secondary">
                  {group.label}
                </div>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="px-3.5 py-2 rounded-2xl bg-th-inset border border-th-border hover:border-th-accent/50 text-xs sm:text-sm text-th-text font-medium transition-colors"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Education, Courses & Languages */}
        <div className="lg:col-span-5 space-y-6">
          {/* Education with Photographic Accent */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.35, delay: 0.06 }}
            className="clean-card rounded-3xl overflow-hidden"
          >
            <div className="relative h-24 overflow-hidden border-b border-th-border">
              <img
                src={PERSONAL_INFO.strategyBg}
                alt="Finance Education"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/35 to-black/20" />
              <div className="absolute bottom-3 left-6 flex items-center gap-2.5 text-white font-medium text-sm sm:text-base">
                <div className="w-8 h-8 rounded-xl bg-white/15 backdrop-blur-md border border-white/25 flex items-center justify-center">
                  <GraduationCap className="w-4 h-4" />
                </div>
                <span>Education</span>
              </div>
            </div>

            <div className="p-6 space-y-3">
              {EDUCATION_DATA.map((edu) => (
                <div
                  key={edu.id}
                  className="p-4 rounded-2xl bg-th-inset border border-th-border space-y-1.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-sm sm:text-base font-medium text-th-text">
                      {edu.degree}
                    </span>
                    <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-th-surface border border-th-border text-th-accent-soft">
                      {edu.period}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-th-muted font-medium">
                    {edu.institution}
                  </p>
                  {edu.location && (
                    <p className="text-xs text-th-subtle flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-th-secondary" />
                      <span>{edu.location}</span>
                    </p>
                  )}
                </div>
              ))}
            </div>
          </motion.div>

          {/* Courses & Languages */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-5">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.35, delay: 0.1 }}
              className="clean-card rounded-3xl p-6 space-y-3.5"
            >
              <div className="flex items-center gap-2.5 text-th-text font-medium text-sm">
                <div className="w-8 h-8 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-th-positive">
                  <BookOpen className="w-4 h-4" />
                </div>
                <span>Courses</span>
              </div>

              {COURSES_DATA.map((course) => (
                <div
                  key={course.id}
                  className="p-3.5 rounded-2xl bg-th-inset border border-th-border flex items-center justify-between gap-3"
                >
                  <span className="text-xs sm:text-sm font-medium text-th-text">
                    {course.title}
                  </span>
                  <span className="text-[11px] text-th-muted shrink-0">
                    {course.duration}
                  </span>
                </div>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.35, delay: 0.14 }}
              className="clean-card rounded-3xl p-6 space-y-3.5"
            >
              <div className="flex items-center gap-2.5 text-th-text font-medium text-sm">
                <div className="w-8 h-8 rounded-xl bg-th-secondary/15 border border-th-secondary/30 flex items-center justify-center text-th-secondary">
                  <Languages className="w-4 h-4" />
                </div>
                <span>Languages</span>
              </div>

              <div className="flex flex-wrap gap-2.5">
                {LANGUAGES_DATA.map((lang) => (
                  <span
                    key={lang}
                    className="px-4 py-2 rounded-2xl bg-th-inset border border-th-border text-xs sm:text-sm font-medium text-th-text"
                  >
                    {lang}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
