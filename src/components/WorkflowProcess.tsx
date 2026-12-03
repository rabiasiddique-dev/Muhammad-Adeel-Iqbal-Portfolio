import React from 'react';
import { motion } from 'framer-motion';
import { Compass, Check } from 'lucide-react';
import { WORKFLOW_STEPS } from '../data/portfolioData';

export const WorkflowProcess: React.FC = () => {
  return (
    <section id="process" className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-th-accent/10 border border-th-accent/30 text-th-accent-soft text-xs font-medium">
          <Compass className="w-3.5 h-3.5 text-th-secondary" />
          <span>Execution Process</span>
        </div>
        <h2 className="font-display text-3xl sm:text-5xl text-th-text tracking-[-0.025em]">
          A seamless workflow built for{' '}
          <span className="font-editorial text-[1.06em] text-gradient-emerald">
            predictable results.
          </span>
        </h2>
        <p className="text-th-muted text-sm sm:text-base font-normal">
          Clear communication, structured milestones, and measurable growth at every stage.
        </p>
      </div>

      {/* Steps Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        {WORKFLOW_STEPS.map((step, index) => (
          <motion.div
            key={step.step}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.35, delay: index * 0.08 }}
            className="clean-card rounded-3xl p-6 sm:p-7 flex flex-col justify-between relative group"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="font-editorial text-4xl text-th-subtle group-hover:text-th-accent-soft transition-colors leading-none">
                  {step.step}
                </span>
                <span className="w-2.5 h-2.5 rounded-full bg-th-secondary group-hover:bg-th-positive transition-colors" />
              </div>

              <h3 className="font-display text-xl text-th-text group-hover:text-th-accent-soft transition-colors leading-snug">
                {step.title}
              </h3>

              <p className="text-th-muted text-xs sm:text-sm leading-relaxed font-normal">
                {step.description}
              </p>
            </div>

            <div className="pt-5 mt-5 border-t border-th-border flex items-center gap-1.5 text-xs text-th-positive font-medium">
              <Check className="w-3.5 h-3.5" />
              <span>Transparent Milestone</span>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
