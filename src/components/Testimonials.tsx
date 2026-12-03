import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
import { TESTIMONIALS_DATA } from '../data/portfolioData';

export const Testimonials: React.FC = () => {
  return (
    <section id="testimonials" className="relative overflow-hidden py-20 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto bg-th-section/80 rounded-[2.5rem] border border-th-border my-4 transition-colors duration-300">
      <img
        src="/images/studio/hero-bg-abstract.jpg"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover opacity-[0.14] dark:opacity-[0.07] pointer-events-none select-none"
      />
      <div className="relative z-10">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-th-surface border border-th-border text-th-secondary text-xs font-medium shadow-clean-sm">
          <Quote className="w-3.5 h-3.5" />
          <span>Client Endorsements</span>
        </div>
        <h2 className="font-display text-3xl sm:text-5xl text-th-text tracking-[-0.025em]">
          Trusted by founders{' '}
          <span className="font-editorial text-[1.06em] text-gradient-coral">
            &amp; marketing teams.
          </span>
        </h2>
        <p className="text-th-muted text-sm sm:text-base font-normal">
          Feedback from international founders, marketing directors, and growing brands.
        </p>
      </div>

      {/* Testimonials Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {TESTIMONIALS_DATA.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.35, delay: index * 0.08 }}
            className="clean-card rounded-3xl p-6 sm:p-8 flex flex-col justify-between relative group"
          >
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1">
                  {[...Array(item.rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 fill-amber-400 text-amber-400"
                    />
                  ))}
                </div>
                <span className="text-[11px] font-medium px-3 py-0.5 rounded-full bg-th-inset text-th-accent-soft border border-th-border">
                  {item.projectType}
                </span>
              </div>

              <p className="text-th-text/90 text-sm leading-relaxed font-normal">
                "{item.content}"
              </p>
            </div>

            <div className="pt-6 mt-6 border-t border-th-border flex items-center gap-3">
              <img
                src={item.avatar}
                alt={item.clientName}
                className="w-10 h-10 rounded-full object-cover border border-th-accent/40"
              />
              <div>
                <h4 className="text-sm font-medium text-th-text">
                  {item.clientName}
                </h4>
                <p className="text-xs text-th-muted font-normal">
                  {item.role} &bull; <span className="text-th-text/80">{item.company}</span>
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
      </div>
    </section>
  );
};
