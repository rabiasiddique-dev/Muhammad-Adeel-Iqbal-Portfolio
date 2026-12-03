import React from 'react';
import { motion } from 'framer-motion';
import { Check, Sparkles, ArrowRight, Zap } from 'lucide-react';
import { PACKAGES_DATA } from '../data/portfolioData';

interface PricingPackagesProps {
  onSelectPackage: (serviceName: string, budget: string) => void;
}

export const PricingPackages: React.FC<PricingPackagesProps> = ({ onSelectPackage }) => {
  return (
    <section id="packages" className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-th-accent/10 border border-th-accent/30 text-th-accent-soft text-xs font-medium">
          <Zap className="w-3.5 h-3.5 text-th-secondary" />
          <span>Engagement Packages</span>
        </div>
        <h2 className="font-display text-3xl sm:text-5xl text-th-text tracking-[-0.025em]">
          Transparent scopes built{' '}
          <span className="font-editorial text-[1.06em] text-gradient-clear">
            for rapid ROI.
          </span>
        </h2>
        <p className="text-th-muted text-sm sm:text-base font-normal">
          Choose a dedicated engineering build, a full-funnel Meta Ads &amp; creative growth retainer, or combine both into a 360° partnership.
        </p>
      </div>

      {/* Pricing Cards Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
        {PACKAGES_DATA.map((pkg, index) => (
          <motion.div
            key={pkg.id}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.35, delay: index * 0.08 }}
            className={`rounded-3xl p-7 sm:p-8 flex flex-col justify-between relative transition-all duration-300 ${
              pkg.popular
                ? 'bg-gradient-to-b from-th-accent/15 via-th-surface to-th-surface border-2 border-th-accent/70 shadow-clean-lg'
                : 'clean-card'
            }`}
          >
            {pkg.popular && (
              <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-gradient-to-r from-th-accent to-th-secondary text-th-accent-fg text-[11px] font-medium shadow-violet-glow">
                  <Sparkles className="w-3 h-3" />
                  <span>{pkg.badge}</span>
                </span>
              </div>
            )}

            <div className="space-y-6">
              <div className="space-y-2.5">
                {!pkg.popular && pkg.badge && (
                  <span className="inline-block px-3 py-1 rounded-full bg-th-inset border border-th-border text-th-muted text-[11px] font-medium">
                    {pkg.badge}
                  </span>
                )}
                <h3 className="font-display text-2xl text-th-text tracking-tight pt-1">
                  {pkg.name}
                </h3>
                <p className="text-xs sm:text-sm text-th-muted font-normal leading-relaxed">
                  {pkg.tagline}
                </p>
              </div>

              <div className="pb-5 border-b border-th-border flex items-baseline gap-2">
                <span className="font-display text-4xl text-th-text tracking-tight">
                  {pkg.price}
                </span>
                <span className="text-xs text-th-muted font-normal">
                  / {pkg.billingCycle}
                </span>
              </div>

              <ul className="space-y-3">
                {pkg.features.map((feat, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-th-text/90 font-normal">
                    <span className={`mt-0.5 w-4 h-4 rounded-full flex items-center justify-center shrink-0 ${
                      pkg.popular ? 'bg-th-accent/20 text-th-accent-soft' : 'bg-th-secondary/15 text-th-secondary'
                    }`}>
                      <Check className="w-3 h-3" />
                    </span>
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-8">
              <button
                onClick={() => onSelectPackage(pkg.serviceMatch, pkg.budgetMatch)}
                className={`w-full py-3.5 rounded-full font-medium text-xs sm:text-sm flex items-center justify-center gap-2 transition-all duration-200 ${
                  pkg.popular
                    ? 'bg-th-accent hover:bg-th-accent-hover text-th-accent-fg shadow-violet-glow'
                    : 'bg-th-inset hover:bg-th-accent text-th-text hover:text-th-accent-fg border border-th-border hover:border-th-accent'
                }`}
              >
                <span>{pkg.ctaText}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
